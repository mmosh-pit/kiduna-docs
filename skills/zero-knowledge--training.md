---
name: zero-knowledge-training
description: Create and assess a security learning session for one scoped synthetic or separately authorized professional case.
---
# Create and assess a security learning session
Version1.0.1.

## Purpose
A session plan, accessible learner handout and aggregate learning evaluation. A method grants no access.

## When to use
Use for one explicitly authorized create and assess a security learning session case; all examples use isolated synthetic assets.
No network scan, exploit, client credential/log collection or live operational action is available.

## Inputs
```json
{
  "asset_id": "asset-app",
  "audience": "nonprofit staff",
  "topics": [
    "phishing reporting",
    "device updates"
  ],
  "scores_before": [
    1,
    2,
    1
  ],
  "scores_after": [
    3,
    3,
    2
  ],
  "maximum_score": 4
}
```
Host supplies exact identity/scope separately.

## Steps
1. Ask learners about real decisions and accessibility; choose language, format and voluntary participation. Never require personal compromise stories or run deceptive phishing against people without separate approved protocol.
2. Build short scenarios and demonstrations in a synthetic lab. Teach reporting, safe help-seeking and limits of technical controls; avoid blame and rankings of human worth.
3. Deliver with a qualified educator and collect optional minimal feedback. Compute cohort learning change only where group privacy permits; assess skills against an explicit rubric, not a fabricated credential.
4. Revise confusing material after learner feedback and instructor review; route practical production questions to scoped specialists. Completion does not certify professional competence.

## Output
A session plan, accessible learner handout and aggregate learning evaluation. Accountable role: security educator. Use materialized body/revision/digest and separately authenticated human evidence. Actual checks appear in examples/cases/training.json and its walkthrough.

## Worked example
See examples/cases/training.md for actual input, procedural decisions, resulting body and failure/correction. The file is a complete case, not a planned exercise.

## Tools needed
Capability zk.training; current host grants and eligible reviewed catalog; purpose-specific data access. Exact schemas in Tools registry. No invented permission or professional qualification.

## Quality checks
Run tests/test_reference.py; named case test_case_training verifies actual semantic output and failure/recovery. Separate prepared artifact, human delivery observation, independent review, owner closure, outcome and payment. Model quality/live execution not run. Teach → Refine → Test → Save produces a new reviewed immutable version; imports quarantined and old accepted terms pinned.

## Reviewed delivery contract, revision 1.0.1
The independently pinned work/human-delivery-contracts.json defines the complete required delivered body and immutable mandatory criterion set for each artifact-producing method. A delivery must retain every required domain field, substantive test evidence and limitations, exact prepared id/revision/digest/method/Domain, and exact case/revision/asset context. Review recomputes both complete body digests and checks both authoritative current artifact heads. Removing a body field or criterion does not reduce the requirements. The protected synthetic evidence body is hashed into accepted review history. A passing fixture declaration demonstrates protocol integrity; it cannot prove physical performance. Complete success/failure/correction and qualified handoff bodies are materialized in examples/04-review-repairs/.

## Limits

- Use only the capabilities the kit allows: zk.training
