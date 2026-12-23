'use strict';

// A missing metadata value must fail the build. The value is taken from the built page, then the
// front matter entry holding exactly that value is removed in a copy of the project.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {
  build, copyProject, runBuild, listFiles, documentOf, meta, collapse,
} = require('../tests/helpers/site.js');

const unquote = (v) => v.trim().replace(/^(["'])([\s\S]*)\1$/, '$2').replace(/''/g, "'");
const normal = (v) => collapse(v).replace(/\s*,\s*/g, ',');

/** Removes every front matter entry whose value equals `value`; returns the new text and the keys. */
function removeValue(source, value) {
  const match = source.match(/^(---(?:yaml)?\r?\n)([\s\S]*?)(\r?\n---)/);
  if (!match) return { keys: [], source };
  const lines = match[2].split(/\r?\n/);
  const kept = [];
  const keys = [];
  for (let i = 0; i < lines.length; i += 1) {
    const entry = lines[i].match(/^(\s*)(["']?)([\w:.-]+)\2\s*:(?:\s+(.*))?$/);
    if (!entry) { kept.push(lines[i]); continue; }
    const [, indent, , key, inline = ''] = entry;
    let end = i + 1;
    while (end < lines.length && (lines[end].startsWith(`${indent} `) || lines[end].startsWith(`${indent}- `))) end += 1;
    const below = lines.slice(i + 1, end).map((l) => l.trim());
    let found;
    if (/^[>|][+-]?$/.test(inline.trim())) found = below.join(' ');
    else if (!inline && below.every((l) => l.startsWith('- '))) found = below.map((l) => unquote(l.slice(2))).join(',');
    else if (/^\[.*\]$/.test(inline.trim())) found = inline.trim().slice(1, -1).split(',').map(unquote).join(',');
    else if (inline) found = unquote([inline, ...below].join(' '));
    if (found !== undefined && normal(found) === normal(value)) {
      keys.push(key);
      i = end - 1;
    } else {
      kept.push(lines[i]);
    }
  }
  return { keys, source: source.replace(match[0], () => match[1] + kept.join('\n') + match[3]) };
}

function pageSources(project) {
  return listFiles(path.join(project, 'src'))
    .filter((f) => !/^(_includes|_data|assets)\//.test(f) && /\.(njk|md|html|liquid|webc)$/.test(f))
    .map((f) => `src/${f}`);
}

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function assertBuildFails(valueOf, concept) {
  build(); // the unchanged project must build
  const value = valueOf(documentOf('skills/index.html'));
  assert.ok(value, 'the Skills page has the value');

  const project = copyProject();
  let target;
  for (const file of pageSources(project)) {
    const full = path.join(project, file);
    const changed = removeValue(fs.readFileSync(full, 'utf8'), value);
    if (changed.keys.length) {
      fs.writeFileSync(full, changed.source);
      target = { file, keys: changed.keys };
      break;
    }
  }
  assert.ok(target, `a page in src/ keeps "${value}" in its front matter`);

  const { status, output } = runBuild(project);
  assert.notEqual(status, 0, 'the build must fail');
  const message = output.split(/\r?\n/).filter((l) => !/Writing /.test(l)).join('\n').replace(/\\/g, '/');
  assert.match(message, new RegExp(`${escape(target.file)}|${escape(path.basename(target.file))}|/skills/`), 'names the page');
  const names = [...target.keys.map(escape), concept].join('|');
  assert.match(message, new RegExp(names, 'i'), 'names the missing value');
}

test('[site-13] a page without a title fails the build', () => {
  assertBuildFails((d) => d.title.trim(), 'title');
});

test('[site-13] a page without a description fails the build', () => {
  assertBuildFails((d) => meta(d, 'description'), 'description');
});

test('[site-13] a page without keywords fails the build', () => {
  assertBuildFails((d) => meta(d, 'keywords'), 'keywords');
});

test('[site-13] a page without a social media title fails the build', () => {
  assertBuildFails((d) => meta(d, 'og:title'), '(social|og|open ?graph)[ _:.-]?title');
});

test('[site-13] a page without a social media description fails the build', () => {
  assertBuildFails((d) => meta(d, 'og:description'), '(social|og|open ?graph)[ _:.-]?desc');
});
