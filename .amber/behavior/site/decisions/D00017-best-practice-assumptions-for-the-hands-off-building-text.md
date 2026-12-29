# D00017 – Best-practice assumptions for the Hands-off building text

- Status: superseded by D00018
- Date: 2026-12-24
- Version: 0.5.0
- Origin: ai
- Supersedes: —
- Rules: site-27, copy-F8

## Context

The request names the old and the new text on the main page, but not what else changes with it.

## Decision

- "Main page" means the Home page; the text concerned is the one under the item heading "Hands-off building".
- Only that text changes. The heading, the item's position, the other items, page metadata, structured data, preview picture, design files and the other pages stay as they are.
- The new text is shown with the punctuation given, as one paragraph in the existing appearance, without added links.

## Consequences

The behavior test comparing Home with its design page has to allow for this one difference.

## Alternatives considered

Also changing the design file: rejected, because it is the user's design export and lies outside the request.
