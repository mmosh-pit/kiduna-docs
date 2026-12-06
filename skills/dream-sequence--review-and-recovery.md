---
name: review-and-recovery
description: Review exact submissions and resume only authorized scope
---
# Purpose

## Steps

Review exact submissions and resume only authorized scope for Dream Sequence, a proposed DUNA.
# When to use it
Use for the stated result within current tenant/project authority. It is a method, never a grant or professional credential.
# Inputs
{
  "old_master": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
  "checks": {
    "picture": true,
    "sound": true,
    "captions": true,
    "rights": false
  },
  "result": "blocked",
  "recovery": {
    "new_master": "cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
    "reviewer": "synthetic:qc",
    "all_mandatory_pass": true
  },
  "unknown_handoff": "persisted unknown -> reconcile succeeded -> no duplicate",
  "payment": "not implied"
}
Inputs above are synthetic examples; actual private assets require separate consent/ACL.
# Process
1. Pin project, submitted asset hash/version, mandatory rubric and prior review records. Assign qualified reviewer independent of submitter for consequential criteria.
2. Check each line separately: picture/sound/captions/rights. A weighted score cannot override failed mandatory line. Missing reviewer or qualification blocks consequential closure, not unrelated drafts.
3. For failed cue/caption preserve unaffected approvals with reasons, create unblock Activity, and request actual owner/counsel decision. Editor produces new hash; reviewer rechecks changed/invalidated lines.
4. Before handoff resume recheck current grant, accepted terms, rights and audience/account digest. Persist intent before dispatch. If result unknown query prior attempt, never blind retry.
5. Record reviewer result, owner closure, earning approval, settlement and measured outcomes as independent events. Route disputed decisions to separate appeal owner.
# Expected output
See worked-example.json for exact intermediate/final fields and status. Return source/terms revisions, responsible human, unresolved gates and permitted next step; never infer legal approval, paid status or impact.
# Worked example
{
  "old_master": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
  "checks": {
    "picture": true,
    "sound": true,
    "captions": true,
    "rights": false
  },
  "result": "blocked",
  "recovery": {
    "new_master": "cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
    "reviewer": "synthetic:qc",
    "all_mandatory_pass": true
  },
  "unknown_handoff": "persisted unknown -> reconcile succeeded -> no duplicate",
  "payment": "not implied"
}
# Quality checks and failures
Check current scope/revision and each method-specific decision above. Deny missing evidence or consent; preserve accepted obligations and private boundaries. Test test_uncleared_music_recovery exercises the meaningful result/failure; model dialogue quality remains not run.
# Capabilities and handoff
review.record, evidence.submit, work.close. Callable synthetic adapters are in reference/services.py; host/provider capability remains unbound. Human decision owner follows role in work catalog.
# Versioning
Teach -> Refine -> Test -> Save exact-base proposals. 1.0.0 candidate was repaired before release; failed independent review remains pending recheck. No prior published release/real accepted terms replaced.

Complete executable synthetic input/output case: `examples/method-cases/review-and-recovery.json` (kit-root path). The trace includes actual calculations/records, blocked branch, correction and named human handoff. This is offline evidence, not model dialogue or professional approval.

## Purpose

- Review exact submissions and resume only authorized scope

## When to use

- Review exact submissions and resume only authorized scope

## Inputs

- scope
- source/terms revisions
- current authority

## Output

- reviewable draft and blockers

## Quality checks

- tests/test_reference.py::test_uncleared_music_recovery
- Reviewed by: domain method steward unresolved

## Tools needed

- review.record
- evidence.submit
- work.close

## Limits

- Use only the capabilities the kit names for this skill: review.record, evidence.submit, work.close
