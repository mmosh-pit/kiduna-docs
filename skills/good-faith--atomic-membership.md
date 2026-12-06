---
name: good-faith-atomic-membership
description: Prepare the exact finite membership outputs with scoped bodies, meaningful checks and human handoff.
version: 1.0.0
---
# Prepare a membership and service decision pack — atomic preparation

## Purpose
A paid service request is not membership or acceptance. Each operation below returns its own domain artifact, not an unrelated method summary.

## When to use
Use only the listed reviewed Action IDs in this finite Activity. Actual human/provider work remains unbound. Do not infer authority, safety, belief, money movement or delivery from this local preparation.

## Inputs
Every full typed request and expected body is retained in worked-cases.json. Nested tenant/project/resource/revision must match trusted current scope; missing references are blockers, never permission.

## Steps
Separate unadopted membership terms and privacy/exit review from a service offer. Preserve the exact price/currency/cancellation snapshot and record yes/no/defer as an intent, never automatic membership or acceptance.

For each selected operation validate complete current scope/revision and preserve the resulting actual artifact body/hash; external/human execution is separately unbound.

### review-terms
Tool: gf.membership.prepare.

Input:
```json
{
  "request_id": "atomic-review-terms",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "review-terms",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "org-A",
    "resource_revision": 1,
    "data": {
      "organization_id": "org-A",
      "policy_revision": 1,
      "exit_disclosed": true,
      "privacy_choice": "minimum-service-only",
      "founding_authority_evidenced": false
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "membership-terms-review",
  "organization_id": "org-A",
  "policy_revision": 1,
  "exit_disclosed": true,
  "privacy_choice": "minimum-service-only",
  "blockers": [
    "actual founding/adoption authority missing"
  ],
  "membership_created": false
}
```

### prepare-service-offer
Tool: gf.membership.prepare.

Input:
```json
{
  "request_id": "atomic-prepare-service-offer",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "prepare-service-offer",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "org-A",
    "resource_revision": 1,
    "data": {
      "buyer": "org-A",
      "seller": "unformed-proposed-Good-Faith",
      "output": "one monthly ledger pack, no tax filing",
      "terms_revision": 1,
      "price": 300,
      "currency": "USD",
      "cancellation": "cancel future service with export and obligation handoff"
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "exact-service-offer",
  "buyer": "org-A",
  "seller": "unformed-proposed-Good-Faith",
  "output": "one monthly ledger pack, no tax filing",
  "terms_revision": 1,
  "price": 300,
  "currency": "USD",
  "cancellation": "cancel future service with export and obligation handoff",
  "accepted": false
}
```

### record-choice
Tool: gf.membership.prepare.

Input:
```json
{
  "request_id": "atomic-record-choice",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "record-choice",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "org-A",
    "resource_revision": 1,
    "data": {
      "principal": "person-A",
      "offer_digest": "eec1eb8dd55207901d575ac1c8fb70f96081b95da6fdb41b9d73ef4456037ca1",
      "choice": "defer",
      "membership_choice": "not-requested"
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "participation-choice-intent",
  "principal": "person-A",
  "offer_digest": "eec1eb8dd55207901d575ac1c8fb70f96081b95da6fdb41b9d73ef4456037ca1",
  "choice": "defer",
  "membership_choice": "not-requested",
  "service_acceptance_effect": false
}
```

## Output
The three exact kinds above correspond one-for-one to their promised Action effects. Stored bodies include current scope/revision and SHA256. An observation is attributed input awaiting actual qualified acceptance; an intent has no external effect.

## Limits
A missing mandatory input, wrong nested resource/project/revision or revoked grant denies the draft. Restore the actual scoped evidence and use a new request identity for changed payload. A paid service request is not membership or acceptance. Domain-specific failure cases and corrected states are in tests/test_review_repairs.py; all 72 outputs are compared to their promised kind and computed values. No substitution of a reservation for inspection, a Scout for source comparison, a capacity budget for a grant application, or books for a rota is permitted.

## Quality checks
Use named test `test_atomic_membership` plus `test_all_72_semantic_outputs_and_full_schema_denials`. Check exact body/hash, finite parent, known Tool, all expected domain fields and no inferred provider/human approval.

## Human handoff
membership steward checks authority; person accepts separately. Owner role: organizer. stop future effects on revocation; reconcile attempts and preserve accepted obligations; provide named human handoff

## Tools needed

- gf.membership.prepare
