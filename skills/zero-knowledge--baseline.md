---
name: zero-knowledge-baseline
description: Prepare one scoped deduplicated baseline evidence record without fabricating actual observations.
---
# Measure a synthetic baseline
## Purpose
Establish numerator, denominator, scope, evidence and missingness before a later outcome comparison. Real organizational baselines remain unknown.
## When to use
An authorized measurement owner requests baseline preparation from allowed observations. Never infer observed improvement from completed tasks, revised targets or model confidence.
## Inputs
asset-app and observation-demo: mitigation_due=true, independently_verified=true, exact ev-config synthetic evidence. Each nested observation must resolve the same asset/case and an allowed evidence record; IDs must be unique.
## Steps
1. Resolve scope, measurement definition, window and actual observation/evidence owners.
2. Check unique stable IDs and current evidence access. Count only due accepted mitigations in denominator and independently verified due items in numerator; exclude out-of-scope records, preserve missingness.
3. If denominator0, report unknown ratio, never100%success. Keep original/effective baseline and original/current target separately; no recalibration is an achievement.
4. Qualified measurement reviewer validates evidence/denominator and actual adoption separately. This local result is synthetic and cannot update a real Vision baseline.
## Output
A body-bearing baseline record with unique count, due/verified counts, ratio or null, evidence IDs, actual_baseline=null and synthetic label. Worked input/output/failure/correction in examples/cases/baseline.json and .md.
## Tools needed
zk.baseline capability and current scoped evidence. No authority is granted. One Domain Technology, finite result linked to Mission; independent baseline-collection Activity referenced by native criteria.
## Quality checks
Named test_case_baseline and test_baseline_zero_denominator exercise duplicate/unknown handling and corrected scoped observations. Teach→Refine→Test→Save keeps reviewed versions; real data/adoption unavailable.

## Reviewed delivery contract, revision 1.0.1
The independently pinned work/human-delivery-contracts.json defines the complete required delivered body and immutable mandatory criterion set for each artifact-producing method. A delivery must retain every required domain field, substantive test evidence and limitations, exact prepared id/revision/digest/method/Domain, and exact case/revision/asset context. Review recomputes both complete body digests and checks both authoritative current artifact heads. Removing a body field or criterion does not reduce the requirements. The protected synthetic evidence body is hashed into accepted review history. A passing fixture declaration demonstrates protocol integrity; it cannot prove physical performance. Complete success/failure/correction and qualified handoff bodies are materialized in examples/04-review-repairs/.

## Limits

- Use only the capabilities the kit allows: zk.baseline
