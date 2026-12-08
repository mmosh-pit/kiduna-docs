---
name: good-faith-atomic-policy
description: Prepare the exact finite policy outputs with scoped bodies, meaningful checks and human handoff.
version: 1.0.0
---
# Prepare one typed policy or budget proposal — atomic preparation

## Purpose
A proposal or passed vote is not adoption, filing or money movement. Each operation below returns its own domain artifact, not an unrelated method summary.

## When to use
Use only the listed reviewed Action IDs in this finite Activity. Actual human/provider work remains unbound. Do not infer authority, safety, belief, money movement or delivery from this local preparation.

## Inputs
Every full typed request and expected body is retained in worked-cases.json. Nested tenant/project/resource/revision must match trusted current scope; missing references are blockers, never permission.

## Steps
Type the exact budget effect and separate its execution. Check actual authority and 100 USD funding shortfall. Present alternatives/conflicts/audience and the actual-rule gap in a decision pack without inventing a vote.

For each selected operation validate complete current scope/revision and preserve the resulting actual artifact body/hash; external/human execution is separately unbound.

### classify-effect
Tool: gf.policy.prepare.

Input:
```json
{
  "request_id": "atomic-classify-effect",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "classify-effect",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "proposal-A",
    "resource_revision": 1,
    "data": {
      "proposal_id": "proposal-A",
      "base_policy_revision": 1,
      "effect_type": "program-budget",
      "payload": {
        "program_id": "program-A",
        "amount_usd": 500
      }
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "typed-governance-effect-draft",
  "proposal_id": "proposal-A",
  "base_policy_revision": 1,
  "effect_type": "program-budget",
  "payload": {
    "program_id": "program-A",
    "amount_usd": 500
  },
  "separate_execution_required": true
}
```

### review-authority
Tool: gf.policy.prepare.

Input:
```json
{
  "request_id": "atomic-review-authority",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "review-authority",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "synthetic:gf:budget-1",
    "resource_revision": 1,
    "data": {
      "proposal_id": "synthetic:gf:budget-1",
      "effect": "program-budget",
      "amount_usd": 500,
      "available_usd": 400,
      "base_policy_revision": 1,
      "founding_authority": null,
      "conflicts": [
        {
          "participant": "vendor-owner",
          "recused": true
        }
      ],
      "alternatives": [
        "reduce scope to 400",
        "seek separately authorized 100"
      ]
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "governance-proposal",
  "proposal_id": "synthetic:gf:budget-1",
  "amount_usd": 500,
  "funding_shortfall": 100,
  "status": "editor-draft",
  "execution_blockers": [
    "founding authority not evidenced",
    "100 USD funding gap"
  ],
  "executed": false
}
```

### prepare-decision
Tool: gf.policy.prepare.

Input:
```json
{
  "request_id": "atomic-prepare-decision",
  "tenant": "duna:proposed:good-faith",
  "project": "project-A",
  "operation": "prepare-decision",
  "case": {
    "tenant": "duna:proposed:good-faith",
    "project": "project-A",
    "resource_id": "proposal-A",
    "resource_revision": 1,
    "data": {
      "proposal_id": "proposal-A",
      "proposal_digest": "d6651d9d34df786cbced9a0757ac124870dafa2fc29996c2c1a7592704c32172",
      "alternatives": [
        "reduce to available funding",
        "defer until actual authority exists"
      ],
      "conflicts": [
        "vendor owner recused"
      ],
      "audience": "eligible actual decision holders",
      "actual_rule_ref": "not evidenced; editor draft only"
    }
  }
}
```

Resulting domain output:
```json
{
  "kind": "governance-decision-pack",
  "proposal_id": "proposal-A",
  "proposal_digest": "d6651d9d34df786cbced9a0757ac124870dafa2fc29996c2c1a7592704c32172",
  "alternatives": [
    "reduce to available funding",
    "defer until actual authority exists"
  ],
  "conflicts": [
    "vendor owner recused"
  ],
  "audience": "eligible actual decision holders",
  "actual_rule_ref": "not evidenced; editor draft only",
  "vote_or_adoption_recorded": false
}
```

## Output
The three exact kinds above correspond one-for-one to their promised Action effects. Stored bodies include current scope/revision and SHA256. An observation is attributed input awaiting actual qualified acceptance; an intent has no external effect.

## Limits
A missing mandatory input, wrong nested resource/project/revision or revoked grant denies the draft. Restore the actual scoped evidence and use a new request identity for changed payload. A proposal or passed vote is not adoption, filing or money movement. Domain-specific failure cases and corrected states are in tests/test_review_repairs.py; all 72 outputs are compared to their promised kind and computed values. No substitution of a reservation for inspection, a Scout for source comparison, a capacity budget for a grant application, or books for a rota is permitted.

## Quality checks
Use named test `test_atomic_policy` plus `test_all_72_semantic_outputs_and_full_schema_denials`. Check exact body/hash, finite parent, known Tool, all expected domain fields and no inferred provider/human approval.

## Human handoff
nonconflicted policy reviewer. Owner role: independent-reviewer. stop future effects on revocation; reconcile attempts and preserve accepted obligations; provide named human handoff

## Tools needed

- gf.policy.prepare
