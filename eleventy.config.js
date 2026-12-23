'use strict';

const fs = require('node:fs');
const path = require('node:path');

const OUTPUT = '_site';

/** Relative reference from the page at `from` to the site address `to` (both start with "/"). */
function relativeUrl(to, from) {
  const [target, fragment] = to.split('#');
  const anchor = fragment ? `#${fragment}` : '';
  if (target === from && anchor) return anchor;
  const relative = path.posix.relative(from, target);
  if (!target.endsWith('/')) return relative + anchor;
  return (relative ? `${relative}/` : './') + anchor;
}

/** Ends the build when a page lacks a metadata value. */
function required(value, key, label, page) {
  if (typeof value === 'string' && value.trim()) return value;
  throw new Error(`Missing value "${key}" (${label}) in the front matter of ${page.inputPath} (page ${page.url})`);
}

function structuredData(page, site, title, description) {
  const url = site.url + page.url.slice(1);
  const webPage = {
    '@type': 'WebPage',
    name: title,
    description,
    url,
    inLanguage: site.language,
    isPartOf: { '@type': 'WebSite', name: site.name, url: site.url },
  };
  const graph = [webPage];
  if (page.url === '/') {
    graph.push({
      '@type': 'SoftwareSourceCode',
      name: site.name,
      codeRepository: site.repository,
      license: 'https://spdx.org/licenses/MIT',
    });
  }
  // "<" is escaped so that no value can end the surrounding script element.
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2).replace(/</g, '\\u003c');
}

module.exports = function configure(eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ 'src/assets': 'assets' });
  eleventyConfig.addFilter('relativeUrl', relativeUrl);
  eleventyConfig.addFilter('required', required);
  eleventyConfig.addFilter('structuredData', structuredData);

  // A production build starts from an empty folder, so that no removed file stays published.
  eleventyConfig.on('eleventy.before', ({ runMode }) => {
    if (runMode === 'build') fs.rmSync(path.join(__dirname, OUTPUT), { recursive: true, force: true });
  });

  return {
    dir: { input: 'src', includes: '_includes', data: '_data', output: OUTPUT },
    templateFormats: ['njk'],
  };
};
