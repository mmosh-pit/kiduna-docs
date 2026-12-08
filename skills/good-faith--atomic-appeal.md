---
name: good-faith-atomic-appeal
description: Prepare the exact finite appeal outputs with scoped bodies, meaningful checks and human handoff.
version: 1.0.0
---
# Review one complaint or conflict appeal — atomic preparation

## Purpose
No automatic guilt, expulsion, fine or policy self-authorization. Each operation below returns its own domain artifact, not an unrelated method summary.

## When to use
Use only the listed reviewed Action IDs in this finite Activity. Actual human/provider work remains unbound. Do not infer authority, safety, belief, money movement or delivery from this local preparation.

## Inputs
Every full typed request and expected body is retained in worked-cases.json. Nested tenant/project/resource/revision must match trusted current scope; missing references are blockers, never permission.

## Steps
Receive a minimal restricted complaint through an independent route, draft evidence findings with response/appeal and no guilt inference, and prepare a separately scoped redacted outcome message against the exact case revision/decision digest.

For each selected operation validate complete current scope/revision and preserve the resulting actual artifact body/hash; external/human execution is separately unbound.

### open-complaint
Tool: gf.appeal.prepare.

Input:
```json
{
  "request_id": "atomic-open-complaint",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "open-complaint",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "complaint-A",
    "resource_revision": 1,
    "data": {
      "case_id": "complaint-A",
      "independent_recipient": "appointed alternate unresolved",
      "summary_minimum": "Concern about service process; no private details in general log",
      "retaliation_route": "independent complaint channel unresolved"
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "restricted-complaint-intake",
  "case_id": "complaint-A",
  "independent_recipient": "appointed alternate unresolved",
  "summary_minimum": "Concern about service process; no private details in general log",
  "retaliation_route": "independent complaint channel unresolved",
  "restricted": true,
  "guilt_inferred": false
}
```

### review-evidence
Tool: gf.appeal.prepare.

Input:
```json
{
  "request_id": "atomic-review-evidence",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "review-evidence",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "complaint-A",
    "resource_revision": 1,
    "data": {
      "case_id": "complaint-A",
      "reviewer_id": "qualified-independent-reviewer-unappointed",
      "evidence_digest": "884c3aff9d9e45c792cdbe7639a0be80bf2c4e3561ad482b84fbcae77f44d186",
      "findings": [
        "source gap remains; no guilt inference"
      ],
      "response_opportunity_recorded": true,
      "appeal_route": "actual independent appeal process unresolved"
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "impartial-evidence-review-draft",
  "case_id": "complaint-A",
  "reviewer_id": "qualified-independent-reviewer-unappointed",
  "evidence_digest": "884c3aff9d9e45c792cdbe7639a0be80bf2c4e3561ad482b84fbcae77f44d186",
  "findings": [
    "source gap remains; no guilt inference"
  ],
  "response_opportunity_recorded": true,
  "appeal_route": "actual independent appeal process unresolved",
  "actual_decision": false
}
```

### prepare-outcome
Tool: gf.appeal.prepare.

Input:
```json
{
  "request_id": "atomic-prepare-outcome",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "prepare-outcome",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "complaint-A",
    "resource_revision": 2,
    "data": {
      "case_id": "complaint-A",
      "case_revision": 2,
      "decision_digest": "8085b01aff182235d20d95c70523dfe0f4e214357752dd5d4b902dc5c00c7161",
      "recipient_id": "person-A",
      "redacted_body": "Review has identified an evidence gap; the actual qualified reviewer owns the next step."
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "scoped-outcome-notification-intent",
  "case_id": "complaint-A",
  "case_revision": 2,
  "decision_digest": "8085b01aff182235d20d95c70523dfe0f4e214357752dd5d4b902dc5c00c7161",
  "recipient_id": "person-A",
  "redacted_body": "Review has identified an evidence gap; the actual qualified reviewer owns the next step.",
  "sent": false
}
```

## Output
The three exact kinds above correspond one-for-one to their promised Action effects. Stored bodies include current scope/revision and SHA256. An observation is attributed input awaiting actual qualified acceptance; an intent has no external effect.

## Limits
A missing mandatory input, wrong nested resource/project/revision or revoked grant denies the draft. Restore the actual scoped evidence and use a new request identity for changed payload. No automatic guilt, expulsion, fine or policy self-authorization. Domain-specific failure cases and corrected states are in tests/test_review_repairs.py; all 72 outputs are compared to their promised kind and computed values. No substitution of a reservation for inspection, a Scout for source comparison, a capacity budget for a grant application, or books for a rota is permitted.

## Quality checks
Use named test `test_atomic_appeal` plus `test_all_72_semantic_outputs_and_full_schema_denials`. Check exact body/hash, finite parent, known Tool, all expected domain fields and no inferred provider/human approval.

## Human handoff
independent appeal role. Owner role: independent-reviewer. stop future effects on revocation; reconcile attempts and preserve accepted obligations; provide named human handoff

## Tools needed

- gf.appeal.prepare
