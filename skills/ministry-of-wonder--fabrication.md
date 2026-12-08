---
name: wonder-fabrication
description: Turn an approved experience into a maintainable technical package.
---
# Engineering, fabrication and acceptance

## Purpose
Turn an approved experience into a maintainable technical package. Engineers, fabricators and venue authorities own load, electrical, fire and life-safety judgments. The software never computes a safe rigging load or certifies a stunt.
## When to use
Use when a physical request reaches the named technical-director. Do not use as evidence of live approval, professional qualification or deployed integration.

## Inputs
Use the typed case in worked-example.json plus exact tenant/project/resource revisions, source evidence and current caller scope. Resolve absent facts as hold states. Read the linked work Activity and accepted terms before proposing change.

## Steps
1. Issue drawings, material schedule, revision register and hazard register. Separate ground-supported scenery from overhead loads, electrical distribution, flame, lasers, moving machinery and audience climbing; each specialist signs only their competence and jurisdiction.
2. Fabricate against the approved design. Keep material certificates, serial numbers, inspection dates, maintenance instructions and change records with the exact asset. Quarantine deviations until competent human reassessment.
3. Conduct factory acceptance and venue-specific commissioning, including egress/access and emergency rehearsal. Record defects and close them with evidence; a photo alone is not engineering signoff. Hand over operating and teardown limits to the stage manager.

## Output
Produce the complete case outcome in worked-example.json, retain the input and reasons, and route to technical-director. Reviewer checks the named domain criteria, source identity and revision. Work completion, outcome observation and settlement remain separate. Capabilities: inspection.check, gear.inspect; these method references confer no grants.

## Fully worked synthetic case
Input artifact:
```json
{
  "asset_id": "asset:town",
  "asset_revision": 3,
  "project_id": "show:lantern",
  "defects": [
    "sharp edge panel B"
  ],
  "inspection_revision": 2,
  "operator_manual_revision": 3
}
```
Applying the procedure yields this completed draft artifact:
```json
{
  "release": "held",
  "defect_ticket": "defect:panel-B",
  "required_reinspection": "asset revision 3 by technical director",
  "packing": "four numbered cases",
  "maintenance": "before each setup"
}
```
Human handoff: technical-director receives this output with the original inputs, missing evidence and exact revision. In this synthetic case no external service is contacted and no professional approval is asserted.

## Limits
An old inspection for revision 2 is not accepted for revision 3. Fabricator rounds and guards the edge, creates revision 4, and the competent reviewer records a new scoped inspection before load-in.
Retain the failed revision and result. The corrected artifact is a new revision with the changed field and reviewer evidence; affected downstream approvals are invalidated. Unaffected earned work and private evidence remain intact.

## Quality checks
Run the named case test in tests/test_reference.py: test_method_fabrication. This checks actual case structure and relevant deterministic domain controls; tests/evaluation-plan.md separates model and human evaluation. 

## Tools needed
Capabilities: inspection.check, gear.inspect; current scoped grants and the named human reviewer are independent prerequisites. Teach → Refine → Test → Save preserves source imports and manual edits; publish a new immutable method version before runtime selection.

## Completed correction artifact
```json
{
  "asset_id": "asset:town",
  "asset_revision": 4,
  "defect": "panel-B edge corrected",
  "inspection": "new exact revision4 review required",
  "prior_inspection_reused": false
}
```
The named reviewer receives the failed and corrected revisions together. This artifact demonstrates the proposed handoff, not a real inspection, legal clearance or external effect.
