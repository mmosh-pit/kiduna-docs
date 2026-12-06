---
name: wonder-licensing
description: License a modular exhibit, magic/theatre format or dome master to a specific operator with territory, dates, technical obligations, training, royalties and withdrawal terms.
---
# Museum licenses and experience distribution

## Purpose
License a modular exhibit, magic/theatre format or dome master to a specific operator with territory, dates, technical obligations, training, royalties and withdrawal terms. License revenue is not proof of public benefit.
## When to use
Use when a rights request reaches the named licensing-lead. Do not use as evidence of live approval, professional qualification or deployed integration.

## Inputs
Use the typed case in worked-example.json plus exact tenant/project/resource revisions, source evidence and current caller scope. Resolve absent facts as hold states. Read the linked work Activity and accepted terms before proposing change.

## Steps
1. Assemble the title/asset/rights inventory and technical/operator manual. Identify sublicensing limits and confidential magic methods; grant the minimum access needed for trained operators.
2. Prepare contract schedules for term, territory, language, venue count, fee/minimum guarantee or royalty basis, reporting, insurance, accessibility and inspection responsibilities. Use legal review for enforceability and local tax treatment.
3. Deliver only exact approved masters and training. Reconcile usage statements to authorized dates/venues, calculate royalties, handle dispute/underpayment and terminate new use when rights or safety conditions lapse. Preserve prior customer obligations and audit evidence.

## Output
Produce the complete case outcome in worked-example.json, retain the input and reasons, and route to licensing-lead. Reviewer checks the named domain criteria, source identity and revision. Work completion, outcome observation and settlement remain separate. Capabilities: license.calculate, rights.check; these method references confer no grants.

## Fully worked synthetic case
Input artifact:
```json
{
  "license_id": "license:1",
  "project_id": "show:lantern",
  "asset_id": "asset:town",
  "asset_revision": 4,
  "territory": "US",
  "venues": 1,
  "admissions": 1200,
  "royalty_usd_per_admission": 1.5,
  "minimum_guarantee_usd": 1500
}
```
Applying the procedure yields this completed draft artifact:
```json
{
  "earned_royalty_usd": 1800,
  "additional_due_usd": 300,
  "permitted_venues": 1,
  "export": "requires exact rights and signatory approval"
}
```
Human handoff: licensing-lead receives this output with the original inputs, missing evidence and exact revision. In this synthetic case no external service is contacted and no professional approval is asserted.

## Limits
Licensee proposes a second venue in Canada. Existing US one-venue grant denies export. Prepare a separate amendment after rights, tax and technical review; do not expand the old license by changing a location field.
Retain the failed revision and result. The corrected artifact is a new revision with the changed field and reviewer evidence; affected downstream approvals are invalidated. Unaffected earned work and private evidence remain intact.

## Quality checks
Run the named case test in tests/test_reference.py: test_method_licensing. This checks actual case structure and relevant deterministic domain controls; tests/evaluation-plan.md separates model and human evaluation. 

## Tools needed
Capabilities: license.calculate, rights.check; current scoped grants and the named human reviewer are independent prerequisites. Teach → Refine → Test → Save preserves source imports and manual edits; publish a new immutable method version before runtime selection.

## Completed correction artifact
```json
{
  "license_id": "license:1",
  "current_territory": "US",
  "current_venues": 1,
  "canadian_export": "held",
  "amendment_id": "license:1:amendment2",
  "requires": [
    "territory rights",
    "local tax review",
    "technical acceptance"
  ]
}
```
The named reviewer receives the failed and corrected revisions together. This artifact demonstrates the proposed handoff, not a real inspection, legal clearance or external effect.
