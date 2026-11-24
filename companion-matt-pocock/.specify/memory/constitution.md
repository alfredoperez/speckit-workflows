# builder-qa Constitution

## Core Principles

### I. Plain functions
Every feature is a plain exported function in `src/`. No frameworks, no classes.

### II. Tested by `node --test`
Every function has one test file beside it. `npm test` is the only gate.

### III. Small diffs
A change touches the fewest files that make it work. Anything larger is split first.

## Governance

This constitution is the tie-breaker when a spec and a plan disagree.

**Version**: 1.0.0 | **Ratified**: 2026-09-02 | **Last Amended**: 2026-09-02
