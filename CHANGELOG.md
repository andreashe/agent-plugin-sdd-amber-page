# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.6.0] - 2026-12-29

### Added

#### Architect and Review pages, new blocks, Install label and burger menu

- A highlighted line on the Home page under "Keep the what and the why": "Autonomous, goal-driven, spec-driven development, until every requirement is met." (site-30).

### Changed

- The Home block "Code changes. Intent stays." has eight items in a new order with revised headings and texts; "Proven by tests" and "No documentation chore" are gone (site-29).
- The Integrations teaser on the Home page is longer and names Amazon Bedrock AgentCore and the ways to follow progress (site-31).
- The Home page follows the current home page design again; the header name "SDD Amber" and the introduction below the headline stay as they were (site-28, site-F9, copy-6, copy-F9).

## [0.5.0] - 2026-12-24

### Changed

- The text under "Hands-off building" on the Home page now says "Clarify requests up front. Features then build autonomously, with full audit trails and changelogs."; all other content stays as it was (site-27, copy-5, copy-F7, copy-F8; replaces site-19, copy-4, copy-F5).

## [0.4.0] - 2026-12-24

### Added

#### Architect and Review pages, new blocks, Install label and burger menu

- Two new pages, Architect and Review, with their own menu entries, metadata and sitemap entries (site-19, site-20, site-21, site-22, site-F4; replaces site-11, site-15, site-18).
- Two new items in the Home block "Code changes. Intent stays.": "Big decisions, compared" and "A fresh pair of eyes" (site-23, site-F5).
- A block pointing to the architect on New project, Rebuild and Existing project (site-24, site-F6).
- A burger menu at widths up to 1150 px, run by a small script; without JavaScript the full menu stays visible (site-26, site-F8, tech-12; replaces tech-5).

### Changed

- Buttons that lead to the installation section are labelled "Install" (site-25, site-F7).
- All eight pages follow the extended design at its break points of 1150, 900, 700 and 600 px (design-9; replaces design-6).
- The documented steps that can be run locally on Windows were tried on a fresh copy; cloning, installing Git and Node.js, macOS, Linux, the GitHub settings and the deployment were not (docs-2).

## [0.3.0] - 2026-12-24

### Changed

- The introduction on the Home page and its social media description now say "Build with current AI models. Rebuild with better ones tomorrow, on any tech stack, without losing a single business requirement."; all other content stays as it was (site-18, copy-4, copy-F5; replaces site-14, copy-3, copy-F4).

## [0.2.0] - 2026-12-23

### Added

- README covering requirements, setup, local preview, production build, maintenance, deployment and troubleshooting (docs-4).

### Changed

- The product is named "SDD Amber" in the header, page titles, social media titles, site name, structured data and preview picture; body text, commands, keywords, descriptions and addresses keep `sdd-amber` (site-14, site-15, site-16, site-17, copy-3, copy-F3, copy-F4; replaces site-1, site-2, site-8, site-9, copy-1, copy-F2).
- New logo mark with the mosquito in amber in the header, as the favicon and in the social preview picture; it replaces the drop symbol (design-7, design-F4; replaces design-5).
- Less space between the hero and the statement on the Home page at widths up to 1920 px; everything else still follows the design (design-6, design-8, design-F5; replaces design-1, design-F1).
- The production build is written to `dist/` instead of `_site/`, starting from an empty folder (tech-10, tech-11, tech-F5; replaces tech-2, tech-8).

## [0.1.0] - 2026-12-23

### Added

#### Project website as a static Eleventy site

- Six pages: Home, Skills, New project, Rebuild, Existing project and Integrations, with the content of the design and readable without JavaScript (site-1, copy-1, copy-F2).
- The same header, menu and footer on every page, with the current page marked in the menu (site-2, site-3).
- The same build works at the root of a web server and in a sub-folder, with relative internal links that all lead to an existing target (site-4, site-5, site-F1).
- Pages load files from the website itself only, with no third-party resources (site-6, site-F2).
- Copy buttons on all command blocks, with a fallback when the clipboard is unavailable (site-7).
- Title, description, keywords, canonical URL, Open Graph and X/Twitter tags and structured data on every page (site-8, site-9, site-10, site-F3).
- `sitemap.xml` and `robots.txt` (site-11).
- English alternative texts for images that carry information (site-12).
- The build stops with a clear message when a page lacks required metadata (site-13).
- Dark theme that looks and reflows like the design; the light and follow-the-system variants can be chosen in one central setting (design-1, design-2, design-F1).
- Self-hosted fonts with their licenses, including German umlauts (design-3, design-F2).
- Social preview picture and favicon made from the design (design-4, design-5, design-F3).
- Static site built with Eleventy on Node.js 24 or newer, with locked dependencies, shared layout includes and one central site URL (tech-1, tech-2, tech-3, tech-4, tech-5, tech-6, tech-7, tech-9, tech-F1, tech-F2, tech-F3, tech-F4).
- Commands for the local preview, the production build and the tests: `npm start`, `npm run build`, `npm test` (tech-8).
- GitHub Actions workflow that tests, builds and publishes the website to GitHub Pages after each push to `main` (operations-1, operations-2, operations-F1).
- README for readers without Node.js or Eleventy experience, including the limits of `robots.txt` on a project site; all added texts are in English (docs-3, docs-F1, copy-2, copy-F1).
