# D00007 – Best-practice assumptions made while building site (2026-12-23)

- Status: accepted
- Date: 2026-12-23
- Version: 0.2.0
- Origin: ai
- Supersedes: —
- Rules: —

## Context

Where a rule left a point open, the implementing agents could not ask and took the best-practice reading below. Nothing here was asked of the user.

## Decision

- **site-14** – Open point: how the only difference to the design is checked. Reading: the design's header name "sdd-amber" is replaced by "SDD Amber", everything else must match; `sdd-amber` in body text, commands and picture descriptions stays. Why: the rule names exactly this exception.
- **site-15** – Open point: what counts as the logo mark. Reading: a picture (image or inline drawing) inside the Home link together with the name; which drawing it is, its size and the favicon drawing are left to the review of design-7. Why: design-7 is verified by review.
- **site-16** – Open point: whether descriptions and keywords may also say "SDD Amber". Reading: they may not; they use the identifier `sdd-amber` wherever they name the product. Why: "descriptions ... keep the identifier".
- **site-17** – Open point: exact form of the structured data names and of the preview picture's alternative text. Reading: the `WebSite` and `SoftwareSourceCode` names are exactly "SDD Amber"; the alternative text contains "SDD Amber" and no "sdd-amber". Why: "named SDD Amber".
- **site-10** – Open point: the old test expected the identifier in the `SoftwareSourceCode` name. Reading: the site-10 test only requires a name; its value is checked under site-17. Why: site-17 now fixes the value.

### Assumptions made while implementing

- **design-7** – Open point: whether header mark and favicon are one file or two, and under which name. Reading: one file, `src/assets/images/amber-mosquito-mark.svg` (byte copy of `plugin-amber.svg`), used by the header and as favicon; `favicon.svg` is removed. Why: both are "the same drawing", and tech-6 asks for a name that describes the content.
- **design-8** – Open point: whether the "no minimum height" and 48 px padding also apply below 900 px. Reading: yes, at every width up to 1920 px. Why: the rule names no lower limit. The gap there goes from 136 px to 120 px.
- **design-8** – Open point: how far the artwork is shrunk. Reading: from 901 to 1920 px its box is as tall as the hero plus 30 px (it starts 70 px above the hero and ends 30 px into the statement's top padding, above the text); width stays at most 56% and 860 px. Why: a simple size that cannot reach the statement text.
- **design-8** – Open point: whether "covers no statement text" also concerns widths above 1920 px. Reading: no; spacing and artwork stay as before there. At 1921 px the artwork box still overlaps the statement text box by about 1 px, as it did before. Why: the rule says the design applies above 1920 px.

### Assumptions made while updating the documentation

- **copy-3, copy-F3** – Open point: whether the README heading is a title that names the product. Reading: yes, it now reads "Website of SDD Amber"; body text and addresses keep `sdd-amber`. Why: the product in a title reads as a proper name.
- **docs-4** – Open point: whether documentation must also live in `docs/`, as the docs layer's purpose says. Reading: the root `README.md` is the only document; no `docs/` folder is created. Why: the docs rules describe the README only.
- **docs-4** – Open point: how to explain the package commands without comments in command blocks. Reading: a table of task and command. Why: copied lines then carry nothing that npm could take as arguments (D00004).
- **docs-4** – Open point: which Node.js installer to name, as the current LTS on the download page and in winget may be newer than 24. Reading: "LTS installer, version 24 or newer". Why: the project only requires 24 or newer.
- **docs-2** – Tried on 2026-12-23 on a fresh copy in `.tmp-docs/` without test files (Windows, Node.js 24.15.0, npm 11.3.0): `npm ci`, `npm run build` (output in `dist/`, identical to the project's), `npm start` with page fetch, rebuild after a saved change, stopping the process and port 8080 freed, port 8080 occupied, `--port=8081`, adding a package, `npm outdated`, `npm update`. `npm test` was not run on the fresh copy (test files are protected); it was run in the project: 54 pass. Open for the user: `npm test` on a fresh copy, `git clone`, installation commands, macOS and Linux, live reload in a visible browser, `Ctrl+C` by hand, execution policy, adding a page, GitHub settings and deployment.
- **docs-2** (review round 1, F1) – Tried on 2026-12-23 on a second fresh copy in `.tmp-docs/` without `test/`, `tests/`, `.amber/`, `node_modules/`, `dist/`, `.git/`, `.idea/`, `.tmp-trial/` (Windows 10, Node.js 24.15.0, npm 11.3.0); the folder was deleted afterwards.
  - `npm ci` and `npm run build`: succeeded, 8 files written.
  - Add a page by the README steps (`src/my-page.njk`, menu entry, link through `relativeUrl`): build wrote `/my-page/` (9 files); menu entry marked as current, links relative, page listed in the sitemap. With `keywords` removed the build stopped with "Missing value"; restored, it succeeded.
  - `npm install --save-dev prettier`, then `npm run build`: succeeded. `npm outdated` listed jsdom (29.1.1, latest 31.3.0). `npm update`, then `npm run build`: succeeded.
  - `npm test` after these two package changes: not possible for the implementer (no test files may be written into a copy); not run. That `npm test` fails after adding a page was checked only by reading the tests (they expect exactly six pages), not by running them.
  - Share picture: headless Google Chrome, extensions disabled, no profile folder given (none appeared in the project). Trial picture 1200 x 630, same SHA-256 as the committed `social-preview.png`, which was not replaced. The README did not say how to take the screenshot; it now gives the command, and that command was run as written in Git Bash on the copy (same SHA-256 again). The macOS/Linux variant of it is untried.
  - A first attempt of the page step also wrote a backup file to `/tmp`; the sdd-amber guard denied the whole command, and it was run again without that file.
  - In the project: `npm test` 54 pass, 0 fail.
  - Open for the user: `npm test` on a fresh copy, also after `npm install --save-dev` and `npm update`; `git clone` (needs the pushed repository); installation commands; macOS and Linux; live reload in a visible browser; `Ctrl+C` by hand; execution policy command; screenshot command on macOS and Linux; GitHub settings and deployment.

## Consequences

A reading that turns out to be wrong is changed by a note in the inbox and `/sdd-amber:resolve`.

## Alternatives considered
