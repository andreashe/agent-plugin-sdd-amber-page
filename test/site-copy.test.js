'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  PAGES, parse, readFile, documentOf, textOf, designCommands, resolveRef,
} = require('../tests/helpers/site.js');

const WITH_COMMANDS = ['/', '/new-project/', '/rebuild/', '/existing-project/'];
const page = (address) => PAGES.find((p) => p.address === address);
const tick = () => new Promise((resolve) => setTimeout(resolve, 30));
const label = (button) => button.textContent.trim();

/** Loads a built page, runs its scripts and gives it the passed clipboard (undefined = none). */
async function open(address, clipboard) {
  const { file } = page(address);
  const { window } = parse(readFile(file), {
    runScripts: 'outside-only',
    url: `http://localhost:8080${address}`,
  });
  Object.defineProperty(window.navigator, 'clipboard', { value: clipboard, configurable: true });
  Object.defineProperty(window, 'isSecureContext', { value: true, configurable: true });
  const loaded = new Promise((resolve) => window.addEventListener('load', resolve));
  for (const script of window.document.querySelectorAll('script')) {
    const type = (script.getAttribute('type') || '').toLowerCase();
    if (type && !['module', 'text/javascript'].includes(type)) continue;
    const src = script.getAttribute('src');
    window.eval(src ? readFile(resolveRef(file, src).target) : script.textContent);
  }
  await loaded;
  const buttons = [...window.document.querySelectorAll('button')];
  return { window, buttons };
}

function recorder() {
  const written = [];
  return { written, writeText: async (text) => { written.push(text); } };
}

test('[site-7] each command block has one button labelled "Copy"', async () => {
  for (const { address } of PAGES) {
    const expected = WITH_COMMANDS.includes(address) ? designCommands(page(address)).length : 0;
    const { window, buttons } = await open(address, recorder());
    assert.equal(window.document.querySelectorAll('pre').length, expected, `${address}: command blocks`);
    assert.deepEqual(buttons.map(label), Array(expected).fill('Copy'), address);
  }
});

test('[site-7] activating the button copies the commands of its block, LF separated, and shows "Copied"', async () => {
  for (const address of WITH_COMMANDS) {
    const expected = designCommands(page(address));
    for (const [index, commands] of expected.entries()) {
      const clipboard = recorder();
      const { buttons } = await open(address, clipboard);
      assert.equal(buttons.length, expected.length, address);
      buttons[index].click();
      await tick();
      assert.deepEqual(clipboard.written, [commands], `${address} block ${index + 1}`);
      assert.equal(label(buttons[index]), 'Copied');
    }
  }
});

async function assertSelectText(clipboard) {
  const { window, buttons } = await open('/', clipboard);
  assert.equal(buttons.length, 1);
  buttons[0].click();
  await tick();
  assert.equal(label(buttons[0]), 'Select text');
  const pre = window.document.querySelector('pre');
  assert.equal(pre.textContent.trim(), designCommands(page('/'))[0], 'commands are still there');
  assert.doesNotMatch(pre.getAttribute('style') || '', /user-select\s*:\s*none/);
}

test('[site-7] without a clipboard the label becomes "Select text"', async () => {
  await assertSelectText(undefined);
});

test('[site-7] a refusing clipboard makes the label "Select text"', async () => {
  await assertSelectText({ writeText: () => Promise.reject(new Error('denied')) });
});

test('[site-7] with several buttons only the last one used shows a changed label', async () => {
  const { buttons } = await open('/rebuild/', recorder());
  assert.equal(buttons.length, 2);
  buttons[0].click();
  await tick();
  assert.deepEqual(buttons.map(label), ['Copied', 'Copy']);
  buttons[1].click();
  await tick();
  assert.deepEqual(buttons.map(label), ['Copy', 'Copied']);
});

test('[site-7] the command blocks keep their commands selectable in the page', () => {
  for (const address of WITH_COMMANDS) {
    const blocks = [...documentOf(page(address).file).querySelectorAll('pre')];
    assert.deepEqual(blocks.map((pre) => pre.textContent.replace(/\r/g, '').trim()), designCommands(page(address)));
    assert.ok(blocks.every((pre) => textOf(pre).length > 0));
  }
});
