---
name: good-faith-atomic-rota
description: Prepare the exact finite rota outputs with scoped bodies, meaningful checks and human handoff.
version: 1.0.0
---
# Prepare one volunteer and meeting rota — atomic preparation

## Purpose
No automatic volunteer assignment or employment inference. Each operation below returns its own domain artifact, not an unrelated method summary.

## When to use
Use only the listed reviewed Action IDs in this finite Activity. Actual human/provider work remains unbound. Do not infer authority, safety, belief, money movement or delivery from this local preparation.

## Inputs
Every full typed request and expected body is retained in worked-cases.json. Nested tenant/project/resource/revision must match trusted current scope; missing references are blockers, never permission.

## Steps
Record a voluntary availability response; select one available, consenting, appropriately qualified person per required slot, without assigning one person twice. Return uncovered youth-supervisor slot. Remove person-private attachments from a general meeting pack.

For each selected operation validate complete current scope/revision and preserve the resulting actual artifact body/hash; external/human execution is separately unbound.

### verify-availability
Tool: gf.rota.prepare.

Input:
```json
{
  "request_id": "atomic-verify-availability",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "verify-availability",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "org-A",
    "resource_revision": 1,
    "data": {
      "person_id": "volunteer-A",
      "occurrence": "orientation-1",
      "choice": "available",
      "qualified_roles": [
        "host"
      ]
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "voluntary-availability-response",
  "person_id": "volunteer-A",
  "occurrence": "orientation-1",
  "choice": "available",
  "qualified_roles": [
    "host"
  ],
  "assigned": false
}
```

### draft-coverage
Tool: gf.rota.prepare.

Input:
```json
{
  "request_id": "atomic-draft-coverage",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "draft-coverage",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "org-A",
    "resource_revision": 1,
    "data": {
      "occurrence": "orientation-1",
      "required_roles": [
        "host",
        "youth-supervisor"
      ],
      "availability": [
        {
          "person_id": "volunteer-A",
          "consented": true,
          "available": true,
          "qualified_roles": [
            "host"
          ]
        },
        {
          "person_id": "volunteer-B",
          "consented": true,
          "available": false,
          "qualified_roles": [
            "youth-supervisor"
          ]
        }
      ]
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "volunteer-rota-draft",
  "occurrence": "orientation-1",
  "proposed_slots": [
    {
      "role": "host",
      "person_id": "volunteer-A"
    }
  ],
  "uncovered_roles": [
    "youth-supervisor"
  ],
  "confirmed_assignments": false,
  "state": "held"
}
```

### prepare-meeting-pack
Tool: gf.rota.prepare.

Input:
```json
{
  "request_id": "atomic-prepare-meeting-pack",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "prepare-meeting-pack",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "org-A",
    "resource_revision": 1,
    "data": {
      "meeting_id": "meeting-A",
      "audience": "local-organizers",
      "agenda": [
        "room-use conditions",
        "rota gaps"
      ],
      "attachments": [
        {
          "id": "agenda-public",
          "classification": "public-design",
          "body": "No shared worship assumed."
        },
        {
          "id": "private-case",
          "classification": "person-private",
          "body": "RESTRICTED-FIXTURE-EXCLUDED"
        }
      ]
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "redacted-meeting-pack",
  "meeting_id": "meeting-A",
  "audience": "local-organizers",
  "agenda": [
    "room-use conditions",
    "rota gaps"
  ],
  "attachments": [
    {
      "id": "agenda-public",
      "classification": "public-design",
      "body": "No shared worship assumed."
    }
  ],
  "omitted_private_attachments": 1,
  "distributed": false
}
```

## Output
The three exact kinds above correspond one-for-one to their promised Action effects. Stored bodies include current scope/revision and SHA256. An observation is attributed input awaiting actual qualified acceptance; an intent has no external effect.

## Limits
A missing mandatory input, wrong nested resource/project/revision or revoked grant denies the draft. Restore the actual scoped evidence and use a new request identity for changed payload. No automatic volunteer assignment or employment inference. Domain-specific failure cases and corrected states are in tests/test_review_repairs.py; all 72 outputs are compared to their promised kind and computed values. No substitution of a reservation for inspection, a Scout for source comparison, a capacity budget for a grant application, or books for a rota is permitted.

## Quality checks
Use named test `test_atomic_rota` plus `test_all_72_semantic_outputs_and_full_schema_denials`. Check exact body/hash, finite parent, known Tool, all expected domain fields and no inferred provider/human approval.

## Human handoff
organizer validates availability and backup. Owner role: treasurer. stop future effects on revocation; reconcile attempts and preserve accepted obligations; provide named human handoff

## Tools needed

- gf.rota.prepare
