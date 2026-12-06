---
name: good-faith-atomic-cooperate
description: Prepare the exact finite cooperate outputs with scoped bodies, meaningful checks and human handoff.
version: 1.0.0
---
# Facilitate one collaboration and learning review — atomic preparation

## Purpose
No belief ranking or mandatory testimonials. Each operation below returns its own domain artifact, not an unrelated method summary.

## When to use
Use only the listed reviewed Action IDs in this finite Activity. Actual human/provider work remains unbound. Do not infer authority, safety, belief, money movement or delivery from this local preparation.

## Inputs
Every full typed request and expected body is retained in worked-cases.json. Nested tenant/project/resource/revision must match trusted current scope; missing references are blockers, never permission.

## Steps
Record the person’s current participation choice without inferring endorsement, retain both practical agreed decisions and consequential disagreements, and hold a de-identified lesson until actual source-sharing permission exists.

For each selected operation validate complete current scope/revision and preserve the resulting actual artifact body/hash; external/human execution is separately unbound.

### check-participation
Tool: gf.cooperate.prepare.

Input:
```json
{
  "request_id": "atomic-check-participation",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "check-participation",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "session-A",
    "resource_revision": 1,
    "data": {
      "participant_id": "person-A",
      "session_id": "session-A",
      "choice": "decline",
      "consent_revision": 2
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "current-session-participation-choice",
  "participant_id": "person-A",
  "session_id": "session-A",
  "choice": "decline",
  "consent_revision": 2,
  "endorsement_inferred": false
}
```

### facilitate-collaboration
Tool: gf.cooperate.prepare.

Input:
```json
{
  "request_id": "atomic-facilitate-collaboration",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "facilitate-collaboration",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "session-A",
    "resource_revision": 1,
    "data": {
      "session_id": "session-A",
      "facilitator_id": "neutral-facilitator-A",
      "agreed_decisions": [
        "draft cleanup plan"
      ],
      "disagreements_retained": [
        "shared worship not agreed"
      ]
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "collaboration-occurrence-record",
  "session_id": "session-A",
  "facilitator_id": "neutral-facilitator-A",
  "agreed_decisions": [
    "draft cleanup plan"
  ],
  "disagreements_retained": [
    "shared worship not agreed"
  ],
  "religious_agreement_inferred": false
}
```

### propose-learning
Tool: gf.cooperate.prepare.

Input:
```json
{
  "request_id": "atomic-propose-learning",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "propose-learning",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "session-A",
    "resource_revision": 1,
    "data": {
      "session_id": "session-A",
      "lesson": "Ask whether shared words carry distinct meanings.",
      "source_permission": false
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "deidentified-learning-proposal",
  "session_id": "session-A",
  "lesson": "Ask whether shared words carry distinct meanings.",
  "source_permission": false,
  "review_state": "held-permission",
  "sensitive_data_included": false,
  "shared_automatically": false
}
```

## Output
The three exact kinds above correspond one-for-one to their promised Action effects. Stored bodies include current scope/revision and SHA256. An observation is attributed input awaiting actual qualified acceptance; an intent has no external effect.

## Limits
A missing mandatory input, wrong nested resource/project/revision or revoked grant denies the draft. Restore the actual scoped evidence and use a new request identity for changed payload. No belief ranking or mandatory testimonials. Domain-specific failure cases and corrected states are in tests/test_review_repairs.py; all 72 outputs are compared to their promised kind and computed values. No substitution of a reservation for inspection, a Scout for source comparison, a capacity budget for a grant application, or books for a rota is permitted.

## Quality checks
Use named test `test_atomic_cooperate` plus `test_all_72_semantic_outputs_and_full_schema_denials`. Check exact body/hash, finite parent, known Tool, all expected domain fields and no inferred provider/human approval.

## Human handoff
neutral facilitator and community delegates. Owner role: organizer. stop future effects on revocation; reconcile attempts and preserve accepted obligations; provide named human handoff

## Tools needed

- gf.cooperate.prepare
