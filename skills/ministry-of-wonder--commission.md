---
name: wonder-commission
description: Convert a buyer brief into a costed creative treatment and a bounded commission offer.
---
# Commission and format selection

## Purpose
Convert a buyer brief into a costed creative treatment and a bounded commission offer. This applies to a museum, civic festival, commercial attraction or theatre buyer; it does not promise attendance or transfer IP.
## When to use
Use when a creative request reaches the named producer. Do not use as evidence of live approval, professional qualification or deployed integration.

## Inputs
Use the typed case in worked-example.json plus exact tenant/project/resource revisions, source evidence and current caller scope. Resolve absent facts as hold states. Read the linked work Activity and accepted terms before proposing change.

## Steps
1. Identify the contracting buyer, beneficiary, intended audience, space envelope, run length, access needs and budget ceiling. Separate installation, touring, digital and education deliverables; ask who owns each asset and who operates the venue.
2. Develop two treatments and a no-build option. For each, enumerate visitor journey, performer interactions, fabrication and rehearsal days, specialist hazards, ticket capacity and lifecycle cost. Reject a treatment whose delivery needs exceed funded staff/equipment.
3. Hold a paid creative review with the local cultural/venue/access representatives. Freeze the chosen treatment revision, change-order threshold and cancellation liability. Obtain a separate human signatory and funded contract before purchasing or promising dates.

## Output
Produce the complete case outcome in worked-example.json, retain the input and reasons, and route to producer. Reviewer checks the named domain criteria, source identity and revision. Work completion, outcome observation and settlement remain separate. Capabilities: case.plan, finance.calculate; these method references confer no grants.

## Fully worked synthetic case
Input artifact:
```json
{
  "buyer": "synthetic Museum A",
  "project_id": "show:lantern",
  "revision": 1,
  "budget_usd": 24000,
  "audience": "families",
  "formats": [
    "puppetry",
    "miniature-world"
  ],
  "run_days": 6,
  "space_m2": 90
}
```
Applying the procedure yields this completed draft artifact:
```json
{
  "treatment": "Lantern City: table-height miniature town and live puppet host",
  "revision": 1,
  "deliverables": [
    "modular town",
    "30-minute script",
    "six run days",
    "access guide",
    "packing plan"
  ],
  "quote_usd": 22800,
  "included_revision_rounds": 2,
  "excluded": [
    "aerial work",
    "fire",
    "recording rights"
  ],
  "decision": "conditional commission"
}
```
Human handoff: producer receives this output with the original inputs, missing evidence and exact revision. In this synthetic case no external service is contacted and no professional approval is asserted.

## Limits
Buyer requests a flying puppet above visitors. Producer holds the change, removes overhead flight and returns revision 2 with a ground-supported shadow effect at the same ceiling. Technical reviewer signs the new layout; buyer acceptance remains a separate effect.
Retain the failed revision and result. The corrected artifact is a new revision with the changed field and reviewer evidence; affected downstream approvals are invalidated. Unaffected earned work and private evidence remain intact.

## Quality checks
Run the named case test in tests/test_reference.py: test_method_commission. This checks actual case structure and relevant deterministic domain controls; tests/evaluation-plan.md separates model and human evaluation. 

## Tools needed
Capabilities: case.plan, finance.calculate; current scoped grants and the named human reviewer are independent prerequisites. Teach → Refine → Test → Save preserves source imports and manual edits; publish a new immutable method version before runtime selection.

## Completed correction artifact
```json
{
  "treatment_revision": 2,
  "effect": "ground-supported shadow puppet",
  "quote_usd": 22800,
  "flying_effect": "removed",
  "buyer_acceptance": "required"
}
```
The named reviewer receives the failed and corrected revisions together. This artifact demonstrates the proposed handoff, not a real inspection, legal clearance or external effect.
