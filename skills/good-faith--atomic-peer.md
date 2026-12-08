---
name: good-faith-atomic-peer
description: Prepare the exact finite peer outputs with scoped bodies, meaningful checks and human handoff.
version: 1.0.0
---
# Host one optional clergy peer support session — atomic preparation

## Purpose
No therapy, diagnosis or compulsory disclosure. Each operation below returns its own domain artifact, not an unrelated method summary.

## When to use
Use only the listed reviewed Action IDs in this finite Activity. Actual human/provider work remains unbound. Do not infer authority, safety, belief, money movement or delivery from this local preparation.

## Inputs
Every full typed request and expected body is retained in worked-cases.json. Nested tenant/project/resource/revision must match trusted current scope; missing references are blockers, never permission.

## Steps
State voluntary peer scope and confidentiality/reporting limits before a minimal occurrence record. Preserve no case narrative or diagnosis, and hold referral intent while current person consent is absent.

For each selected operation validate complete current scope/revision and preserve the resulting actual artifact body/hash; external/human execution is separately unbound.

### set-peer-boundary
Tool: gf.peer.prepare.

Input:
```json
{
  "request_id": "atomic-set-peer-boundary",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "set-peer-boundary",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "peer-A",
    "resource_revision": 1,
    "data": {
      "session_id": "peer-A",
      "facilitator_id": "peer-facilitator-A",
      "voluntary": true,
      "confidentiality_limit": "no promise overriding lawful reporting; avoid narratives in shared tools",
      "qualified_referral_route": "actual competent provider route required"
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "peer-support-boundary",
  "session_id": "peer-A",
  "facilitator_id": "peer-facilitator-A",
  "voluntary": true,
  "clinical_treatment": false,
  "confidentiality_limit": "no promise overriding lawful reporting; avoid narratives in shared tools",
  "qualified_referral_route": "actual competent provider route required"
}
```

### host-peer-session
Tool: gf.peer.prepare.

Input:
```json
{
  "request_id": "atomic-host-peer-session",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "host-peer-session",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "peer-A",
    "resource_revision": 1,
    "data": {
      "session_id": "peer-A",
      "facilitator_id": "peer-facilitator-A",
      "aggregate_participation": 4
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "peer-session-minimal-occurrence",
  "session_id": "peer-A",
  "facilitator_id": "peer-facilitator-A",
  "aggregate_participation_reported": 4,
  "case_narrative_recorded": false,
  "diagnosis_or_therapy": false
}
```

### offer-referral
Tool: gf.peer.prepare.

Input:
```json
{
  "request_id": "atomic-offer-referral",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "offer-referral",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "person-A",
    "resource_revision": 1,
    "data": {
      "participant_id": "person-A",
      "provider_id": "qualified-provider-unverified",
      "provider_scope": "appropriate professional support, not AI diagnosis",
      "consent_revision": 1,
      "current_consent": false
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "consented-qualified-support-referral-intent",
  "participant_id": "person-A",
  "provider_id": "qualified-provider-unverified",
  "provider_scope": "appropriate professional support, not AI diagnosis",
  "consent_revision": 1,
  "current_consent": false,
  "state": "held-consent",
  "clinical_advice": null
}
```

## Output
The three exact kinds above correspond one-for-one to their promised Action effects. Stored bodies include current scope/revision and SHA256. An observation is attributed input awaiting actual qualified acceptance; an intent has no external effect.

## Limits
A missing mandatory input, wrong nested resource/project/revision or revoked grant denies the draft. Restore the actual scoped evidence and use a new request identity for changed payload. No therapy, diagnosis or compulsory disclosure. Domain-specific failure cases and corrected states are in tests/test_review_repairs.py; all 72 outputs are compared to their promised kind and computed values. No substitution of a reservation for inspection, a Scout for source comparison, a capacity budget for a grant application, or books for a rota is permitted.

## Quality checks
Use named test `test_atomic_peer` plus `test_all_72_semantic_outputs_and_full_schema_denials`. Check exact body/hash, finite parent, known Tool, all expected domain fields and no inferred provider/human approval.

## Human handoff
facilitator checks scope and accessible participation. Owner role: clergy-peer-facilitator. stop future effects on revocation; reconcile attempts and preserve accepted obligations; provide named human handoff

## Tools needed

- gf.peer.prepare
