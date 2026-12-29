---
source: implement
date: 2026-12-29
kind: note
areas: [site]
---

# Assumptions of the test writer

## site-30 - "centred and highlighted"
- Open: the rule does not say how the paragraph is highlighted.
- Chosen: centred means its effective `text-align` is `center`; highlighted means its text colour or background differs from that of the plain-language paragraph above it. Exact colour, size and weight are left to the design comparison in the review.
- Why: the design uses its own colour, size and weight; a difference in colour or background is the part a test can state without fixing the markup.

## site-F9 - "current content of the home page design"
- Open: how much of the design page is meant.
- Chosen: headings, paragraphs and visible text of the Home main content equal `.design/Main.dc.html`, except the introduction of copy-F6 (as in site-28). Header and footer are covered by site-20 and site-28.
- Why: copy-F9 allows exactly those departures.
