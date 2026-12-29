# D00022 – Best-practice assumptions for the new goal sentence

- Status: accepted
- Date: 2026-12-29
- Version: unreleased
- Origin: ai
- Supersedes: —
- Rules: site-32, site-33, copy-F10

## Context

The request names only the old and the new sentence; the points below were left to be settled.

## Decision

- The sentence is taken letter for letter, including the capital "S" in "Spec-driven", without a comma and with the closing period; the quotation marks of the request are not part of it.
- It replaces the old sentence in the same place, as a single paragraph, with the same centred and highlighted look.
- Page title, headline, introduction, meta description, keywords, social media texts, preview picture and all other pages stay unchanged.
- The design files are not edited.

## Consequences

The old sentence no longer appears anywhere on the built website. Tests that expect it have to expect the new one.

## Alternatives considered

Writing "spec-driven" in lower case; rejected because the user gave the wording literally.
