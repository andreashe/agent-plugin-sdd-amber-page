# E00006 – New text for the Hands-off building item on Home

- Kind: feature-change
- Date: 2026-12-24
- Source: inbox:archive/2026-12-24/request-2026-12-24-3.md
- Areas: site, copy
- Rules: site-27, copy-5, copy-F7, copy-F8
- Decisions: D00016, D00017
- Comparison: —
- Relates to: E00004

## Summary
The Home checklist entry on unattended building gets a new description that stresses clarifying first and the records produced along the way.

## Business reason
Not stated. (not stated)

## Requirements
| ID | Requirement | Reason | From source | Rules |
|---|---|---|---|---|
| E00006.R1 | On the Home page, the description under the item about unattended building shows the new wording held in copy-F8 instead of the design's wording. | not stated | lines 8–10 | copy-F8 |
| E00006.R2 | Home matches its design page apart from the product name, the introduction and this one item text. | The design remains the source of all other content. | line 8 | site-27 |
| E00006.R3 | The editorial rule for adopted wording permits this item text as a further exception, and the rest of the content stays untouched. | not stated | line 8 | copy-5, copy-F7 |

## Readiness
1. Expected results: the exact item text is fixed in copy-F8.
2. Inputs and triggers: the built Home page.
3. Errors and edges: static text; it is readable with JavaScript switched off like the rest of the page.
4. Permissions and roles: none, public page.
5. Existing rules: site-19, copy-4 and copy-F5 are replaced; the other rules stay.
6. Data and contracts: no stored data, addresses or metadata change; no migration.
7. Testable: a behavior test compares the item's text on the built Home page with copy-F8.
8. Architecture triggers: none.
9. Business reason: not stated by the user.

## Derived rules
| Rule | Text when recorded |
|---|---|
| site-27 | The website has exactly eight pages, at these addresses below the site base: `/` (Home), `/skills/`, `/new-project/`, `/rebuild/`, `/existing-project/`, `/architect/`, `/review/` and `/integrations/`. Each shows the same visible text, headings, tables, graphics and section order as its design page (`.design/<name>.dc.html` with the names `Main`, `Skills`, `New-project`, `Rebuild`, `Existing-project`, `Architect`, `Review`, `Integrations`), with three exceptions: the name beside the header mark reads "SDD Amber"; the introductory paragraph below the Home headline opens with the two statements of copy-F6, followed unchanged by the rest of the design sentence; and the text under the item heading "Hands-off building" in the Home block "Code changes. Intent stays." reads as given in copy-F8. The whole introductory paragraph, word for word, is also the Home page's social media description in both the Open Graph and the X/Twitter tags. All content is readable with JavaScript switched off. |
| copy-5 | Wording taken over from the design pages is not edited, corrected or translated, except for the product name in titles (the header name beside the mark, page titles, social media titles and site name), which reads "SDD Amber", for the two statements about AI models in the Home introduction, which read as given in copy-F6 wherever that introduction appears, and for the text of the Home item "Hands-off building", which reads as given in copy-F8. |
| copy-F7 | The existing English website content is kept as it is, apart from the product name in titles (copy-F3), the Home introduction wording (copy-F6) and the text of the Home item "Hands-off building" (copy-F8). |
| copy-F8 | The text under the Home item heading "Hands-off building" reads exactly: "Clarify requests up front. Features then build autonomously, with full audit trails and changelogs." |

## Assumptions
The main page is the Home page.
Only the description under the item about unattended building changes; its heading, the other items, metadata and design files stay.
