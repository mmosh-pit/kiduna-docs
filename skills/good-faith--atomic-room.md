---
name: good-faith-atomic-room
description: Prepare the exact finite room outputs with scoped bodies, meaningful checks and human handoff.
version: 1.0.0
---
# Inspect and prepare one room-use agreement — atomic preparation

## Purpose
A calendar booking does not establish safe occupancy. Each operation below returns its own domain artifact, not an unrelated method summary.

## When to use
Use only the listed reviewed Action IDs in this finite Activity. Actual human/provider work remains unbound. Do not infer authority, safety, belief, money movement or delivery from this local preparation.

## Inputs
Every full typed request and expected body is retained in worked-cases.json. Nested tenant/project/resource/revision must match trusted current scope; missing references are blockers, never permission.

## Steps
Record a human’s actual room observations and defect list; a defect creates an affected-use hold requirement. Draft the separate exact slot/use request and record the host’s reported agreement decision. No reservation implies inspection or safe occupancy.

For each selected operation validate complete current scope/revision and preserve the resulting actual artifact body/hash; external/human execution is separately unbound.

### inspect-room
Tool: gf.room.prepare.

Input:
```json
{
  "request_id": "atomic-inspect-room",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "inspect-room",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "venue-A",
    "resource_revision": 3,
    "data": {
      "venue_id": "venue-A",
      "venue_revision": 3,
      "observer_id": "host-A",
      "observed_at": "2026-12-01T08:00:00-05:00",
      "capacity_observed": 20,
      "accessible_entry_observed": true,
      "defects": [
        "loose handrail at east stair"
      ]
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "human-room-inspection-record",
  "venue_id": "venue-A",
  "venue_revision": 3,
  "observer_id": "host-A",
  "observed_at": "2026-12-01T08:00:00-05:00",
  "capacity_observed": 20,
  "accessible_entry_observed": true,
  "defects": [
    "loose handrail at east stair"
  ],
  "use_hold_required": true,
  "qualified_clearance_inferred": false,
  "reservation_created": false
}
```

### reserve-room
Tool: gf.room.prepare.

Input:
```json
{
  "request_id": "atomic-reserve-room",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "reserve-room",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "venue-A",
    "resource_revision": 3,
    "data": {
      "venue_id": "venue-A",
      "venue_revision": 3,
      "slot": "2026-12-01T10:00:00-05:00",
      "use": "cleanup orientation, no worship",
      "attendees": 16,
      "existing_booking": null
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "room-use-reservation-intent",
  "venue_id": "venue-A",
  "venue_revision": 3,
  "slot": "2026-12-01T10:00:00-05:00",
  "use": "cleanup orientation, no worship",
  "attendees": 16,
  "state": "proposed",
  "host_approval_required": true,
  "occupancy_proven": false
}
```

### approve-use
Tool: gf.room.prepare.

Input:
```json
{
  "request_id": "atomic-approve-use",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "approve-use",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "venue-A",
    "resource_revision": 3,
    "data": {
      "agreement_digest": "dcc4ca960bad92805e38d2c32b6fbe2c8c082fbe3c10cb915abf947d37038ef0",
      "venue_id": "venue-A",
      "venue_revision": 3,
      "host_id": "host-A",
      "reported_decision": "return-for-condition-correction",
      "conditions": [
        "no food in prayer room",
        "host handles sacred items"
      ]
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "host-use-agreement-decision-record",
  "agreement_digest": "dcc4ca960bad92805e38d2c32b6fbe2c8c082fbe3c10cb915abf947d37038ef0",
  "venue_id": "venue-A",
  "venue_revision": 3,
  "host_id": "host-A",
  "reported_decision": "return-for-condition-correction",
  "conditions": [
    "no food in prayer room",
    "host handles sacred items"
  ],
  "adoption_or_safe_occupancy_inferred": false
}
```

## Output
The three exact kinds above correspond one-for-one to their promised Action effects. Stored bodies include current scope/revision and SHA256. An observation is attributed input awaiting actual qualified acceptance; an intent has no external effect.

## Limits
A missing mandatory input, wrong nested resource/project/revision or revoked grant denies the draft. Restore the actual scoped evidence and use a new request identity for changed payload. A calendar booking does not establish safe occupancy. Domain-specific failure cases and corrected states are in tests/test_review_repairs.py; all 72 outputs are compared to their promised kind and computed values. No substitution of a reservation for inspection, a Scout for source comparison, a capacity budget for a grant application, or books for a rota is permitted.

## Quality checks
Use named test `test_atomic_room` plus `test_all_72_semantic_outputs_and_full_schema_denials`. Check exact body/hash, finite parent, known Tool, all expected domain fields and no inferred provider/human approval.

## Human handoff
human host plus local qualified safety route. Owner role: facility-host. stop future effects on revocation; reconcile attempts and preserve accepted obligations; provide named human handoff

## Tools needed

- gf.room.prepare
