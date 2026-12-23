# D00002 – Best-practice assumptions for project website

- Status: accepted
- Date: 2026-12-23
- Version: unreleased
- Origin: ai
- Supersedes: —
- Rules: —

## Context
The request leaves details open that the implementing agents cannot ask about.

## Decision
- Six pages with folder-style addresses (`/skills/` and so on); the design page `Main` is Home.
- One build for every location, using relative internal references.
- Source in `src/`, output in `_site/`.
- Dark theme published; light and follow-the-system variants kept behind one central setting.
- Node.js 24 as minimum (an LTS line, matching the machine in use); Eleventy 3; tests with `node:test`; preview on port 8080.
- Site URL `https://andreashe.github.io/agent-plugin-sdd-amber-page/`, taken from the repository's remote address; default branch `main`.
- Limits for titles and descriptions, the set of Open Graph, card and JSON-LD fields, one shared PNG preview picture, an SVG favicon.
- A missing metadata value fails the build; a failing test or build publishes nothing.
- Font faces limited to the Latin set and to what is rendered.
- Header and footer are identical on all six design pages apart from the current-page mark, so nothing has to be unified.

## Consequences
The user can correct any of these points with a new note.

## Alternatives considered
Prefixing all paths with the repository name (needs a different local address); removing the light variants (loses part of the design); building the preview picture during every build (adds a dependency).
