# D00020 – Best-practice assumptions made while building site (2026-12-29)

- Status: accepted
- Date: 2026-12-29
- Version: 0.6.0
- Origin: ai
- Supersedes: —
- Rules: site-30, site-F9

## Context

Where a rule left a point open, the implementing agents could not ask and took the best-practice reading below. Nothing here was asked of the user.

## Decision

#### site-30 - "centred and highlighted"
- Open: the rule does not say how the paragraph is highlighted.
- Chosen: centred means its effective `text-align` is `center`; highlighted means its text colour or background differs from that of the plain-language paragraph above it. Exact colour, size and weight are left to the design comparison in the review.
- Why: the design uses its own colour, size and weight; a difference in colour or background is the part a test can state without fixing the markup.

#### site-F9 - "current content of the home page design"
- Open: how much of the design page is meant.
- Chosen: headings, paragraphs and visible text of the Home main content equal `.design/Main.dc.html`, except the introduction of copy-F6 (as in site-28). Header and footer are covered by site-20 and site-28.
- Why: copy-F9 allows exactly those departures.

## Consequences

A reading that turns out to be wrong is changed by a note in the inbox and `/sdd-amber:resolve`.

## Alternatives considered
