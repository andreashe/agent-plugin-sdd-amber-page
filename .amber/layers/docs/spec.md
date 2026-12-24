# Docs

<!-- amber:layer id=docs -->

## Purpose
Rules for how the documentation is structured. The documentation itself lives in `docs/` and is an output.

## Rules
| ID | Rule | Status | Since | Verify | Decision |
|---|---|---|---|---|---|
| docs-1 | ~~The `README.md` in the repository root is written for someone new to Node.js and Eleventy and has these parts: Requirements (Git, Node.js with npm, minimum versions, installation on Windows, macOS and Linux, version check commands); Setup (cloning, `npm ci`); Local preview (`npm start`, local address, live reload, stopping); Production build (command, `_site/`); Maintenance (adding a page with its metadata, editing menu, header and footer, adding and updating packages); Deployment (how publishing works, required GitHub settings); Troubleshooting (at least wrong Node.js version, port already in use, broken paths).~~ | removed | — | review | D00002, D00005 |
| docs-4 | The `README.md` in the repository root is written for someone new to Node.js and Eleventy and has these parts: Requirements (Git, Node.js with npm, minimum versions, installation on Windows, macOS and Linux, version check commands); Setup (cloning, `npm ci`); Local preview (`npm start`, local address, live reload, stopping); Production build (command, `dist/`); Maintenance (adding a page with its metadata, editing menu, header and footer, adding and updating packages); Deployment (how publishing works, required GitHub settings); Troubleshooting (at least wrong Node.js version, port already in use, broken paths). | implemented | 0.2.0 | review | D00005 |
| docs-2 | The documented steps are tried on a fresh copy of the project without installed packages or build output before the work counts as finished. | implemented | 0.4.0 | review | D00002 |
| docs-3 | The README says that crawlers read `robots.txt` only at the root of a host, so on a project site the file has no effect there and the sitemap has to be submitted to search engines directly. | implemented | 0.1.0 | review | D00002 |

## Current tools (replaceable)
None chosen yet.

## Fixed requirements
Explicitly demanded by the user. A rebuild must keep these EXACTLY.

| ID | Requirement | Status | Since | Verify | Source |
|---|---|---|---|---|---|
| docs-F1 | A thorough README for readers without Node.js or Eleventy experience covering requirements, setup, local preview, production build, maintenance, deployment and troubleshooting. | implemented | 0.1.0 | review | inbox:archive/2026-12-23/request-2026-12-23-1.md |

## Rationale
Why the rules exist: the business reason behind them. One entry per reason; an entry may cover several rules.

| Rules | Reason | Basis | Origin |
|---|---|---|---|
| docs-1, docs-2, docs-F1 | A person who never used these tools must be able to run and maintain the site. | stated | D00001 |
| docs-3 | The maintainer should not rely on a file that crawlers ignore at this address. | derived | D00002 |
| docs-4 | A person who never used these tools must be able to run and maintain the site, with the output folder named as the build now names it. | derived | D00005 |

## Out of scope
None.

## Open points
None.
