---
source: implement
date: 2026-12-24
kind: note
areas: [site]
---
# Assumptions made while writing the tests for site-18

- **site-18** – Open point: how the whole introduction reads, as the rule quotes only the two statements. Reading: "Build with current AI models. Rebuild with better ones tomorrow, on any tech stack, without losing a single business requirement." (no full stop after "tomorrow"). Why: the rule keeps the rest of the design sentence unchanged; matches D00010.
- **site-18** – Open point: which element is "the introductory paragraph below the Home headline". Reading: the first paragraph after the level-1 headline in document order. Why: that is where the design has it, and it does not depend on class names or wrappers.
- **site-18** – Open point: how "word for word" compares. Reading: the descriptions equal the paragraph exactly, apart from surrounding white space; the visible paragraph is compared with runs of white space collapsed. Why: line wrapping in HTML changes no word.

## Open for the user: docs-2 (review finding F1)

- **docs-2** – README steps still untried: `npm test` on a fresh copy after `npm install --save-dev` and after `npm update` (the implementer may not write test files, so it cannot make that copy); `git clone`; the installation commands; the execution policy command; Ctrl+C by hand; macOS/Linux; the GitHub settings; the deployment. No README defect is known.
