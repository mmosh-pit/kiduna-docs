---
name: wonder-venue
description: Produce one venue advance packet for one performance/site revision.
---
# Venue advance, permits and access

## Purpose
Produce one venue advance packet for one performance/site revision. Local occupancy, permits, insurance and accessibility are unresolved until the venue and relevant competent authorities provide actual evidence.
## When to use
Use when a physical request reaches the named venue-lead. Do not use as evidence of live approval, professional qualification or deployed integration.

## Inputs
Use the typed case in worked-example.json plus exact tenant/project/resource revisions, source evidence and current caller scope. Resolve absent facts as hold states. Read the linked work Activity and accepted terms before proposing change.

## Steps
1. Confirm contracting entity, dimensions, power, truck access, audience routes, dressing/quiet spaces, toilets, emergency access and local restrictions. Request permits and inspection evidence from the accountable venue lead; do not infer permission from a booking.
2. Walk the audience and worker routes with access and safety leads. Set sellable capacity to the most restrictive approved capacity, staffing limit and format throughput. Include equal access to applicable ticket channels and accessible seating.
3. Freeze layout, named duty manager, emergency communication, safe stop/restart authority, weather/cancellation decision points and evacuation assistance. Compare each approval to venue, show, asset revision, operating window and jurisdiction before doors.

## Output
Produce the complete case outcome in worked-example.json, retain the input and reasons, and route to venue-lead. Reviewer checks the named domain criteria, source identity and revision. Work completion, outcome observation and settlement remain separate. Capabilities: inspection.check, capacity.calculate; these method references confer no grants.

## Fully worked synthetic case
Input artifact:
```json
{
  "venue_id": "venue:A",
  "project_id": "show:lantern",
  "layout_revision": 2,
  "occupancy_limit": 80,
  "staff_limit": 72,
  "format_limit": 60,
  "inspection_expires_at": "2027-02-01T22:00:00Z",
  "show_at": "2027-02-01T23:00:00Z"
}
```
Applying the procedure yields this completed draft artifact:
```json
{
  "sellable_capacity": 60,
  "doors": "hold",
  "reason": "inspection expires before show",
  "owner": "venue-lead",
  "next_artifact": "revalidated advance packet"
}
```
Human handoff: venue-lead receives this output with the original inputs, missing evidence and exact revision. In this synthetic case no external service is contacted and no professional approval is asserted.

## Limits
The booking agent supplies a permit for venue:B. Reject it. Venue:A duty manager obtains applicable current evidence for layout 2 and a signed access/emergency packet; only then stage manager can consider opening.
Retain the failed revision and result. The corrected artifact is a new revision with the changed field and reviewer evidence; affected downstream approvals are invalidated. Unaffected earned work and private evidence remain intact.

## Quality checks
Run the named case test in tests/test_reference.py: test_method_venue. This checks actual case structure and relevant deterministic domain controls; tests/evaluation-plan.md separates model and human evaluation. 

## Tools needed
Capabilities: inspection.check, capacity.calculate; current scoped grants and the named human reviewer are independent prerequisites. Teach → Refine → Test → Save preserves source imports and manual edits; publish a new immutable method version before runtime selection.

## Completed correction artifact
```json
{
  "venue_id": "venue:A",
  "layout_revision": 2,
  "capacity": 60,
  "wrong_venue_permit_rejected": true,
  "advance_packet_revision": 3,
  "doors": "await duty-manager decision"
}
```
The named reviewer receives the failed and corrected revisions together. This artifact demonstrates the proposed handoff, not a real inspection, legal clearance or external effect.
