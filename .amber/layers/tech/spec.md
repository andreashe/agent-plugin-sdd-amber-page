# Tech

<!-- amber:layer id=tech -->

## Purpose
Language, frameworks, database and architecture style, with the reasons for them (classic architecture decisions).

## Rules
| ID | Rule | Status | Since | Verify | Decision |
|---|---|---|---|---|---|
| tech-1 | The website is a static site generated with Eleventy on Node.js; no Ruby and no server-side code. | implemented | 0.1.0 | review | D00001 |
| tech-2 | ~~Sources live in `src/`: pages, shared includes in `src/_includes`, shared data in `src/_data`, and `src/assets/` with `css`, `fonts`, `images` and `js`. The build writes to `_site/`, which is not committed. The build reads nothing from `.design`, and `.design` itself is never modified (assets are copied out of it).~~ | removed | 0.1.0 | review | D00002, D00005 |
| tech-3 | One base layout includes a head include (all metadata), a header include and a footer include; every page uses it and contains no copy of header, menu or footer. The current menu entry is derived from the page's address, not set by hand in the markup. | implemented | 0.1.0 | review | D00002 |
| tech-4 | Styles are plain CSS files. Declarations shared by pages exist once; page-specific ones stay limited to their page so that no other page changes. Removing duplication must not alter appearance. No CSS framework or preprocessor. | implemented | 0.1.0 | review | D00002 |
| tech-5 | ~~The only script delivered to visitors is a small plain JavaScript file for the copy buttons.~~ | removed | 0.1.0 | review | D00002, D00013 |
| tech-12 | The only scripts delivered to visitors are small plain JavaScript written for this site, without a framework or library, for the copy buttons and the menu button; scripts live in `src/assets/js`. Nothing of the design tool's runtime or its component code is taken over. | implemented | 0.4.0 | review | D00013, D00014 |
| tech-6 | Asset file names describe content or use, in lowercase with hyphens; the two amber artworks are named for the mechanical mosquito in amber and the theme each is made for. Every reference uses the new name. | implemented | 0.1.0 | review | D00002 |
| tech-7 | Node.js 24 or newer: `engines` requires `>=24` and `.nvmrc` contains `24`. All dependencies are declared in `package.json` and locked in `package-lock.json`. Text files are UTF-8 with LF line endings; the npm scripts run unchanged on Windows, macOS and Linux. | implemented | 0.1.0 | review | D00002 |
| tech-8 | ~~`npm start` serves the site at `http://localhost:8080/` with live reload until Ctrl+C; `npm run build` writes the production site to `_site/`; `npm test` builds and runs the tests in `test/` with Node's built-in test runner. A failed build or test ends with a non-zero status.~~ | removed | 0.1.0 | review | D00002, D00005 |
| tech-9 | The site URL is defined once, in the shared data folder, with the value `https://andreashe.github.io/agent-plugin-sdd-amber-page/`; all absolute URLs are built from it. Each page keeps its title, description, keywords and social media texts in its front matter. | implemented | 0.1.0 | review | D00002 |
| tech-10 | Sources live in `src/`: pages, shared includes in `src/_includes`, shared data in `src/_data`, and `src/assets/` with `css`, `fonts`, `images` and `js`. The build writes to `dist/`, which is not committed; no script, test, ignore list or publishing step still uses `_site/`, and the publishing workflow uploads `dist/`. The build reads nothing from `.design`, and `.design` itself is never modified (assets are copied out of it). | implemented | 0.2.0 | review | D00005 |
| tech-11 | `npm start` serves the site at `http://localhost:8080/` with live reload until Ctrl+C; `npm run build` writes the production site to `dist/`, starting from an empty folder; `npm test` builds and runs the tests in `test/` with Node's built-in test runner. A failed build or test ends with a non-zero status. | implemented | 0.2.0 | review | D00005 |

## Current tools (replaceable)
Eleventy 3 (current stable), Node.js 24 LTS, npm, `node:test`.

## Fixed requirements
Explicitly demanded by the user. A rebuild must keep these EXACTLY.

| ID | Requirement | Status | Since | Verify | Source |
|---|---|---|---|---|---|
| tech-F1 | Eleventy on Node.js, without Ruby. | implemented | 0.1.0 | review | inbox:archive/2026-12-23/request-2026-12-23-1.md |
| tech-F2 | `package.json` with all dependencies, a committed `package-lock.json`, the Node.js version in `engines` and `.nvmrc`, and the scripts `npm start` and `npm run build`; installation with `npm ci`. | implemented | 0.1.0 | review | inbox:archive/2026-12-23/request-2026-12-23-1.md |
| tech-F3 | `.design` stays unchanged as a reference; the built site depends on no file inside it. | implemented | 0.1.0 | review | inbox:archive/2026-12-23/request-2026-12-23-1.md |
| tech-F4 | Header with menu and footer are reusable includes used by a shared base layout; metadata comes from a shared head include with per-page values in front matter and one central site URL. | implemented | 0.1.0 | review | inbox:archive/2026-12-23/request-2026-12-23-1.md |
| tech-F5 | The build output folder is `dist` instead of `_site`. | implemented | 0.2.0 | review | inbox:archive/2026-12-23/request-2026-12-23-2.md |

## Rationale
Why the rules exist: the business reason behind them. One entry per reason; an entry may cover several rules.

| Rules | Reason | Basis | Origin |
|---|---|---|---|
| tech-1, tech-F1 | The user chose this generator and excluded Ruby. | stated | D00001 |
| tech-2, tech-F3 | The design export stays available for comparison and can never break the published site. | stated | D00001 |
| tech-3, tech-4, tech-9, tech-F4 | Each thing is changed in one place, so pages stay consistent during maintenance. | derived | D00001 |
| tech-5, tech-6 | A small, readable code base is easier to maintain than the design tool's runtime and generated file names. | derived | D00002 |
| tech-7, tech-8, tech-F2 | Anyone, including a newcomer, gets the same reproducible build with a few commands. | derived | D00001 |
| tech-10, tech-11, tech-F5 | The user wants the output folder to be called `dist`. | not stated | D00005 |
| tech-12 | The menu button needs a little script; keeping it small and hand-written preserves a readable code base. | derived | D00014 |

## Out of scope
None.

## Open points
None.
