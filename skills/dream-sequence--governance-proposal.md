---
name: governance-proposal
description: Prepare one exact effect under actual prior authority
---
# Purpose

## Steps

Prepare one exact effect under actual prior authority for Dream Sequence, a proposed DUNA.
# When to use it
Use for the stated result within current tenant/project authority. It is a method, never a grant or professional credential.
# Inputs
{
  "proposal_type": "policy",
  "prior_authority_ref": "",
  "effect_payload": {
    "operation": "adopt",
    "policy_ref": "ds:policy:rights@1",
    "effective_at": null,
    "compatibility": "accepted licenses/payables unchanged"
  }
}
Inputs above are synthetic examples; actual private assets require separate consent/ACL.
# Process
1. Identify intended effect: policy, budget, appointment, work authorization or partnership. Split a compound change into separate dependent proposals.
2. Resolve current immutable target, prior governing policy or independently evidenced founding authority. Never fill electorate/quorum/threshold/time from a model suggestion.
3. Write exact effect payload, alternatives, costs, conflicts, affected accepted commitments and permission consequences. Pin body hash/version; include qualification and source status.
4. Use proposal.prepare for a draft with blockers. Unresolved founding authority keeps adoption blocked, but does not prevent a complete policy body and transition proposal.
5. After actual decision evidence, host validates notice/challenge/current authority and later performs exact effect under Tool grants. A vote does not file, pay, publish or accept work.
# Expected output
See worked-example.json for exact intermediate/final fields and status. Return source/terms revisions, responsible human, unresolved gates and permitted next step; never infer legal approval, paid status or impact.
# Worked example
{
  "input": {
    "proposal_type": "policy",
    "prior_authority_ref": "",
    "effect_payload": {
      "operation": "adopt",
      "policy_ref": "ds:policy:rights@1",
      "effective_at": null,
      "compatibility": "accepted licenses/payables unchanged"
    }
  },
  "output": {
    "state": "draft",
    "adopted": false,
    "blockers": [
      "independent founding/prior governing authority"
    ]
  },
  "alternatives": [
    "adopt after founders ratify",
    "revise body",
    "retain draft"
  ]
}
# Quality checks and failures
Check current scope/revision and each method-specific decision above. Deny missing evidence or consent; preserve accepted obligations and private boundaries. Test test_proposal_and_funding_obligations exercises the meaningful result/failure; model dialogue quality remains not run.
# Capabilities and handoff
proposal.prepare. Callable synthetic adapters are in reference/services.py; host/provider capability remains unbound. Human decision owner follows role in work catalog.
# Versioning
Teach -> Refine -> Test -> Save exact-base proposals. 1.0.0 candidate was repaired before release; failed independent review remains pending recheck. No prior published release/real accepted terms replaced.

Complete executable synthetic input/output case: `examples/method-cases/governance-proposal.json` (kit-root path). The trace includes actual calculations/records, blocked branch, correction and named human handoff. This is offline evidence, not model dialogue or professional approval.

## Purpose

- Prepare one exact effect under actual prior authority

## When to use

- Prepare one exact effect under actual prior authority

## Inputs

- scope
- source/terms revisions
- current authority

## Output

- reviewable draft and blockers

## Quality checks

- tests/test_repairs.py::test_proposal_and_funding_obligations
- Reviewed by: domain method steward unresolved

## Tools needed

- proposal.prepare

## Limits

- Use only the capabilities the kit names for this skill: proposal.prepare
