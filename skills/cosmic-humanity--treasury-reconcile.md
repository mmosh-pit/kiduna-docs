---
name: cosmic-humanity-treasury-reconcile
description: A payment, refund or reconciliation is due
version: 1.0.0
---

# Treasury Reconcile

Trigger: A payment, refund or reconciliation is due. Nontrigger: requests outside the authenticated DUNA/Alliance scope or requests to bypass review.

Inputs: accepted terms, payable, funds, approvals and provider status.
Outputs: confirmed reconciliation or unresolved hold.
Preconditions: current principal, purpose, permitted source access and exact template pins. A method supplies no Tool permission.

1. Match obligation to exact accepted terms and independent review.
2. Check available restricted/unrestricted funds and reserve needs.
3. Prepare exact amount, currency, fees, recipient and account.
4. Obtain distinct authorized confirmation and persist intent.
5. Query provider on unknown result before retry; record receipt separately from closure.

Worked example: Provider times out after a retreat deposit → query the original idempotency key and preserve unknown until evidence returns.

Failure/recovery: Requester is sole approver or funds insufficient → block transfer; no fallback wallet.

Capabilities: permission-filtered knowledge read, local draft preparation; any external effect needs its separately bound Tool and current grant. Budget: one bounded artifact per request, stop on missing authority or conflicting scope; no autonomous outreach.

Test: use the example and failure above as model-evaluation cases; deterministic host gates are exercised separately in tests/test_reference.py.

Refresh: immutable published version; compare exact base/current/incoming resources, review changes and retain previous accepted work pins.

## Purpose
confirmed reconciliation or unresolved hold.

## When to use
A payment, refund or reconciliation is due.

## Inputs
accepted terms, payable, funds, approvals and provider status.

## Steps
Use the numbered procedure above in order; stop at a missing authority boundary.

## Output
confirmed reconciliation or unresolved hold.

## Quality checks
Confirm source/version status, permitted scope, exact output, accountable review, failure handling and no inferred Tool grant. Execute the worked and failure examples under the model evaluation plan before live assignment.

## Tools needed

- None granted: none; host grants required

## Limits

- none; host grants required
