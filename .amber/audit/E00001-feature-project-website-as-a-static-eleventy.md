# E00001 – Project website as a static Eleventy site

- Kind: feature
- Date: 2026-12-23
- Source: inbox:archive/2026-12-23/request-2026-12-23-1.md
- Areas: site, design, tech, copy, operations, docs
- Rules: site-1, site-2, site-3, site-4, site-5, site-6, site-7, site-8, site-9, site-10, site-11, site-12, site-13, site-F1, site-F2, site-F3, design-1, design-2, design-3, design-4, design-5, design-F1, design-F2, design-F3, tech-1, tech-2, tech-3, tech-4, tech-5, tech-6, tech-7, tech-8, tech-9, tech-F1, tech-F2, tech-F3, tech-F4, copy-1, copy-2, copy-F1, copy-F2, operations-1, operations-2, operations-F1, docs-1, docs-2, docs-3, docs-F1
- Decisions: D00001, D00002
- Comparison: —
- Relates to: —

## Summary
Turn the finished design into a self-contained, maintainable static website with shared layout, search and social metadata, automated publishing and a beginner-friendly guide.

## Business reason
Prospective users of the plugin need a public website that matches the design and is easy to maintain. (derived)

## Requirements
| ID | Requirement | Reason | From source | Rules |
|---|---|---|---|---|
| E00001.R1 | An Eleventy generator running on Node.js produces the site; Ruby plays no part. | Chosen technology. | line 8 | tech-1, tech-F1 |
| E00001.R2 | GitHub Pages hosts the result, published by an Actions workflow whenever the default branch receives a push. | Publishing without manual work. | lines 8, 29 | operations-1, operations-2, operations-F1 |
| E00001.R3 | The design export is a read-only reference; assets are copied out and the published output never depends on that folder. | Keep the original comparable. | lines 10, 15, 19 | tech-2, tech-F3 |
| E00001.R4 | Locating the design folder needs no question because it exists. | Settled in this round. | line 10 | — (out of scope) |
| E00001.R5 | All newly produced material is in English; existing page wording is not altered. | English-speaking audience. | line 12 | copy-1, copy-2, copy-F1, copy-F2 |
| E00001.R6 | Pages reproduce the appearance and reflow of the design, which decides in case of doubt. | The design is finished. | line 16 | design-1, design-2, design-F1 |
| E00001.R7 | Six pages at fixed addresses present the design content. | Every design page must be reachable. | lines 16, 19 | site-1 |
| E00001.R8 | Header, menu and footer each have a single definition, included through one base layout. | Consistency during maintenance. | line 17 | tech-3, tech-F4 |
| E00001.R9 | Visitors find identical header and footer everywhere, and the menu shows which page is open. | Orientation. | lines 17–18 | site-2, site-3 |
| E00001.R10 | Reporting differences between the page headers or footers is a task for the final report; the design pages show none. | Not a property of the software. | line 18 | — (out of scope) |
| E00001.R11 | Stylesheets and assets get an orderly place with shared styles written once and no visual change. | Maintainability. | line 19 | tech-4, tech-5 |
| E00001.R12 | Internal references work both on a local server and below the repository path, and all of them resolve. | Broken paths make the site unusable. | line 20 | site-4, site-5, site-F1 |
| E00001.R13 | Viewing a page contacts only the site itself, while outbound hyperlinks remain. | No outside providers. | line 21 | site-6, site-F2 |
| E00001.R14 | The copy buttons of the design keep working without the design runtime. | Behaviour present in the design. | line 16 | site-7 |
| E00001.R15 | Fonts ship with the site as licensed WOFF2 files limited to what is used, including umlauts; anything that cannot be self-hosted is reported. | Typography without third parties. | line 21 | design-3, design-F2 |
| E00001.R16 | Meaningless asset names become descriptive ones after looking at each picture. | Readable code base. | line 22 | tech-6 |
| E00001.R17 | Each page offers its own search metadata, language, viewport, canonical address and favicon. | Accurate search results. | lines 23–24, 28 | site-8, site-F3, site-13, design-5 |
| E00001.R18 | Shared links show social cards with per-page texts and a preview picture built from the design. | Recognisable sharing. | lines 25, 28 | site-9, design-4, design-F3 |
| E00001.R19 | Structured data, a sitemap and a robots file describe the site without invented facts. | Search engines find all pages. | lines 26, 28 | site-10, site-11, docs-3 |
| E00001.R20 | Informative pictures are described in words for people who cannot see them. | Accessibility. | line 27 | site-12 |
| E00001.R21 | Page metadata lives in front matter and the site address is defined centrally for absolute links. | Change once. | line 28 | tech-9, tech-F4 |
| E00001.R22 | A README for newcomers explains installing, previewing, building, maintaining, publishing and fixing problems, and its steps are tried out. | Usable without prior knowledge. | lines 30–37, 40 | docs-1, docs-2, docs-F1 |
| E00001.R23 | Dependencies and the Node.js version are declared and locked, with standard start and build scripts. | Reproducible builds. | line 38 | tech-7, tech-8, tech-F2 |
| E00001.R24 | Final comparison, checks and the closing report with titles, descriptions, unverified points and settings belong to the implementation run. | Process steps, not software behaviour. | line 40 | — (out of scope) |

## Readiness
Concrete results: addresses, menu order, limits for titles and descriptions, image size and font faces are named.
Inputs and triggers: page views, the copy button, build commands and pushes to main are named.
Errors and edges: clipboard failure, missing metadata, failed build or deployment are defined.
Permissions: public site without roles; only the repository owner changes Pages settings.
Interaction with existing rules: the blueprint had none before.
Data and contracts: no stored data; the public addresses are new, so no migration.
Testability: behavior rules can be checked against the build output; appearance and documentation are checked by review.
Architecture: the generator and hosting were prescribed by the user, so no comparison is needed.
Business reason: recorded in the rationale sections.

## Derived rules
| Rule | Text when recorded |
|---|---|
| site-1 | The website has exactly six pages, at these addresses below the site base: `/` (Home), `/skills/`, `/new-project/`, `/rebuild/`, `/existing-project/` and `/integrations/`. Each shows the same visible text, headings, tables and section order as its design page (`Main`, `Skills`, `New-project`, `Rebuild`, `Existing-project`, `Integrations`). All content is readable with JavaScript switched off. |
| site-2 | Every page shows the same header (logo and name "sdd-amber" linking to Home; menu in the order Home, Skills, New project, Rebuild, Existing project, Integrations, GitHub) and the same footer ("MIT License", a "GitHub" link, "A plugin for Claude Code"). Both GitHub entries open `https://github.com/andreashe/agent-plugin-sdd-amber` in a new tab without giving it access to the opening page. |
| site-3 | In the menu, exactly the entry of the page being viewed is marked as the current page (`aria-current="page"`) and highlighted as in the design. The GitHub entry is never marked. |
| site-4 | One and the same build works when served from the root of a web server and from a sub-folder such as `/agent-plugin-sdd-amber-page/`: every internal link and asset reference is relative to the file that contains it. Only values that must be absolute (canonical URL, Open Graph and card URLs, structured data, sitemap, robots file) use the full site URL. |
| site-5 | Every internal link, in-page anchor (such as `#install`) and asset reference in the built website leads to an existing target; letter case matches the file name exactly. |
| site-6 | Showing any page requests files from the website's own origin only. No page or stylesheet refers to an outside host for a font, style, script, icon or image, and there are no preconnect or prefetch hints to one. Ordinary links a visitor clicks may lead to other sites. No file of the design tool's runtime is delivered. |
| site-7 | Each command block has a button labelled "Copy". Activating it puts the commands of that block (including its comment lines, lines separated by LF, as given in the design page) on the clipboard and changes its label to "Copied". If the clipboard is unavailable or refuses, the label becomes "Select text" and the commands stay selectable. On a page with several buttons only the last one used shows a changed label. |
| site-8 | Every page has: language `en`, a responsive viewport declaration, the favicon, its own title (unique, at most 60 characters, containing "sdd-amber"), its own meta description (unique, 70 to 160 characters), its own keywords, and a canonical URL equal to the site URL followed by the page address. All texts claim only what the page itself says. |
| site-9 | Every page carries Open Graph tags (type `website`, site name `sdd-amber`, locale `en_US`, title, description, URL equal to the canonical URL, image, image width, height and alternative text) and X/Twitter tags (card `summary_large_image`, title, description, image, image alternative text). Title and description are written per page; the image is the shared preview picture, given as an absolute URL. |
| site-10 | Every page carries valid JSON-LD (schema.org): a `WebPage` with its name, description, URL, language and the `WebSite` it belongs to. The Home page additionally describes the plugin as `SoftwareSourceCode` with name, repository URL and MIT license. No ratings, prices, authors or other facts the pages do not state. |
| site-11 | `sitemap.xml` at the site base lists the canonical URL of all six pages and nothing else. `robots.txt` at the site base allows all crawlers and names the absolute URL of the sitemap. |
| site-12 | Images that carry information have an English alternative text describing what they show; purely decorative images have an empty one. |
| site-13 | If a page lacks its title, description, keywords or social media title or description, the build ends with a non-zero status and a message naming the page and the missing value. |
| site-F1 | Links and asset paths work both on a local machine and under the GitHub Pages project path `/<repository-name>/`. |
| site-F2 | No third-party resource is loaded by the built website: no Google Fonts link, `@import`, preconnect hint, CDN script, stylesheet, icon or image. Clickable links to other websites are allowed. |
| site-F3 | Each page has title, meta description, meta keywords, canonical URL, language, viewport, favicon, Open Graph tags, X/Twitter card tags and JSON-LD; the site has `sitemap.xml` and `robots.txt`. |
| design-1 | Each page looks and reflows like its design page in the dark theme, including page-specific layouts and the break points at 900 px and 600 px. It is checked side by side with the design (served by a local web server) at widths of 1440, 900, 600 and 375 px. |
| design-2 | The website is published in the dark theme. The light and follow-the-system variants of the design (including the light artwork) are kept and can be chosen in one central setting; visitors get no switch. |
| design-3 | Fonts are served by the website itself: Inter (400, 500, 600), JetBrains Mono (400, 500) and Space Grotesk (500, 600, 700), upright, Latin character set including ä, ö, ü, Ä, Ö, Ü and ß. A face of this list that no element renders is left out. Characters outside the set (for example the right arrow) fall back to system fonts as in the design; no italic files are added. Text stays visible while fonts load. Each font family has its license file next to it. |
| design-4 | The social preview picture is a PNG of exactly 1200 by 630 pixels, below 1 MB, composed only of design elements: dark background, amber artwork with the mechanical mosquito, logo mark with the name, and the Home headline. It is stored in the repository as a finished file. |
| design-5 | The favicon is an SVG of the amber drop mark shown in the header logo. |
| design-F1 | The design in `.design` is authoritative: look, layout and responsive behaviour stay as they are. |
| design-F2 | Fonts are stored in the repository as WOFF2 with license files and declared with local `@font-face` rules, limited to the weights, styles and character sets in use, German umlauts included. A resource that cannot be downloaded or may not be self-hosted is reported to the user, never linked externally or silently replaced. |
| design-F3 | A social preview image made from the existing design, ideally 1200×630. |
| tech-1 | The website is a static site generated with Eleventy on Node.js; no Ruby and no server-side code. |
| tech-2 | Sources live in `src/`: pages, shared includes in `src/_includes`, shared data in `src/_data`, and `src/assets/` with `css`, `fonts`, `images` and `js`. The build writes to `_site/`, which is not committed. The build reads nothing from `.design`, and `.design` itself is never modified (assets are copied out of it). |
| tech-3 | One base layout includes a head include (all metadata), a header include and a footer include; every page uses it and contains no copy of header, menu or footer. The current menu entry is derived from the page's address, not set by hand in the markup. |
| tech-4 | Styles are plain CSS files. Declarations shared by pages exist once; page-specific ones stay limited to their page so that no other page changes. Removing duplication must not alter appearance. No CSS framework or preprocessor. |
| tech-5 | The only script delivered to visitors is a small plain JavaScript file for the copy buttons. |
| tech-6 | Asset file names describe content or use, in lowercase with hyphens; the two amber artworks are named for the mechanical mosquito in amber and the theme each is made for. Every reference uses the new name. |
| tech-7 | Node.js 24 or newer: `engines` requires `>=24` and `.nvmrc` contains `24`. All dependencies are declared in `package.json` and locked in `package-lock.json`. Text files are UTF-8 with LF line endings; the npm scripts run unchanged on Windows, macOS and Linux. |
| tech-8 | `npm start` serves the site at `http://localhost:8080/` with live reload until Ctrl+C; `npm run build` writes the production site to `_site/`; `npm test` builds and runs the tests in `test/` with Node's built-in test runner. A failed build or test ends with a non-zero status. |
| tech-9 | The site URL is defined once, in the shared data folder, with the value `https://andreashe.github.io/agent-plugin-sdd-amber-page/`; all absolute URLs are built from it. Each page keeps its title, description, keywords and social media texts in its front matter. |
| tech-F1 | Eleventy on Node.js, without Ruby. |
| tech-F2 | `package.json` with all dependencies, a committed `package-lock.json`, the Node.js version in `engines` and `.nvmrc`, and the scripts `npm start` and `npm run build`; installation with `npm ci`. |
| tech-F3 | `.design` stays unchanged as a reference; the built site depends on no file inside it. |
| tech-F4 | Header with menu and footer are reusable includes used by a shared base layout; metadata comes from a shared head include with per-page values in front matter and one central site URL. |
| copy-1 | Wording taken over from the design pages is not edited, corrected or translated. |
| copy-2 | Newly written texts (metadata, alternative texts, documentation, comments, error messages, workflow step names, commit messages) are in English and state nothing about the product that the pages do not say. |
| copy-F1 | Everything added is written in English, including README, metadata, alt texts, code comments, commit messages and workflow step names. |
| copy-F2 | The existing English website content is kept as it is. |
| operations-1 | The website is hosted on GitHub Pages as a project site. A GitHub Actions workflow builds and publishes it after each push to the default branch `main`, using GitHub's own Pages actions. |
| operations-2 | The workflow takes the Node.js version from `.nvmrc`, installs with `npm ci`, and runs the tests and the production build before publishing. If any step fails, nothing is published and the previous version stays online. |
| operations-F1 | A GitHub Actions workflow builds and deploys to GitHub Pages on every push to the default branch. |
| docs-1 | The `README.md` in the repository root is written for someone new to Node.js and Eleventy and has these parts: Requirements (Git, Node.js with npm, minimum versions, installation on Windows, macOS and Linux, version check commands); Setup (cloning, `npm ci`); Local preview (`npm start`, local address, live reload, stopping); Production build (command, `_site/`); Maintenance (adding a page with its metadata, editing menu, header and footer, adding and updating packages); Deployment (how publishing works, required GitHub settings); Troubleshooting (at least wrong Node.js version, port already in use, broken paths). |
| docs-2 | The documented steps are tried on a fresh copy of the project without installed packages or build output before the work counts as finished. |
| docs-3 | The README says that crawlers read `robots.txt` only at the root of a host, so on a project site the file has no effect there and the sitemap has to be submitted to search engines directly. |
| docs-F1 | A thorough README for readers without Node.js or Eleventy experience covering requirements, setup, local preview, production build, maintenance, deployment and troubleshooting. |

## Assumptions
Relative internal references give one build for local preview and project path.
Dark theme is published; other variants stay selectable centrally.
Node.js 24 minimum, Eleventy 3, node:test, port 8080.
Site address derived from the repository remote; default branch main.
Folder-style page addresses; one shared preview picture; SVG favicon.
