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

/** Any spelling of the product name, so that a title can be held to the one proper spelling. */
const PRODUCT_NAME = /sdd[\s_-]*amber/gi;

test('[site-16] every page has language, viewport, favicon, an own "SDD Amber" title, description, keywords and canonical URL', () => {
  const { files } = build();
  const pages = read();
  for (const { page, document } of pages) {
    const where = page.address;
    const title = document.title.trim();
    assert.ok(title.includes('SDD Amber'), `${where}: title "${title}"`);
    assert.ok(title.length <= 60, `${where}: title "${title}"`);

    assert.equal(document.documentElement.getAttribute('lang'), 'en', where);
    assert.match(meta(document, 'viewport'), /width\s*=\s*device-width/, where);
    const icon = document.querySelector('link[rel~="icon"]');
    assert.ok(icon, `${where}: favicon`);
    assert.ok(files.includes(resolveRef(page.file, icon.getAttribute('href')).target), `${where}: favicon file`);

    const description = meta(document, 'description');
    assert.ok(description.length >= 70 && description.length <= 160, `${description.length}: ${description}`);
    const keywords = meta(document, 'keywords');
    assert.ok(keywords.length > 0, `${where}: keywords`);
    // Descriptions and keywords keep the identifier.
    assert.doesNotMatch(`${description} ${keywords}`, /SDD Amber/i, where);

    assert.equal(canonicalHref(document), canonicalOf(page), where);
  }
  assertUnique(pages.map((p) => p.document.title.trim()), 'titles');
  assertUnique(pages.map((p) => meta(p.document, 'description')), 'descriptions');
  assertUnique(pages.map((p) => meta(p.document, 'keywords')), 'keywords');
});

test('[site-16] page titles and social media titles never say "sdd-amber" and name the product "SDD Amber"', () => {
  for (const { page, document } of read()) {
    const titles = [document.title, meta(document, 'og:title'), meta(document, 'twitter:title')];
    for (const title of titles) {
      assert.doesNotMatch(title, /sdd-amber/i, `${page.address}: "${title}"`);
      for (const name of title.match(PRODUCT_NAME) || []) assert.equal(name, 'SDD Amber', `${page.address}: "${title}"`);
    }
  }
});

test('[site-17] every page carries the Open Graph tags with site name "SDD Amber"', () => {
  const pages = read();
  for (const { page, document } of pages) {
    const og = (name) => meta(document, `og:${name}`);
    assert.equal(og('type'), 'website', page.address);
    assert.equal(og('site_name'), 'SDD Amber', page.address);
    assert.equal(og('locale'), 'en_US');
    assert.equal(og('url'), canonicalOf(page));
    for (const name of ['title', 'description', 'image:alt']) assert.ok(og(name), `${page.address}: og:${name}`);
    assert.match(og('image:width'), /^\d+$/);
    assert.match(og('image:height'), /^\d+$/);
  }
  assertUnique(pages.map((p) => meta(p.document, 'og:title')), 'og:title');
  assertUnique(pages.map((p) => meta(p.document, 'og:description')), 'og:description');
});

test('[site-18] the whole Home introduction, word for word, is the Home social media description (Open Graph and X/Twitter)', () => {
  const introduction = 'Build with current AI models. Rebuild with better ones tomorrow, on any tech stack, '
    + 'without losing a single business requirement.';
  const home = documentOf('index.html');
  assert.equal(meta(home, 'og:description'), introduction, 'og:description');
  assert.equal(meta(home, 'twitter:description'), introduction, 'twitter:description');
});

function assertNamesProduct(alt, where) {
  assert.ok(alt.includes('SDD Amber'), `${where}: "${alt}"`);
  assert.doesNotMatch(alt, /sdd-amber/i, `${where}: "${alt}"`);
}

test('[site-17] every page carries the X/Twitter card tags, the picture described as "SDD Amber"', () => {
  for (const { page, document } of read()) {
    assert.equal(meta(document, 'twitter:card'), 'summary_large_image', page.address);
    for (const name of ['title', 'description', 'image', 'image:alt']) {
      assert.ok(meta(document, `twitter:${name}`), `${page.address}: twitter:${name}`);
    }
    assertNamesProduct(meta(document, 'twitter:image:alt'), `${page.address}: twitter:image:alt`);
  }
});

test('[site-17] the preview picture is shared, absolute, present, of the declared size and described as "SDD Amber"', () => {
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
    assertNamesProduct(meta(document, 'og:image:alt'), `${page.address}: og:image:alt`);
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
  assert.ok(code.name, 'name');
  assert.equal(code.codeRepository, REPO_URL);
  assert.match(JSON.stringify(code.license), /\bMIT\b|licen[sc]es?\/mit/i);
});

test('[site-17] the structured data names the product "SDD Amber" as WebSite and SoftwareSourceCode', () => {
  for (const { page, document } of read()) {
    const ld = jsonLd(document);
    assert.equal(ld.deref(ld.ofType('WebPage')?.isPartOf)?.name, 'SDD Amber', `${page.address}: WebSite name`);
  }
  assert.equal(jsonLd(documentOf('index.html')).ofType('SoftwareSourceCode')?.name, 'SDD Amber');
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
