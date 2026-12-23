# Design

<!-- amber:layer id=design -->

## Purpose
How the software looks: colors, fonts, spacing, components. Appearance belongs here, never into behavior.

## Rules
| ID | Rule | Status | Since | Verify | Decision |
|---|---|---|---|---|---|
| design-1 | Each page looks and reflows like its design page in the dark theme, including page-specific layouts and the break points at 900 px and 600 px. It is checked side by side with the design (served by a local web server) at widths of 1440, 900, 600 and 375 px. | implemented | 0.1.0 | review | D00002 |
| design-2 | The website is published in the dark theme. The light and follow-the-system variants of the design (including the light artwork) are kept and can be chosen in one central setting; visitors get no switch. | implemented | 0.1.0 | review | D00002 |
| design-3 | Fonts are served by the website itself: Inter (400, 500, 600), JetBrains Mono (400, 500) and Space Grotesk (500, 600, 700), upright, Latin character set including ä, ö, ü, Ä, Ö, Ü and ß. A face of this list that no element renders is left out. Characters outside the set (for example the right arrow) fall back to system fonts as in the design; no italic files are added. Text stays visible while fonts load. Each font family has its license file next to it. | implemented | 0.1.0 | review | D00002 |
| design-4 | The social preview picture is a PNG of exactly 1200 by 630 pixels, below 1 MB, composed only of design elements: dark background, amber artwork with the mechanical mosquito, logo mark with the name, and the Home headline. It is stored in the repository as a finished file. | implemented | 0.1.0 | review | D00002 |
| design-5 | The favicon is an SVG of the amber drop mark shown in the header logo. | implemented | 0.1.0 | review | D00002 |

## Current tools (replaceable)
None chosen yet.

## Fixed requirements
Explicitly demanded by the user. A rebuild must keep these EXACTLY.

| ID | Requirement | Status | Since | Verify | Source |
|---|---|---|---|---|---|
| design-F1 | The design in `.design` is authoritative: look, layout and responsive behaviour stay as they are. | implemented | 0.1.0 | review | inbox:archive/2026-12-23/request-2026-12-23-1.md |
| design-F2 | Fonts are stored in the repository as WOFF2 with license files and declared with local `@font-face` rules, limited to the weights, styles and character sets in use, German umlauts included. A resource that cannot be downloaded or may not be self-hosted is reported to the user, never linked externally or silently replaced. | implemented | 0.1.0 | review | inbox:archive/2026-12-23/request-2026-12-23-1.md |
| design-F3 | A social preview image made from the existing design, ideally 1200×630. | implemented | 0.1.0 | review | inbox:archive/2026-12-23/request-2026-12-23-1.md |

## Rationale
Why the rules exist: the business reason behind them. One entry per reason; an entry may cover several rules.

| Rules | Reason | Basis | Origin |
|---|---|---|---|
| design-1, design-F1 | The design is finished and approved; the technical conversion must not change what visitors see. | stated | D00001 |
| design-2 | The design uses dark by default; keeping the other variants loses nothing of it. | derived | D00002 |
| design-3, design-F2 | Own font files avoid outside requests while keeping the typography, and licenses must travel with the files. | derived | D00001 |
| design-4, design-5, design-F3 | Shared links and browser tabs should be recognisable as this project. | derived | D00002 |

## Out of scope
None.

## Open points
None.
