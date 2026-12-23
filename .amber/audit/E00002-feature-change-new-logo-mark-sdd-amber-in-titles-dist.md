# E00002 – New logo mark, SDD Amber in titles, dist folder and tighter Home spacing

- Kind: feature-change
- Date: 2026-12-23
- Source: inbox:archive/2026-12-23/request-2026-12-23-2.md
- Areas: site, design, copy, tech, docs
- Rules: site-14, site-15, site-16, site-17, design-6, design-7, design-8, design-F4, design-F5, copy-3, copy-F3, copy-F4, tech-10, tech-11, tech-F5, docs-4
- Decisions: D00005, D00006
- Comparison: —
- Relates to: E00001

## Summary
Give the website its own logo mark and favicon, present the product name as a proper name in titles, rename the build output folder and close the large gap under the Home hero on screens up to full HD width.

## Business reason
Branding and layout should fit the project after the first release. (derived)

## Requirements
| ID | Requirement | Reason | From source | Rules |
|---|---|---|---|---|
| E00002.R1 | The header and site identity use the supplied drawing as logo mark in place of the drop. | The project has its own mark. | line 8 | design-7, design-F4, design-F5, design-6 |
| E00002.R2 | A favicon derived from that drawing takes the place of the current one. | Browser tabs show the same mark. | line 9 | design-7, design-F4 |
| E00002.R3 | Wherever a title names the product, it is written SDD Amber. | Reads as a proper name. | line 11 | site-14, site-15, site-16, site-17, copy-3, copy-F3, copy-F4 |
| E00002.R4 | Build output goes to dist, replacing the former folder everywhere. | The user's chosen folder name. | line 13 | tech-10, tech-11, tech-F5, docs-4 |
| E00002.R5 | Up to 1920 px the Home statement has a smaller top padding. | The gap is too large on such screens. | line 15 | design-8 |
| E00002.R6 | On those screens the hero takes no more height than needed, so the statement follows closely. | A tall hero widens the gap. | line 16 | design-8 |

## Readiness
Concrete results: name, mark size, folder name, breakpoint 1920 px, padding 48 px and maximum gap 140 px are fixed.
Inputs and triggers: page views at the named widths and the build command.
Errors and edges: build failure behaviour is unchanged; the output folder starts empty; widths above 1920 px stay as designed.
Permissions: unchanged, public site without roles.
Interaction with existing rules: twelve rules or requirements are replaced, see D00005; README findings in D00004 stay open.
Data and contracts: no stored data; page addresses and the favicon path need no migration.
Testability: name and metadata rules are checked on the build output; mark, spacing and folder setup by review.
Architecture: no trigger.
Business reason: recorded in the rationale sections; none was given for the folder name.

## Derived rules
| Rule | Text when recorded |
|---|---|
| site-14 | The website has exactly six pages, at these addresses below the site base: `/` (Home), `/skills/`, `/new-project/`, `/rebuild/`, `/existing-project/` and `/integrations/`. Each shows the same visible text, headings, tables and section order as its design page (`Main`, `Skills`, `New-project`, `Rebuild`, `Existing-project`, `Integrations`), except that the name beside the header mark reads "SDD Amber". All content is readable with JavaScript switched off. |
| site-15 | Every page shows the same header (logo mark and the name "SDD Amber", together linking to Home; menu in the order Home, Skills, New project, Rebuild, Existing project, Integrations, GitHub) and the same footer ("MIT License", a "GitHub" link, "A plugin for Claude Code"). Both GitHub entries open `https://github.com/andreashe/agent-plugin-sdd-amber` in a new tab without giving it access to the opening page. |
| site-16 | Every page has: language `en`, a responsive viewport declaration, the favicon, its own title (unique, at most 60 characters, containing "SDD Amber"), its own meta description (unique, 70 to 160 characters), its own keywords, and a canonical URL equal to the site URL followed by the page address. No page title or social media title contains "sdd-amber" in any letter case; where a title names the product it says "SDD Amber". Body text, commands, keywords, descriptions and addresses keep the identifier `sdd-amber`. All texts claim only what the page itself says. |
| site-17 | Every page carries Open Graph tags (type `website`, site name `SDD Amber`, locale `en_US`, title, description, URL equal to the canonical URL, image, image width, height and alternative text) and X/Twitter tags (card `summary_large_image`, title, description, image, image alternative text). Title and description are written per page; the image is the shared preview picture, given as an absolute URL. The product is also named "SDD Amber" in the `WebSite` and `SoftwareSourceCode` names of the structured data and in the alternative text of the preview picture. |
| design-6 | Each page looks and reflows like its design page in the dark theme, including page-specific layouts and the break points at 900 px and 600 px, except for the header mark and name (design-7) and the Home spacing (design-8). It is checked side by side with the design (served by a local web server) at widths of 1440, 900, 600 and 375 px; the Home page is additionally checked at 1900 and 2560 px. |
| design-7 | The logo mark is the supplied drawing `plugin-amber.svg` (an amber shape with a dark mosquito), handed over at `.amber/inbox/plugin-amber.svg`, copied into the website's image assets with its drawing unchanged. In the header it replaces the drop symbol, shown 36 by 36 px to the left of the name, as a decorative picture (the name carries the information). The favicon is an SVG of the same drawing and replaces the previous favicon file. The social preview picture is made again with this mark and the name "SDD Amber". The drop symbol appears nowhere in the published site. |
| design-8 | Home page at viewport widths up to and including 1920 CSS px: the statement section (the large "Keep the what and the why" block) has a top padding of 48 px, and the hero section above it has no minimum height beyond what its content needs. The vertical distance from the lower edge of the hero buttons to the top of the first statement line is at most 140 px. The hero artwork stays complete and covers no statement text; it may be shown smaller to achieve this. Above 1920 px the spacing stays as in the design. |
| design-F4 | The supplied file `plugin-amber.svg` replaces the drop symbol at the start of the header, and a favicon made from it replaces the existing one. |
| design-F5 | The design in `.design` is authoritative for look, layout and responsive behaviour, except where a later wish of the user changes it (design-F4, the product name "SDD Amber" in titles, and the Home spacing on smaller screens). |
| copy-3 | Wording taken over from the design pages is not edited, corrected or translated, except that the product name in titles (the header name beside the mark, page titles, social media titles and site name) reads "SDD Amber". |
| copy-F3 | Titles call the product "SDD Amber", not "sdd-amber". |
| copy-F4 | The existing English website content is kept as it is, apart from the product name in titles (copy-F3). |
| tech-10 | Sources live in `src/`: pages, shared includes in `src/_includes`, shared data in `src/_data`, and `src/assets/` with `css`, `fonts`, `images` and `js`. The build writes to `dist/`, which is not committed; no script, test, ignore list or publishing step still uses `_site/`, and the publishing workflow uploads `dist/`. The build reads nothing from `.design`, and `.design` itself is never modified (assets are copied out of it). |
| tech-11 | `npm start` serves the site at `http://localhost:8080/` with live reload until Ctrl+C; `npm run build` writes the production site to `dist/`, starting from an empty folder; `npm test` builds and runs the tests in `test/` with Node's built-in test runner. A failed build or test ends with a non-zero status. |
| tech-F5 | The build output folder is `dist` instead of `_site`. |
| docs-4 | The `README.md` in the repository root is written for someone new to Node.js and Eleventy and has these parts: Requirements (Git, Node.js with npm, minimum versions, installation on Windows, macOS and Linux, version check commands); Setup (cloning, `npm ci`); Local preview (`npm start`, local address, live reload, stopping); Production build (command, `dist/`); Maintenance (adding a page with its metadata, editing menu, header and footer, adding and updating packages); Deployment (how publishing works, required GitHub settings); Troubleshooting (at least wrong Node.js version, port already in use, broken paths). |

## Assumptions
"Title" includes header name, tab and social titles, site name and preview picture; identifiers elsewhere stay.
Mark shown 36 by 36 px; SVG favicon only; preview picture made again.
"Smaller pages" means viewport widths up to 1920 px.
