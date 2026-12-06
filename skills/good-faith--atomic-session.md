---
name: good-faith-atomic-session
description: Prepare the exact finite session outputs with scoped bodies, meaningful checks and human handoff.
version: 1.0.0
---
# Deliver one approved opt-in learning session — atomic preparation

## Purpose
Training is not credentialing; no proof of enjoyment required. Each operation below returns its own domain artifact, not an unrelated method summary.

## When to use
Use only the listed reviewed Action IDs in this finite Activity. Actual human/provider work remains unbound. Do not infer authority, safety, belief, money movement or delivery from this local preparation.

## Inputs
Every full typed request and expected body is retained in worked-cases.json. Nested tenant/project/resource/revision must match trusted current scope; missing references are blockers, never permission.

## Steps
Record a community’s curriculum decision on its exact digest, evaluate each local readiness line including a qualified youth supervisor, then record a facilitator-reported occurrence and optional feedback without credentials or forced enjoyment proof.

For each selected operation validate complete current scope/revision and preserve the resulting actual artifact body/hash; external/human execution is separately unbound.

### clear-content
Tool: gf.session.prepare.

Input:
```json
{
  "request_id": "atomic-clear-content",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "clear-content",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "org-A",
    "resource_revision": 1,
    "data": {
      "curriculum_digest": "c54619f44159711a7d8f8546fb76522d5e7217e96882cabac0dfce1b0975f1bb",
      "community_id": "temple-A",
      "delegate_id": "educator-A",
      "reported_decision": "approved-for-draft-session",
      "rights_inventory": [
        "author permission",
        "translation review"
      ]
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "community-curriculum-approval-record",
  "curriculum_digest": "c54619f44159711a7d8f8546fb76522d5e7217e96882cabac0dfce1b0975f1bb",
  "community_id": "temple-A",
  "delegate_id": "educator-A",
  "reported_decision": "approved-for-draft-session",
  "rights_inventory": [
    "author permission",
    "translation review"
  ],
  "other_communities_bound": false
}
```

### check-session
Tool: gf.session.prepare.

Input:
```json
{
  "request_id": "atomic-check-session",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "check-session",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "session-A",
    "resource_revision": 1,
    "data": {
      "session_id": "session-A",
      "revision": 1,
      "host_release": true,
      "qualified_educator": true,
      "accessible_format": true,
      "current_consent": true,
      "qualified_youth_supervisor": false
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "session-readiness-review",
  "session_id": "session-A",
  "revision": 1,
  "missing_conditions": [
    "qualified_youth_supervisor"
  ],
  "state": "held",
  "delivered": false
}
```

### facilitate-session
Tool: gf.session.prepare.

Input:
```json
{
  "request_id": "atomic-facilitate-session",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "facilitate-session",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "session-A",
    "resource_revision": 1,
    "data": {
      "session_id": "session-A",
      "facilitator_id": "educator-A",
      "reported_start": "2026-12-01T10:00:00-05:00",
      "reported_end": "2026-12-01T11:00:00-05:00",
      "aggregate_attendees": 12,
      "optional_feedback": "eight opted-in reports of useful glossary"
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "learning-session-occurrence-record",
  "session_id": "session-A",
  "facilitator_id": "educator-A",
  "reported_start": "2026-12-01T10:00:00-05:00",
  "reported_end": "2026-12-01T11:00:00-05:00",
  "aggregate_attendees_reported": 12,
  "optional_feedback": "eight opted-in reports of useful glossary",
  "attendance_independently_verified": false,
  "credential_issued": false
}
```

## Output
The three exact kinds above correspond one-for-one to their promised Action effects. Stored bodies include current scope/revision and SHA256. An observation is attributed input awaiting actual qualified acceptance; an intent has no external effect.

## Limits
A missing mandatory input, wrong nested resource/project/revision or revoked grant denies the draft. Restore the actual scoped evidence and use a new request identity for changed payload. Training is not credentialing; no proof of enjoyment required. Domain-specific failure cases and corrected states are in tests/test_review_repairs.py; all 72 outputs are compared to their promised kind and computed values. No substitution of a reservation for inspection, a Scout for source comparison, a capacity budget for a grant application, or books for a rota is permitted.

## Quality checks
Use named test `test_atomic_session` plus `test_all_72_semantic_outputs_and_full_schema_denials`. Check exact body/hash, finite parent, known Tool, all expected domain fields and no inferred provider/human approval.

## Human handoff
educator and safeguarding reviewer if applicable. Owner role: educator. stop future effects on revocation; reconcile attempts and preserve accepted obligations; provide named human handoff

## Tools needed

- gf.session.prepare
