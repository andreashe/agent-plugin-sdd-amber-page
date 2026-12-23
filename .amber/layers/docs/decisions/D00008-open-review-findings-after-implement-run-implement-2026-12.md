# D00008 – Open review findings after implement run implement-2026-12-23T18-02-20

- Status: shortcut
- Date: 2026-12-23
- Version: 0.2.0
- Origin: ai
- Supersedes: —
- Rules: docs-2

## Context

The automatic review at the end of implement run implement-2026-12-23T18-02-20 reported findings that the run did not resolve. Each finding was sent to a fix at most once (no endless loop).

## Decision

The run ended with these findings open (known debt):

- **F1** (medium, docs-2, README.md:88): The documented steps were tried only in part on a fresh copy. By the implementer's record, adding a page, adding and updating a package (each followed by a build) and the share picture now worked, but npm test after a package change, git clone, the installation commands, the execution policy command, Ctrl+C by hand, macOS/Linux, the GitHub settings and the deployment are still untried. Suggested fix: On a fresh copy that includes the tests, run npm test after npm install --save-dev and after npm update and record the result. List the steps that need another machine, a pushed repository or GitHub access as open for the user; no README defect is known.
  Why open: still reported after the fix of round 1.

## Consequences

The implemented rules pass their tests. A finding that matters is turned into a wish in `.amber/inbox/requests.md`, or fixed by hand.

## Alternatives considered
