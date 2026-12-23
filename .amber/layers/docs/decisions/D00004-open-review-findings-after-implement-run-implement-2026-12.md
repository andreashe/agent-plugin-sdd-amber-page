# D00004 – Open review findings after implement run implement-2026-12-23T17-01-21

- Status: shortcut
- Date: 2026-12-23
- Version: 0.1.0
- Origin: ai
- Supersedes: —
- Rules: docs-1, docs-2

## Context

The automatic review at the end of implement run implement-2026-12-23T17-01-21 reported findings that the run did not resolve. Each finding was sent to a fix at most once (no endless loop).

## Decision

The run ended with these findings open (known debt):

- **F1** (medium, docs-1, README.md:123): The package commands carry trailing "# ..." comments on the same line. Windows Command Prompt (which the README itself recommends in Troubleshooting) and, by default, interactive zsh on macOS do not treat "#" as a comment, so a copied "npm install --save-dev <package>    # add a package" also passes "#", "add", "a" and "package" to npm as package names, and "npm test    # check the result" passes extra arguments to the test runner. The argument passing was confirmed in Command Prompt with a harmless command; the npm commands themselves were not run. Suggested fix: Remove the trailing comments from the command block (lines 123 to 126) and explain the four commands in text, a list or a table outside the block.
  Why open: found in the last review round (2 of 2).
- **F2** (medium, docs-2, README.md:118): Still present in reduced form: the documented steps were tried only in part on a fresh copy. By the implementer's own note, npm test after adding or updating packages, git clone, the installation commands, the execution policy command, everything on macOS/Linux, and the GitHub settings and deployment were not tried. Suggested fix: Run npm test on a fresh copy (with the tests) after npm install --save-dev and npm update and record the result; the user or repository owner confirms the steps that need another machine, a pushed repository or GitHub access.
  Why open: found in the last review round (2 of 2).

## Consequences

The implemented rules pass their tests. A finding that matters is turned into a wish in `.amber/inbox/requests.md`, or fixed by hand.

## Alternatives considered
