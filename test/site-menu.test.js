'use strict';

// The menu button of narrow viewports. Whether something is shown is evaluated from the built
// stylesheets (tests/helpers/browser.js); real layout and real key presses are not covered here.

const test = require('node:test');
const assert = require('node:assert/strict');
const { PAGES, textOf } = require('../tests/helpers/site.js');
const { openPage } = require('../tests/helpers/browser.js');

const NARROW = [320, 768, 1150];
const WIDE = [1151, 1440, 2560];
const MENU = [...PAGES.map((p) => p.menu), 'GitHub'];
const home = PAGES[0];

const nameOf = (button) => (button.getAttribute('aria-label') || textOf(button) || button.textContent).trim();

function parts({ document }) {
  const button = [...document.querySelectorAll('header button, header [role="button"]')].find((b) => nameOf(b) === 'Menu');
  const entries = [...document.querySelectorAll('header nav a')];
  return { button, entries };
}

function menuButton(view) {
  const { button } = parts(view);
  assert.ok(button, 'the header has a button named "Menu"');
  return button;
}

/** The menu entries that are shown, by label. */
const visible = (view) => parts(view).entries.filter(view.shown).map(textOf);

function horizontalLines(button) {
  const inPaths = [...button.querySelectorAll('path')]
    .reduce((n, p) => n + (p.getAttribute('d').match(/[Mm][\d.\s,-]+[Hh]/g) || []).length, 0);
  const lines = [...button.querySelectorAll('line')].filter((l) => l.getAttribute('y1') === l.getAttribute('y2')).length;
  return inPaths + lines + button.querySelectorAll('rect').length;
}

test('[site-26] up to 1150 px every page shows a button "Menu" with three lines and the menu closed', async () => {
  for (const page of PAGES) {
    for (const width of NARROW) {
      const view = await openPage(page, { width });
      const button = menuButton(view);
      const where = `${page.address} at ${width} px`;
      assert.ok(view.shown(button), `${where}: button shown`);
      assert.equal(horizontalLines(button), 3, `${where}: three horizontal lines`);
      assert.equal(button.getAttribute('aria-expanded'), 'false', where);
      assert.equal(parts(view).entries.length, MENU.length, where);
      assert.deepEqual(visible(view), [], `${where}: menu closed`);
    }
  }
});

test('[site-26] activating the button shows all entries stacked, activating it again hides them', async () => {
  for (const page of PAGES) {
    const view = await openPage(page, { width: 390 });
    const button = menuButton(view);
    // A native button is what makes Enter and Space activate it.
    assert.equal(button.tagName, 'BUTTON', 'a native button, usable with the keyboard');
    assert.equal(button.getAttribute('type'), 'button');
    assert.notEqual(button.getAttribute('tabindex'), '-1');
    assert.equal(button.disabled, false);
    for (let round = 0; round < 2; round += 1) {
      button.click();
      assert.equal(button.getAttribute('aria-expanded'), 'true', page.address);
      assert.deepEqual(visible(view), MENU, page.address);
      const nav = parts(view).entries[0].closest('nav');
      const display = view.styleOf(nav, 'display');
      if (/flex/.test(display || '')) {
        assert.equal(view.styleOf(nav, 'flex-direction'), 'column', 'entries below one another');
      } else {
        for (const entry of parts(view).entries) {
          assert.match(view.styleOf(entry, 'display') || '', /^(block|flex|list-item|grid)$/, 'entries below one another');
        }
      }
      assert.ok(view.shown(button), 'the button stays');
      button.click();
      assert.equal(button.getAttribute('aria-expanded'), 'false', page.address);
      assert.deepEqual(visible(view), [], page.address);
    }
  }
});

test('[site-26] above 1150 px there is no button and all entries are visible, whatever its last state', async () => {
  for (const clicks of [0, 1, 2]) {
    const view = await openPage(home, { width: 390 });
    const button = menuButton(view);
    for (let i = 0; i < clicks; i += 1) button.click();
    for (const width of WIDE) {
      view.setWidth(width);
      assert.ok(!view.shown(button), `no button at ${width} px after ${clicks} activations`);
      assert.deepEqual(visible(view), MENU, `all entries at ${width} px after ${clicks} activations`);
    }
  }
  for (const page of PAGES) {
    const view = await openPage(page, { width: 1151 });
    assert.ok(!view.shown(menuButton(view)), `${page.address}: no button`);
    assert.deepEqual(visible(view), MENU, page.address);
  }
});

test('[site-26] the button belongs to JavaScript: without it there is none and all entries are visible at every width', async () => {
  for (const page of PAGES) {
    const scripted = await openPage(page, { width: 390 });
    assert.ok(scripted.shown(menuButton(scripted)), `${page.address}: button with JavaScript`);
    for (const width of [...NARROW, ...WIDE]) {
      const view = await openPage(page, { scripts: false, width });
      const { button } = parts(view);
      assert.ok(!button || !view.shown(button), `${page.address} at ${width} px: no button`);
      assert.deepEqual(visible(view), MENU, `${page.address} at ${width} px`);
    }
  }
});

test('[site-F8] on a small page the menu is a burger menu', async () => {
  const view = await openPage(home, { width: 390 });
  const button = menuButton(view);
  assert.equal(horizontalLines(button), 3);
  assert.ok(view.shown(button));
  assert.deepEqual(visible(view), []);
  button.click();
  assert.deepEqual(visible(view), MENU);
});
