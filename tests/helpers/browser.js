// A built page as a visitor gets it: with or without its scripts, at a chosen viewport width.
// jsdom has no layout and no media queries, so the small part of the CSS cascade that decides
// whether something is shown is evaluated here from the built stylesheets. Not a test file.
'use strict';

const { parse, readFile, resolveRef } = require('./site.js');

// ---- media queries --------------------------------------------------------

function feature(text, env) {
  const query = text.replace(/^\(|\)$/g, '').replace(/\s+/g, '').toLowerCase();
  const pixels = (number, unit) => Number(number) * (unit === 'em' || unit === 'rem' ? 16 : 1);
  let m = query.match(/^(min|max)-width:([\d.]+)(px|em|rem)?$/);
  if (m) return m[1] === 'min' ? env.width >= pixels(m[2], m[3]) : env.width <= pixels(m[2], m[3]);
  m = query.match(/^width(<=|>=|<|>)([\d.]+)(px|em|rem)?$/);
  if (m) {
    const limit = pixels(m[2], m[3]);
    return { '<=': env.width <= limit, '>=': env.width >= limit, '<': env.width < limit, '>': env.width > limit }[m[1]];
  }
  if (query === 'scripting:none') return !env.scripts;
  if (query === 'scripting:enabled' || query === 'scripting') return env.scripts;
  return ['hover:hover', 'pointer:fine'].includes(query);
}

function mediaMatches(list, env) {
  return list.split(',').some((part) => {
    let query = part.trim().toLowerCase().replace(/^only\s+/, '');
    const negated = /^not\b/.test(query);
    query = query.replace(/^not\s*/, '');
    const result = query.split(/\s*\band\b\s*/).filter(Boolean).every((term) => (
      term.startsWith('(') ? feature(term, env) : term === 'all' || term === 'screen'
    ));
    return negated ? !result : result;
  });
}

// ---- stylesheets ----------------------------------------------------------

function blocksOf(css) {
  const out = [];
  let depth = 0;
  let start = 0;
  let open = 0;
  for (let i = 0; i < css.length; i += 1) {
    if (css[i] === '{') {
      if (depth === 0) open = i;
      depth += 1;
    } else if (css[i] === '}') {
      depth -= 1;
      if (depth === 0) {
        out.push({ prelude: css.slice(start, open).split(';').pop().trim(), body: css.slice(open + 1, i) });
        start = i + 1;
      }
    }
  }
  return out;
}

function rulesOf(css, media = [], out = []) {
  for (const { prelude, body } of blocksOf(css)) {
    if (/^@media/i.test(prelude)) rulesOf(body, [...media, prelude.slice(6)], out);
    else if (/^@(supports|layer)/i.test(prelude)) rulesOf(body, media, out);
    else if (!prelude.startsWith('@')) out.push({ selectors: splitSelectors(prelude), declarations: declarations(body), media });
  }
  return out;
}

function splitSelectors(prelude) {
  const out = [''];
  let depth = 0;
  for (const c of prelude) {
    if (c === '(') depth += 1;
    if (c === ')') depth -= 1;
    if (c === ',' && depth === 0) out.push('');
    else out[out.length - 1] += c;
  }
  return out.map((s) => s.trim()).filter(Boolean);
}

function declarations(body) {
  const out = [];
  for (const part of body.split(';')) {
    const colon = part.indexOf(':');
    if (colon < 0) continue;
    const name = part.slice(0, colon).trim().toLowerCase();
    let value = part.slice(colon + 1).trim().toLowerCase();
    const important = /!\s*important$/.test(value);
    value = value.replace(/\s*!\s*important$/, '');
    if (name === 'flex-flow') {
      const direction = value.split(/\s+/).find((v) => /^(row|column)/.test(v)) || 'row';
      out.push({ name: 'flex-direction', value: direction, important });
    } else {
      out.push({ name, value, important });
    }
  }
  return out;
}

function specificity(selector) {
  let total = 0;
  let rest = selector.replace(/:where\([^()]*\)/g, '');
  rest = rest.replace(/:(?:not|is|has)\(([^()]*)\)/g, (_, inner) => {
    total += specificity(inner);
    return '';
  });
  const count = (pattern, weight) => {
    rest = rest.replace(pattern, () => { total += weight; return ' '; });
  };
  count(/\[[^\]]*\]/g, 100);
  count(/#[\w-]+/g, 10000);
  count(/\.[\w-]+|:[\w-]+(\([^()]*\))?/g, 100);
  count(/(^|[\s>+~])[a-z][\w-]*/gi, 1);
  return total;
}

// ---- opening a page -------------------------------------------------------

/**
 * Loads the built page `page` (an entry of PAGES).
 * scripts: false leaves the page as it is without JavaScript.
 */
async function openPage(page, { scripts = true, width = 1440, clipboard } = {}) {
  const env = { scripts, width };
  const { window } = parse(readFile(page.file), {
    url: `http://localhost:8080${page.address}`,
    ...(scripts ? { runScripts: 'outside-only' } : {}),
  });
  const { document } = window;

  const queries = [];
  if (scripts) {
    Object.defineProperty(window.navigator, 'clipboard', { value: clipboard, configurable: true });
    Object.defineProperty(window, 'isSecureContext', { value: true, configurable: true });
    Object.defineProperty(window, 'innerWidth', { get: () => env.width, configurable: true });
    window.matchMedia = (media) => {
      const listeners = new Set();
      const list = {
        media,
        get matches() { return mediaMatches(media, env); },
        onchange: null,
        addEventListener: (type, listener) => listeners.add(listener),
        removeEventListener: (type, listener) => listeners.delete(listener),
        addListener: (listener) => listeners.add(listener),
        removeListener: (listener) => listeners.delete(listener),
      };
      queries.push({ list, listeners, last: list.matches });
      return list;
    };
    const loaded = new Promise((resolve) => window.addEventListener('load', resolve));
    for (const script of document.querySelectorAll('script')) {
      const type = (script.getAttribute('type') || '').toLowerCase();
      if (type && !['module', 'text/javascript'].includes(type)) continue;
      const src = script.getAttribute('src');
      window.eval(src ? readFile(resolveRef(page.file, src).target) : script.textContent);
    }
    await loaded;
  }

  let rules;
  function styleRules() {
    if (rules) return rules;
    rules = [];
    for (const el of document.querySelectorAll('link[rel="stylesheet"], style')) {
      if (scripts && el.closest('noscript')) continue;
      const css = el.tagName === 'STYLE'
        ? el.textContent
        : readFile(resolveRef(page.file, el.getAttribute('href')).target);
      rulesOf(css.replace(/\/\*[\s\S]*?\*\//g, ''), el.getAttribute('media') ? [el.getAttribute('media')] : [], rules);
    }
    return rules;
  }

  /** The declared value of a property that wins the cascade for this element, or undefined. */
  function styleOf(el, name) {
    let best;
    const offer = (declaration, weight, order) => {
      const rank = [declaration.important ? 1 : 0, weight, order];
      const wins = !best || rank.some((v, i) => v > best.rank[i] && rank.slice(0, i).every((w, j) => w === best.rank[j]))
        || rank.every((v, i) => v === best.rank[i]);
      if (wins) best = { rank, value: declaration.value };
    };
    styleRules().forEach((rule, order) => {
      const own = rule.declarations.filter((d) => d.name === name);
      if (!own.length || !rule.media.every((m) => mediaMatches(m, env))) return;
      let weight = -1;
      for (const selector of rule.selectors) {
        if (selector.includes('::')) continue;
        let matches = false;
        try { matches = el.matches(selector); } catch { /* a selector jsdom does not know */ }
        if (matches) weight = Math.max(weight, specificity(selector));
      }
      if (weight >= 0) own.forEach((d) => offer(d, weight, order));
    });
    declarations(el.getAttribute('style') || '').filter((d) => d.name === name)
      .forEach((d) => offer(d, 1e9, 1e9));
    return best?.value;
  }

  /** Whether the element is rendered and visible at the current width. */
  function shown(el) {
    let visibility;
    for (let node = el; node && node.nodeType === 1; node = node.parentElement) {
      const display = styleOf(node, 'display');
      if (display === 'none' || (display === undefined && node.hasAttribute('hidden'))) return false;
      visibility = visibility || styleOf(node, 'visibility');
    }
    return visibility !== 'hidden';
  }

  function setWidth(next) {
    env.width = next;
    for (const query of queries) {
      const now = query.list.matches;
      if (now === query.last) continue;
      query.last = now;
      const event = { matches: now, media: query.list.media };
      query.listeners.forEach((listener) => (listener.handleEvent ? listener.handleEvent(event) : listener(event)));
      query.list.onchange?.(event);
    }
    if (scripts) window.dispatchEvent(new window.Event('resize'));
  }

  return { window, document, shown, styleOf, setWidth };
}

module.exports = { openPage };
