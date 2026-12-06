---
name: privacy-rights
description: Prepare correction, export or deletion
---

# Prepare correction, export or deletion

## Steps

Version 1.0.0. Trigger: Authenticated person requests data rights. Non-trigger: Do not infer authentication from a name.

Inputs: Scope, identity evidence, retention/hold rules.
Output: Scoped disposition and projection reconciliation.

1. Authenticate proportionately and identify exact data purposes.
2. Separate erasure, withdrawal, export and resignation.
3. Check narrow lawful holds with qualified owner.
4. Prepare canonical and graph/vector/cache update.
5. Verify revoked content cannot return through rollback.

Worked example: Match withdrawal stops queued introduction while ledger retention is separately reviewed.
Failure/recovery: Ambiguous request: clarify affected purpose, do not dump all data.

Preconditions: authenticated scope for private data; current adopted rule and actual grants before effects. Tool allowance is limited to the referenced registered capabilities and never granted by this method. Reuse exact versions; owner is the relevant appointed function, presently unresolved. Reviewer must be independent for consequential judgments. Stop on revoked consent, unbound account, missing qualified review or exceeded budget. Teach → Refine → Test → Save preserves imported baseline and manual edits.

Behavioral check: reproduce the worked example with synthetic inputs and assert the stated boundary. Tests in tests/test_reference.py cover deterministic controls; conversations require separate model evaluation.

## Purpose

- Prepare correction, export or deletion

## When to use

- Authenticated person requests data rights

## Inputs

- Scope, identity evidence, retention/hold rules

## Output

- Scoped disposition and projection reconciliation

## Quality checks

- {"input": "Match withdrawal stops queued introduction while ledger retention is separately reviewed", "expected": "Ambiguous request: clarify affected purpose, do not dump all data", "executed_model"…
- Reviewed by: Codex authoring agent; professional review outstanding

## Tools needed

- retrieval.read
- draft.prepare
- work.localize
- alliance.compose

## Limits

- Use only the capabilities the kit allows: retrieval.read, draft.prepare, work.localize, alliance.compose
