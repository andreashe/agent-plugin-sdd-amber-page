# D00003 – Best-practice assumptions made while building site (2026-12-23)

- Status: accepted
- Date: 2026-12-23
- Version: 0.1.0
- Origin: ai
- Supersedes: —
- Rules: —

## Context

Where a rule left a point open, the implementing agents could not ask and took the best-practice reading below. Nothing here was asked of the user.

## Decision

- site-1 to site-13 (test tooling): the specs name no DOM library. Chosen: the tests use `jsdom`, which has to be added to `devDependencies` in `package.json`. Why: parsing the built pages and running the copy script needs a DOM; `node:test` stays the runner.
- site-1 to site-13 (test tooling): how the tests build the site. Chosen: `npm run build` in a temporary copy of the project (without `.design`), output in `_site/`; `node_modules` is linked in. Why: tech-8 and tech-2 name the command and the folder; the copy lets test files run in parallel. Test files are in `test/`, the shared helper in `tests/helpers/`.
- site-1 (comparison with the design): what counts as "the same visible text". Chosen: headings, tables, paragraphs, command blocks and the whole text in order, ignoring whitespace in the whole-text comparison; button labels are left to site-7. Why: formatting of the markup is not visible.
- site-3 ("highlighted as in the design"): Chosen: a CSS rule on `aria-current` sets the text colour and `box-shadow: inset 0 -2px 0` in `#f59a0b` (literal or through a custom property). Why: that is the design's highlight.
- site-7 ("button"): Chosen: a `<button>` element per `<pre>` command block, in the same order; no other buttons on any page. Why: the design has exactly these.
- site-8 ("its own keywords"): Chosen: keywords differ between pages. Why: "own" is read as for title and description. "All texts claim only what the page itself says" has no automated test; it needs review.
- site-9 ("shared preview picture"): Chosen: a PNG inside the site, its real size equal to the declared width and height; `og:title` and `og:description` differ per page. Why: D00002 names a shared PNG; texts are written per page.
- site-10 ("No ... other facts"): Chosen: the keys `aggregateRating`, `review`, `reviewRating`, `offers`, `price`, `author`, `creator`, `publisher`, `datePublished`, `dateModified`, `version`, `softwareVersion` must be absent; `inLanguage` is `en`; `isPartOf` names the `WebSite`. Why: these are the usual unstated facts.
- site-12: which images carry information. Chosen: as in the design (Home artwork, Integrations scene picture and progress ring); the artwork on the four other pages is decorative. Why: the design's alt texts say so.
- site-13 (where values live, what the message says): Chosen: each value, including the social media title and description, is its own literal entry in the page's front matter under `src/` (any key name); the error names the page (source file or address) and the key or the value's concept. Why: tech-9 puts the texts in front matter but names no keys.

### Assumptions made while implementing

- site-4 (self and anchor links): the form of a relative reference. Chosen: folder form (`skills/`, `../`, `./`) and a bare `#install` on Home; `index.html` is not written out. Why: the pages have folder addresses; opening the built files directly from disk is not named by any rule.
- site-6, design-3 (font source): where the font files come from. Chosen: Latin WOFF2 files and license files from the npm packages `@fontsource/inter` 5.3.2, `jetbrains-mono` 5.3.1 and `space-grotesk` 5.3.1, copied into `src/assets/fonts/`; no dependency on these packages. Faces kept: Inter 400/500/600, JetBrains Mono 400/500, Space Grotesk 700 (no element renders 500 or 600). Why: design-3 leaves unused faces out.
- design-4 (how the preview picture is made): Chosen: `tools/social-preview.html` rendered once with headless Chrome at 1200x630; the PNG is committed and not built. Why: D00002 rejects generating it during every build.
- site-7 (buttons without JavaScript): Chosen: the "Copy" buttons stay visible and do nothing without script; the commands are selectable. Why: the design shows them and site-7 gives every command block a button.
- site-10 (license value): Chosen: `https://spdx.org/licenses/MIT`. Why: schema.org expects a URL or a work for `license`.
- tech-8 (test tooling version): Chosen: `jsdom` 29. Why: 26 to 27 have a known vulnerability in a dependency, and 30 and later need Node.js 24.15, above the `>=24` of tech-7.
- docs-2 (trial on a fresh copy): not done by the implementer, who may write only inside the project. The tests build a fresh copy, but with the installed packages linked in; `git clone` and `npm ci` as described in the README are still to be tried.

### Assumptions made while writing the documentation

- docs-1 ("minimum versions"): the specs set a minimum only for Node.js (tech-7). Chosen: the README names Git 2 or newer and npm 11 or newer (the npm that comes with Node.js 24); neither is enforced by the project.
- docs-2 (trial on a fresh copy): tried by the implementer on 2026-12-23 on a plain copy in the session scratchpad without `node_modules` and `_site` (Windows, Node.js 24.15.0, npm 11.3.0): `npm ci`, `npm run build`, `npm test` (62 pass), `npm outdated`, `npm start` with page fetch, rebuild after a saved change, alternative port with 8080 occupied, adding a page and the "Missing value" message. `npm start -- --port=8081` failed; the README now names `npx eleventy --serve --port=8081`. Not tried: the installation commands, `git clone`, adding or updating packages, `Ctrl+C`, live reload in a real browser, macOS and Linux, the GitHub settings and deployment.
- docs-2 (where the trial ran): the copy and two helper scripts were written outside the project before the guard refused a further write there. The guard allows the implementer to write only the project and the inbox, so the user should decide whether this trial counts.

### Review round 1

- copy-2, site-8 (finding F1): the social description of Integrations now says what the page says about each system: the ticket system sends wishes, the chat bot brings back answers, the dashboard and the CI pipeline check the progress.
- docs-1 (finding F4): the README has a Troubleshooting entry for "running scripts is disabled on this system" and refers to it from the Windows installation part. The message was not reproduced and the policy command was not run.
- design-1 (finding F2), checked on 2026-12-23: all six pages (Home, Skills, New project, Rebuild, Existing project, Integrations) at 1440, 900, 600 and 375 px, 24 pairs, design and built site served by one local web server, rendered with headless Chrome on Windows, dark theme, scrollbars hidden, animations held at their start. Each pair was viewed side by side as a full-page screenshot; positions, sizes and main computed styles of texts and of elements with a background, border, shadow or picture were also compared and were equal in all 24, as were page heights and widths. A pixel comparison left small differences in glyph edges (at most 0.02 % of the pixels; spot-checked enlarged, not all). No deviation found, nothing changed. The design pages fetched their fonts from Google Fonts during the check. Not checked: hover and focus states, the copy button after a click, other browsers, real devices, the light theme.
- docs-2 (finding F3), tried on 2026-12-23 on a fresh copy inside the project (Windows, Node.js 24.15.0): `npm ci`, `npm run build`, `npm install --save-dev prettier` (3.10.3 added), `npm outdated` (only jsdom has a newer major version, 31.3.0), `npm update` (nothing to update), `npm run build` again (output identical to the project's `_site`); `npm start`, a saved change in `src/skills.njk` appeared in the open page in headless Chrome after about half a second without reloading by hand; `Ctrl+C` (sent as a console event to a hidden command window) ended all processes of `npm start` and freed port 8080, and Windows asked "Terminate batch job (Y/N)?", which the README now mentions. Partly open: `npm test` was not run on the fresh copy, because the implementer may not write test files and so the copy had none; after `npm update` the installed versions of the two project dependencies were unchanged.
- docs-2, open for the user: `npm test` on a fresh copy after adding or updating packages; `git clone`; the installation commands (winget, Homebrew, apt, nvm); everything on macOS and Linux; live reload in a visible browser window and `Ctrl+C` typed by hand, if the automated run above is not enough; the Troubleshooting entry about the PowerShell execution policy; the GitHub Pages setting and the first deployment (repository owner).
- The trial folder `.tmp-trial/` was deleted after the checks.

## Consequences

A reading that turns out to be wrong is changed by a note in the inbox and `/sdd-amber:resolve`.

## Alternatives considered
