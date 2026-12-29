# Copy

<!-- amber:layer id=copy -->

## Purpose
Tone, wording, form of address, error messages and labels.

## Rules
| ID | Rule | Status | Since | Verify | Decision |
|---|---|---|---|---|---|
| copy-1 | ~~Wording taken over from the design pages is not edited, corrected or translated.~~ | removed | 0.1.0 | review | D00002, D00005 |
| copy-3 | ~~Wording taken over from the design pages is not edited, corrected or translated, except that the product name in titles (the header name beside the mark, page titles, social media titles and site name) reads "SDD Amber".~~ | removed | 0.2.0 | review | D00005, D00009 |
| copy-4 | ~~Wording taken over from the design pages is not edited, corrected or translated, except for the product name in titles (the header name beside the mark, page titles, social media titles and site name), which reads "SDD Amber", and for the two statements about AI models in the Home introduction, which read as given in copy-F6 wherever that introduction appears.~~ | removed | 0.3.0 | review | D00009, D00016 |
| copy-5 | ~~Wording taken over from the design pages is not edited, corrected or translated, except for the product name in titles (the header name beside the mark, page titles, social media titles and site name), which reads "SDD Amber", for the two statements about AI models in the Home introduction, which read as given in copy-F6 wherever that introduction appears, and for the text of the Home item "Hands-off building", which reads as given in copy-F8.~~ | removed | 0.5.0 | review | D00016 |
| copy-6 | ~~Wording taken over from the design pages is not edited, corrected or translated, except for the product name in titles (the header name beside the mark, page titles, social media titles and site name), which reads "SDD Amber", and for the two statements about AI models in the Home introduction, which read as given in copy-F6 wherever that introduction appears.~~ | removed | 0.6.0 | review | D00018, D00021 |
| copy-7 | Wording taken over from the design pages is not edited, corrected or translated, except for the product name in titles (the header name beside the mark, page titles, social media titles and site name), which reads "SDD Amber", for the two statements about AI models in the Home introduction, which read as given in copy-F6 wherever that introduction appears, and for the highlighted goal sentence on Home, which reads as given in copy-F10. | implemented | unreleased | review | D00021 |
| copy-2 | Newly written texts (metadata, alternative texts, documentation, comments, error messages, workflow step names, commit messages) are in English and state nothing about the product that the pages do not say. | implemented | 0.1.0 | review | D00002 |

## Current tools (replaceable)
None chosen yet.

## Fixed requirements
Explicitly demanded by the user. A rebuild must keep these EXACTLY.

| ID | Requirement | Status | Since | Verify | Source |
|---|---|---|---|---|---|
| copy-F1 | Everything added is written in English, including README, metadata, alt texts, code comments, commit messages and workflow step names. | implemented | 0.1.0 | review | inbox:archive/2026-12-23/request-2026-12-23-1.md |
| copy-F2 | ~~The existing English website content is kept as it is. (superseded by D00005)~~ | removed | 0.1.0 | review | inbox:archive/2026-12-23/request-2026-12-23-1.md |
| copy-F3 | Titles call the product "SDD Amber", not "sdd-amber". | implemented | 0.2.0 | review | inbox:archive/2026-12-23/request-2026-12-23-2.md |
| copy-F4 | ~~The existing English website content is kept as it is, apart from the product name in titles (copy-F3). (superseded by D00009)~~ | removed | 0.2.0 | review | inbox:archive/2026-12-23/request-2026-12-23-2.md |
| copy-F5 | ~~The existing English website content is kept as it is, apart from the product name in titles (copy-F3) and the Home introduction wording (copy-F6). (superseded by D00016)~~ | removed | 0.3.0 | review | inbox:archive/2026-12-24/request-2026-12-24-1.md |
| copy-F6 | In the Home introduction, the first statement reads "Build with current AI models." and the second begins "Rebuild with better ones tomorrow". | planned | — | test | inbox:archive/2026-12-24/request-2026-12-24-1.md |
| copy-F7 | ~~The existing English website content is kept as it is, apart from the product name in titles (copy-F3), the Home introduction wording (copy-F6) and the text of the Home item "Hands-off building" (copy-F8).~~ | removed | 0.5.0 | review | inbox:archive/2026-12-24/request-2026-12-24-3.md |
| copy-F8 | ~~The text under the Home item heading "Hands-off building" reads exactly: "Clarify requests up front. Features then build autonomously, with full audit trails and changelogs."~~ | removed | 0.5.0 | review | inbox:archive/2026-12-24/request-2026-12-24-3.md |
| copy-F9 | ~~English website content follows the design pages as they currently stand; the only departures are the product name in titles (copy-F3) and the Home introduction wording (copy-F6).~~ | removed | 0.6.0 | review | inbox:archive/2026-12-29/request-2026-12-29-1.md, D00021 |
| copy-F10 | The highlighted paragraph below the plain-language paragraph on Home reads exactly: "Autonomous Spec-driven development that runs until your goals are met." | implemented | unreleased | test | inbox:archive/2026-12-29/request-2026-12-29-2.md |
| copy-F11 | English website content follows the design pages as they currently stand; the only departures are the product name in titles (copy-F3), the Home introduction wording (copy-F6) and the highlighted goal sentence (copy-F10). | implemented | unreleased | review | inbox:archive/2026-12-29/request-2026-12-29-2.md |

## Rationale
Why the rules exist: the business reason behind them. One entry per reason; an entry may cover several rules.

| Rules | Reason | Basis | Origin |
|---|---|---|---|
| copy-1, copy-2, copy-F1, copy-F2 | The project addresses an English-speaking audience, its content is already settled, and no claim may be made up. | derived | D00001 |
| copy-3, copy-F3, copy-F4 | As a title the product should read as a proper name; the settled content otherwise stays. | derived | D00005 |
| copy-4, copy-F5, copy-F6 | The user wants the statements about AI models in the Home introduction worded anew and gave no motive; all other settled content stays. | not stated | D00009 |
| copy-5, copy-F7, copy-F8 | The user wants the Home item about unattended building worded anew and gave no motive; all other settled content stays. | not stated | D00016 |
| copy-6, copy-F9 | The revised design is newer than the separate item wording, so its text applies again; no motive was given for the revision. | not stated | D00018 |
| copy-7, copy-F10, copy-F11 | The user wants the highlighted goal sentence on Home worded anew and gave no motive; all other settled content stays. | not stated | D00021 |

## Out of scope
- Other languages.

## Open points
None.
