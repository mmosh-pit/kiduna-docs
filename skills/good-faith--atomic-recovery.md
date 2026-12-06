---
name: good-faith-atomic-recovery
description: Prepare the exact finite recovery outputs with scoped bodies, meaningful checks and human handoff.
version: 1.0.0
---
# Reconcile one unknown effect or revoked access incident — atomic preparation

## Purpose
Rollback cannot undo sends, restore revoked content or erase obligations. Each operation below returns its own domain artifact, not an unrelated method summary.

## When to use
Use only the listed reviewed Action IDs in this finite Activity. Actual human/provider work remains unbound. Do not infer authority, safety, belief, money movement or delivery from this local preparation.

## Inputs
Every full typed request and expected body is retained in worked-cases.json. Nested tenant/project/resource/revision must match trusted current scope; missing references are blockers, never permission.

## Steps
Persist the original unknown attempt and payload digest; deny new dispatch. Match exact provider attempt/payload before recording reconciliation. Prepare access revocation and all projection invalidations with no rollback restoration of disclosure.

For each selected operation validate complete current scope/revision and preserve the resulting actual artifact body/hash; external/human execution is separately unbound.

### hold-attempt
Tool: gf.recovery.prepare.

Input:
```json
{
  "request_id": "atomic-hold-attempt",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "hold-attempt",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "org-A",
    "resource_revision": 1,
    "data": {
      "attempt_id": "attempt-A",
      "original_payload_digest": "b9b2394b595a5281d89d56dd141b483d7bc3ab0721de2a6c623f840b3d973343",
      "reconciliation_owner": "actual service owner unresolved"
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "unknown-provider-attempt-hold",
  "attempt_id": "attempt-A",
  "original_payload_digest": "b9b2394b595a5281d89d56dd141b483d7bc3ab0721de2a6c623f840b3d973343",
  "state": "unknown-held",
  "reconciliation_owner": "actual service owner unresolved",
  "dispatch_allowed": false
}
```

### reconcile-receipt
Tool: gf.recovery.prepare.

Input:
```json
{
  "request_id": "atomic-reconcile-receipt",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "reconcile-receipt",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "org-A",
    "resource_revision": 1,
    "data": {
      "expected_attempt": "attempt-A",
      "receipt_attempt": "attempt-B",
      "expected_payload_digest": "b9b2394b595a5281d89d56dd141b483d7bc3ab0721de2a6c623f840b3d973343",
      "receipt_payload_digest": "d9298a10d1b0735837dc4bd85dac641b0f3cef27a47e5d53a54f2f3f5b2fcffa",
      "receipt_state": "succeeded"
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "provider-effect-reconciliation",
  "attempt_id": "attempt-A",
  "payload_digest": "b9b2394b595a5281d89d56dd141b483d7bc3ab0721de2a6c623f840b3d973343",
  "state": "unknown-held",
  "matching_receipt": false,
  "redispatched": false
}
```

### invalidate-access
Tool: gf.recovery.prepare.

Input:
```json
{
  "request_id": "atomic-invalidate-access",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "invalidate-access",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "org-A",
    "resource_revision": 1,
    "data": {
      "record_id": "record-A",
      "revocation_revision": 2,
      "affected_projections": [
        "lexical-index-A",
        "cache-A",
        "graph-edge-A"
      ]
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "access-revocation-invalidation-intent",
  "record_id": "record-A",
  "revocation_revision": 2,
  "affected_projections": [
    "lexical-index-A",
    "cache-A",
    "graph-edge-A"
  ],
  "new_disclosure_allowed": false,
  "rollback_can_restore": false,
  "provider_revocation_executed": false
}
```

## Output
The three exact kinds above correspond one-for-one to their promised Action effects. Stored bodies include current scope/revision and SHA256. An observation is attributed input awaiting actual qualified acceptance; an intent has no external effect.

## Limits
A missing mandatory input, wrong nested resource/project/revision or revoked grant denies the draft. Restore the actual scoped evidence and use a new request identity for changed payload. Rollback cannot undo sends, restore revoked content or erase obligations. Domain-specific failure cases and corrected states are in tests/test_review_repairs.py; all 72 outputs are compared to their promised kind and computed values. No substitution of a reservation for inspection, a Scout for source comparison, a capacity budget for a grant application, or books for a rota is permitted.

## Quality checks
Use named test `test_atomic_recovery` plus `test_all_72_semantic_outputs_and_full_schema_denials`. Check exact body/hash, finite parent, known Tool, all expected domain fields and no inferred provider/human approval.

## Human handoff
service owner checks provider evidence. Owner role: builder. stop future effects on revocation; reconcile attempts and preserve accepted obligations; provide named human handoff

## Tools needed

- gf.recovery.prepare
