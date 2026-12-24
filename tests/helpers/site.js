// Shared helpers for the site tests. Not a test file.
// The site is built through `npm run build` in a throw-away copy of the project, so that
// parallel test files never share an output folder and the repository is left untouched.
'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..', '..');
const SITE_URL = 'https://amber.tool.de/';
const BASE_PATH = '/agent-plugin-sdd-amber-page/';
const REPO_URL = 'https://github.com/andreashe/agent-plugin-sdd-amber';

const PAGES = [
  { address: '/', file: 'index.html', design: 'Main', menu: 'Home' },
  { address: '/skills/', file: 'skills/index.html', design: 'Skills', menu: 'Skills' },
  { address: '/new-project/', file: 'new-project/index.html', design: 'New-project', menu: 'New project' },
  { address: '/rebuild/', file: 'rebuild/index.html', design: 'Rebuild', menu: 'Rebuild' },
  { address: '/existing-project/', file: 'existing-project/index.html', design: 'Existing-project', menu: 'Existing project' },
  { address: '/architect/', file: 'architect/index.html', design: 'Architect', menu: 'Architect' },
  { address: '/review/', file: 'review/index.html', design: 'Review', menu: 'Review' },
  { address: '/integrations/', file: 'integrations/index.html', design: 'Integrations', menu: 'Integrations' },
];

const canonicalOf = (page) => SITE_URL + page.address.slice(1);

// ---- building -------------------------------------------------------------

const tempDirs = [];
process.on('exit', () => {
  for (const dir of tempDirs) {
    try {
      const modules = path.join(dir, 'node_modules');
      if (fs.existsSync(modules)) fs.unlinkSync(modules);
      fs.rmSync(dir, { recursive: true, force: true });
    } catch {
      // leftover temp folders are harmless
    }
  }
});

function copyProject() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sdd-amber-site-'));
  tempDirs.push(dir);
  const skip = new Set(['node_modules', 'dist', '.git', '.design', '.amber', '.idea']);
  for (const name of fs.readdirSync(ROOT)) {
    if (!skip.has(name)) fs.cpSync(path.join(ROOT, name), path.join(dir, name), { recursive: true });
  }
  const modules = path.join(ROOT, 'node_modules');
  if (fs.existsSync(modules)) fs.symlinkSync(modules, path.join(dir, 'node_modules'), 'junction');
  return dir;
}

function runBuild(dir) {
  const result = spawnSync('npm run build', { cwd: dir, shell: true, encoding: 'utf8', timeout: 180000 });
  return { status: result.status, output: `${result.stdout || ''}\n${result.stderr || ''}` };
}

function listFiles(dir, prefix = '') {
  const out = [];
  for (const entry of fs.readdirSync(path.join(dir, prefix), { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) out.push(...listFiles(dir, rel));
    else out.push(rel);
  }
  return out;
}

let cached;
function build() {
  if (!cached) {
    const project = copyProject();
    const result = runBuild(project);
    cached = { project, dir: path.join(project, 'dist'), ...result };
  }
  assert.equal(cached.status, 0, `\`npm run build\` must succeed:\n${cached.output.slice(-2000)}`);
  assert.ok(fs.existsSync(cached.dir), 'the build must write the site to dist/');
  return { ...cached, files: listFiles(cached.dir) };
}

// ---- reading pages --------------------------------------------------------

// jsdom is loaded late so that a missing build is reported first.
function jsdom() {
  return require(require.resolve('jsdom', { paths: [ROOT] }));
}

function parse(html, options) {
  const { JSDOM, VirtualConsole } = jsdom();
  return new JSDOM(html, { virtualConsole: new VirtualConsole(), ...options });
}

function readFile(rel) {
  const site = build();
  assert.ok(site.files.includes(rel), `the built site must contain ${rel}`);
  return fs.readFileSync(path.join(site.dir, rel), 'utf8');
}

const documentOf = (rel) => parse(readFile(rel)).window.document;

function meta(document, key) {
  const found = [...document.querySelectorAll('meta')].filter(
    (m) => m.getAttribute('name') === key || m.getAttribute('property') === key,
  );
  return found.length ? (found[0].getAttribute('content') || '').trim() : '';
}

// ---- design reference -----------------------------------------------------

const designSource = (page) => fs.readFileSync(path.join(ROOT, '.design', `${page.design}.dc.html`), 'utf8');

function designRoot(page) {
  return parse(designSource(page)).window.document.querySelector('x-dc');
}

/** The command texts of a design page, in the order of its blocks. */
function designCommands(page) {
  const match = designSource(page).match(/const texts = (\{.*\});/);
  assert.ok(match, `design page ${page.design} has no command texts`);
  return Object.values(vm.runInNewContext(`(${match[1]})`));
}

const SKIPPED = new Set(['SCRIPT', 'STYLE', 'TEMPLATE', 'NOSCRIPT', 'HELMET', 'BUTTON', 'TITLE']);

function rawText(node) {
  if (node.nodeType === 3) return node.nodeValue;
  if (node.nodeType !== 1) return '';
  if (node.tagName === 'BR') return ' ';
  if (SKIPPED.has(node.tagName.toUpperCase()) || node.hasAttribute('hidden')) return '';
  if (/display\s*:\s*none|visibility\s*:\s*hidden/i.test(node.getAttribute('style') || '')) return '';
  return [...node.childNodes].map(rawText).join('');
}

const collapse = (text) => text.replace(/\s+/g, ' ').trim();
const textOf = (node) => collapse(rawText(node));

// ---- references -----------------------------------------------------------

function cssRefs(css) {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const refs = [];
  for (const m of clean.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)\s]*))\s*\)/gi)) refs.push(m[1] ?? m[2] ?? m[3]);
  for (const m of clean.matchAll(/@import\s+(?:"([^"]*)"|'([^']*)')/gi)) refs.push(m[1] ?? m[2]);
  return refs;
}

/** Every link and asset reference of the built site: { file, tag, rel, value, isLink }. */
function references() {
  const site = build();
  const refs = [];
  for (const file of site.files) {
    if (file.endsWith('.css')) {
      for (const value of cssRefs(readFile(file))) refs.push({ file, tag: 'css', rel: '', value, isLink: false });
    }
    if (!file.endsWith('.html')) continue;
    const document = documentOf(file);
    for (const el of document.querySelectorAll('*')) {
      const tag = el.tagName.toLowerCase();
      const rel = (el.getAttribute('rel') || '').toLowerCase();
      const isLink = tag === 'a' || tag === 'area';
      const add = (value) => refs.push({ file, tag, rel, value, isLink });
      for (const name of ['href', 'xlink:href', 'src', 'poster', 'action']) {
        if (el.hasAttribute(name)) add(el.getAttribute(name).trim());
      }
      if (tag === 'object' && el.hasAttribute('data')) add(el.getAttribute('data').trim());
      for (const name of ['srcset', 'imagesrcset']) {
        if (!el.hasAttribute(name)) continue;
        for (const part of el.getAttribute(name).split(',')) if (part.trim()) add(part.trim().split(/\s+/)[0]);
      }
      if (el.hasAttribute('style')) cssRefs(el.getAttribute('style')).forEach(add);
      if (tag === 'style') cssRefs(el.textContent).forEach(add);
    }
  }
  return refs;
}

const hasScheme = (value) => /^[a-z][a-z0-9+.-]*:/i.test(value) || value.startsWith('//');
const isInternal = (value) => !hasScheme(value) || value.startsWith(SITE_URL);

/** Resolves a relative reference against the file containing it; returns { target, fragment }. */
function resolveRef(file, value) {
  const base = `http://local${BASE_PATH}`;
  const url = new URL(value, base + file);
  let target = decodeURIComponent(url.pathname);
  assert.ok(target.startsWith(BASE_PATH), `${file}: "${value}" leaves the site base`);
  target = target.slice(BASE_PATH.length);
  if (target === '' || target.endsWith('/')) target += 'index.html';
  return { target, fragment: decodeURIComponent(url.hash.slice(1)) };
}

// ---- serving --------------------------------------------------------------

async function serve(basePath) {
  const site = build();
  const server = http.createServer((req, res) => {
    let pathname = decodeURIComponent(new URL(req.url, 'http://local').pathname);
    let rel = pathname.startsWith(basePath) ? pathname.slice(basePath.length) : null;
    if (rel !== null && (rel === '' || rel.endsWith('/'))) rel += 'index.html';
    if (rel === null || !site.files.includes(rel)) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200).end(fs.readFileSync(path.join(site.dir, rel)));
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  return { origin: `http://127.0.0.1:${server.address().port}`, close: () => server.close() };
}

module.exports = {
  ROOT, SITE_URL, BASE_PATH, REPO_URL, PAGES, canonicalOf,
  build, copyProject, runBuild, listFiles,
  parse, readFile, documentOf, meta,
  designRoot, designCommands, textOf, collapse,
  cssRefs, references, hasScheme, isInternal, resolveRef, serve,
};
