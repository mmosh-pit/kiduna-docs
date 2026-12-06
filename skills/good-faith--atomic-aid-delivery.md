---
name: good-faith-atomic-aid-delivery
description: Prepare the exact finite aid-delivery outputs with scoped bodies, meaningful checks and human handoff.
version: 1.0.0
---
# Deliver and reconcile one approved service occurrence — atomic preparation

## Purpose
Output count is not outcome; safety halt preserves reporting pathway. Each operation below returns its own domain artifact, not an unrelated method summary.

## When to use
Use only the listed reviewed Action IDs in this finite Activity. Actual human/provider work remains unbound. Do not infer authority, safety, belief, money movement or delivery from this local preparation.

## Inputs
Every full typed request and expected body is retained in worked-cases.json. Nested tenant/project/resource/revision must match trusted current scope; missing references are blockers, never permission.

## Steps
Record actual custodian-to-lead supply items, record human-reported aggregate output without beneficiary identifiers or impact inference, then reconcile restricted opening plus receipts minus permitted spend independently of operating funds.

For each selected operation validate complete current scope/revision and preserve the resulting actual artifact body/hash; external/human execution is separately unbound.

### release-supplies
Tool: gf.aid-delivery.prepare.

Input:
```json
{
  "request_id": "atomic-release-supplies",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "release-supplies",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "program-A",
    "resource_revision": 1,
    "data": {
      "program_id": "program-A",
      "reservation_id": "supplies-A",
      "custodian_id": "custodian-A",
      "receiver_id": "program-lead-A",
      "items": [
        {
          "item": "meal portion",
          "quantity": 12
        }
      ],
      "reported_handover": true
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "supply-custody-handover-record",
  "program_id": "program-A",
  "reservation_id": "supplies-A",
  "custodian_id": "custodian-A",
  "receiver_id": "program-lead-A",
  "items": [
    {
      "item": "meal portion",
      "quantity": 12
    }
  ],
  "reported_handover": true,
  "independent_delivery_inferred": false
}
```

### deliver-service
Tool: gf.aid-delivery.prepare.

Input:
```json
{
  "request_id": "atomic-deliver-service",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "deliver-service",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "program-A",
    "resource_revision": 1,
    "data": {
      "program_id": "program-A",
      "occurrence_id": "meal-occurrence-A",
      "supervisor_id": "qualified-program-lead-A",
      "aggregate_outputs": [
        {
          "unit": "meal portions",
          "count": 12
        }
      ],
      "incident_hold": false
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "human-service-occurrence-record",
  "program_id": "program-A",
  "occurrence_id": "meal-occurrence-A",
  "supervisor_id": "qualified-program-lead-A",
  "aggregate_outputs": [
    {
      "unit": "meal portions",
      "count": 12
    }
  ],
  "incident_hold": false,
  "actual_benefit_measured": false,
  "beneficiary_identifiers": null
}
```

### reconcile-restriction
Tool: gf.aid-delivery.prepare.

Input:
```json
{
  "request_id": "atomic-reconcile-restriction",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "reconcile-restriction",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "program-A",
    "resource_revision": 1,
    "data": {
      "fund_id": "fund-A",
      "program_id": "program-A",
      "opening_usd": 500,
      "receipts_usd": 0,
      "permitted_spend_usd": 300,
      "unresolved_lines": []
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "restricted-fund-reconciliation",
  "fund_id": "fund-A",
  "program_id": "program-A",
  "opening_usd": 500,
  "receipts_usd": 0,
  "permitted_spend_usd": 300,
  "closing_usd": 200,
  "unresolved_lines": [],
  "review_state": "ready-for-independent-finance",
  "operating_transfer_permitted": false
}
```

## Output
The three exact kinds above correspond one-for-one to their promised Action effects. Stored bodies include current scope/revision and SHA256. An observation is attributed input awaiting actual qualified acceptance; an intent has no external effect.

## Limits
A missing mandatory input, wrong nested resource/project/revision or revoked grant denies the draft. Restore the actual scoped evidence and use a new request identity for changed payload. Output count is not outcome; safety halt preserves reporting pathway. Domain-specific failure cases and corrected states are in tests/test_review_repairs.py; all 72 outputs are compared to their promised kind and computed values. No substitution of a reservation for inspection, a Scout for source comparison, a capacity budget for a grant application, or books for a rota is permitted.

## Quality checks
Use named test `test_atomic_aid_delivery` plus `test_all_72_semantic_outputs_and_full_schema_denials`. Check exact body/hash, finite parent, known Tool, all expected domain fields and no inferred provider/human approval.

## Human handoff
program owner plus independent finance reviewer. Owner role: organizer. stop future effects on revocation; reconcile attempts and preserve accepted obligations; provide named human handoff

## Tools needed

- gf.aid-delivery.prepare
