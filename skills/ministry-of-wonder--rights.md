---
name: wonder-rights
description: Build a complete rights inventory for a named show and exact asset revision, including script, music composition/master, choreography, images, performer recording/likeness and software.
---
# Title, performer and territory rights

## Purpose
Build a complete rights inventory for a named show and exact asset revision, including script, music composition/master, choreography, images, performer recording/likeness and software. A public performance license does not imply recording or sublicense rights; illusion methods and trade secrets need separate counsel analysis.
## When to use
Use when a rights request reaches the named rights-steward. Do not use as evidence of live approval, professional qualification or deployed integration.

## Inputs
Use the typed case in worked-example.json plus exact tenant/project/resource revisions, source evidence and current caller scope. Resolve absent facts as hold states. Read the linked work Activity and accepted terms before proposing change.

## Steps
1. Hash each deliverable and enumerate required rights by use, territory, dates, audience and platform. Require evidence for every required category rather than one clearance flag.
2. Compare each immutable grant with tenant, project, asset, revision, rights category, dates and geography. Normalize timestamps to UTC. Record conflicts, exclusions, sublicensing and withdrawal rights; absent proof holds the affected use.
3. Rights professional examines chain of title and contract limits. Prepare the permitted exploitation window and credits schedule. Notify production and distribution internally; an external license requires signatory approval. At expiry pause new use and resolve remaining accepted obligations.

## Output
Produce the complete case outcome in worked-example.json, retain the input and reasons, and route to rights-steward. Reviewer checks the named domain criteria, source identity and revision. Work completion, outcome observation and settlement remain separate. Capabilities: rights.check; these method references confer no grants.

## Fully worked synthetic case
Input artifact:
```json
{
  "project_id": "show:lantern",
  "asset_id": "asset:score",
  "asset_revision": 2,
  "required": [
    "composition",
    "master"
  ],
  "territory": "US",
  "use": "live",
  "at": "2027-02-01T18:00:00-05:00"
}
```
Applying the procedure yields this completed draft artifact:
```json
{
  "decision": "hold",
  "missing": [
    "master"
  ],
  "permitted_uses": [],
  "rights_matrix": [
    {
      "category": "composition",
      "grant": "rg:1",
      "status": "matched"
    },
    {
      "category": "master",
      "grant": null,
      "status": "missing"
    }
  ]
}
```
Human handoff: rights-steward receives this output with the original inputs, missing evidence and exact revision. In this synthetic case no external service is contacted and no professional approval is asserted.

## Limits
A composition license for another show is rejected even with the same composer. After rg:2 is supplied for show:lantern, asset:score revision 2, live US through February, result becomes eligible-for-human-clearance. No safety or legal certification is implied.
Retain the failed revision and result. The corrected artifact is a new revision with the changed field and reviewer evidence; affected downstream approvals are invalidated. Unaffected earned work and private evidence remain intact.

## Quality checks
Run the named case test in tests/test_reference.py: test_method_rights. This checks actual case structure and relevant deterministic domain controls; tests/evaluation-plan.md separates model and human evaluation. 

## Tools needed
Capabilities: rights.check; current scoped grants and the named human reviewer are independent prerequisites. Teach → Refine → Test → Save preserves source imports and manual edits; publish a new immutable method version before runtime selection.

## Completed correction artifact
```json
{
  "asset_id": "asset:score",
  "asset_revision": 2,
  "project_id": "show:lantern",
  "territory": "US",
  "use": "live",
  "grants": [
    "rg:1",
    "rg:2"
  ],
  "missing": [],
  "decision": "eligible-for-human-clearance"
}
```
The named reviewer receives the failed and corrected revisions together. This artifact demonstrates the proposed handoff, not a real inspection, legal clearance or external effect.
