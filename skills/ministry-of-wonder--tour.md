---
name: wonder-tour
description: Create a feasible touring advance and custody chain including rest, freight, insurance, storage and damaged-equipment recovery.
---
# Tour routing, transport and equipment custody

## Purpose
Create a feasible touring advance and custody chain including rest, freight, insurance, storage and damaged-equipment recovery. A route estimate is not a transport permit or driver-hours determination.
## When to use
Use when a physical request reaches the named tour-manager. Do not use as evidence of live approval, professional qualification or deployed integration.

## Inputs
Use the typed case in worked-example.json plus exact tenant/project/resource revisions, source evidence and current caller scope. Resolve absent facts as hold states. Read the linked work Activity and accepted terms before proposing change.

## Steps
1. Build route alternatives from venue windows, travel duration, load-in/out, rest, skilled crew and equipment availability. Compare full costs including empty returns, customs where relevant and storage. Local transport specialists approve actual driving and labor constraints.
2. Reserve exact serialised gear and crew only with scoped grants. Record outgoing condition, case inventory, custodian handoff and insurance responsibility. A shared projector cannot occupy overlapping bookings.
3. On arrival reconcile every case, quarantine damage and repeat affected inspection. Notify receiving venue of reduced format or cancellation. At teardown reconcile missing parts, reset maintenance due, store dry under approved conditions and close custody separately from the performance.

## Output
Produce the complete case outcome in worked-example.json, retain the input and reasons, and route to tour-manager. Reviewer checks the named domain criteria, source identity and revision. Work completion, outcome observation and settlement remain separate. Capabilities: resource.reserve, gear.inspect; these method references confer no grants.

## Fully worked synthetic case
Input artifact:
```json
{
  "tour_id": "tour:lantern",
  "legs": [
    {
      "from": "A",
      "to": "B",
      "travel_hours": 3,
      "load_hours": 2,
      "rest_hours": 11
    }
  ],
  "asset_id": "asset:projector",
  "asset_revision": 2,
  "condition": "cracked-lens"
}
```
Applying the procedure yields this completed draft artifact:
```json
{
  "dispatch": "hold",
  "asset_status": "quarantined",
  "alternative": "ground-supported puppet-only format",
  "replacement_cost_estimate_usd": 600,
  "custody_case": "gear:42"
}
```
Human handoff: tour-manager receives this output with the original inputs, missing evidence and exact revision. In this synthetic case no external service is contacted and no professional approval is asserted.

## Limits
A second venue requests the same projector during repair. Deny reservation; technical lead approves a separately inspected replacement revision and producer approves the extra rental before a new dispatch.
Retain the failed revision and result. The corrected artifact is a new revision with the changed field and reviewer evidence; affected downstream approvals are invalidated. Unaffected earned work and private evidence remain intact.

## Quality checks
Run the named case test in tests/test_reference.py: test_method_tour. This checks actual case structure and relevant deterministic domain controls; tests/evaluation-plan.md separates model and human evaluation. 

## Tools needed
Capabilities: resource.reserve, gear.inspect; current scoped grants and the named human reviewer are independent prerequisites. Teach → Refine → Test → Save preserves source imports and manual edits; publish a new immutable method version before runtime selection.

## Completed correction artifact
```json
{
  "asset_id": "asset:replacement-projector",
  "asset_revision": 1,
  "old_asset_status": "quarantined",
  "additional_rental_usd": 600,
  "dispatch": "requires new exact inspection and producer approval"
}
```
The named reviewer receives the failed and corrected revisions together. This artifact demonstrates the proposed handoff, not a real inspection, legal clearance or external effect.
