'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  SITE_URL, BASE_PATH, PAGES, build, readFile, documentOf, meta, references, cssRefs,
  hasScheme, isInternal, resolveRef, serve,
} = require('../tests/helpers/site.js');

const internalRefs = () => references().filter((r) => isInternal(r.value) && r.rel !== 'canonical');

test('[site-4] every internal link and asset reference is relative to its file', () => {
  const refs = internalRefs();
  assert.ok(refs.length > 0);
  const absolute = refs.filter((r) => r.value.startsWith('/') || r.value.startsWith(SITE_URL));
  assert.deepEqual(absolute.map((r) => `${r.file}: ${r.value}`), []);
  for (const r of refs) resolveRef(r.file, r.value); // throws when it leaves the site base
  for (const page of PAGES) assert.equal(documentOf(page.file).querySelector('base'), null, 'no <base> element');
});

test('[site-4] canonical and social URLs use the full site URL', () => {
  for (const page of PAGES) {
    const document = documentOf(page.file);
    const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';
    for (const value of [canonical, meta(document, 'og:url'), meta(document, 'og:image'), meta(document, 'twitter:image')]) {
      assert.ok(value.startsWith(SITE_URL), `${page.address}: "${value}"`);
    }
  }
});

test('[site-5] every internal link, anchor and asset reference has an existing target with matching case', () => {
  const files = new Set(build().files);
  const broken = [];
  for (const r of internalRefs()) {
    const value = r.value.startsWith(SITE_URL) ? r.value.slice(SITE_URL.length - BASE_PATH.length) : r.value;
    const { target, fragment } = resolveRef(r.file, value);
    if (!files.has(target)) {
      broken.push(`${r.file}: ${r.value} (no file ${target})`);
    } else if (fragment && /\.(html|svg)$/.test(target)) {
      const document = documentOf(target);
      if (!document.getElementById(fragment) && !document.getElementsByName(fragment).length) {
        broken.push(`${r.file}: ${r.value} (no anchor #${fragment})`);
      }
    }
  }
  assert.deepEqual(broken, []);
});

test('[site-5] the #install anchor exists on Home and is linked', () => {
  assert.ok(documentOf('index.html').getElementById('install'));
  const links = internalRefs().filter((r) => r.isLink && r.value.endsWith('#install'));
  assert.ok(links.some((r) => r.file === 'index.html'), 'Home links to #install');
  assert.ok(links.some((r) => r.file === 'integrations/index.html'), 'Integrations links to #install');
});

async function assertAllServed(basePath) {
  const server = await serve(basePath);
  try {
    let requests = 0;
    for (const page of PAGES) {
      const pageUrl = server.origin + basePath + page.address.slice(1);
      assert.equal((await fetch(pageUrl)).status, 200, pageUrl);
      const own = internalRefs().filter((r) => r.file === page.file && !hasScheme(r.value));
      assert.ok(own.length > 0, `${page.address} has internal references`);
      for (const r of own) {
        const url = new URL(r.value, pageUrl);
        assert.equal((await fetch(url)).status, 200, `${page.address} -> ${r.value}`);
        requests += 1;
      }
    }
    for (const file of build().files.filter((f) => f.endsWith('.css'))) {
      for (const value of cssRefs(readFile(file)).filter((v) => !hasScheme(v))) {
        const url = new URL(value, server.origin + basePath + file);
        assert.equal((await fetch(url)).status, 200, `${file} -> ${value}`);
      }
    }
    assert.ok(requests > 0);
  } finally {
    server.close();
  }
}

test('[site-F1] links and assets work when served from the root of a local server', async () => {
  await assertAllServed('/');
});

test('[site-F1] links and assets work under the project path /agent-plugin-sdd-amber-page/', async () => {
  await assertAllServed(BASE_PATH);
});

const RESOURCE_RELS = /\b(stylesheet|icon|apple-touch-icon|mask-icon|preload|prefetch|preconnect|dns-prefetch|prerender|modulepreload|manifest)\b/;
const loaded = () => references().filter((r) => !r.isLink && (r.tag !== 'link' || RESOURCE_RELS.test(r.rel)));

test('[site-6] pages and stylesheets load files from the own origin only', () => {
  const refs = loaded();
  assert.ok(refs.length > 0);
  const outside = refs.filter((r) => hasScheme(r.value) && !r.value.startsWith('data:'));
  assert.deepEqual(outside.map((r) => `${r.file}: ${r.value}`), []);
  for (const file of build().files.filter((f) => f.endsWith('.js'))) {
    assert.doesNotMatch(readFile(file), /(["'`])(https?:)?\/\/[\w-]+(\.[\w-]+)+/, `${file} names an outside host`);
  }
});

test('[site-6] no file of the design tool runtime is delivered', () => {
  const { files } = build();
  assert.deepEqual(files.filter((f) => /(^|\/)(_runtime\/|react(-dom)?\.js$|support\.js$)|\.dc\.html$/.test(f)), []);
  for (const file of files.filter((f) => /\.(html|js)$/.test(f))) {
    assert.doesNotMatch(readFile(file), /DCLogic|<x-dc|data-dc-|text\/x-dc/, file);
  }
});

test('[site-F2] no third-party font, import, preconnect, script, stylesheet, icon or image', () => {
  const { files } = build();
  for (const file of files.filter((f) => /\.(html|css|js|svg|webmanifest)$/.test(f))) {
    assert.doesNotMatch(readFile(file), /fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.|jsdelivr\.net|unpkg\.com/i, file);
  }
  const refs = loaded();
  assert.ok(refs.length > 0);
  assert.deepEqual(refs.filter((r) => /preconnect|dns-prefetch/.test(r.rel) && hasScheme(r.value)), []);
  assert.deepEqual(refs.filter((r) => /^(https?:)?\/\//i.test(r.value)).map((r) => `${r.file}: ${r.value}`), []);
});
