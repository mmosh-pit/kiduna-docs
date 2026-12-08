---
name: good-faith-atomic-dialogue
description: Prepare the exact finite dialogue outputs with scoped bodies, meaningful checks and human handoff.
version: 1.0.0
---
# Co-design one interfaith collaboration session — atomic preparation

## Purpose
Do not assume shared worship or endorsement. Each operation below returns its own domain artifact, not an unrelated method summary.

## When to use
Use only the listed reviewed Action IDs in this finite Activity. Actual human/provider work remains unbound. Do not infer authority, safety, belief, money movement or delivery from this local preparation.

## Inputs
Every full typed request and expected body is retained in worked-cases.json. Nested tenant/project/resource/revision must match trusted current scope; missing references are blockers, never permission.

## Steps
Record each community’s own voluntary practical purpose, exclude shared prayer from the common agenda when any community declines it, and record a facilitator pause/complaint agreement without doctrinal endorsement.

For each selected operation validate complete current scope/revision and preserve the resulting actual artifact body/hash; external/human execution is separately unbound.

### collect-boundary
Tool: gf.dialogue.prepare.

Input:
```json
{
  "request_id": "atomic-collect-boundary",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "collect-boundary",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "org-A",
    "resource_revision": 1,
    "data": {
      "community_id": "temple-A",
      "delegate_id": "delegate-A",
      "chosen_purpose": "neighborhood cleanup",
      "shared_worship": false,
      "public_endorsement": false
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "community-participation-boundary",
  "community_id": "temple-A",
  "delegate_id": "delegate-A",
  "chosen_purpose": "neighborhood cleanup",
  "shared_worship": false,
  "public_endorsement": false,
  "participation_optional": true
}
```

### co-design-agenda
Tool: gf.dialogue.prepare.

Input:
```json
{
  "request_id": "atomic-co-design-agenda",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "co-design-agenda",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "org-A",
    "resource_revision": 1,
    "data": {
      "session": "synthetic:gf:cleanup-session",
      "communities": [
        {
          "id": "mosque-A",
          "choice": "cleanup",
          "worship_shared": false
        },
        {
          "id": "temple-B",
          "choice": "cleanup",
          "worship_shared": false
        }
      ],
      "proposed_agenda": [
        "welcome",
        "shared-prayer",
        "cleanup-plan"
      ],
      "common_purpose": "neighborhood cleanup",
      "facilitator": "synthetic:gf:neutral-facilitator",
      "accessible_format": true
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "interfaith-agenda",
  "session": "synthetic:gf:cleanup-session",
  "approved_common_draft": [
    "welcome",
    "cleanup-plan"
  ],
  "excluded": [
    "shared-prayer"
  ],
  "endorsement_inferred": false,
  "participation": "voluntary"
}
```

### agree-pause-route
Tool: gf.dialogue.prepare.

Input:
```json
{
  "request_id": "atomic-agree-pause-route",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "agree-pause-route",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "session-A",
    "resource_revision": 1,
    "data": {
      "session_id": "session-A",
      "facilitator_id": "neutral-facilitator-A",
      "pause_signal": "pause this topic",
      "independent_complaint_route": "actual appointed alternate required",
      "reported_delegate_agreement": true
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "facilitator-pause-route-agreement",
  "session_id": "session-A",
  "facilitator_id": "neutral-facilitator-A",
  "pause_signal": "pause this topic",
  "independent_complaint_route": "actual appointed alternate required",
  "withdrawal_without_testimonial": true,
  "reported_delegate_agreement": true
}
```

## Output
The three exact kinds above correspond one-for-one to their promised Action effects. Stored bodies include current scope/revision and SHA256. An observation is attributed input awaiting actual qualified acceptance; an intent has no external effect.

## Limits
A missing mandatory input, wrong nested resource/project/revision or revoked grant denies the draft. Restore the actual scoped evidence and use a new request identity for changed payload. Do not assume shared worship or endorsement. Domain-specific failure cases and corrected states are in tests/test_review_repairs.py; all 72 outputs are compared to their promised kind and computed values. No substitution of a reservation for inspection, a Scout for source comparison, a capacity budget for a grant application, or books for a rota is permitted.

## Quality checks
Use named test `test_atomic_dialogue` plus `test_all_72_semantic_outputs_and_full_schema_denials`. Check exact body/hash, finite parent, known Tool, all expected domain fields and no inferred provider/human approval.

## Human handoff
each participating community approves own representation. Owner role: organizer. stop future effects on revocation; reconcile attempts and preserve accepted obligations; provide named human handoff

## Tools needed

- gf.dialogue.prepare
