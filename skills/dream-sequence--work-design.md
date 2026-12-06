---
name: work-design
description: Localize finite work while preserving terms
---
# Purpose

## Steps

Localize finite work while preserving terms for Dream Sequence, a proposed DUNA.
# When to use it
Use for the stated result within current tenant/project authority. It is a method, never a grant or professional credential.
# Inputs
{
  "template": "ds:activity:edit",
  "offer_revision": 1,
  "accepted_revision": 1,
  "offer_state": "available",
  "funded": true,
  "terms": {
    "revision_rounds": 2,
    "amount_usdc": "150",
    "scope": "synthetic caption review"
  }
}
Inputs above are synthetic examples; actual private assets require separate consent/ACL.
# Process
1. Identify complete desired result, relevant Vision dimension and owning Cycle. Discover visible existing work before creating another record; failed discovery cannot justify duplication.
2. Select one reviewed Activity template, one primary Domain and explicit dependencies. Localize actual project/place/inputs, accountable producer, effort, resources and independent qualified reviewer.
3. Draft the offer with immutable participant-facing terms, explicit approved USDC amount and funded source. Professional delivery is separately quoted lawful work; template zero does not solicit free labor.
4. Accept one exact ready revision through work.accept. Verify snapshot/hash and reserve slot under actual host. Saving/following does not accept.
5. Collect reported evidence, independent criterion review and owner closure. Reject silent amendment; obtain separate acceptance for changed scope while retaining prior earned obligations.
# Expected output
See worked-example.json for exact intermediate/final fields and status. Return source/terms revisions, responsible human, unresolved gates and permitted next step; never infer legal approval, paid status or impact.
# Worked example
{
  "input": {
    "template": "ds:activity:edit",
    "offer_revision": 1,
    "accepted_revision": 1,
    "offer_state": "available",
    "funded": true,
    "terms": {
      "revision_rounds": 2,
      "amount_usdc": "150",
      "scope": "synthetic caption review"
    }
  },
  "output": {
    "immutable": true,
    "state": "synthetic commitment",
    "terms": "exact snapshot, not live template reference",
    "payment_state": "not approved/settled"
  },
  "amendment": {
    "rounds": 3,
    "result": "separate acceptance required"
  }
}
# Quality checks and failures
Check current scope/revision and each method-specific decision above. Deny missing evidence or consent; preserve accepted obligations and private boundaries. Test test_acceptance_closure_separate exercises the meaningful result/failure; model dialogue quality remains not run.
# Capabilities and handoff
discovery.read, work.accept, evidence.submit, review.record, work.close. Callable synthetic adapters are in reference/services.py; host/provider capability remains unbound. Human decision owner follows role in work catalog.
# Versioning
Teach -> Refine -> Test -> Save exact-base proposals. 1.0.0 candidate was repaired before release; failed independent review remains pending recheck. No prior published release/real accepted terms replaced.

Complete executable synthetic input/output case: `examples/method-cases/work-design.json` (kit-root path). The trace includes actual calculations/records, blocked branch, correction and named human handoff. This is offline evidence, not model dialogue or professional approval.

## Purpose

- Localize finite work while preserving terms

## When to use

- Localize finite work while preserving terms

## Inputs

- scope
- source/terms revisions
- current authority

## Output

- reviewable draft and blockers

## Quality checks

- tests/test_repairs.py::test_acceptance_closure_separate
- Reviewed by: domain method steward unresolved

## Tools needed

- discovery.read
- work.accept
- evidence.submit
- review.record
- work.close

## Limits

- Use only the capabilities the kit names for this skill: discovery.read, work.accept, evidence.submit, review.record, work.close
