---
name: good-faith-atomic-grant
description: Prepare the exact finite grant outputs with scoped bodies, meaningful checks and human handoff.
version: 1.0.0
---
# Prepare one grant and sponsor restriction review — atomic preparation

## Purpose
No submission, receipt promise, deductible claim or sponsor access to identities. Each operation below returns its own domain artifact, not an unrelated method summary.

## When to use
Use only the listed reviewed Action IDs in this finite Activity. Actual human/provider work remains unbound. Do not infer authority, safety, belief, money movement or delivery from this local preparation.

## Inputs
Every full typed request and expected body is retained in worked-cases.json. Nested tenant/project/resource/revision must match trusted current scope; missing references are blockers, never permission.

## Steps
Compare applicant documents and requested meals purpose to actual funder permitted/excluded uses and unspent/reporting restrictions. Draft the real 350 USD program application narrative/budget and a separate exact unsent portal submission payload; no funding or tax status is inferred.

For each selected operation validate complete current scope/revision and preserve the resulting actual artifact body/hash; external/human execution is separately unbound.

### check-funder
Tool: gf.grant.prepare.

Input:
```json
{
  "request_id": "atomic-check-funder",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "check-funder",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "program-A",
    "resource_revision": 1,
    "data": {
      "funder_id": "uncommitted-funder-A",
      "program_id": "program-A",
      "applicant_id": "actual-applicant-unformed",
      "applicant_eligible": false,
      "purpose": "meals",
      "allowed_purposes": [
        "meals",
        "accessible education"
      ],
      "excluded_uses": [
        "operating deficits",
        "conversion condition"
      ],
      "required_documents": [
        "actual legal applicant evidence",
        "program budget"
      ],
      "available_documents": [
        "program budget"
      ],
      "report_due": "2027-01-31",
      "unspent_rule": "follow actual donor return/release terms"
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "grant-eligibility-restriction-matrix",
  "funder_id": "uncommitted-funder-A",
  "program_id": "program-A",
  "applicant_id": "actual-applicant-unformed",
  "purpose": "meals",
  "allowed_purposes": [
    "meals",
    "accessible education"
  ],
  "excluded_uses": [
    "operating deficits",
    "conversion condition"
  ],
  "report_due": "2027-01-31",
  "unspent_rule": "follow actual donor return/release terms",
  "missing_documents": [
    "actual legal applicant evidence"
  ],
  "eligible_for_application_draft": false,
  "grant_received": false
}
```

### draft-application
Tool: gf.grant.prepare.

Input:
```json
{
  "request_id": "atomic-draft-application",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "draft-application",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "program-A",
    "resource_revision": 1,
    "data": {
      "applicant_id": "actual-applicant-unformed",
      "funder_id": "uncommitted-funder-A",
      "program_id": "program-A",
      "need_statement": "Proposed one-occurrence 12-meal service; no partner or beneficiary commitment evidenced.",
      "budget_lines": {
        "meal_supplies": 300,
        "access_materials": 50
      },
      "aggregate_output_target": "12 planned portions, not measured benefit",
      "restriction_commitments": [
        "no operating deficit subsidy",
        "no religious participation condition"
      ],
      "reporting_plan": "aggregate outputs and independent restricted-fund reconciliation"
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "grant-application-draft",
  "applicant_id": "actual-applicant-unformed",
  "funder_id": "uncommitted-funder-A",
  "program_id": "program-A",
  "need_statement": "Proposed one-occurrence 12-meal service; no partner or beneficiary commitment evidenced.",
  "requested_usd": 350,
  "budget_lines": {
    "meal_supplies": 300,
    "access_materials": 50
  },
  "aggregate_output_target": "12 planned portions, not measured benefit",
  "restriction_commitments": [
    "no operating deficit subsidy",
    "no religious participation condition"
  ],
  "reporting_plan": "aggregate outputs and independent restricted-fund reconciliation",
  "submitted": false,
  "partners_or_results_invented": false
}
```

### prepare-submission
Tool: gf.grant.prepare.

Input:
```json
{
  "request_id": "atomic-prepare-submission",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "prepare-submission",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "org-A",
    "resource_revision": 1,
    "data": {
      "application_digest": "0e8305ad42ac4796bc43b12832559ec925acffcddd6bb0cb06c12e58d660de06",
      "applicant_id": "actual-applicant-unformed",
      "signer_id": "actual-signer-unappointed",
      "account": "unbound-grant-portal",
      "deadline": "2027-01-31T17:00:00-05:00",
      "submission_payload": {
        "program_id": "program-A",
        "requested_usd": 350,
        "statement": "proposed service only; actual eligibility/authority required"
      }
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "exact-grant-submission-intent",
  "application_digest": "0e8305ad42ac4796bc43b12832559ec925acffcddd6bb0cb06c12e58d660de06",
  "applicant_id": "actual-applicant-unformed",
  "signer_id": "actual-signer-unappointed",
  "account": "unbound-grant-portal",
  "deadline": "2027-01-31T17:00:00-05:00",
  "submission_payload": {
    "program_id": "program-A",
    "requested_usd": 350,
    "statement": "proposed service only; actual eligibility/authority required"
  },
  "submitted": false
}
```

## Output
The three exact kinds above correspond one-for-one to their promised Action effects. Stored bodies include current scope/revision and SHA256. An observation is attributed input awaiting actual qualified acceptance; an intent has no external effect.

## Limits
A missing mandatory input, wrong nested resource/project/revision or revoked grant denies the draft. Restore the actual scoped evidence and use a new request identity for changed payload. No submission, receipt promise, deductible claim or sponsor access to identities. Domain-specific failure cases and corrected states are in tests/test_review_repairs.py; all 72 outputs are compared to their promised kind and computed values. No substitution of a reservation for inspection, a Scout for source comparison, a capacity budget for a grant application, or books for a rota is permitted.

## Quality checks
Use named test `test_atomic_grant` plus `test_all_72_semantic_outputs_and_full_schema_denials`. Check exact body/hash, finite parent, known Tool, all expected domain fields and no inferred provider/human approval.

## Human handoff
qualified grant and tax reviewer. Owner role: treasurer. stop future effects on revocation; reconcile attempts and preserve accepted obligations; provide named human handoff

## Tools needed

- gf.grant.prepare
