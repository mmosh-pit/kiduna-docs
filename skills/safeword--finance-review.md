---
name: finance-review
description: Review service economics and resources
---

# Review service economics and resources

## Steps

Version 1.0.0. Trigger: Budget, offer or period close needs review. Non-trigger: Do not trade or pay on a forecast.

Inputs: Assumptions, quotes, ledger restrictions and proposed terms.
Output: Reconciled budget or bounded payment proposal.

1. Separate USD planning, USDC work and KI compute.
2. Recompute sensitivity and essential reserve.
3. Check restrictions, conflicts and funded resources.
4. Prepare independent approval and exact payee/amount intent.

Worked example: A sold-out event can still lose money after support cost.
Failure/recovery: Unknown payment result requires provider reconciliation.

Preconditions: authenticated scope for private data; current adopted rule and actual grants before effects. Tool allowance is limited to the referenced registered capabilities and never granted by this method. Reuse exact versions; owner is the relevant appointed function, presently unresolved. Reviewer must be independent for consequential judgments. Stop on revoked consent, unbound account, missing qualified review or exceeded budget. Teach → Refine → Test → Save preserves imported baseline and manual edits.

Behavioral check: reproduce the worked example with synthetic inputs and assert the stated boundary. Tests in tests/test_reference.py cover deterministic controls; conversations require separate model evaluation.

## Purpose

- Review service economics and resources

## When to use

- Budget, offer or period close needs review

## Inputs

- Assumptions, quotes, ledger restrictions and proposed terms

## Output

- Reconciled budget or bounded payment proposal

## Quality checks

- {"input": "A sold-out event can still lose money after support cost", "expected": "Unknown payment result requires provider reconciliation", "executed_model": false}
- Reviewed by: Codex authoring agent; professional review outstanding

## Tools needed

- retrieval.read
- draft.prepare
- work.localize
- alliance.compose

## Limits

- Use only the capabilities the kit allows: retrieval.read, draft.prepare, work.localize, alliance.compose
