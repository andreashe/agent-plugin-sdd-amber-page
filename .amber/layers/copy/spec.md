# Copy

<!-- amber:layer id=copy -->

## Purpose
Tone, wording, form of address, error messages and labels.

## Rules
| ID | Rule | Status | Since | Verify | Decision |
|---|---|---|---|---|---|
| copy-1 | Wording taken over from the design pages is not edited, corrected or translated. | implemented | 0.1.0 | review | D00002 |
| copy-2 | Newly written texts (metadata, alternative texts, documentation, comments, error messages, workflow step names, commit messages) are in English and state nothing about the product that the pages do not say. | implemented | 0.1.0 | review | D00002 |

## Current tools (replaceable)
None chosen yet.

## Fixed requirements
Explicitly demanded by the user. A rebuild must keep these EXACTLY.

| ID | Requirement | Status | Since | Verify | Source |
|---|---|---|---|---|---|
| copy-F1 | Everything added is written in English, including README, metadata, alt texts, code comments, commit messages and workflow step names. | implemented | 0.1.0 | review | inbox:archive/2026-12-23/request-2026-12-23-1.md |
| copy-F2 | The existing English website content is kept as it is. | implemented | 0.1.0 | review | inbox:archive/2026-12-23/request-2026-12-23-1.md |

## Rationale
Why the rules exist: the business reason behind them. One entry per reason; an entry may cover several rules.

| Rules | Reason | Basis | Origin |
|---|---|---|---|
| copy-1, copy-2, copy-F1, copy-F2 | The project addresses an English-speaking audience, its content is already settled, and no claim may be made up. | derived | D00001 |

## Out of scope
- Other languages.

## Open points
None.
