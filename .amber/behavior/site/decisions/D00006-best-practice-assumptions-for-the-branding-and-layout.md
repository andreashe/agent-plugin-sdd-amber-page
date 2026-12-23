# D00006 – Best-practice assumptions for the branding and layout changes

- Status: accepted
- Date: 2026-12-23
- Version: 0.2.0
- Origin: ai
- Supersedes: —
- Rules: site-15, site-16, site-17, design-7, design-8, tech-10

## Context

The request leaves details open that the implementing agents cannot ask about.

## Decision

- "Title" covers the header name beside the mark, browser tab titles, social media titles, the site name, the product names in structured data and the preview picture with its alternative text. Body text, commands, keywords, descriptions, repository names and addresses keep `sdd-amber`.
- The mark is shown 36 by 36 px in the header; the drawing is taken over unchanged, including its embedded provenance metadata.
- The favicon stays a single SVG; no further icon formats are added.
- The social preview picture is made again, so that it does not keep the old mark and name.
- "Smaller pages (about 1900 wide)" means viewport widths up to and including 1920 CSS px; above that nothing changes.
- There the statement has 48 px top padding, the hero has no fixed minimum height, the gap from the buttons to the statement is at most 140 px, and the artwork may shrink so that it covers no statement text.

## Consequences

The user can correct any of these points with a new note.

## Alternatives considered

Changing only the header name or only the tab titles (the wording of the wish allows both, so both are changed); reducing the spacing only below 900 px (would not reach the screen width the user named).
