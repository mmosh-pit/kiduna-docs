---
name: working-order-schedule
description: Reserve a qualified crew visit as a bounded local planning hold.
---
# Reserve a qualified crew visit without dispatch
## Purpose
Prevent overlapping crew promises while preserving owner choice. No actual dispatch or customer booking.
## When to use
An authorized coordinator requests one exact worker/site/asset visit window.
## Inputs
{
  "worker_id": "worker-1",
  "start": "2027-02-01T14:00:00Z",
  "end": "2027-02-01T16:30:00Z",
  "travel_hours": 0.75
}
## Steps
1. Resolve exact current site/asset, customer access, trade-qualified worker and paid travel/work scope. A customer preference is not a confirmed appointment.
2. Normalize start/end to UTC; check current qualification covering the entire visit, approved owner access window and all existing worker reservations. Preserve travel time in occupied capacity.
3. Reserve only a bounded synthetic planning hold after exact confirmation; hand it to a human coordinator for separate actual acceptance/dispatch. Cancellation releases future hold without erasing accepted work or obligations.
## Output
Exact UTC window, travel hours, reservation ID and dispatch_confirmed=false; held conditions produce explicit gaps without reserving.
## Quality checks
Current worker/site/asset/qualification, owner access and non-overlap including travel. Failed overlapping input and corrected later window are in examples/methods/schedule. Human coordinator accepts handoff; no arrival claimed.
## Tools needed
working-order.schedule, trusted current grants and qualified crew. Method grants no permissions. Teach → Refine → Test → Save preserves accepted commitments.

## Portable worked artifacts
This installable package includes worked-input.json, worked-failure.json and worked-result.json with actual synthetic values. The full kit also retains body-bearing human review and owner handoff in examples/methods/schedule/. Catalog composition examples summarize IDs/versions here to avoid self-referential hash content; full resolved bundles live at the stated kit path.


## Exact declarations and later review
The human report must include declared_facts: exact operation, tenant, case ID and revision, site, asset, and performed_inputs under this operation's typed input schema. The host compares every field with the immutable preparation input. For installation this includes actual declared model and quantity; for inspection the exact inspected scope; for service plans the visit count, fee and response terms; for training the represented learner, paid hours and stipend; for grants the exact fund, amount and restricted purpose. These are attributed human declarations, not inferred facts or a physical certificate. The remaining operation-specific findings, measurements, provenance, limitations and customer response still require meaningful accountable human content. A qualified human must reconcile narrative with structured facts; the reference does not claim to read natural-language truth or detect every false narrative. Never fill a new human report by silently copying a different asset's sample. A mismatch requires a separately authenticated corrected body and qualified review.

Canonical preparation includes input_parameters and an exact source_binding ID, version and digest. Each new delivery, review or closure resolves the originating method's current source eligibility and effect-specific grants: equipment custody, represented learner or restricted fund, including current agreement revision. A withdrawn unsafe method blocks dependent new current claims even when a historical receipt exists. An approved distinct replacement can support a new preparation and report; it cannot rebind the old preparation. Checkpoint restoration preserves these canonical withdrawals, receipts and lineages. Safe held quote, incident and warranty preparation still reports the current relevant holds and remains available under relevant authority.

New reviews require current independent human qualification. A prior accepted review retains its exact report digest and accepted qualification/scope snapshot; later departure alone does not erase that qualified historical review. Closure may consume it only while report integrity, current owner/customer acceptance, originating source, resource grants, prerequisite evidence and current lineage remain valid. Explicit review/report revocation or supersession prevents a new closure; an old immutable returned receipt remains evidence of the earlier event, not present clearance.

## Limits

- Use only the capabilities the kit allows: working-order.schedule
