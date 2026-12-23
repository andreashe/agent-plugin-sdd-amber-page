# Operations

<!-- amber:layer id=operations -->

## Purpose
Hosting, containers, deployment and environments.

## Rules
| ID | Rule | Status | Since | Verify | Decision |
|---|---|---|---|---|---|
| operations-1 | The website is hosted on GitHub Pages as a project site. A GitHub Actions workflow builds and publishes it after each push to the default branch `main`, using GitHub's own Pages actions. | implemented | 0.1.0 | review | D00001 |
| operations-2 | The workflow takes the Node.js version from `.nvmrc`, installs with `npm ci`, and runs the tests and the production build before publishing. If any step fails, nothing is published and the previous version stays online. | implemented | 0.1.0 | review | D00002 |

## Current tools (replaceable)
GitHub Actions, GitHub Pages.

## Fixed requirements
Explicitly demanded by the user. A rebuild must keep these EXACTLY.

| ID | Requirement | Status | Since | Verify | Source |
|---|---|---|---|---|---|
| operations-F1 | A GitHub Actions workflow builds and deploys to GitHub Pages on every push to the default branch. | implemented | 0.1.0 | review | inbox:archive/2026-12-23/request-2026-12-23-1.md |

## Rationale
Why the rules exist: the business reason behind them. One entry per reason; an entry may cover several rules.

| Rules | Reason | Basis | Origin |
|---|---|---|---|
| operations-1, operations-F1 | Publishing happens without manual steps. | derived | D00001 |
| operations-2 | A broken change must not replace a working website. | derived | D00002 |

## Out of scope
None.

## Open points
- The repository owner has to set the Pages source to "GitHub Actions" in the repository settings.
