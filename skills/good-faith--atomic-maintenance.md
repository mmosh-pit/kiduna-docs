---
name: good-faith-atomic-maintenance
description: Prepare the exact finite maintenance outputs with scoped bodies, meaningful checks and human handoff.
version: 1.0.0
---
# Triage one facility maintenance request — atomic preparation

## Purpose
No structural/electrical clearance by Guide. Each operation below returns its own domain artifact, not an unrelated method summary.

## When to use
Use only the listed reviewed Action IDs in this finite Activity. Actual human/provider work remains unbound. Do not infer authority, safety, belief, money movement or delivery from this local preparation.

## Inputs
Every full typed request and expected body is retained in worked-cases.json. Nested tenant/project/resource/revision must match trusted current scope; missing references are blockers, never permission.

## Steps
Hold only the affected east stair while qualified review is unresolved, prepare an unsent trade referral with explicit consent/scope gap, then record the qualified inspector’s reported release/hold against exact asset revision and inspection digest.

For each selected operation validate complete current scope/revision and preserve the resulting actual artifact body/hash; external/human execution is separately unbound.

### hold-space
Tool: gf.maintenance.prepare.

Input:
```json
{
  "request_id": "atomic-hold-space",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "hold-space",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "venue-A",
    "resource_revision": 3,
    "data": {
      "venue_id": "venue-A",
      "venue_revision": 3,
      "affected_area": "east stair",
      "defect": "loose handrail",
      "reason": "qualified review pending",
      "safe_alternative_area": "west entrance subject to actual host review"
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "affected-space-hold-intent",
  "venue_id": "venue-A",
  "venue_revision": 3,
  "affected_area": "east stair",
  "defect": "loose handrail",
  "reason": "qualified review pending",
  "safe_alternative_area": "west entrance subject to actual host review",
  "new_use_paused": true,
  "whole_property_closed": false
}
```

### refer-trade
Tool: gf.maintenance.prepare.

Input:
```json
{
  "request_id": "atomic-refer-trade",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "refer-trade",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "stair-A",
    "resource_revision": 1,
    "data": {
      "asset_id": "stair-A",
      "defect": "loose handrail",
      "required_trade": "qualified building maintenance",
      "provider_id": "trade-A",
      "provider_scope_evidence": "unverified-provider-scope-draft",
      "contact_consent": false
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "qualified-trade-referral-intent",
  "asset_id": "stair-A",
  "defect": "loose handrail",
  "required_trade": "qualified building maintenance",
  "provider_id": "trade-A",
  "provider_scope_evidence": "unverified-provider-scope-draft",
  "contact_consent": false,
  "sent": false,
  "repair_instructions": null
}
```

### record-release
Tool: gf.maintenance.prepare.

Input:
```json
{
  "request_id": "atomic-record-release",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "record-release",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "stair-A",
    "resource_revision": 4,
    "data": {
      "asset_id": "stair-A",
      "asset_revision": 4,
      "inspector_id": "qualified-trade-A",
      "inspection_digest": "546e6b009eacd05e02efa31db43d8a287c01c6e6d41a8272fc40b4b72df091cc",
      "reported_decision": "held"
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "qualified-service-release-record",
  "asset_id": "stair-A",
  "asset_revision": 4,
  "inspector_id": "qualified-trade-A",
  "inspection_digest": "546e6b009eacd05e02efa31db43d8a287c01c6e6d41a8272fc40b4b72df091cc",
  "reported_decision": "held",
  "hold_remains": true,
  "guide_certification": false
}
```

## Output
The three exact kinds above correspond one-for-one to their promised Action effects. Stored bodies include current scope/revision and SHA256. An observation is attributed input awaiting actual qualified acceptance; an intent has no external effect.

## Limits
A missing mandatory input, wrong nested resource/project/revision or revoked grant denies the draft. Restore the actual scoped evidence and use a new request identity for changed payload. No structural/electrical clearance by Guide. Domain-specific failure cases and corrected states are in tests/test_review_repairs.py; all 72 outputs are compared to their promised kind and computed values. No substitution of a reservation for inspection, a Scout for source comparison, a capacity budget for a grant application, or books for a rota is permitted.

## Quality checks
Use named test `test_atomic_maintenance` plus `test_all_72_semantic_outputs_and_full_schema_denials`. Check exact body/hash, finite parent, known Tool, all expected domain fields and no inferred provider/human approval.

## Human handoff
qualified trades reviewer. Owner role: facility-host. stop future effects on revocation; reconcile attempts and preserve accepted obligations; provide named human handoff

## Tools needed

- gf.maintenance.prepare
