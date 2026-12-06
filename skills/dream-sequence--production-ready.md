---
name: production-ready
description: Make a producer go/no-go packet for real physical work
---
# Purpose

## Steps

Make a producer go/no-go packet for real physical work for Dream Sequence, a proposed DUNA.
# When to use it
Use for the stated result within current tenant/project authority. It is a method, never a grant or professional credential.
# Inputs
{
  "worker": "synthetic:sound",
  "hours": 8,
  "rate_usd": 50,
  "multiplier": 1,
  "fringe_rate": 0.2
}
Inputs above are synthetic examples; actual private assets require separate consent/ACL.
# Process
1. Fix accountable contracting producer/employer, legal project scope, first travel/rehearsal/shoot date, union pathway and payroll provider. P01 describes only one US path; competent local professional chooses actual agreement.
2. Break down script into cast/crew days, locations, equipment and hazardous scenes. Obtain lawful rate/fringe/overtime estimates; payroll.prepare computes proposed totals but never asserts legal sufficiency.
3. Reserve equipment and locations with exact times, custodian, permits, insurance and technician checks. Confirm qualified staffing and simultaneous supervision; an overlap or missing backup is a blocker.
4. Collect human safety decisions and special plans for stunts/weapons/intimacy/minors/drones. Call sheet contains only permitted recipients and protected location data. AI cannot certify the set safe.
5. Producer signs go/no-go only after labor clearance, funded accepted terms, resources and qualified safety evidence. On gear fault quarantine and seek authorized substitute; recheck capacity/safety before resumption.
6. At wrap data technician verifies two checksum copies, returns gear with condition observations and hands post supervisor a manifest plus unresolved incident/payroll issues.
# Expected output
See worked-example.json for exact intermediate/final fields and status. Return source/terms revisions, responsible human, unresolved gates and permitted next step; never infer legal approval, paid status or impact.
# Worked example
{
  "input": {
    "worker": "synthetic:sound",
    "hours": 8,
    "rate_usd": 50,
    "multiplier": 1,
    "fringe_rate": 0.2
  },
  "payroll_output": {
    "gross_usd": 400,
    "fringe_usd": 80,
    "cost_usd": 480,
    "paid": false
  },
  "packet": {
    "employer": "synthetic:producer-company",
    "union_clearance": "missing actual evidence",
    "camera_hold": "synthetic 09:00\u201317:00",
    "hazard_review": "qualified human required",
    "go_no_go": "NO-GO until actual evidence"
  },
  "recovery": "replace unsafe camera with authorized inspected asset; preserve crew terms and revised call-sheet consent"
}
# Quality checks and failures
Check current scope/revision and each method-specific decision above. Deny missing evidence or consent; preserve accepted obligations and private boundaries. Test test_quote_and_payroll_values exercises the meaningful result/failure; model dialogue quality remains not run.
# Capabilities and handoff
payroll.prepare, resource.reserve, media.checksum, record.observe. Callable synthetic adapters are in reference/services.py; host/provider capability remains unbound. Human decision owner follows role in work catalog.
# Versioning
Teach -> Refine -> Test -> Save exact-base proposals. 1.0.0 candidate was repaired before release; failed independent review remains pending recheck. No prior published release/real accepted terms replaced.

Complete executable synthetic input/output case: `examples/method-cases/production-ready.json` (kit-root path). The trace includes actual calculations/records, blocked branch, correction and named human handoff. This is offline evidence, not model dialogue or professional approval.

## Purpose

- Make a producer go/no-go packet for real physical work

## When to use

- Make a producer go/no-go packet for real physical work

## Inputs

- scope
- source/terms revisions
- current authority

## Output

- reviewable draft and blockers

## Quality checks

- tests/test_repairs.py::test_quote_and_payroll_values
- Reviewed by: domain method steward unresolved

## Tools needed

- payroll.prepare
- resource.reserve
- media.checksum
- record.observe

## Limits

- Use only the capabilities the kit names for this skill: payroll.prepare, resource.reserve, media.checksum, record.observe
