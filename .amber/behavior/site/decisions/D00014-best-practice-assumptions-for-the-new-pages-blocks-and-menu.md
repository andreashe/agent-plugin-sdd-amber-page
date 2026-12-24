# D00014 – Best-practice assumptions for the new pages, blocks and menu button

- Status: accepted
- Date: 2026-12-24
- Version: 0.4.0
- Origin: ai
- Supersedes: —
- Rules: site-19, site-21, site-22, site-26, design-9, tech-12

## Context

The request points to the design for the content and leaves addresses, metadata, behavior without scripts and a flaw in the design's drawing open.

## Decision

- Addresses are `/architect/` and `/review/`; both are listed in the sitemap.
- Title, meta description, keywords and social media texts of the new pages are newly written from what the pages say (site-22).
- The menu button follows the design: shown up to 1150 px, menu closed on load, the button toggles it. Without JavaScript all entries are shown and there is no button, unlike the design, so that navigation stays reachable.
- The known differences from the design remain on the new pages: the name "SDD Amber", the project's logo mark, and the Home introduction of copy-F6 (the design still shows the older sentence).
- The loop drawing's unresolved glow reference is replaced by the glow filter the drawing defines.
- The script for the menu button is hand-written; the design tool's component code is not used.

## Consequences

A second small script behavior is delivered to visitors, and the tests for the page set, menu and sitemap have to cover eight pages.

## Alternatives considered

A menu that works without any script (native disclosure element): possible, but the design specifies a button with an expanded state; with the fallback above navigation stays usable either way.
