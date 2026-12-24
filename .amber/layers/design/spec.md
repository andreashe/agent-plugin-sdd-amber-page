# Design

<!-- amber:layer id=design -->

## Purpose
How the software looks: colors, fonts, spacing, components. Appearance belongs here, never into behavior.

## Rules
| ID | Rule | Status | Since | Verify | Decision |
|---|---|---|---|---|---|
| design-1 | ~~Each page looks and reflows like its design page in the dark theme, including page-specific layouts and the break points at 900 px and 600 px. It is checked side by side with the design (served by a local web server) at widths of 1440, 900, 600 and 375 px.~~ | removed | 0.1.0 | review | D00002, D00005 |
| design-2 | The website is published in the dark theme. The light and follow-the-system variants of the design (including the light artwork) are kept and can be chosen in one central setting; visitors get no switch. | implemented | 0.1.0 | review | D00002 |
| design-3 | Fonts are served by the website itself: Inter (400, 500, 600), JetBrains Mono (400, 500) and Space Grotesk (500, 600, 700), upright, Latin character set including ä, ö, ü, Ä, Ö, Ü and ß. A face of this list that no element renders is left out. Characters outside the set (for example the right arrow) fall back to system fonts as in the design; no italic files are added. Text stays visible while fonts load. Each font family has its license file next to it. | implemented | 0.1.0 | review | D00002 |
| design-4 | The social preview picture is a PNG of exactly 1200 by 630 pixels, below 1 MB, composed only of design elements: dark background, amber artwork with the mechanical mosquito, logo mark with the name, and the Home headline. It is stored in the repository as a finished file. | implemented | 0.1.0 | review | D00002 |
| design-5 | ~~The favicon is an SVG of the amber drop mark shown in the header logo.~~ | removed | 0.1.0 | review | D00002, D00005 |
| design-6 | ~~Each page looks and reflows like its design page in the dark theme, including page-specific layouts and the break points at 900 px and 600 px, except for the header mark and name (design-7) and the Home spacing (design-8). It is checked side by side with the design (served by a local web server) at widths of 1440, 900, 600 and 375 px; the Home page is additionally checked at 1900 and 2560 px.~~ | removed | 0.2.0 | review | D00005, D00013 |
| design-7 | The logo mark is the supplied drawing `plugin-amber.svg` (an amber shape with a dark mosquito), handed over at `.amber/inbox/plugin-amber.svg`, copied into the website's image assets with its drawing unchanged. In the header it replaces the drop symbol, shown 36 by 36 px to the left of the name, as a decorative picture (the name carries the information). The favicon is an SVG of the same drawing and replaces the previous favicon file. The social preview picture is made again with this mark and the name "SDD Amber". The drop symbol appears nowhere in the published site. | implemented | 0.2.0 | review | D00005 |
| design-8 | Home page at viewport widths up to and including 1920 CSS px: the statement section (the large "Keep the what and the why" block) has a top padding of 48 px, and the hero section above it has no minimum height beyond what its content needs. The vertical distance from the lower edge of the hero buttons to the top of the first statement line is at most 140 px. The hero artwork stays complete and covers no statement text; it may be shown smaller to achieve this. Above 1920 px the spacing stays as in the design. | implemented | 0.2.0 | review | D00005 |
| design-9 | Each page looks and reflows like its design page (`.design/<name>.dc.html`) in the dark theme, including page-specific layouts and graphics (the variant comparison on Architect, the wide and narrow loop drawings on Review) and the break points at 1150 px (menu button), 900 px, 700 px (Review loop) and 600 px, except for the header mark and name (design-7) and the Home spacing (design-8). The circles of the loop drawings carry the amber glow filter defined in the same drawing (the design's reference `url(#{g})` is an unresolved placeholder). It is checked side by side with the design (served by a local web server) at widths of 1440, 1151, 1150, 900, 700, 600 and 375 px; the Home page is additionally checked at 1900 and 2560 px. | implemented | 0.4.0 | review | D00013, D00014 |

## Current tools (replaceable)
None chosen yet.

## Fixed requirements
Explicitly demanded by the user. A rebuild must keep these EXACTLY.

| ID | Requirement | Status | Since | Verify | Source |
|---|---|---|---|---|---|
| design-F1 | ~~The design in `.design` is authoritative: look, layout and responsive behaviour stay as they are. (superseded by D00005)~~ | removed | 0.1.0 | review | inbox:archive/2026-12-23/request-2026-12-23-1.md |
| design-F2 | Fonts are stored in the repository as WOFF2 with license files and declared with local `@font-face` rules, limited to the weights, styles and character sets in use, German umlauts included. A resource that cannot be downloaded or may not be self-hosted is reported to the user, never linked externally or silently replaced. | implemented | 0.1.0 | review | inbox:archive/2026-12-23/request-2026-12-23-1.md |
| design-F3 | A social preview image made from the existing design, ideally 1200×630. | implemented | 0.1.0 | review | inbox:archive/2026-12-23/request-2026-12-23-1.md |
| design-F4 | The supplied file `plugin-amber.svg` replaces the drop symbol at the start of the header, and a favicon made from it replaces the existing one. | implemented | 0.2.0 | review | inbox:archive/2026-12-23/request-2026-12-23-2.md |
| design-F5 | The design in `.design` is authoritative for look, layout and responsive behaviour, except where a later wish of the user changes it (design-F4, the product name "SDD Amber" in titles, and the Home spacing on smaller screens). | implemented | 0.2.0 | review | inbox:archive/2026-12-23/request-2026-12-23-2.md |

## Rationale
Why the rules exist: the business reason behind them. One entry per reason; an entry may cover several rules.

| Rules | Reason | Basis | Origin |
|---|---|---|---|
| design-1, design-F1 | The design is finished and approved; the technical conversion must not change what visitors see. | stated | D00001 |
| design-2 | The design uses dark by default; keeping the other variants loses nothing of it. | derived | D00002 |
| design-3, design-F2 | Own font files avoid outside requests while keeping the typography, and licenses must travel with the files. | derived | D00001 |
| design-4, design-5, design-F3 | Shared links and browser tabs should be recognisable as this project. | derived | D00002 |
| design-6, design-F5 | The finished design stays the reference for everything the user has not asked to change. | derived | D00005 |
| design-7, design-F4 | The project has its own mark, which takes the place of the generic drop in header and browser tab. The source file is `.amber/inbox/plugin-amber.svg`. | derived | D00005 |
| design-8 | On smaller screens the tall hero and the large padding leave too big a gap before the statement. | stated | D00005 |
| design-9 | The extended design stays the reference for appearance, including the new pages and the narrow-screen menu. | derived | D00013 |

## Out of scope
None.

## Open points
None.
