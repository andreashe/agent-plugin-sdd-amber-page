# E00003 – New AI model wording in the Home introduction

- Kind: feature-change
- Date: 2026-12-24
- Source: inbox:archive/2026-12-24/request-2026-12-24-1.md
- Areas: site, copy
- Rules: site-18, copy-4, copy-F5, copy-F6
- Decisions: D00009, D00010
- Comparison: —
- Relates to: E00001

## Summary
The Home introduction words its two statements about AI models differently, on the page and in the sharing preview.

## Business reason
The user asked for this rewording and gave no motive. (not stated)

## Requirements
| ID | Requirement | Reason | From source | Rules |
|---|---|---|---|---|
| E00003.R1 | The opening statement of the Home introduction is reworded to "Build with current AI models." | not stated | line 8 | copy-F6 |
| E00003.R2 | The statement that follows it now starts with "Rebuild with better ones tomorrow" and keeps the remainder of its sentence. | not stated | line 10 | copy-F6 |
| E00003.R3 | Home shows the new paragraph on the page and in its Open Graph and X/Twitter descriptions; other design content stays. | The preview shown for a shared link repeats the introduction. | lines 8, 10 | site-18, copy-4, copy-F5 |

## Readiness
1. Expected results: both new statements are given literally.
2. Inputs and triggers: the built Home page; visible paragraph and the two social media descriptions.
3. Errors and edges: the existing build check for a missing social media description (site-13) still applies.
4. Permissions and roles: none, public static page.
5. Existing rules: site-14, copy-3 and copy-F4 are replaced; all other rules stay.
6. Data and contracts: no stored data; no migration.
7. Testable: a test can compare the built Home page text and meta tags with the rule text.
8. Architecture triggers: none.
9. Business reason: not stated by the user.

## Derived rules
| Rule | Text when recorded |
|---|---|
| site-18 | The website has exactly six pages, at these addresses below the site base: `/` (Home), `/skills/`, `/new-project/`, `/rebuild/`, `/existing-project/` and `/integrations/`. Each shows the same visible text, headings, tables and section order as its design page (`Main`, `Skills`, `New-project`, `Rebuild`, `Existing-project`, `Integrations`), with two exceptions: the name beside the header mark reads "SDD Amber", and the introductory paragraph below the Home headline opens with the two statements of copy-F6, followed unchanged by the rest of the design sentence. That whole paragraph, word for word, is also the Home page's social media description in both the Open Graph and the X/Twitter tags. All content is readable with JavaScript switched off. |
| copy-4 | Wording taken over from the design pages is not edited, corrected or translated, except for the product name in titles (the header name beside the mark, page titles, social media titles and site name), which reads "SDD Amber", and for the two statements about AI models in the Home introduction, which read as given in copy-F6 wherever that introduction appears. |
| copy-F5 | The existing English website content is kept as it is, apart from the product name in titles (copy-F3) and the Home introduction wording (copy-F6). |
| copy-F6 | In the Home introduction, the first statement reads "Build with current AI models." and the second begins "Rebuild with better ones tomorrow". |

## Assumptions
The new wording also applies to the Home social media description (D00010).
The second sentence continues after the new words as before, without an added full stop.
Title, headline, meta description, keywords, preview picture and design files stay unchanged.
