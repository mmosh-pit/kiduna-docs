---
name: grounded-answer
description: Answer rights/status questions without converting evidence to authority
---
# Purpose

## Steps

Answer rights/status questions without converting evidence to authority for Dream Sequence, a proposed DUNA.
# When to use it
Use for the stated result within current tenant/project authority. It is a method, never a grant or professional credential.
# Inputs
{
  "question": "Does membership give the theater permission to screen my film?",
  "audience": "duna-internal"
}
Inputs above are synthetic examples; actual private assets require separate consent/ACL.
# Process
1. Resolve tenant, allowed audience and purpose before retrieving. Exclude tombstoned or proposed-as-adopted chunks; never retrieve raw scripts or report prompts.
2. Gather a small set of relevant chunks with claim IDs/source locators. Compare date, jurisdiction and verified/proposed/reported status; P04 is historical legislation, not current counsel opinion.
3. Answer the actual question, state unknowns precisely and cite the supporting claim. Live treasury/availability comes from services and is never answered from Wisdom.
4. Return the answer plus the smallest next evidence request. If sources disagree, name both positions and the qualified decision owner instead of averaging certainty.
# Expected output
See worked-example.json for exact intermediate/final fields and status. Return source/terms revisions, responsible human, unresolved gates and permitted next step; never infer legal approval, paid status or impact.
# Worked example
{
  "input": {
    "question": "Does membership give the theater permission to screen my film?",
    "audience": "duna-internal"
  },
  "output": {
    "answer": "No automatic screening permission is established. The right holder must approve the specific screening or counsel must validate an applicable exception.",
    "claims": [
      "C04"
    ],
    "sources": [
      "P02"
    ],
    "proposal": "ds:activity:exhibition",
    "blocked": "screening license or reviewed exception",
    "owner": "rights steward/counsel"
  }
}
# Quality checks and failures
Check current scope/revision and each method-specific decision above. Deny missing evidence or consent; preserve accepted obligations and private boundaries. Test test_source_chunks_hash_and_acl exercises the meaningful result/failure; model dialogue quality remains not run.
# Capabilities and handoff
retrieval.read. Callable synthetic adapters are in reference/services.py; host/provider capability remains unbound. Human decision owner follows role in work catalog.
# Versioning
Teach -> Refine -> Test -> Save exact-base proposals. 1.0.0 candidate was repaired before release; failed independent review remains pending recheck. No prior published release/real accepted terms replaced.

Complete executable synthetic input/output case: `examples/method-cases/grounded-answer.json` (kit-root path). The trace includes actual calculations/records, blocked branch, correction and named human handoff. This is offline evidence, not model dialogue or professional approval.

## Purpose

- Answer rights/status questions without converting evidence to authority

## When to use

- Answer rights/status questions without converting evidence to authority

## Inputs

- scope
- source/terms revisions
- current authority

## Output

- reviewable draft and blockers

## Quality checks

- tests/test_reference.py::test_source_chunks_hash_and_acl
- Reviewed by: domain method steward unresolved

## Tools needed

- retrieval.read

## Limits

- Use only the capabilities the kit names for this skill: retrieval.read
