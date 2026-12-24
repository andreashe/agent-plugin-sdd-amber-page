# D00012 – Open review findings after implement run implement-2026-12-24T02-46-03

- Status: shortcut
- Date: 2026-12-24
- Version: 0.3.0
- Origin: ai
- Supersedes: —
- Rules: docs-2

## Context

The automatic review at the end of implement run implement-2026-12-24T02-46-03 reported findings that the run did not resolve. Each finding was sent to a fix at most once (no endless loop).

## Decision

The run ended with these findings open (known debt):

- **F1** (medium, docs-2, README.md:129): The documented steps have been tried only in part on a fresh copy; decision D00008 records this and nothing changed in this run. Still untried are npm test after adding or updating a package, git clone, the installation commands, the execution policy command, Ctrl+C by hand, macOS/Linux, the GitHub settings and the deployment. Suggested fix: On a fresh copy that includes the tests and .design, run npm ci, then npm test after npm install --save-dev and after npm update, and record the results. List the steps that need another machine, a pushed repository or GitHub access as open for the user; no README defect is known.
  Why open: still reported after the fix of round 1.

## Consequences

The implemented rules pass their tests. A finding that matters is turned into a wish in `.amber/inbox/requests.md`, or fixed by hand.

## Alternatives considered
