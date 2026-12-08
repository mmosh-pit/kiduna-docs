---
name: good-faith-atomic-alliance
description: Prepare the exact finite alliance outputs with scoped bodies, meaningful checks and human handoff.
version: 1.0.0
---
# Compose one scoped Alliance and six-attribute Scout draft — atomic preparation

## Purpose
No accounts, membership, grants or private-corpus union. Each operation below returns its own domain artifact, not an unrelated method summary.

## When to use
Use only the listed reviewed Action IDs in this finite Activity. Actual human/provider work remains unbound. Do not infer authority, safety, belief, money movement or delivery from this local preparation.

## Inputs
Every full typed request and expected body is retained in worked-cases.json. Nested tenant/project/resource/revision must match trusted current scope; missing references are blockers, never permission.

## Steps
Discover visible existing groups through the persistent scope-filtered service; do not create from a discovery request. Compose a reviewed six-component draft only on explicit composition, then prepare distinct unexecuted provisioning scopes with no accounts, members or grants.

For each selected operation validate complete current scope/revision and preserve the resulting actual artifact body/hash; external/human execution is separately unbound.

### discover-group
Tool: alliance.discover.

Input:
```json
{
  "request_id": "atomic-discover-group",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "purpose_query": "monthly administration"
}
```

Resulting domain output:
```json
{
  "kind": "visible-group-discovery",
  "query": "monthly administration",
  "matches": [],
  "count": 0,
  "created": false
}
```

### compose-scout
Tool: alliance.draft.

Input:
```json
{
  "request_id": "atomic-compose-scout",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "spawn": {
    "request_id": "synthetic:gf:circle-1",
    "tenant": "duna:proposed:good-faith",
    "archetype_id": "gf:archetype:shared",
    "purpose": "Opt-in monthly administration with tenant-isolated ledgers",
    "place": "synthetic metro",
    "owner_role": "unappointed scoped admin owner",
    "privacy": "local-private"
  }
}
```

Resulting domain output:
```json
{
  "kind": "compiled-alliance-scout-draft",
  "state": "draft",
  "grants": [],
  "account": null
}
```

### prepare-provisioning
Tool: gf.alliance.prepare.

Input:
```json
{
  "request_id": "atomic-prepare-provisioning",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "prepare-provisioning",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "alliance-A",
    "resource_revision": 1,
    "data": {
      "alliance_id": "alliance-A",
      "owner_id": "scoped-owner-unappointed",
      "requested_scopes": [
        "local draft queue only"
      ],
      "account_owner": "organization-owned account required"
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "alliance-provisioning-intent",
  "alliance_id": "alliance-A",
  "owner_id": "scoped-owner-unappointed",
  "requested_scopes": [
    "local draft queue only"
  ],
  "account_owner": "organization-owned account required",
  "separate_member_consent_required": true,
  "accounts_created": false,
  "membership_created": false,
  "grants_created": false
}
```

## Output
The three exact kinds above correspond one-for-one to their promised Action effects. Stored bodies include current scope/revision and SHA256. An observation is attributed input awaiting actual qualified acceptance; an intent has no external effect.

## Limits
A missing mandatory input, wrong nested resource/project/revision or revoked grant denies the draft. Restore the actual scoped evidence and use a new request identity for changed payload. No accounts, membership, grants or private-corpus union. Domain-specific failure cases and corrected states are in tests/test_review_repairs.py; all 72 outputs are compared to their promised kind and computed values. No substitution of a reservation for inspection, a Scout for source comparison, a capacity budget for a grant application, or books for a rota is permitted.

## Quality checks
Use named test `test_atomic_alliance` plus `test_all_72_semantic_outputs_and_full_schema_denials`. Check exact body/hash, finite parent, known Tool, all expected domain fields and no inferred provider/human approval.

## Human handoff
scope owner checks charter and six pins. Owner role: builder. stop future effects on revocation; reconcile attempts and preserve accepted obligations; provide named human handoff

## Tools needed

- alliance.discover
- alliance.draft
- gf.alliance.prepare
