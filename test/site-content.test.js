'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  PAGES, REPO_URL, build, documentOf, designRoot, textOf, resolveRef, readFile,
} = require('../tests/helpers/site.js');

const headings = (root) => [...root.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) => `${h.tagName} ${textOf(h)}`);
const tables = (root) => [...root.querySelectorAll('table')].map((t) => [...t.querySelectorAll('tr')]
  .map((row) => [...row.children].map(textOf)));
const blocks = (root) => [...root.querySelectorAll('h1,h2,h3,p,th,td')].map(textOf).filter(Boolean);
const commands = (root) => [...root.querySelectorAll('pre')]
  .map((pre) => pre.textContent.replace(/\r/g, '').split('\n').map((l) => l.trimEnd()).join('\n').trim());
const squeeze = (text) => text.replace(/\s+/g, '');

/** The design page as the website has to show it: only the name beside the header mark differs. */
function expectedDesign(page) {
  const design = designRoot(page);
  const name = design.querySelector('header a[href="Main.dc.html"] span');
  assert.equal(textOf(name), 'sdd-amber', `${page.design}: name beside the mark in the design`);
  name.textContent = 'SDD Amber';
  return design;
}

for (const page of PAGES) {
  test(`[site-14] ${page.address} is one of exactly six pages and shows design page ${page.design}, named "SDD Amber" beside the mark, without JavaScript`, () => {
    const html = build().files.filter((f) => f.endsWith('.html')).sort();
    assert.deepEqual(html, PAGES.map((p) => p.file).sort(), 'exactly the six pages');

    // The raw HTML is parsed without running any script.
    const body = documentOf(page.file).body;
    const design = expectedDesign(page);
    assert.equal(textOf(body.querySelector('header a')), 'SDD Amber', 'name beside the header mark');
    assert.deepEqual(headings(body), headings(design), 'headings');
    assert.deepEqual(tables(body), tables(design), 'tables');
    assert.deepEqual(blocks(body), blocks(design), 'paragraphs and cells');
    assert.deepEqual(commands(body), commands(design), 'command blocks');
    assert.equal(squeeze(textOf(body)), squeeze(textOf(design)), 'visible text in order');
  });
}

const MENU = [...PAGES.map((p) => p.menu), 'GitHub'];

function assertOpensRepository(link, where) {
  assert.equal(link.getAttribute('href'), REPO_URL, `${where}: href`);
  assert.equal(link.getAttribute('target'), '_blank', `${where}: opens a new tab`);
  assert.match(link.getAttribute('rel') || '', /\b(noopener|noreferrer)\b/, `${where}: no access to the opener`);
}

for (const page of PAGES) {
  test(`[site-15] ${page.address} has the shared header (mark, "SDD Amber", menu) and footer`, () => {
    const document = documentOf(page.file);
    const header = document.querySelector('header');
    assert.ok(header, 'header');
    const brand = [...header.querySelectorAll('a')].find((a) => textOf(a) === 'SDD Amber');
    assert.ok(brand, 'a link named SDD Amber');
    assert.ok(brand.querySelector('svg, img'), 'the logo mark is part of that link');
    assert.equal(resolveRef(page.file, brand.getAttribute('href')).target, 'index.html');

    const entries = [...header.querySelectorAll('nav a')];
    assert.deepEqual(entries.map(textOf), MENU);
    PAGES.forEach((target, i) => {
      assert.equal(resolveRef(page.file, entries[i].getAttribute('href')).target, target.file, target.menu);
    });
    assertOpensRepository(entries.at(-1), 'header GitHub entry');

    const footer = document.querySelector('footer');
    assert.ok(footer, 'footer');
    assert.equal(textOf(footer).replace(/\s+/g, ''), 'MITLicenseGitHubApluginforClaudeCode');
    const link = [...footer.querySelectorAll('a')].find((a) => textOf(a) === 'GitHub');
    assert.ok(link, 'footer GitHub link');
    assertOpensRepository(link, 'footer GitHub link');
  });

  test(`[site-3] ${page.address} marks exactly its own menu entry as the current page`, () => {
    const marked = [...documentOf(page.file).querySelectorAll('header nav [aria-current]')];
    assert.equal(marked.length, 1);
    assert.equal(marked[0].getAttribute('aria-current'), 'page');
    assert.equal(textOf(marked[0]), page.menu);
    assert.notEqual(marked[0].getAttribute('href'), REPO_URL);
  });
}

test('[site-3] the current menu entry is highlighted as in the design (link colour, amber underline)', () => {
  const sheets = [];
  for (const file of build().files) {
    if (file.endsWith('.css')) sheets.push(readFile(file));
    if (file.endsWith('.html')) documentOf(file).querySelectorAll('style').forEach((s) => sheets.push(s.textContent));
  }
  const css = sheets.join('\n').replace(/\/\*[\s\S]*?\*\//g, '');
  const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter((m) => m[1].includes('aria-current'));
  const body = rules.map((m) => m[2]).join(';').toLowerCase();
  assert.match(body, /(^|[;\s])color\s*:/, 'own text colour');
  const shadow = body.match(/box-shadow\s*:\s*inset\s+0(?:px)?\s+-2px\s+0(?:px)?\s+([^;]+)/);
  assert.ok(shadow, 'inset 2px underline');
  const variable = shadow[1].match(/var\(\s*(--[\w-]+)/);
  const colour = variable
    ? (css.toLowerCase().match(new RegExp(`${variable[1]}\\s*:\\s*([^;}]+)`)) || [])[1]
    : shadow[1];
  assert.equal((colour || '').trim(), '#f59a0b');
});

test('[site-12] every image has an alternative text attribute', () => {
  for (const page of PAGES) {
    for (const img of documentOf(page.file).querySelectorAll('img')) {
      assert.ok(img.hasAttribute('alt'), `${page.address}: ${img.getAttribute('src')} has no alt`);
    }
  }
});

test('[site-12] informative images are described in English', () => {
  const home = [...documentOf('index.html').querySelectorAll('main img')].map((i) => i.getAttribute('alt'));
  assert.ok(home.some((alt) => /mosquito/i.test(alt) && /amber/i.test(alt)), 'the Home artwork is described');

  const main = documentOf('integrations/index.html').querySelector('main');
  const scene = [...main.querySelectorAll('img')].map((i) => (i.getAttribute('alt') || '').trim());
  assert.ok(scene.some((alt) => /runtime/i.test(alt)), 'the picture inside the runtime scene is described');
  const ring = [...main.querySelectorAll('[role="img"], img')].some((el) => /progress/i.test(
    el.getAttribute('aria-label') || el.getAttribute('alt') || '',
  ));
  assert.ok(ring, 'the progress ring has a text alternative');
});

test('[site-12] purely decorative images have an empty alternative text', () => {
  // On these pages the design shows the artwork as decoration only.
  for (const page of PAGES.filter((p) => !['/', '/integrations/'].includes(p.address))) {
    for (const img of documentOf(page.file).querySelectorAll('img')) {
      assert.equal(img.getAttribute('alt'), '', `${page.address}: ${img.getAttribute('src')}`);
    }
  }
});
