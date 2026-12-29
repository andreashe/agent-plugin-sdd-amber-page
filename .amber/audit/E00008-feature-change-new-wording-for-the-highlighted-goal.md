# E00008 – New wording for the highlighted goal sentence on Home

- Kind: feature-change
- Date: 2026-12-29
- Source: inbox:archive/2026-12-29/request-2026-12-29-2.md
- Areas: site, copy
- Rules: site-32, site-33, site-F10, copy-7, copy-F10, copy-F11
- Decisions: —
- Comparison: —
- Relates to: E00007

## Summary
The highlighted line below the statement on Home gets a new, literally given sentence; the rest of the page is unaffected.

## Business reason
No motive was given for the new wording. (not stated)

## Requirements
| ID | Requirement | Reason | From source | Rules |
|---|---|---|---|---|
| E00008.R1 | The centred, highlighted line on Home is exchanged for the literal sentence fixed in copy-F10, and the earlier sentence disappears. | The user asked for this exact wording; no motive was given. | lines 8, 10, 12, 14 | site-33, copy-F10 |
| E00008.R2 | Apart from this sentence, the product name in titles and the introduction wording, every page keeps matching its design page. | The design stays the source of all other content. | line 8 | site-32, site-F10, copy-7, copy-F11 |

## Readiness
Results: the highlighted paragraph on Home shows the fixed sentence letter for letter; the former sentence is gone from the built website.
Inputs and triggers: viewing Home, with or without JavaScript.
Errors and edges: static text, no new error case; it wraps on narrow screens like the former paragraph.
Permissions: public page, no roles.
Interaction: replaces site-28, site-30, site-F9, copy-6 and copy-F9; introduction, metadata and other pages are unaffected.
Data and contracts: none, no migration.
Test: the paragraph text and its centred, highlighted look can be checked in the built Home page.
Architecture triggers: none.
Business reason: not stated.

## Derived rules
| Rule | Text when recorded |
|---|---|
| site-32 | The website has exactly eight pages, at these addresses below the site base: `/` (Home), `/skills/`, `/new-project/`, `/rebuild/`, `/existing-project/`, `/architect/`, `/review/` and `/integrations/`. Each shows the same visible text, headings, tables, graphics and section order as its design page (`.design/<name>.dc.html` with the names `Main`, `Skills`, `New-project`, `Rebuild`, `Existing-project`, `Architect`, `Review`, `Integrations`), with three exceptions: the name beside the header mark reads "SDD Amber"; the introductory paragraph below the Home headline opens with the two statements of copy-F6, followed unchanged by the rest of the design sentence; and the highlighted paragraph of site-33 reads as given in copy-F10. The whole introductory paragraph, word for word, is also the Home page's social media description in both the Open Graph and the X/Twitter tags. All content is readable with JavaScript switched off. |
| site-33 | On Home, the section with the statement "Keep the what and the why" shows below the paragraph about the plain-language spec a second, separate, centred and highlighted paragraph that reads exactly as given in copy-F10. |
| site-F10 | The Home page presents the content of the home page design kept in `.design`, except where a later wish of the user words a text differently (copy-F6, copy-F10). |
| copy-7 | Wording taken over from the design pages is not edited, corrected or translated, except for the product name in titles (the header name beside the mark, page titles, social media titles and site name), which reads "SDD Amber", for the two statements about AI models in the Home introduction, which read as given in copy-F6 wherever that introduction appears, and for the highlighted goal sentence on Home, which reads as given in copy-F10. |
| copy-F10 | The highlighted paragraph below the plain-language paragraph on Home reads exactly: "Autonomous Spec-driven development that runs until your goals are met." |
| copy-F11 | English website content follows the design pages as they currently stand; the only departures are the product name in titles (copy-F3), the Home introduction wording (copy-F6) and the highlighted goal sentence (copy-F10). |

## Assumptions
The sentence is used letter for letter, keeping the capital S in "Spec-driven" and the closing period.
Place and look of the paragraph stay as before.
Only Home changes; metadata, social texts and the preview picture stay.
The design files are not edited.
