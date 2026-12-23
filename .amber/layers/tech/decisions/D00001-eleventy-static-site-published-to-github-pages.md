# D00001 – Eleventy static site published to GitHub Pages

- Status: accepted
- Date: 2026-12-23
- Version: unreleased
- Origin: user
- Supersedes: —
- Rules: tech-1, operations-1

## Context
A finished website design exists as an export of a design tool in `.design`. It has to become a maintainable website hosted with the repository.

## Decision
The user prescribed the solution: an Eleventy static site on Node.js (no Ruby), published to GitHub Pages by a GitHub Actions workflow. No architecture comparison is needed.

## Consequences
The design tool's runtime is replaced by static pages; publishing depends on the repository's Pages settings.

## Alternatives considered
None; the user chose.
