---
name: good-faith-proposal-review
description: a policy, budget or complaint decision is requested; prepare bounded proposed work using reviewed templates.
version: 1.0.0
---
# Proposal Review

Trigger: a policy, budget or complaint decision is requested. Nontrigger: unrequested contact, automatic enrollment, unknown executable behavior or professional certification.
Inputs: Exact base, governing rule, eligibility and conflict evidence.
Outputs: the complete governance-proposal body and exact domain failure/handoff shown below, with no inferred authority.

Procedure: Identify each distinct proposed effect and dependency. Check actual authority, notice, consent, conflicts, resources and appeal. Mark unknown founding authority as blocker rather than self-authorize. Prepare alternatives, risk, exact payload and success criteria. Qualified nonconflicted humans review; vote/adoption/execution remain separate. Preserve accepted terms and actual reopening rules.

Preconditions: current principal/representation, exact catalog pins, purpose-limited evidence and actual resource/qualification review for affected operations. Missing production grants still permits public explanation/local authoring.
Allowed capabilities: governance.propose, review.request. Each is a typed offline capability with production binding absent; the method grants no access.
Reviewer: activity-specific qualified independent role in work/activities.json. Return material exceptions with owner and acceptance criterion.

## Purpose
Produce the concrete governance-proposal result below while preserving Good Faith autonomy, actual scope and professional boundaries.

## When to use
Use the trigger and nontrigger above. This case is synthetic; it does not appoint operators or activate services.

## Inputs
The complete input and resulting artifacts are in [worked-case.json](worked-case.json).

```json
{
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
```

## Steps
1. Separate budget approval from money movement, program acceptance and policy adoption.
2. Pin exact base and check independent actual founding/governing authority; absent authority blocks operational adoption even if a numerical vote could be described.
3. Calculate funding shortfall 500−400 =100; do not use restricted charity outside its terms or invent financing.
4. Prepare alternatives and conflicted-vendor recusal; hand editor draft to actual qualified founders/reviewer, no fabricated vote.

## Output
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

## Human review and return handoff
Nonconflicted qualified governance reviewer checks actual procedure, eligible roll, notice/challenge and exact effect before any decision.

## Failure, correction and recovered result
Failure input: request declares policy itself grants authority.
Expected hold: reject circular authorization; stay editor draft.
Correction: separate independently evidenced founding process plus actual budget funds 600 supplied for review.
Recovered output: "funding shortfall 0; actual authority/adoption/execution remain separate records".

## Quality checks
Match the exact input/output body and digest, mandatory domain lines, scope/revision and required qualification. Do not confuse local artifact construction with actual delivery, adoption or settlement. Tests: `test_repaired.test_method_proposal_review` validates the computed outputs and failure/correction. Language quality/model evaluation remains not run.

## Tools needed

- governance.propose
- review.request

## Limits

- Use only the capabilities the kit names for this skill: governance.propose, review.request
