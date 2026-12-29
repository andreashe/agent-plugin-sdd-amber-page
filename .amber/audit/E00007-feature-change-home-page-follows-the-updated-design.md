# E00007 – Home page follows the updated design

- Kind: feature-change
- Date: 2026-12-29
- Source: inbox:archive/2026-12-29/request-2026-12-29-1.md
- Areas: site, copy
- Rules: site-28, site-29, site-30, site-31, site-F9, copy-6, copy-F9
- Decisions: —
- Comparison: —
- Relates to: E00006

## Summary
The public Home page is brought up to date with its revised design: a reordered and reworded benefit list, an added highlight line and a longer integrations teaser.

## Business reason
not stated (not stated)

## Requirements
| ID | Requirement | Reason | From source | Rules |
|---|---|---|---|---|
| E00007.R1 | Home presents what the current home page design contains, wherever the site had fallen behind it. | not stated | line 8 | site-F9 |
| E00007.R2 | The benefit list shows eight entries in the revised order with the revised headings and texts, starting with unattended building and ending with existing projects. | not stated | line 8 | site-29 |
| E00007.R3 | A highlighted line about autonomous, requirement-driven development appears under the statement block. | not stated | line 8 | site-30 |
| E00007.R4 | The Integrations teaser additionally names queue, stream, broker and HTTP channels for following progress. | not stated | line 8 | site-31 |
| E00007.R5 | Pages still match their designs apart from the product name and the Home introduction. | Earlier explicit wording wishes that the design revision did not touch remain valid. | line 8 | site-28 |
| E00007.R6 | Editorial rules drop the special wording for the unattended building entry and follow the design text. | The design revision is newer than that wording. | line 8 | copy-6, copy-F9 |

## Readiness
1 Expected results: exact headings, texts, order and links are stated in the rules.
2 Inputs and triggers: building the site; the design page of Home is the reference.
3 Errors and edges: static content; links resolve under root and sub-folder hosting; readable without JavaScript.
4 Permissions: none, public pages.
5 Interaction: former list, page-content and wording rules are replaced; product name and introduction exceptions stay.
6 Data and contracts: none, no migration.
7 Testability: each rule can be checked against the built Home page.
8 Architecture triggers: none, a single area and no new dependency.
9 Business reason: not stated.

## Derived rules
| Rule | Text when recorded |
|---|---|
| site-28 | The website has exactly eight pages, at these addresses below the site base: `/` (Home), `/skills/`, `/new-project/`, `/rebuild/`, `/existing-project/`, `/architect/`, `/review/` and `/integrations/`. Each shows the same visible text, headings, tables, graphics and section order as its design page (`.design/<name>.dc.html` with the names `Main`, `Skills`, `New-project`, `Rebuild`, `Existing-project`, `Architect`, `Review`, `Integrations`), with two exceptions: the name beside the header mark reads "SDD Amber", and the introductory paragraph below the Home headline opens with the two statements of copy-F6, followed unchanged by the rest of the design sentence. That whole paragraph, word for word, is also the Home page's social media description in both the Open Graph and the X/Twitter tags. All content is readable with JavaScript switched off. |
| site-29 | The Home block "Code changes. Intent stays." lists exactly eight items in this order (heading: text): (1) "Hands-off building": "Request your features. Get them built autonomously, with full audit trails and changelogs." (2) "New model. New stack. Same business.": "Switch models, languages or frameworks; your rules and their reasons carry over." (3) "Your intent outlives your code": "What you want, and why, stays in the spec." (4) "Tests first. Code second.": "True test-driven development: the tests are written first, then the code that covers your requirements." (5) "Documentation that writes itself": "Updated automatically, so users and developers always find the information they need." (6) "Big decisions, compared": "Before a change that is hard to undo, variants are scored by a separate judge.", followed by a link "Architect →" to `/architect/`. (7) "A fresh pair of eyes": "A new reviewer checks the code after the build. High and medium findings go back for a fix.", followed by a link "Review →" to `/review/`. (8) "Works on the project you already have": "Tries its best to recover rules and their background from code, comments and history." All eight look alike, and none of the former items "Proven by tests" and "No documentation chore" remains. |
| site-30 | On Home, the section with the statement "Keep the what and the why" shows below the paragraph about the plain-language spec a second, separate, centred and highlighted paragraph that reads "Autonomous, goal-driven, spec-driven development, until every requirement is met." |
| site-31 | The text of the Integrations teaser on Home reads "Automate the skills, for example on Amazon Bedrock AgentCore, and follow the progress through JSON files, SQS, Kinesis, MQ and REST." |
| site-F9 | The Home page takes over the current content of the home page design kept in `.design`. |
| copy-6 | Wording taken over from the design pages is not edited, corrected or translated, except for the product name in titles (the header name beside the mark, page titles, social media titles and site name), which reads "SDD Amber", and for the two statements about AI models in the Home introduction, which read as given in copy-F6 wherever that introduction appears. |
| copy-F9 | English website content follows the design pages as they currently stand; the only departures are the product name in titles (copy-F3) and the Home introduction wording (copy-F6). |

## Assumptions
The introduction below the headline keeps its earlier AI model wording.
The header name stays as SDD Amber.
Only Home changes; metadata, sharing data and the preview picture are untouched.
Appearance of the added line follows the design page.
