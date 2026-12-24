# E00005 – Fixed requirements for the Architect and Review pages and the burger menu

- Kind: feature
- Date: 2026-12-24
- Source: inbox:archive/2026-12-24/request-2026-12-24-2.md
- Areas: site
- Rules: site-F4, site-F5, site-F6, site-F7, site-F8
- Decisions: D00013, D00014
- Comparison: —
- Relates to: —

## Summary
Records the fixed requirements behind the two new pages, the added Home entries, the architect blocks, the short install label and the compact menu; E00004 holds the detailed rules of the same request.

## Business reason
Not stated.

## Requirements
| ID | Requirement | Reason | From source | Rules |
|---|---|---|---|---|
| E00005.R1 | Architect and Review become pages of their own, each reachable from the menu, with the design as template. | — (not stated) | lines 8, 10–12, 14 | site-F4 |
| E00005.R2 | The Home checklist is extended by the design's entries on compared decisions and on independent review. | — (not stated) | lines 18–21, 23 | site-F5 |
| E00005.R3 | The three project guide pages (New project, Rebuild, Existing project) carry the architect block of their design page. | — (not stated) | lines 26–28 | site-F6 |
| E00005.R4 | Installation buttons use the short label of the design on every page. | — (not stated) | line 33 | site-F7 |
| E00005.R5 | The menu collapses behind a button on narrow screens. | — (not stated) | line 35 | site-F8 |

## Readiness
1. Expected results: addresses, menu order, labels, headings and metadata texts are named; page content is given by the design files.
2. Inputs and triggers: the built pages, viewport width, activation of the menu button.
3. Errors and edges: without JavaScript all menu entries stay visible; a missing metadata value on a new page ends the build with a non-zero status (site-13).
4. Permissions and roles: none, public static pages.
5. Existing rules: site-11, site-15, site-18, design-6 and tech-5 are replaced; the other rules stay and apply to the new pages too.
6. Data and contracts: two new addresses, existing ones unchanged; no stored data, no migration.
7. Testable: behavior tests can compare the built pages with the design and check links, labels, sitemap, the button's attributes and the 1150 px style condition; appearance is checked by review.
8. Architecture triggers: none.
9. Business reason: not stated by the user.

## Derived rules
| Rule | Text when recorded |
|---|---|
| site-F4 | Two new pages, Architect and Review, each with its menu entry, following `.design/Architect.dc.html` and `.design/Review.dc.html`. |
| site-F5 | The Home block "Code changes. Intent stays." gains the items "Big decisions, compared" and "A fresh pair of eyes", taken from the design templates. |
| site-F6 | The design's architect blocks appear on their pages: "A big decision during implementation?" (New project), "Deciding the technology again?" (Rebuild), "A big change during implementation?" (Existing project). |
| site-F7 | The install button reads simply "Install" everywhere, as in the design. |
| site-F8 | On smaller pages the menu is a burger menu. |

## Assumptions
New addresses are /architect/ and /review/.
Metadata of the two new pages is newly written from their content.
The menu button appears up to 1150 px as in the design; without JavaScript the menu stays fully visible.
The name "SDD Amber", the project's logo mark and the newer Home introduction are kept although the design files show older versions.
The unresolved glow reference in the review drawing is replaced by the defined filter.
