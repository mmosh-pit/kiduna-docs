---
name: ambient-guest-service
description: Plan arrival and turnover for an exactly scoped Ambient case.
---
# Plan arrival and turnover
Version1.0.0; method does not grant permissions.

## When to use
A confirmed stay needs accessible arrival, safe handoff and readiness for the next guest.
Do not use for unconsented outreach, live payment, professional certification or broader site access.

## Inputs
```json
{
  "site_id": "site-tree",
  "booking_id": "booking-1",
  "checks": [
    "accessibility-confirmed",
    "arrival-contact",
    "water-sanitation",
    "cleaning",
    "maintenance",
    "emergency-briefing"
  ]
}
```
This is a synthetic worked input; live fields resolve through trusted host state.

## Steps
Collect only requested access/support information privately with the guest. Match room description and access route honestly; offer alternatives rather than inferring ability. Give exact location only to permitted booked recipients through an authorized channel. Human host verifies arrival, orientation, occupancy and emergency contact; no-photo check-in is available. At departure inspect against pre-stay condition, document lost property privately, clean and replenish, then maintenance signs the unit ready. A failed sanitation or structural check quarantines the unit and triggers rebooking/refund handling.

## Output
Arrival/turnover checklist with unresolved items, qualified human signoff references and no private itinerary in public summaries.
Accountable role: host operations lead. Output binds case, source revision and actual artifact digest; qualified independent review and separate owner closure are required for consequential delivery. The runtime result is an administrative record or local computation, never proof of physical truth.

## Worked case, decision, failure and correction
B-1 needs six checks; five attestations exist but water-sanitation is missing. Output identifies that gate and does not release the unit. Host obtains the competent water result, reviewer validates its site/date, and a revised checklist can support human readiness.
The human handoff records exact artifact/revision and criterion result. Refusal or a blocked dependency preserves accepted obligations and routes to the named owner; do not replace missing evidence with model confidence.

## Capability and lifecycle
Use ambient.guest-service only after current principal/case/resource checks. Read its exact typed schema in Tools/registry.json. Review record and closure operation remain distinct. Teach → Refine → Test → Save creates a new immutable reviewed method version; imports remain quarantined and old accepted work stays pinned.

## Quality checks
Run tests/test_reference.py, test_operation_cases_guest_service via the generated operation-case matrix. Tests assert actual output meaning and changed-current-authority denial; model dialogue quality is not claimed.

## Purpose
Plan arrival and turnover produces the exact scoped result described above, with human accountability and no inferred permission.

## Tools needed
Exact capability IDs are declared in manifest.json. Current host authority, resource rights and reviewed catalog eligibility are independently required. Imported scripts are not authorized.


## Revision 1.0.1 operational contract
Arrival and turnover results are current preparations. Same request or workflow replay re-evaluates actual current service checks; an old completed checklist does not survive removal of water/sanitation evidence. A prior monetary effect receipt remains immutable and is never re-dispatched.

Repair evidence: tests/test_repairs.py. The four professional/event/learning methods include actual generated artifact bodies, review and closure in examples/04-service-handoffs/results.json; those synthetic reviewers attest preparation adequacy only, never physical completion.

## Limits

- Use only the capabilities the kit allows: ambient.guest-service
