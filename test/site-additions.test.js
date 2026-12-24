'use strict';

// The additions of the extended design: new pages, Home items, architect blocks and the install label.

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  PAGES, build, documentOf, designRoot, textOf, resolveRef,
} = require('../tests/helpers/site.js');

const page = (address) => PAGES.find((p) => p.address === address);
const squeeze = (text) => text.replace(/\s+/g, '');
const headings = (root) => [...root.querySelectorAll('main h1, main h2, main h3')].map(textOf);

/** Items of the Home block "Code changes. Intent stays.". */
function homeItems(root) {
  const heading = [...root.querySelectorAll('h2')].find((h) => textOf(h) === 'Code changes. Intent stays.');
  assert.ok(heading, 'the block "Code changes. Intent stays."');
  return [...heading.closest('section').querySelectorAll('li')];
}
const itemTitle = (item) => textOf(item.querySelector('h3'));
const itemText = (item) => textOf(item.querySelector('p'));

const SIX = [
  'New model. New stack. Same business.',
  'Your intent outlives your code',
  'Works on the project you already have',
  'Proven by tests',
  'Hands-off building',
  'No documentation chore',
];
const ADDED = [
  { title: 'Big decisions, compared', link: 'Architect →', target: 'architect/index.html' },
  { title: 'A fresh pair of eyes', link: 'Review →', target: 'review/index.html' },
];

/** Elements, classes and inline styles of an item, without its link and its words. */
function look(node) {
  const own = `${node.tagName}.${node.getAttribute('class') || ''}[${node.getAttribute('style') || ''}]${node.getAttribute('d') || ''}`;
  return `${own}(${[...node.children].filter((c) => c.tagName !== 'A').map(look).join(',')})`;
}

test('[site-23] Home lists eight items, the two new ones last, looking like the others and linking to their pages', () => {
  const items = homeItems(documentOf('index.html'));
  assert.deepEqual(items.map(itemTitle), [...SIX, ...ADDED.map((a) => a.title)]);
  const design = homeItems(designRoot(page('/')));
  ADDED.forEach((added, i) => {
    const item = items[SIX.length + i];
    assert.equal(itemText(item), itemText(design[SIX.length + i]), `${added.title}: design wording`);
    assert.ok(itemText(item).endsWith(added.link), `${added.title}: the text ends in "${added.link}"`);
    const links = [...item.querySelectorAll('a')];
    assert.deepEqual(links.map(textOf), [added.link]);
    assert.equal(resolveRef('index.html', links[0].getAttribute('href')).target, added.target);
    assert.ok(build().files.includes(added.target), `${added.target} exists`);
    assert.equal(look(item), look(items[0]), `${added.title}: looks like the other items`);
  });
});

test('[site-F5] the Home block gains "Big decisions, compared" and "A fresh pair of eyes" from the design', () => {
  const read = (root) => homeItems(root)
    .filter((item) => ADDED.some((a) => a.title === itemTitle(item)))
    .map((item) => [itemTitle(item), itemText(item)]);
  const design = read(designRoot(page('/')));
  assert.equal(design.length, 2, 'both items are in the design');
  assert.deepEqual(read(documentOf('index.html')), design);
});

const BUTTON = 'Meet the architect →';
const BLOCKS = {
  '/new-project/': 'A big decision during implementation?',
  '/rebuild/': 'Deciding the technology again?',
  '/existing-project/': 'A big change during implementation?',
};

const meetLinks = (root) => [...root.querySelectorAll('a')].filter((a) => textOf(a) === BUTTON);

/** The architect block of a design page and the closing row that follows it. */
function designBlock(address) {
  const root = designRoot(page(address));
  const [link] = meetLinks(root);
  const block = link.closest('section');
  return {
    heading: textOf(block.querySelector('h2, h3')),
    sentence: textOf(block.querySelector('p')),
    closing: [...block.nextElementSibling.querySelectorAll('a')].map(textOf),
  };
}

for (const [address, heading] of Object.entries(BLOCKS)) {
  test(`[site-24] ${address} has the block "${heading}" above the closing links, leading to the Architect page`, () => {
    const { file } = page(address);
    const main = documentOf(file).querySelector('main');
    const design = designBlock(address);
    assert.equal(design.heading, heading, 'heading in the design');

    const links = meetLinks(main);
    assert.equal(links.length, 1, `one button "${BUTTON}"`);
    assert.equal(resolveRef(file, links[0].getAttribute('href')).target, 'architect/index.html');
    assert.ok(build().files.includes('architect/index.html'), 'the Architect page exists');
    assert.equal(headings(documentOf(file)).at(-1), heading, 'last heading of the page');
    const end = squeeze([heading, design.sentence, BUTTON, ...design.closing].join(''));
    const text = squeeze(textOf(main));
    assert.ok(text.endsWith(end), `the page ends with block and closing links, not with "${text.slice(-end.length)}"`);
  });
}

test('[site-F6] the architect blocks of the design appear on New project, Rebuild and Existing project', () => {
  for (const [address, heading] of Object.entries(BLOCKS)) {
    const main = documentOf(page(address).file).querySelector('main');
    const text = squeeze(textOf(main));
    assert.ok(text.includes(squeeze(heading + designBlock(address).sentence + BUTTON)), `${address}: "${heading}"`);
  }
});

const INSTALL_PAGES = ['/', '/architect/', '/review/', '/integrations/'];

const installLinks = (file) => [...documentOf(file).querySelectorAll('a[href]')].filter((a) => {
  const href = a.getAttribute('href');
  if (!href.includes('#install')) return false;
  const { target, fragment } = resolveRef(file, href);
  return target === 'index.html' && fragment === 'install';
});

test('[site-25] every button to the installation section is labelled "Install"; no page shows "Install in two commands"', () => {
  for (const file of build().files.filter((f) => f.endsWith('.html'))) {
    for (const link of installLinks(file)) assert.equal(textOf(link), 'Install', file);
    assert.doesNotMatch(textOf(documentOf(file).body), /install in two commands/i, file);
  }
  for (const address of INSTALL_PAGES) {
    assert.ok(installLinks(page(address).file).length > 0, `${address} has an Install button`);
  }
});

test('[site-F7] the install button reads "Install" as in the design', () => {
  for (const address of INSTALL_PAGES) {
    const design = [...designRoot(page(address)).querySelectorAll('a')]
      .filter((a) => a.getAttribute('href').endsWith('#install')).map(textOf);
    assert.deepEqual(design, design.map(() => 'Install'));
    assert.deepEqual(installLinks(page(address).file).map(textOf), design, address);
  }
});

test('[site-F4] Architect and Review exist, each with its menu entry, following their design pages', () => {
  for (const address of ['/architect/', '/review/']) {
    const { file, menu, design } = page(address);
    const document = documentOf(file);
    const reference = designRoot(page(address));
    assert.equal(design, menu);
    assert.deepEqual(headings(document), headings(reference), `${address}: headings`);
    assert.equal(squeeze(textOf(document.querySelector('main'))), squeeze(textOf(reference.querySelector('main'))), address);
    for (const other of PAGES) {
      const entry = [...documentOf(other.file).querySelectorAll('header nav a')].find((a) => textOf(a) === menu);
      assert.ok(entry, `${other.address}: menu entry ${menu}`);
      assert.equal(resolveRef(other.file, entry.getAttribute('href')).target, file);
    }
  }
});
