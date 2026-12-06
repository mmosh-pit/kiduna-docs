---
name: good-faith-atomic-expansion
description: Prepare the exact finite expansion outputs with scoped bodies, meaningful checks and human handoff.
version: 1.0.0
---
# Assess one regional/global extension or retirement — atomic preparation

## Purpose
No cross-border data or service authority from an existing local grant. Each operation below returns its own domain artifact, not an unrelated method summary.

## When to use
Use only the listed reviewed Action IDs in this finite Activity. Actual human/provider work remains unbound. Do not infer authority, safety, belief, money movement or delivery from this local preparation.

## Inputs
Every full typed request and expected body is retained in worked-cases.json. Nested tenant/project/resource/revision must match trusted current scope; missing references are blockers, never permission.

## Steps
List actual place/language/legal/data-transfer review gaps before any scope extension. Plan successor/obligation ownership while pausing new effects. Hold retirement with an open accepted pack, preserving accepted terms and lawful audit.

For each selected operation validate complete current scope/revision and preserve the resulting actual artifact body/hash; external/human execution is separately unbound.

### review-local-scope
Tool: gf.expansion.prepare.

Input:
```json
{
  "request_id": "atomic-review-local-scope",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "review-local-scope",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "org-A",
    "resource_revision": 1,
    "data": {
      "place": "unselected regional extension",
      "language_access": [
        "qualified translation required"
      ],
      "legal_questions": [
        "entity/service/data transfer scope"
      ],
      "actual_local_counsel_ref": null,
      "data_transfer_review": false
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "local-jurisdiction-scope-review-draft",
  "place": "unselected regional extension",
  "language_access": [
    "qualified translation required"
  ],
  "legal_questions": [
    "entity/service/data transfer scope"
  ],
  "actual_local_counsel_ref": null,
  "data_transfer_review": false,
  "decision": "hold",
  "expanded_authority": false
}
```

### plan-succession
Tool: gf.expansion.prepare.

Input:
```json
{
  "request_id": "atomic-plan-succession",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "plan-succession",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "org-A",
    "resource_revision": 1,
    "data": {
      "departing_owner": "owner-A",
      "successor_candidate": "candidate-B",
      "outstanding_obligations": [
        {
          "id": "accepted-pack-A",
          "terms_revision": 1,
          "state": "open"
        }
      ],
      "appointment_evidence": null
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "obligation-preserving-succession-plan",
  "departing_owner": "owner-A",
  "successor_candidate": "candidate-B",
  "outstanding_obligations": [
    {
      "id": "accepted-pack-A",
      "terms_revision": 1,
      "state": "open"
    }
  ],
  "private_data_transfer": false,
  "new_effects_paused": true,
  "appointment_evidence": null,
  "actual_successor_appointed": false
}
```

### prepare-retirement
Tool: gf.expansion.prepare.

Input:
```json
{
  "request_id": "atomic-prepare-retirement",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "prepare-retirement",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "alliance-A",
    "resource_revision": 1,
    "data": {
      "alliance_id": "alliance-A",
      "governing_decision_ref": "actual decision not yet evidenced",
      "obligation_disposition": [
        {
          "id": "accepted-pack-A",
          "state": "open",
          "owner": "actual successor unresolved"
        }
      ],
      "accounts_to_revoke": [
        "unbound-org-account"
      ],
      "audit_retention": "actual lawful schedule required"
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "authorized-retirement-intent",
  "alliance_id": "alliance-A",
  "governing_decision_ref": "actual decision not yet evidenced",
  "obligation_disposition": [
    {
      "id": "accepted-pack-A",
      "state": "open",
      "owner": "actual successor unresolved"
    }
  ],
  "accounts_to_revoke": [
    "unbound-org-account"
  ],
  "audit_retention": "actual lawful schedule required",
  "state": "held-obligations",
  "retired": false
}
```

## Output
The three exact kinds above correspond one-for-one to their promised Action effects. Stored bodies include current scope/revision and SHA256. An observation is attributed input awaiting actual qualified acceptance; an intent has no external effect.

## Limits
A missing mandatory input, wrong nested resource/project/revision or revoked grant denies the draft. Restore the actual scoped evidence and use a new request identity for changed payload. No cross-border data or service authority from an existing local grant. Domain-specific failure cases and corrected states are in tests/test_review_repairs.py; all 72 outputs are compared to their promised kind and computed values. No substitution of a reservation for inspection, a Scout for source comparison, a capacity budget for a grant application, or books for a rota is permitted.

## Quality checks
Use named test `test_atomic_expansion` plus `test_all_72_semantic_outputs_and_full_schema_denials`. Check exact body/hash, finite parent, known Tool, all expected domain fields and no inferred provider/human approval.

## Human handoff
qualified local counsel and affected owners. Owner role: builder. stop future effects on revocation; reconcile attempts and preserve accepted obligations; provide named human handoff

## Tools needed

- gf.expansion.prepare
