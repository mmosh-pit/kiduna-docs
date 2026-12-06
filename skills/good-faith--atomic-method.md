---
name: good-faith-atomic-method
description: Prepare the exact finite method outputs with scoped bodies, meaningful checks and human handoff.
version: 1.0.0
---
# Prepare one cross-place reviewed method revision — atomic preparation

## Purpose
Runtime cannot invent executable templates; local adoption stays separate. Each operation below returns its own domain artifact, not an unrelated method summary.

## When to use
Use only the listed reviewed Action IDs in this finite Activity. Actual human/provider work remains unbound. Do not infer authority, safety, belief, money movement or delivery from this local preparation.

## Inputs
Every full typed request and expected body is retained in worked-cases.json. Nested tenant/project/resource/revision must match trusted current scope; missing references are blockers, never permission.

## Steps
Perform an actual base/current/incoming three-way comparison preserving manual turnaround 3 against conflicting incoming 7. Review real positive/failure test inventories and consumers. Prepare only the changed Skills pin assignment, never rebind accepted runs.

For each selected operation validate complete current scope/revision and preserve the resulting actual artifact body/hash; external/human execution is separately unbound.

### compare-source
Tool: gf.method.prepare.

Input:
```json
{
  "request_id": "atomic-compare-source",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "compare-source",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "method-source-A",
    "resource_revision": 1,
    "data": {
      "source_id": "method-source-A",
      "base": {
        "turnaround_days": 5,
        "export_rights": "retain"
      },
      "current": {
        "turnaround_days": 3,
        "export_rights": "retain"
      },
      "incoming": {
        "turnaround_days": 7,
        "export_rights": "retain"
      }
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "three-way-source-comparison",
  "source_id": "method-source-A",
  "base_digest": "02b5d811fdf6de3f87539fbdd5427b45369ef96a4271fbff4c3f06044b9fe18c",
  "current_digest": "6404464a0c443b510248509dbe32185cc2edff435c4becc08e8d3b5898aa143f",
  "incoming_digest": "c29c1558d9bb096e0218341f773652e8ce9d37e1bede91f589ed94d48acb17f0",
  "proposed_merged_body": {
    "export_rights": "retain",
    "turnaround_days": 3
  },
  "conflicts": [
    "turnaround_days"
  ],
  "manual_edits_overwritten": false
}
```

### review-method
Tool: gf.method.prepare.

Input:
```json
{
  "request_id": "atomic-review-method",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "review-method",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "gf:skill:admin-pack",
    "resource_revision": 1,
    "data": {
      "method_id": "gf:skill:admin-pack",
      "base_digest": "81c1113cb386c652571b53f0fb96867d43c5ebc48013fc77b98befc48218dcd8",
      "proposed_digest": "05285c271248783305efa8c02d13d89aa51166200a65eb43e72377cca1e05d30",
      "positive_tests": [
        "source-ledger reconciles 1150"
      ],
      "failure_tests": [],
      "affected_consumers": [
        "local admin Scout"
      ]
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "method-change-review-draft",
  "method_id": "gf:skill:admin-pack",
  "base_digest": "81c1113cb386c652571b53f0fb96867d43c5ebc48013fc77b98befc48218dcd8",
  "proposed_digest": "05285c271248783305efa8c02d13d89aa51166200a65eb43e72377cca1e05d30",
  "positive_tests": [
    "source-ledger reconciles 1150"
  ],
  "failure_tests": [],
  "affected_consumers": [
    "local admin Scout"
  ],
  "state": "held-tests",
  "published": false
}
```

### prepare-assignment
Tool: gf.method.prepare.

Input:
```json
{
  "request_id": "atomic-prepare-assignment",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "prepare-assignment",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "alliance-A:scout",
    "resource_revision": 1,
    "data": {
      "subject_id": "alliance-A:scout",
      "old_bundle": {
        "Wisdom": "1.0.0",
        "Instructions": "1.0.0",
        "Skills": "1.0.0",
        "Tools": "1.0.0",
        "Automations": "1.0.0",
        "Vibes": "1.0.0"
      },
      "new_bundle": {
        "Wisdom": "1.0.0",
        "Instructions": "1.0.0",
        "Skills": "1.1.0",
        "Tools": "1.0.0",
        "Automations": "1.0.0",
        "Vibes": "1.0.0"
      }
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "independent-component-assignment-intent",
  "subject_id": "alliance-A:scout",
  "old_bundle": {
    "Wisdom": "1.0.0",
    "Instructions": "1.0.0",
    "Skills": "1.0.0",
    "Tools": "1.0.0",
    "Automations": "1.0.0",
    "Vibes": "1.0.0"
  },
  "new_bundle": {
    "Wisdom": "1.0.0",
    "Instructions": "1.0.0",
    "Skills": "1.1.0",
    "Tools": "1.0.0",
    "Automations": "1.0.0",
    "Vibes": "1.0.0"
  },
  "changed_attributes": [
    "Skills"
  ],
  "accepted_runs_rebound": false,
  "assigned": false
}
```

## Output
The three exact kinds above correspond one-for-one to their promised Action effects. Stored bodies include current scope/revision and SHA256. An observation is attributed input awaiting actual qualified acceptance; an intent has no external effect.

## Limits
A missing mandatory input, wrong nested resource/project/revision or revoked grant denies the draft. Restore the actual scoped evidence and use a new request identity for changed payload. Runtime cannot invent executable templates; local adoption stays separate. Domain-specific failure cases and corrected states are in tests/test_review_repairs.py; all 72 outputs are compared to their promised kind and computed values. No substitution of a reservation for inspection, a Scout for source comparison, a capacity budget for a grant application, or books for a rota is permitted.

## Quality checks
Use named test `test_atomic_method` plus `test_all_72_semantic_outputs_and_full_schema_denials`. Check exact body/hash, finite parent, known Tool, all expected domain fields and no inferred provider/human approval.

## Human handoff
method owner plus local adopting reviewer. Owner role: builder. stop future effects on revocation; reconcile attempts and preserve accepted obligations; provide named human handoff

## Tools needed

- gf.method.prepare
