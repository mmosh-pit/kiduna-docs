---
name: good-faith-atomic-order
description: Prepare the exact finite order outputs with scoped bodies, meaningful checks and human handoff.
version: 1.0.0
---
# Prepare one exact direct-vendor order intent — atomic preparation

## Purpose
Members contract directly by default; unknown receipt reconciles before retry. Each operation below returns its own domain artifact, not an unrelated method summary.

## When to use
Use only the listed reviewed Action IDs in this finite Activity. Actual human/provider work remains unbound. Do not infer authority, safety, belief, money movement or delivery from this local preparation.

## Inputs
Every full typed request and expected body is retained in worked-cases.json. Nested tenant/project/resource/revision must match trusted current scope; missing references are blockers, never permission.

## Steps
Bind buyer/vendor/items/quote digest, compute exact order total and preserve cancellation terms. Prepare a separate human confirmation snapshot. Reconcile only the original attempt and matching payload receipt; mismatches stay unknown without redispatch.

For each selected operation validate complete current scope/revision and preserve the resulting actual artifact body/hash; external/human execution is separately unbound.

### bind-order
Tool: gf.order.prepare.

Input:
```json
{
  "request_id": "atomic-bind-order",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "bind-order",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "org-A",
    "resource_revision": 1,
    "data": {
      "buyer_id": "org-A",
      "vendor_id": "vendor-B",
      "quote_digest": "94d48fcb4e6335db1ab539a22197dda4b0e99da92caee5bc9a06b6788fa306be",
      "items": [
        {
          "description": "cleaning bundle",
          "quantity": 10,
          "unit_usd": 22
        }
      ],
      "shipping_usd": 0,
      "delivery_terms": "direct to buyer, five business days",
      "cancellation": "actual vendor returns conditions"
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "exact-direct-vendor-order-intent",
  "buyer_id": "org-A",
  "vendor_id": "vendor-B",
  "quote_digest": "94d48fcb4e6335db1ab539a22197dda4b0e99da92caee5bc9a06b6788fa306be",
  "items": [
    {
      "description": "cleaning bundle",
      "quantity": 10,
      "unit_usd": 22
    }
  ],
  "total_usd": 220,
  "delivery_terms": "direct to buyer, five business days",
  "cancellation": "actual vendor returns conditions",
  "sent": false
}
```

### confirm-order
Tool: gf.order.prepare.

Input:
```json
{
  "request_id": "atomic-confirm-order",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "confirm-order",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "org-A",
    "resource_revision": 1,
    "data": {
      "order_digest": "b9b2394b595a5281d89d56dd141b483d7bc3ab0721de2a6c623f840b3d973343",
      "signer_id": "actual-signer-unappointed",
      "account": "unbound-buyer-account",
      "audience": "vendor-B",
      "expires_at": "2026-12-01T16:00:00-05:00"
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "human-order-confirmation-intent",
  "order_digest": "b9b2394b595a5281d89d56dd141b483d7bc3ab0721de2a6c623f840b3d973343",
  "signer_id": "actual-signer-unappointed",
  "account": "unbound-buyer-account",
  "audience": "vendor-B",
  "expires_at": "2026-12-01T16:00:00-05:00",
  "confirmed_by_actual_host": false
}
```

### reconcile-order
Tool: gf.order.prepare.

Input:
```json
{
  "request_id": "atomic-reconcile-order",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "reconcile-order",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "org-A",
    "resource_revision": 1,
    "data": {
      "expected_attempt": "attempt-A",
      "receipt_attempt": "attempt-B",
      "expected_payload_digest": "b9b2394b595a5281d89d56dd141b483d7bc3ab0721de2a6c623f840b3d973343",
      "receipt_payload_digest": "1a088738542852f1aa7d75a0a11f8646b444de608d3c4be124c5c941d8607889",
      "receipt_state": "succeeded"
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "provider-order-reconciliation",
  "attempt_id": "attempt-A",
  "payload_digest": "b9b2394b595a5281d89d56dd141b483d7bc3ab0721de2a6c623f840b3d973343",
  "state": "unknown-held",
  "matching_receipt": false,
  "redispatched": false
}
```

## Output
The three exact kinds above correspond one-for-one to their promised Action effects. Stored bodies include current scope/revision and SHA256. An observation is attributed input awaiting actual qualified acceptance; an intent has no external effect.

## Limits
A missing mandatory input, wrong nested resource/project/revision or revoked grant denies the draft. Restore the actual scoped evidence and use a new request identity for changed payload. Members contract directly by default; unknown receipt reconciles before retry. Domain-specific failure cases and corrected states are in tests/test_review_repairs.py; all 72 outputs are compared to their promised kind and computed values. No substitution of a reservation for inspection, a Scout for source comparison, a capacity budget for a grant application, or books for a rota is permitted.

## Quality checks
Use named test `test_atomic_order` plus `test_all_72_semantic_outputs_and_full_schema_denials`. Check exact body/hash, finite parent, known Tool, all expected domain fields and no inferred provider/human approval.

## Human handoff
buyer and applicable signer. Owner role: procurement-steward. stop future effects on revocation; reconcile attempts and preserve accepted obligations; provide named human handoff

## Tools needed

- gf.order.prepare
