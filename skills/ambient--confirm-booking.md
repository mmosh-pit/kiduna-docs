---
name: ambient-confirm-booking
description: Confirm a funded held booking for an exactly scoped Ambient case.
---
# Confirm a funded held booking
Version1.0.0; method does not grant permissions.

## When to use
A held reservation has an exact reconciled payment and guest acceptance.
Do not use for unconsented outreach, live payment, professional certification or broader site access.

## Inputs
```json
{
  "hold_id": "hold-1",
  "payment_id": "payment-1"
}
```
This is a synthetic worked input; live fields resolve through trusted host state.

## Steps
Reload the hold, canonical site and unit, current permit, price revision, guest consent and exact accepted terms. Require the payment account, currency, amount, guest and hold to match and its outcome to be settled in the trusted provider ledger. Reject expired holds, later OTA conflicts and changed price/permit/closure. Consume the hold atomically and create a confirmed booking; preserve the accepted snapshot and liabilities. A provider timeout is unknown, not failure; reconcile before another charge.

## Output
Confirmed local booking preserving acceptance and payment references.
Accountable role: reservation coordinator. Output binds case, source revision and actual artifact digest; qualified independent review and separate owner closure are required for consequential delivery. The runtime result is an administrative record or local computation, never proof of physical truth.

## Worked case, decision, failure and correction
H-1 at 360 USD binds P-1 settled to the same guest/hold. Confirmation produces B-1, not another charge. A payment for H-2 or for 350 USD is rejected; coordinator reconciles exact balance before retry. A storm hold blocks both first attempt and replay.
The human handoff records exact artifact/revision and criterion result. Refusal or a blocked dependency preserves accepted obligations and routes to the named owner; do not replace missing evidence with model confidence.

## Capability and lifecycle
Use ambient.confirm-booking only after current principal/case/resource checks. Read its exact typed schema in Tools/registry.json. Review record and closure operation remain distinct. Teach → Refine → Test → Save creates a new immutable reviewed method version; imports remain quarantined and old accepted work stays pinned.

## Quality checks
Run tests/test_reference.py, test_operation_cases_confirm_booking via the generated operation-case matrix. Tests assert actual output meaning and changed-current-authority denial; model dialogue quality is not claimed.

## Purpose
Confirm a funded held booking produces the exact scoped result described above, with human accountability and no inferred permission.

## Tools needed
Exact capability IDs are declared in manifest.json. Current host authority, resource rights and reviewed catalog eligibility are independently required. Imported scripts are not authorized.


## Revision 1.0.1 operational contract
Require exact current guest representation and an accepted booking-terms snapshot, then verify matching settled payment and current hold, evidence, permit, quote, inventory and consent. Missing acceptance or changed terms before confirmation requires a new guest decision. The confirmed record preserves the accepted snapshot for historical obligations.

Repair evidence: tests/test_repairs.py. The four professional/event/learning methods include actual generated artifact bodies, review and closure in examples/04-service-handoffs/results.json; those synthetic reviewers attest preparation adequacy only, never physical completion.

## Limits

- Use only the capabilities the kit allows: ambient.confirm-booking
