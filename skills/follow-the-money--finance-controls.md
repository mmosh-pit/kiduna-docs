# Maintain financial operations and truthful runway

Version 1.0.0 · Proposed runtime method, no permission grant.

Trigger: A ledger period closes or forecast changes.
Nontrigger: unsolicited expansion, regulated advice, unavailable authority or request to execute unknown code.
Inputs: Actual receipts, restrictions, payables and commitments.
Output: Reconciled ledger, forecast and exception report.
Preconditions: authenticated purpose, authorized source access, pinned method version and needed specialist review.

## Steps
1. Separate earned revenue, collected cash, restricted balances and client principal.
2. Reconcile source statements and identify unmatched items.
3. Reserve accepted obligations and update cash lag.
4. Compute runway from unrestricted available funds and fixed cost.
5. Obtain independent review before material spending or public reporting.

## Worked example
$10,000 restricted sponsor cash is not unrestricted runway, even when in the same bank account.

## Limits
Unexplained difference or unknown transfer: suspend affected settlement pending reconciliation.
Return result, source/evidence, unresolved items, receipt state and next accountable owner.

## Tools needed
Use draft.prepare and purpose-scoped retrieval by default. External effects use the corresponding separately granted reviewed Action. No Skill grants a Tool. Deterministic permission/factory/effect tests are in tests/test_reference.py; the examples here are authored expected behavior, not executed model-quality tests. Evaluate realistic dialogues before live assignment.

## Maintenance
Teach → Refine → Test → Save. Preserve original imports and base hashes, quarantine executable files, reject stale edits, publish immutable revisions and assign only a reviewed version. Existing accepted work keeps its pins.

## Purpose

- Maintain financial operations and truthful runway

## When to use

- A ledger period closes or forecast changes

## Inputs

- Actual receipts, restrictions, payables and commitments

## Output

- Reconciled ledger, forecast and exception report

## Quality checks

- Reviewed by: authoring-agent
