---
name: ambient-refund
description: Reconcile cancellation and refund for an exactly scoped Ambient case.
---
# Reconcile cancellation and refund
Version1.0.0; method does not grant permissions.

## When to use
A cancellation or dispute requires a precise liability disposition.
Do not use for unconsented outreach, live payment, professional certification or broader site access.

## Inputs
```json
{
  "booking_id": "booking-1",
  "account_id": "account-client",
  "amount_usd": 360.0,
  "reason": "operator-closure"
}
```
This is a synthetic worked input; live fields resolve through trusted host state.

## Steps
Retrieve immutable booking terms and payment ledger, cancellation reason and operator responsibility. Compute eligible remaining refund after prior refunds and chargebacks; do not count host pass-through as DUNA revenue. Verify exact receiving account belongs to the original payer and is currently permitted. Prepare one refund intent; this reference posts an explicit synthetic ledger refund only. Real provider uncertainty enters reconciliation and prevents duplicate dispatch. Release inventory separately under the site operator; deposits remain liabilities until reconciled disposition.

## Output
Local refund ledger entry with remaining refundable balance and immutable booking link.
Accountable role: finance steward. Output binds case, source revision and actual artifact digest; qualified independent review and separate owner closure are required for consequential delivery. The runtime result is an administrative record or local computation, never proof of physical truth.

## Worked case, decision, failure and correction
B-1 collected 360, prior refund 100, chargeback 0: 260 remains. A request for 360 now fails; corrected 260 posts once and remaining becomes zero. Changed receiving account or replay after recipient revocation fails even when the old result was cached.
The human handoff records exact artifact/revision and criterion result. Refusal or a blocked dependency preserves accepted obligations and routes to the named owner; do not replace missing evidence with model confidence.

## Capability and lifecycle
Use ambient.refund only after current principal/case/resource checks. Read its exact typed schema in Tools/registry.json. Review record and closure operation remain distinct. Teach → Refine → Test → Save creates a new immutable reviewed method version; imports remain quarantined and old accepted work stays pinned.

## Quality checks
Run tests/test_reference.py, test_operation_cases_refund via the generated operation-case matrix. Tests assert actual output meaning and changed-current-authority denial; model dialogue quality is not claimed.

## Purpose
Reconcile cancellation and refund produces the exact scoped result described above, with human accountability and no inferred permission.

## Tools needed
Exact capability IDs are declared in manifest.json. Current host authority, resource rights and reviewed catalog eligibility are independently required. Imported scripts are not authorized.


## Revision 1.0.1 operational contract
Use the immutable accepted booking snapshot and original payment liability, current authorized payer account, owner, guest consent and balance less refunds/chargebacks. A later listing price/terms/site revision does not rewrite the accepted contract or block an otherwise authorized operator-closure refund. Require separate exact human amount/reason authorization. Replayed effects return their past receipt without paying again.

Repair evidence: tests/test_repairs.py. The four professional/event/learning methods include actual generated artifact bodies, review and closure in examples/04-service-handoffs/results.json; those synthetic reviewers attest preparation adequacy only, never physical completion.


Checkpoint recovery uses the current host effect journal and booking ledger outside the session checkpoint. Restore overlays current balances and exact receipts. Replay after an old pre-refund checkpoint returns the original receipt, even through the refund workflow; it cannot create a second transfer.

## Limits

- Use only the capabilities the kit allows: ambient.refund
