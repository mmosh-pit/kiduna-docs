---
name: good-faith-atomic-needs
description: Prepare the exact finite needs outputs with scoped bodies, meaningful checks and human handoff.
version: 1.0.0
---
# Capture one organization’s practical needs — atomic preparation

## Purpose
Do not require belief, donor list or pastoral narrative. Each operation below returns its own domain artifact, not an unrelated method summary.

## When to use
Use only the listed reviewed Action IDs in this finite Activity. Actual human/provider work remains unbound. Do not infer authority, safety, belief, money movement or delivery from this local preparation.

## Inputs
Every full typed request and expected body is retained in worked-cases.json. Nested tenant/project/resource/revision must match trusted current scope; missing references are blockers, never permission.

## Steps
Verify the stated representative against the evidence’s organization/scope, capture one redacted burden with current hours and chosen format, then filter service options to the requested output without enrolling or contacting.

For each selected operation validate complete current scope/revision and preserve the resulting actual artifact body/hash; external/human execution is separately unbound.

### verify-representative
Tool: gf.needs.prepare.

Input:
```json
{
  "request_id": "atomic-verify-representative",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "verify-representative",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "org-A",
    "resource_revision": 1,
    "data": {
      "organization_id": "org-A",
      "representative_id": "person-A",
      "requested_scope": "needs-summary",
      "evidence": {
        "principal": "person-A",
        "organization_id": "org-A",
        "scopes": [
          "needs-summary"
        ],
        "revision": 1
      }
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "representative-authority-review",
  "organization_id": "org-A",
  "representative_id": "person-A",
  "requested_scope": "needs-summary",
  "evidence_revision": 1,
  "verified_for_draft": true,
  "contract_authority_inferred": false
}
```

### capture-burden
Tool: gf.needs.prepare.

Input:
```json
{
  "request_id": "atomic-capture-burden",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "capture-burden",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "org-A",
    "resource_revision": 1,
    "data": {
      "organization_id": "org-A",
      "burden": "Monthly rota takes four hours",
      "desired_output": "One rota with a backup",
      "current_hours": 4,
      "access_format": "large-type printable",
      "contact_allowed": false
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "redacted-needs-summary",
  "organization_id": "org-A",
  "burden": "Monthly rota takes four hours",
  "desired_output": "One rota with a backup",
  "current_hours": 4,
  "access_format": "large-type printable",
  "contact_allowed": false,
  "sensitive_narrative": null
}
```

### present-options
Tool: gf.needs.prepare.

Input:
```json
{
  "request_id": "atomic-present-options",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "present-options",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "org-A",
    "resource_revision": 1,
    "data": {
      "organization_id": "org-A",
      "requested_output": "rota",
      "catalog_options": [
        {
          "id": "option-rota",
          "result": "one rota with backup"
        },
        {
          "id": "option-books",
          "result": "monthly reconciliation"
        }
      ],
      "recipient_id": "person-A"
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "service-options-draft",
  "organization_id": "org-A",
  "options": [
    {
      "id": "option-rota",
      "result": "one rota with backup",
      "price_status": "proposed-unapproved",
      "membership_required": false
    }
  ],
  "recipient_id": "person-A",
  "enrolled": false
}
```

## Output
The three exact kinds above correspond one-for-one to their promised Action effects. Stored bodies include current scope/revision and SHA256. An observation is attributed input awaiting actual qualified acceptance; an intent has no external effect.

## Limits
A missing mandatory input, wrong nested resource/project/revision or revoked grant denies the draft. Restore the actual scoped evidence and use a new request identity for changed payload. Do not require belief, donor list or pastoral narrative. Domain-specific failure cases and corrected states are in tests/test_review_repairs.py; all 72 outputs are compared to their promised kind and computed values. No substitution of a reservation for inspection, a Scout for source comparison, a capacity budget for a grant application, or books for a rota is permitted.

## Quality checks
Use named test `test_atomic_needs` plus `test_all_72_semantic_outputs_and_full_schema_denials`. Check exact body/hash, finite parent, known Tool, all expected domain fields and no inferred provider/human approval.

## Human handoff
representative and organizer review scope. Owner role: organizer. stop future effects on revocation; reconcile attempts and preserve accepted obligations; provide named human handoff

## Tools needed

- gf.needs.prepare
