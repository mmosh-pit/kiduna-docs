---
name: good-faith-atomic-aid-plan
description: Prepare the exact finite aid-plan outputs with scoped bodies, meaningful checks and human handoff.
version: 1.0.0
---
# Prepare one restriction-aware service plan — atomic preparation

## Purpose
No aid conditioned on belief; no beneficiary identities in shared vectors. Each operation below returns its own domain artifact, not an unrelated method summary.

## When to use
Use only the listed reviewed Action IDs in this finite Activity. Actual human/provider work remains unbound. Do not infer authority, safety, belief, money movement or delivery from this local preparation.

## Inputs
Every full typed request and expected body is retained in worked-cases.json. Nested tenant/project/resource/revision must match trusted current scope; missing references are blockers, never permission.

## Steps
Record the local aggregate need and explicit eligibility with no faith participation condition, compare 300 USD permitted demand against 500 restricted USD, and evaluate each program supervision/insurance/venue/complaint readiness line.

For each selected operation validate complete current scope/revision and preserve the resulting actual artifact body/hash; external/human execution is separately unbound.

### confirm-program-need
Tool: gf.aid-plan.prepare.

Input:
```json
{
  "request_id": "atomic-confirm-program-need",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "confirm-program-need",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "program-A",
    "resource_revision": 1,
    "data": {
      "program_id": "program-A",
      "partner_id": "local-program-partner-uncommitted",
      "aggregate_need": "12 meal portions for one occurrence",
      "eligibility": "actual local program terms require review",
      "faith_participation_condition": false
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "local-program-need-assessment",
  "program_id": "program-A",
  "partner_id": "local-program-partner-uncommitted",
  "aggregate_need": "12 meal portions for one occurrence",
  "eligibility": "actual local program terms require review",
  "faith_participation_condition": false,
  "state": "draft",
  "beneficiary_names": null
}
```

### allocate-restriction
Tool: gf.aid-plan.prepare.

Input:
```json
{
  "request_id": "atomic-allocate-restriction",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "allocate-restriction",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "program-A",
    "resource_revision": 1,
    "data": {
      "program_id": "program-A",
      "fund_id": "fund-A",
      "terms": "meals only; unspent follows donor terms",
      "requested_usd": 300,
      "available_usd": 500,
      "purpose_compatible": true
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "restricted-budget-allocation-proposal",
  "program_id": "program-A",
  "fund_id": "fund-A",
  "terms": "meals only; unspent follows donor terms",
  "requested_usd": 300,
  "available_usd": 500,
  "shortfall_usd": 0,
  "purpose_compatible": true,
  "state": "proposed",
  "allocated": false
}
```

### review-program
Tool: gf.aid-plan.prepare.

Input:
```json
{
  "request_id": "atomic-review-program",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "review-program",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "program-A",
    "resource_revision": 1,
    "data": {
      "program_id": "program-A",
      "program_revision": 1,
      "qualified_supervisor": false,
      "insurance_review": true,
      "venue_release": true,
      "complaints_route": true
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "qualified-program-readiness-draft",
  "program_id": "program-A",
  "program_revision": 1,
  "missing_conditions": [
    "qualified_supervisor"
  ],
  "state": "held",
  "actual_service_approved": false
}
```

## Output
The three exact kinds above correspond one-for-one to their promised Action effects. Stored bodies include current scope/revision and SHA256. An observation is attributed input awaiting actual qualified acceptance; an intent has no external effect.

## Limits
A missing mandatory input, wrong nested resource/project/revision or revoked grant denies the draft. Restore the actual scoped evidence and use a new request identity for changed payload. No aid conditioned on belief; no beneficiary identities in shared vectors. Domain-specific failure cases and corrected states are in tests/test_review_repairs.py; all 72 outputs are compared to their promised kind and computed values. No substitution of a reservation for inspection, a Scout for source comparison, a capacity budget for a grant application, or books for a rota is permitted.

## Quality checks
Use named test `test_atomic_aid_plan` plus `test_all_72_semantic_outputs_and_full_schema_denials`. Check exact body/hash, finite parent, known Tool, all expected domain fields and no inferred provider/human approval.

## Human handoff
qualified program reviewer. Owner role: organizer. stop future effects on revocation; reconcile attempts and preserve accepted obligations; provide named human handoff

## Tools needed

- gf.aid-plan.prepare
