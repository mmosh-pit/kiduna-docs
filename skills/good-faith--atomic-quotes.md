---
name: good-faith-atomic-quotes
description: Prepare the exact finite quotes outputs with scoped bodies, meaningful checks and human handoff.
version: 1.0.0
---
# Compare one comparable purchase basket — atomic preparation

## Purpose
No unverified bulk discount or supplier preference. Each operation below returns its own domain artifact, not an unrelated method summary.

## When to use
Use only the listed reviewed Action IDs in this finite Activity. Actual human/provider work remains unbound. Do not infer authority, safety, belief, money movement or delivery from this local preparation.

## Inputs
Every full typed request and expected body is retained in worked-cases.json. Nested tenant/project/resource/revision must match trusted current scope; missing references are blockers, never permission.

## Steps
Normalize quantity, unit, shipping, tax and disclosed fee into 240 USD landed cost. Disclose family-business conflict and recusal, then compare genuinely comparable nonconflicted baskets net of fees without buying.

For each selected operation validate complete current scope/revision and preserve the resulting actual artifact body/hash; external/human execution is separately unbound.

### normalize-quote
Tool: gf.quotes.prepare.

Input:
```json
{
  "request_id": "atomic-normalize-quote",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "normalize-quote",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "org-A",
    "resource_revision": 1,
    "data": {
      "quote_id": "quote-A",
      "vendor_id": "vendor-A",
      "quantity": 10,
      "unit_price_usd": 20,
      "shipping_usd": 30,
      "tax_usd": 0,
      "admin_fee_usd": 10,
      "quality": "matched-cleaning-basket",
      "returns": "30 days unopened"
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "normalized-vendor-quote",
  "quote_id": "quote-A",
  "vendor_id": "vendor-A",
  "quantity": 10,
  "unit_price_usd": 20,
  "shipping_usd": 30,
  "tax_usd": 0,
  "admin_fee_usd": 10,
  "landed_cost_usd": 240,
  "quality": "matched-cleaning-basket",
  "returns": "30 days unopened"
}
```

### disclose-conflict
Tool: gf.quotes.prepare.

Input:
```json
{
  "request_id": "atomic-disclose-conflict",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "disclose-conflict",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "reviewer-A",
    "resource_revision": 1,
    "data": {
      "participant_id": "reviewer-A",
      "vendor_id": "vendor-A",
      "relationship": "family business",
      "recusal_reported": true,
      "alternative_reviewer": "reviewer-B"
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "vendor-conflict-disclosure",
  "participant_id": "reviewer-A",
  "vendor_id": "vendor-A",
  "relationship": "family business",
  "recusal_needed": true,
  "recusal_reported": true,
  "alternative_reviewer": "reviewer-B"
}
```

### compare-basket
Tool: gf.quotes.prepare.

Input:
```json
{
  "request_id": "atomic-compare-basket",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "compare-basket",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "org-A",
    "resource_revision": 1,
    "data": {
      "basket": "synthetic:gf:cleaning-1",
      "quantity": 10,
      "baseline_landed_cost": 260,
      "currency": "USD",
      "quotes": [
        {
          "vendor": "A",
          "unit": 20,
          "shipping": 30,
          "fee": 10,
          "quality": "matched",
          "conflict": false
        },
        {
          "vendor": "B",
          "unit": 22,
          "shipping": 0,
          "fee": 10,
          "quality": "matched",
          "conflict": false
        }
      ]
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "purchase-comparison",
  "currency": "USD",
  "normalized": [
    {
      "vendor": "A",
      "landed_cost": 240
    },
    {
      "vendor": "B",
      "landed_cost": 230
    }
  ],
  "suggested_vendor": "B",
  "net_saving": 30,
  "purchased": false
}
```

## Output
The three exact kinds above correspond one-for-one to their promised Action effects. Stored bodies include current scope/revision and SHA256. An observation is attributed input awaiting actual qualified acceptance; an intent has no external effect.

## Limits
A missing mandatory input, wrong nested resource/project/revision or revoked grant denies the draft. Restore the actual scoped evidence and use a new request identity for changed payload. No unverified bulk discount or supplier preference. Domain-specific failure cases and corrected states are in tests/test_review_repairs.py; all 72 outputs are compared to their promised kind and computed values. No substitution of a reservation for inspection, a Scout for source comparison, a capacity budget for a grant application, or books for a rota is permitted.

## Quality checks
Use named test `test_atomic_quotes` plus `test_all_72_semantic_outputs_and_full_schema_denials`. Check exact body/hash, finite parent, known Tool, all expected domain fields and no inferred provider/human approval.

## Human handoff
nonconflicted buyer reviews quality, returns and net saving. Owner role: procurement-steward. stop future effects on revocation; reconcile attempts and preserve accepted obligations; provide named human handoff

## Tools needed

- gf.quotes.prepare
