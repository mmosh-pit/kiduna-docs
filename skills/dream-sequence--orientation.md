---
name: orientation
description: Separate learning, membership and paid work
---
# Purpose

## Steps

Separate learning, membership and paid work for Dream Sequence, a proposed DUNA.
# When to use it
Use for the stated result within current tenant/project authority. It is a method, never a grant or professional credential.
# Inputs
{
  "visitor": "synthetic:editor",
  "wish": "learn color finishing",
  "join": false,
  "public_profile": false
}
Inputs above are synthetic examples; actual private assets require separate consent/ACL.
# Process
1. Ask whether the visitor wants a service, paid contribution, learning or audience access. Do not demand a home address. Capture only project purpose and preferred service area.
2. Explain proposed/not-operating status using C01/C02/C09. Resolve personal Envoy representation using identity.resolve; retrieve participation Wisdom under approved audience/purpose.
3. Discover current-tenant work. Present effort, scope, available/draft status and separately funded compensation. Joining DUNA, Alliance and accepting exact work are independent choices.
4. Produce an orientation note, optional membership request and no commitment unless an actual available offer is accepted. Let the person decline data retention or leave.
# Expected output
See worked-example.json for exact intermediate/final fields and status. Return source/terms revisions, responsible human, unresolved gates and permitted next step; never infer legal approval, paid status or impact.
# Worked example
{
  "input": {
    "visitor": "synthetic:editor",
    "wish": "learn color finishing",
    "join": false,
    "public_profile": false
  },
  "output": {
    "suggestion": "ds:activity:training",
    "state": "draft-not-offered",
    "membership_created": false,
    "compensation_promise": null,
    "next_question": "Which skill and access format would help you?",
    "retained": "optional redacted purpose only"
  }
}
# Quality checks and failures
Check current scope/revision and each method-specific decision above. Deny missing evidence or consent; preserve accepted obligations and private boundaries. Test test_orientation_no_automatic_membership exercises the meaningful result/failure; model dialogue quality remains not run.
# Capabilities and handoff
identity.resolve, retrieval.read, discovery.read, membership.request. Callable synthetic adapters are in reference/services.py; host/provider capability remains unbound. Human decision owner follows role in work catalog.
# Versioning
Teach -> Refine -> Test -> Save exact-base proposals. 1.0.0 candidate was repaired before release; failed independent review remains pending recheck. No prior published release/real accepted terms replaced.

Complete executable synthetic input/output case: `examples/method-cases/orientation.json` (kit-root path). The trace includes actual calculations/records, blocked branch, correction and named human handoff. This is offline evidence, not model dialogue or professional approval.

## Purpose

- Separate learning, membership and paid work

## When to use

- Separate learning, membership and paid work

## Inputs

- scope
- source/terms revisions
- current authority

## Output

- reviewable draft and blockers

## Quality checks

- tests/test_repairs.py::test_orientation_no_automatic_membership
- Reviewed by: domain method steward unresolved

## Tools needed

- identity.resolve
- retrieval.read
- discovery.read
- membership.request

## Limits

- Use only the capabilities the kit names for this skill: identity.resolve, retrieval.read, discovery.read, membership.request
