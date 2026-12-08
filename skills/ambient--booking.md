---
name: ambient-booking
description: Hold accommodation or tour inventory for an exactly scoped Ambient case.
---
# Hold accommodation or tour inventory
Version1.0.0; method does not grant permissions.

## When to use
A guest with current consent chooses an exact priced stay or tour.
Do not use for unconsented outreach, live payment, professional certification or broader site access.

## Inputs
```json
{
  "site_id": "site-tree",
  "guest_id": "guest-1",
  "unit_id": "unit-1",
  "start": "2027-06-01",
  "end": "2027-06-03",
  "quantity": 1,
  "price_revision": 1,
  "quote_usd": 360.0,
  "hold_minutes": 15
}
```
This is a synthetic worked input; live fields resolve through trusted host state.

## Steps
Read authoritative availability and active OTA reconciliation watermark. Resolve exact site, unit, guest consent, occupancy, dates, accepted cancellation terms and approved price revision. Recheck site readiness and current closures. Atomically reserve all requested unit-nights with an expiring hold; simultaneous callers cannot both obtain the same nights. A hold is not a confirmed booking or payment. Obtain guest acceptance and actual provider payment status through separate operations before confirmation. On delayed payment after expiry, reconcile money and offer a fresh hold or refund; never steal a later booking.

## Output
Expiring local inventory hold with exact dates, price and guest binding; mock only.
Accountable role: reservation coordinator. Output binds case, source revision and actual artifact digest; qualified independent review and separate owner closure are required for consequential delivery. The runtime result is an administrative record or local computation, never proof of physical truth.

## Worked case, decision, failure and correction
Guest-1 requests June 1–3, two nights at 180 USD. H-1 reserves unit-1 for 15 minutes at 360. Guest-2 conflicts and receives no itinerary or identity. After expiry, H-1 cannot confirm; the coordinator offers a fresh available slot with new acceptance.
The human handoff records exact artifact/revision and criterion result. Refusal or a blocked dependency preserves accepted obligations and routes to the named owner; do not replace missing evidence with model confidence.

## Capability and lifecycle
Use ambient.booking only after current principal/case/resource checks. Read its exact typed schema in Tools/registry.json. Review record and closure operation remain distinct. Teach → Refine → Test → Save creates a new immutable reviewed method version; imports remain quarantined and old accepted work stays pinned.

## Quality checks
Run tests/test_reference.py, test_operation_cases_booking via the generated operation-case matrix. Tests assert actual output meaning and changed-current-authority denial; model dialogue quality is not claimed.

## Purpose
Hold accommodation or tour inventory produces the exact scoped result described above, with human accountability and no inferred permission.

## Tools needed
Exact capability IDs are declared in manifest.json. Current host authority, resource rights and reviewed catalog eligibility are independently required. Imported scripts are not authorized.


## Revision 1.0.1 operational contract
A hold captures the complete guest/site/unit/dates/party/price/USD/deposit/cancellation/operator terms and digest. Present the full snapshot to the represented guest and run accept-booking-terms before payment confirmation. Each initial or replayed hold resolves current format evidence and permitted use/window. A cached hold reports current expired/consumed state separately from the immutable held-at-creation effect receipt; it never reserves again.

Repair evidence: tests/test_repairs.py. The four professional/event/learning methods include actual generated artifact bodies, review and closure in examples/04-service-handoffs/results.json; those synthetic reviewers attest preparation adequacy only, never physical completion.

## Limits

- Use only the capabilities the kit allows: ambient.booking
