'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {
  SITE_URL, REPO_URL, PAGES, canonicalOf, build, readFile, documentOf, meta, resolveRef,
} = require('../tests/helpers/site.js');

const read = () => PAGES.map((page) => ({ page, document: documentOf(page.file) }));
const assertUnique = (values, what) => assert.equal(new Set(values).size, values.length, `${what} must differ per page`);
const canonicalHref = (document) => document.querySelector('link[rel="canonical"]')?.getAttribute('href');

test('[site-8] every page declares language en, a responsive viewport and the favicon', () => {
  const { files } = build();
  for (const { page, document } of read()) {
    assert.equal(document.documentElement.getAttribute('lang'), 'en', page.address);
    assert.match(meta(document, 'viewport'), /width\s*=\s*device-width/, page.address);
    const icon = document.querySelector('link[rel~="icon"]');
    assert.ok(icon, `${page.address}: favicon`);
    assert.ok(files.includes(resolveRef(page.file, icon.getAttribute('href')).target), `${page.address}: favicon file`);
  }
});

test('[site-8] every page has its own title of at most 60 characters containing "sdd-amber"', () => {
  const titles = read().map(({ document }) => document.title.trim());
  for (const title of titles) {
    assert.ok(title.length <= 60, title);
    assert.ok(title.includes('sdd-amber'), title);
  }
  assertUnique(titles, 'titles');
});

test('[site-8] every page has its own description (70 to 160 characters) and keywords', () => {
  const pages = read();
  const descriptions = pages.map(({ document }) => meta(document, 'description'));
  for (const d of descriptions) assert.ok(d.length >= 70 && d.length <= 160, `${d.length}: ${d}`);
  assertUnique(descriptions, 'descriptions');
  const keywords = pages.map(({ document }) => meta(document, 'keywords'));
  for (const k of keywords) assert.ok(k.length > 0, 'keywords');
  assertUnique(keywords, 'keywords');
});

test('[site-8] the canonical URL is the site URL followed by the page address', () => {
  for (const { page, document } of read()) assert.equal(canonicalHref(document), canonicalOf(page), page.address);
});

test('[site-9] every page carries the Open Graph tags', () => {
  const pages = read();
  for (const { page, document } of pages) {
    const og = (name) => meta(document, `og:${name}`);
    assert.equal(og('type'), 'website', page.address);
    assert.equal(og('site_name'), 'sdd-amber');
    assert.equal(og('locale'), 'en_US');
    assert.equal(og('url'), canonicalOf(page));
    for (const name of ['title', 'description', 'image:alt']) assert.ok(og(name), `${page.address}: og:${name}`);
    assert.match(og('image:width'), /^\d+$/);
    assert.match(og('image:height'), /^\d+$/);
  }
  assertUnique(pages.map((p) => meta(p.document, 'og:title')), 'og:title');
  assertUnique(pages.map((p) => meta(p.document, 'og:description')), 'og:description');
});

test('[site-9] every page carries the X/Twitter card tags', () => {
  for (const { page, document } of read()) {
    assert.equal(meta(document, 'twitter:card'), 'summary_large_image', page.address);
    for (const name of ['title', 'description', 'image', 'image:alt']) {
      assert.ok(meta(document, `twitter:${name}`), `${page.address}: twitter:${name}`);
    }
  }
});

test('[site-9] the preview picture is shared, absolute, present and has the declared size', () => {
  const pages = read();
  const image = meta(pages[0].document, 'og:image');
  assert.ok(image.startsWith(SITE_URL), image);
  const { files, dir } = build();
  const rel = image.slice(SITE_URL.length);
  assert.ok(files.includes(rel), `${rel} is part of the site`);
  const png = fs.readFileSync(path.join(dir, rel));
  assert.equal(png.toString('latin1', 1, 4), 'PNG');
  for (const { page, document } of pages) {
    assert.equal(meta(document, 'og:image'), image, page.address);
    assert.equal(meta(document, 'twitter:image'), image, page.address);
    assert.equal(Number(meta(document, 'og:image:width')), png.readUInt32BE(16), 'width');
    assert.equal(Number(meta(document, 'og:image:height')), png.readUInt32BE(20), 'height');
  }
});

/** All JSON-LD objects of a page, nested ones included, with "@id" references resolved. */
function jsonLd(document) {
  const nodes = [];
  const walk = (value) => {
    if (Array.isArray(value)) return value.forEach(walk);
    if (value && typeof value === 'object') {
      nodes.push(value);
      Object.values(value).forEach(walk);
    }
    return undefined;
  };
  const scripts = [...document.querySelectorAll('script[type="application/ld+json"]')];
  assert.ok(scripts.length > 0, 'JSON-LD block');
  for (const script of scripts) {
    const data = JSON.parse(script.textContent);
    assert.match(JSON.stringify([data].flat().map((d) => d['@context'])), /schema\.org/);
    walk(data);
  }
  const ofType = (type) => nodes.find((n) => [n['@type']].flat().includes(type) && Object.keys(n).length > 1);
  const deref = (value) => (value && value['@id'] && !value['@type']
    ? nodes.find((n) => n['@id'] === value['@id'] && n['@type'])
    : value);
  return { nodes, ofType, deref };
}

test('[site-10] every page describes itself as a WebPage that belongs to the WebSite', () => {
  for (const { page, document } of read()) {
    const ld = jsonLd(document);
    const webPage = ld.ofType('WebPage');
    assert.ok(webPage, `${page.address}: WebPage`);
    assert.ok(webPage.name, 'name');
    assert.ok(webPage.description, 'description');
    assert.equal(webPage.url, canonicalOf(page));
    assert.equal(webPage.inLanguage, 'en');
    assert.equal(ld.deref(webPage.isPartOf)?.['@type'], 'WebSite', `${page.address}: isPartOf`);
  }
});

test('[site-10] Home also describes the plugin as SoftwareSourceCode with repository and MIT license', () => {
  const code = jsonLd(documentOf('index.html')).ofType('SoftwareSourceCode');
  assert.ok(code, 'SoftwareSourceCode');
  assert.match(code.name, /sdd-amber/);
  assert.equal(code.codeRepository, REPO_URL);
  assert.match(JSON.stringify(code.license), /\bMIT\b|licen[sc]es?\/mit/i);
});

test('[site-10] the structured data states no ratings, prices, authors or other extra facts', () => {
  const forbidden = ['aggregateRating', 'review', 'reviewRating', 'offers', 'price', 'author', 'creator',
    'publisher', 'datePublished', 'dateModified', 'version', 'softwareVersion'];
  for (const { page, document } of read()) {
    for (const node of jsonLd(document).nodes) {
      assert.deepEqual(Object.keys(node).filter((k) => forbidden.includes(k)), [], page.address);
    }
  }
});

test('[site-11] sitemap.xml lists exactly the canonical URL of the six pages', () => {
  const xml = readFile('sitemap.xml');
  assert.match(xml, /<urlset[^>]*sitemaps\.org\/schemas\/sitemap/);
  const locations = [...xml.matchAll(/<loc>\s*([^<]*?)\s*<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual(locations.sort(), PAGES.map(canonicalOf).sort());
});

test('[site-11] robots.txt allows all crawlers and names the absolute sitemap URL', () => {
  const lines = readFile('robots.txt').split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
  assert.ok(lines.some((l) => /^user-agent:\s*\*$/i.test(l)), 'User-agent: *');
  assert.deepEqual(lines.filter((l) => /^disallow:\s*\S/i.test(l)), []);
  assert.ok(lines.some((l) => /^sitemap:/i.test(l) && l.split(/:\s*(.*)/)[1] === `${SITE_URL}sitemap.xml`), 'Sitemap line');
});

test('[site-F3] each page has all required metadata and the site has sitemap.xml and robots.txt', () => {
  const { files } = build();
  assert.ok(files.includes('sitemap.xml'), 'sitemap.xml');
  assert.ok(files.includes('robots.txt'), 'robots.txt');
  for (const { page, document } of read()) {
    const where = page.address;
    assert.ok(document.title.trim(), `${where}: title`);
    assert.ok(document.documentElement.getAttribute('lang'), `${where}: language`);
    assert.ok(canonicalHref(document), `${where}: canonical`);
    assert.ok(document.querySelector('link[rel~="icon"]'), `${where}: favicon`);
    for (const name of ['description', 'keywords', 'viewport', 'og:title', 'og:type', 'og:url', 'og:image',
      'twitter:card', 'twitter:title', 'twitter:image']) {
      assert.ok(meta(document, name), `${where}: ${name}`);
    }
    assert.ok(document.querySelector('script[type="application/ld+json"]'), `${where}: JSON-LD`);
  }
});
