---
name: good-faith-atomic-books
description: Prepare the exact finite books outputs with scoped bodies, meaningful checks and human handoff.
version: 1.0.0
---
# Prepare one monthly source-ledger pack — atomic preparation

## Purpose
Missing records remain exceptions; no filing or account control. Each operation below returns its own domain artifact, not an unrelated method summary.

## When to use
Use only the listed reviewed Action IDs in this finite Activity. Actual human/provider work remains unbound. Do not infer authority, safety, belief, money movement or delivery from this local preparation.

## Inputs
Every full typed request and expected body is retained in worked-cases.json. Nested tenant/project/resource/revision must match trusted current scope; missing references are blockers, never permission.

## Steps
Match statement opening to prior close, classify a single source-backed restricted line without inventing authority, and reconcile opening plus actual transactions to the stated bank ending. Missing pages and the 20 USD difference remain exceptions.

For each selected operation validate complete current scope/revision and preserve the resulting actual artifact body/hash; external/human execution is separately unbound.

### match-statement
Tool: gf.books.prepare.

Input:
```json
{
  "request_id": "atomic-match-statement",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "match-statement",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "account-A",
    "resource_revision": 1,
    "data": {
      "account_id": "account-A",
      "statement_revision": 1,
      "prior_close": 1000,
      "statement_opening": 1000
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "statement-prior-close-match",
  "account_id": "account-A",
  "statement_revision": 1,
  "prior_close": 1000,
  "statement_opening": 1000,
  "difference": 0,
  "matched": true,
  "exception": null
}
```

### classify-line
Tool: gf.books.prepare.

Input:
```json
{
  "request_id": "atomic-classify-line",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "classify-line",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "org-A",
    "resource_revision": 1,
    "data": {
      "transaction_id": "donation-1",
      "amount": 200,
      "currency": "USD",
      "source_digest": "67607a6582d56b9acf53a1cfd7babc84d15ff3a41ca19dc8bb95b1228920b43e",
      "fund": "restricted-meals",
      "restriction_compatible": true
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "source-ledger-line-classification",
  "transaction_id": "donation-1",
  "amount": 200,
  "currency": "USD",
  "source_digest": "67607a6582d56b9acf53a1cfd7babc84d15ff3a41ca19dc8bb95b1228920b43e",
  "fund": "restricted-meals",
  "state": "draft",
  "review_required": true
}
```

### reconcile-pack
Tool: gf.books.prepare.

Input:
```json
{
  "request_id": "atomic-reconcile-pack",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "reconcile-pack",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "synthetic:gf:temple-A",
    "resource_revision": 1,
    "data": {
      "organization_id": "synthetic:gf:temple-A",
      "period": "2026-10",
      "currency": "USD",
      "opening": 1000,
      "transactions": [
        {
          "id": "donation-1",
          "amount": 200,
          "fund": "restricted-meals",
          "source": "statement-page-1"
        },
        {
          "id": "expense-1",
          "amount": -50,
          "fund": "unrestricted",
          "source": "statement-page-1"
        }
      ],
      "statement_ending": 1170,
      "statement_pages_present": [
        1
      ],
      "statement_pages_expected": [
        1,
        2
      ]
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "admin-pack",
  "period": "2026-10",
  "currency": "USD",
  "ledger_ending": 1150,
  "statement_ending": 1170,
  "unresolved_delta": 20,
  "restricted_receipts": 200,
  "exceptions": [
    "missing statement page 2",
    "unexplained bank/ledger difference 20 USD"
  ],
  "review_state": "held",
  "closure": false
}
```

## Output
The three exact kinds above correspond one-for-one to their promised Action effects. Stored bodies include current scope/revision and SHA256. An observation is attributed input awaiting actual qualified acceptance; an intent has no external effect.

## Limits
A missing mandatory input, wrong nested resource/project/revision or revoked grant denies the draft. Restore the actual scoped evidence and use a new request identity for changed payload. Missing records remain exceptions; no filing or account control. Domain-specific failure cases and corrected states are in tests/test_review_repairs.py; all 72 outputs are compared to their promised kind and computed values. No substitution of a reservation for inspection, a Scout for source comparison, a capacity budget for a grant application, or books for a rota is permitted.

## Quality checks
Use named test `test_atomic_books` plus `test_all_72_semantic_outputs_and_full_schema_denials`. Check exact body/hash, finite parent, known Tool, all expected domain fields and no inferred provider/human approval.

## Human handoff
independent bookkeeper reviews every mandatory line. Owner role: treasurer. stop future effects on revocation; reconcile attempts and preserve accepted obligations; provide named human handoff

## Tools needed

- gf.books.prepare
