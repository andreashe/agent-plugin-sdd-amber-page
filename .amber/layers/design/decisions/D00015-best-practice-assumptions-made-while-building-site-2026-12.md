# D00015 – Best-practice assumptions made while building site (2026-12-24)

- Status: accepted
- Date: 2026-12-24
- Version: 0.4.0
- Origin: ai
- Supersedes: —
- Rules: design-9, docs-2, site-19, site-23, site-24, site-25, site-26, site-7

## Context

Where a rule left a point open, the implementing agents could not ask and took the best-practice reading below. Nothing here was asked of the user.

## Decision

#### site-19 – what counts as "graphics"
- Open: the rule does not say how graphics are compared.
- Chosen: in the main content, drawings (view box, shapes, drawing texts, alternative text), artwork pictures (dark or light) and pictures with `role="img"`, each at the same place among the headings. Header mark (project logo) and filter references (design-9) are not compared; colours and sizes are left to the review.
- Why: these are what a visitor sees as a graphic and survive a different markup.

#### site-23 – "look like the other six"
- Open: how likeness is judged.
- Chosen: the same elements, classes, inline styles and check-mark path as the first item, apart from the link and the words.
- Why: the design repeats one item template.

#### site-24 – "above the closing row of links"
- Open: how the position is judged.
- Chosen: the visible text of the main content ends with heading, sentence, button and then the closing links of the design page.
- Why: independent of the markup.

#### site-25 – what is a "button"
- Open: links and buttons are not distinguished.
- Chosen: every link that leads to `#install` on Home must read "Install".
- Why: the design has no other kind of link to that section.

#### site-26 – what the tests take as proof
- Open: there is no real browser.
- Chosen: "shown" means not removed by `display`, `visibility` or `hidden` according to the built stylesheets at the given width; "stacked" means a column flex box or block-level entries; keyboard activation is a native `button`; "three lines" means three horizontal SVG segments, lines or rectangles.
- Why: closest verifiable reading; layout, focus order and real key presses are left to the review.

#### site-7 – copy buttons and the menu button
- Open: the earlier test counted every button of a page.
- Chosen: only buttons in the main content are command block buttons.
- Why: site-26 adds a menu button to the header.

#### site-26 - menu state after loading, resizing and going back
- Open: the rule says the menu is closed on load and ignores the button state above 1150 px; it does not say what happens below 1150 px after a resize, or on a page restored from the browser history.
- Chosen: as in the design, an opened menu stays open when the width crosses 1150 px and back; a page restored from history is closed again. The script loads blocking in the head so that the open menu never flashes on narrow screens.
- Why: a restored page counts as loaded for a visitor.

#### design-9 - which circles glow
- Open: "the circles of the loop drawings carry the amber glow filter".
- Chosen: the Build and Review circles, the ones that carry the unresolved reference in the design; the Done circle has none.
- Why: the rule names that reference as the thing to replace.

#### design-9 - glow at the edge of the narrow drawing
- Open: the filter's glow reaches past the top of the narrow drawing and would be cut off in a straight line.
- Chosen: the narrow drawing lets the glow overflow.
- Why: a hard edge is an artefact of the added filter, not part of the design.

#### docs-2 - trial of the changed steps for adding a page
- Open: docs-2 asks for a fresh copy without installed packages or build output.
- Chosen: tried on 2026-12-24 in `.tmp-docs/` (no tests, `node_modules`, `dist`, `.git`; deleted afterwards): page file, own stylesheet, menu entry, link, `npm run build`; the ninth page, its stylesheet, its menu entry and its sitemap line were built. `npm ci` was not repeated, the packages were found in the project folder above. Not tried: `npm test` with a ninth page, and how the longer menu looks in a browser.
- Why: the change concerns only these steps; the guard does not allow this role to copy test files.

## Consequences

A reading that turns out to be wrong is changed by a note in the inbox and `/sdd-amber:resolve`.

## Alternatives considered
