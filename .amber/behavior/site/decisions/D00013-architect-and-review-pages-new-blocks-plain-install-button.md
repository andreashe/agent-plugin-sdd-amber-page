# D00013 – Architect and Review pages, new blocks, plain Install button and collapsible menu

- Status: accepted
- Date: 2026-12-24
- Version: 0.4.0
- Origin: user
- Supersedes: —
- Rules: site-19, site-20, site-21, site-23, site-24, site-25, site-26, design-9, tech-12

## Context

The design export in `.design` now has Architect and Review pages with menu entries, two more items in the Home block "Code changes. Intent stays.", architect blocks on three pages, a shorter install label and a burger menu for smaller pages. The user asked for these to be built from the design.

## Decision

- The website gets the pages `/architect/` and `/review/` and their menu entries.
- The Home block and the three pages get the new items and blocks as the design shows them.
- Buttons to the installation section read "Install".
- On smaller pages the menu is a burger menu.

## Consequences

The six-page rules, the sitemap rule, the header rule, the appearance rule and the single-script rule are replaced (site-11, site-15, site-18, design-6, tech-5).

## Alternatives considered

None; the user prescribed the change.
