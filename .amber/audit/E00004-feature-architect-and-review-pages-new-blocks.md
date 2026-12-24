# E00004 – Architect and Review pages, new blocks, Install label and burger menu

- Kind: feature
- Date: 2026-12-24
- Source: inbox:archive/2026-12-24/request-2026-12-24-2.md
- Areas: site, design, tech
- Rules: site-19, site-20, site-21, site-22, site-23, site-24, site-25, site-26, design-9, tech-12
- Decisions: D00013, D00014
- Comparison: —
- Relates to: —

## Summary
The website follows the extended design with two more pages and menu entries, added Home items and architect pointers, a shorter install label and a compact menu on narrow screens.

## Business reason
Not stated.

## Requirements
| ID | Requirement | Reason | From source | Rules |
|---|---|---|---|---|
| E00004.R1 | An Architect page is published at /architect/ following its design template. | — (not stated) | lines 8, 10–11 | site-19, site-22 |
| E00004.R2 | A Review page is published at /review/ following its design template. | — (not stated) | lines 8, 10, 12 | site-19, site-22 |
| E00004.R3 | The shared menu and sitemap include both new pages. | — (not stated) | line 14 | site-20, site-21 |
| E00004.R4 | The Home checklist gains two entries on architecture comparison and on review, worded as in the design. | — (not stated) | lines 18–21, 23 | site-23 |
| E00004.R5 | New project, Rebuild and Existing project each show their design block pointing to the architect. | — (not stated) | lines 26–28 | site-24 |
| E00004.R6 | Every button leading to installation is labelled "Install". | — (not stated) | line 33 | site-25 |
| E00004.R7 | Narrow screens get a collapsible menu behind a three-line button. | — (not stated) | line 35 | site-26 |
| E00004.R8 | Appearance of the new and changed parts matches the design at all its break points. | — (not stated) | lines 8, 33, 35 | design-9 |
| E00004.R9 | The menu button is driven by a small hand-written script. | — (not stated) | line 35 | tech-12 |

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
| site-19 | The website has exactly eight pages, at these addresses below the site base: `/` (Home), `/skills/`, `/new-project/`, `/rebuild/`, `/existing-project/`, `/architect/`, `/review/` and `/integrations/`. Each shows the same visible text, headings, tables, graphics and section order as its design page (`.design/<name>.dc.html` with the names `Main`, `Skills`, `New-project`, `Rebuild`, `Existing-project`, `Architect`, `Review`, `Integrations`), with two exceptions: the name beside the header mark reads "SDD Amber", and the introductory paragraph below the Home headline opens with the two statements of copy-F6, followed unchanged by the rest of the design sentence. That whole paragraph, word for word, is also the Home page's social media description in both the Open Graph and the X/Twitter tags. All content is readable with JavaScript switched off. |
| site-20 | Every page shows the same header (logo mark and the name "SDD Amber", together linking to Home; menu in the order Home, Skills, New project, Rebuild, Existing project, Architect, Review, Integrations, GitHub) and the same footer ("MIT License", a "GitHub" link, "A plugin for Claude Code"). Both GitHub entries open `https://github.com/andreashe/agent-plugin-sdd-amber` in a new tab without giving it access to the opening page. |
| site-21 | `sitemap.xml` at the site base lists the canonical URL of all eight pages and nothing else. `robots.txt` at the site base allows all crawlers and names the absolute URL of the sitemap. |
| site-22 | The Architect page has the title "SDD Amber: Compare first, then decide", the meta description "For changes that are hard to undo, the sdd-amber architect compares variants, a separate judge scores them, and the best option is picked.", the keywords "sdd-amber, architect, architecture decision, compare variants, judge, scoring", the social media title "Compare first. Then decide." and the social media description "When things get complex, the architect steps in automatically, compares the options and picks the best solution.". The Review page has the title "SDD Amber: Build, review, repeat", the meta description "After the build, a fresh sdd-amber reviewer checks the code. If something is not right, it goes back to build, for two rounds by default.", the keywords "sdd-amber, review, code review, fresh reviewer, review loop, implement", the social media title "Build. Review. Repeat." and the social media description "After the build comes a review. If something is not right, it goes back to build.". |
| site-23 | The Home block "Code changes. Intent stays." lists eight items. The six existing ones are followed by "Big decisions, compared", whose text ends in a link "Architect →" to `/architect/`, and then "A fresh pair of eyes", whose text ends in a link "Review →" to `/review/`. Both items look like the other six and take their wording from the design page `.design/Main.dc.html`. |
| site-24 | Three pages carry one extra block after their main content and above the closing row of links, each with a heading, one sentence and a button "Meet the architect →" that leads to `/architect/`: New project (heading "A big decision during implementation?"), Rebuild (heading "Deciding the technology again?") and Existing project (heading "A big change during implementation?"). The sentences are those of the respective design page. |
| site-25 | Every button that leads to the installation section of the Home page (`#install`) is labelled exactly "Install": on Home, Architect, Review and Integrations. No page shows "Install in two commands". |
| site-26 | At viewport widths up to and including 1150 CSS px the header shows, instead of the open menu, a button with three horizontal lines and the accessible name "Menu". The menu is closed when a page is loaded. Activating the button (pointer or keyboard) shows all menu entries of site-20 stacked below one another, activating it again hides them, and its `aria-expanded` attribute says `true` or `false` accordingly. Above 1150 px the button is not shown and all entries are visible, whatever the button's last state. With JavaScript switched off the button is not shown and all entries are visible at every width. |
| design-9 | Each page looks and reflows like its design page (`.design/<name>.dc.html`) in the dark theme, including page-specific layouts and graphics (the variant comparison on Architect, the wide and narrow loop drawings on Review) and the break points at 1150 px (menu button), 900 px, 700 px (Review loop) and 600 px, except for the header mark and name (design-7) and the Home spacing (design-8). The circles of the loop drawings carry the amber glow filter defined in the same drawing (the design's reference `url(#{g})` is an unresolved placeholder). It is checked side by side with the design (served by a local web server) at widths of 1440, 1151, 1150, 900, 700, 600 and 375 px; the Home page is additionally checked at 1900 and 2560 px. |
| tech-12 | The only scripts delivered to visitors are small plain JavaScript written for this site, without a framework or library, for the copy buttons and the menu button; scripts live in `src/assets/js`. Nothing of the design tool's runtime or its component code is taken over. |

## Assumptions
New addresses are /architect/ and /review/.
Metadata of the two new pages is newly written from their content.
The menu button appears up to 1150 px as in the design; without JavaScript the menu stays fully visible.
The name "SDD Amber", the project's logo mark and the newer Home introduction are kept although the design files show older versions.
The unresolved glow reference in the review drawing is replaced by the defined filter.
