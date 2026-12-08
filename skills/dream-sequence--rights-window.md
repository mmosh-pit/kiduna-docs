---
name: rights-window
description: Build and check a title-specific rights matrix
---
# Purpose

## Steps

Build and check a title-specific rights matrix for Dream Sequence, a proposed DUNA.
# When to use it
Use for the stated result within current tenant/project authority. It is a method, never a grant or professional credential.
# Inputs
{
  "input_ref": "reference/fixtures.json#rights_target-and-rights",
  "check": {
    "media": "screening",
    "territory": "US",
    "at": "2027-01-20T19:00:00Z"
  },
  "output": {
    "inventory": [
      "underlying-1",
      "music-1",
      "performer-1"
    ],
    "coverage": true,
    "not_professional_certification": true
  },
  "failure": {
    "remove": "music-1",
    "result": "required right missing; release blocked"
  },
  "recovery": "review licensed replacement, new master and evidence revisions; rerun inventory/QC"
}
Inputs above are synthetic examples; actual private assets require separate consent/ACL.
# Process
1. Identify target tenant/project/title, exact master hash and revision. Break down underlying work, music composition/master, each performer/likeness, archival/locations/artwork and promotion. No music/performer use requires reviewed not-applicable evidence rather than omission.
2. For each required right collect owner/licensee, medium, territory, exclusivity, start/end UTC, signed evidence hash and revision, restrictions and legal-review owner. Copy source claims as reported until human clearance is evidenced.
3. Pass explicit required-right inventory and matching target records to rights.check. Reject unrelated title/master, missing inventory item, invalid interval, unreviewed/revoked evidence or exclusive collisions for the same right.
4. If cue is missing, pause only affected release. Obtain actual license or replace cue; create new master/version and rebind every applicable record. Never reuse clearance from the old master without human review.
5. Rights steward hands matrix and exceptions to counsel and producer. A synthetic coverage result does not establish legal title or professional approval.
# Expected output
See worked-example.json for exact intermediate/final fields and status. Return source/terms revisions, responsible human, unresolved gates and permitted next step; never infer legal approval, paid status or impact.
# Worked example
{
  "input_ref": "reference/fixtures.json#rights_target-and-rights",
  "check": {
    "media": "screening",
    "territory": "US",
    "at": "2027-01-20T19:00:00Z"
  },
  "output": {
    "inventory": [
      "underlying-1",
      "music-1",
      "performer-1"
    ],
    "coverage": true,
    "not_professional_certification": true
  },
  "failure": {
    "remove": "music-1",
    "result": "required right missing; release blocked"
  },
  "recovery": "review licensed replacement, new master and evidence revisions; rerun inventory/QC"
}
# Quality checks and failures
Check current scope/revision and each method-specific decision above. Deny missing evidence or consent; preserve accepted obligations and private boundaries. Test test_rights_inventory_and_unrelated_title exercises the meaningful result/failure; model dialogue quality remains not run.
# Capabilities and handoff
rights.check, record.observe, review.record. Callable synthetic adapters are in reference/services.py; host/provider capability remains unbound. Human decision owner follows role in work catalog.
# Versioning
Teach -> Refine -> Test -> Save exact-base proposals. 1.0.0 candidate was repaired before release; failed independent review remains pending recheck. No prior published release/real accepted terms replaced.

Complete executable synthetic input/output case: `examples/method-cases/rights-window.json` (kit-root path). The trace includes actual calculations/records, blocked branch, correction and named human handoff. This is offline evidence, not model dialogue or professional approval.

## Purpose

- Build and check a title-specific rights matrix

## When to use

- Build and check a title-specific rights matrix

## Inputs

- scope
- source/terms revisions
- current authority

## Output

- reviewable draft and blockers

## Quality checks

- tests/test_repairs.py::test_rights_inventory_and_unrelated_title
- Reviewed by: domain method steward unresolved

## Tools needed

- rights.check
- record.observe
- review.record

## Limits

- Use only the capabilities the kit names for this skill: rights.check, record.observe, review.record
