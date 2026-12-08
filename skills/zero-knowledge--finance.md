---
name: zero-knowledge-finance
description: Calculate capacity and cash projections for one scoped synthetic or separately authorized professional case.
---
# Calculate capacity and cash projections
Version1.0.1.

## Purpose
24-month monthly and five-year annual downside/base/upside model with service and consolidation records. A method grants no access.

## When to use
Use for one explicitly authorized calculate capacity and cash projections case; all examples use isolated synthetic assets.
No network scan, exploit, client credential/log collection or live operational action is available.

## Inputs
```json
{
  "scenario": "base",
  "capacity_factor": 1.0,
  "cost_factor": 1.0,
  "compute_factor": 1.0,
  "collection_lag": 1
}
```
Host supplies exact identity/scope separately.

## Steps
Load canonical planning assumptions, then calculate 60 months service units constrained by paid skilled hours, reviewer capacity and monitoring rota. Apply actual provided capacity/cost/compute/collection sensitivities. Separate earned fees, grants, financing, receivables, operating cash, capex/depreciation, restricted funds and reserve targets. Sum annual flows and use year-end stocks. Consolidate Alliance/central flows eliminating internal fees. Report funding gaps and capacity declines rather than assuming unlimited agents.

## Output
24-month monthly and five-year annual downside/base/upside model with service and consolidation records. Accountable role: finance steward. Use materialized body/revision/digest and separately authenticated human evidence. Actual checks appear in examples/cases/finance.json and its walkthrough.

## Worked example
See examples/cases/finance.md for actual input, procedural decisions, resulting body and failure/correction. The file is a complete case, not a planned exercise.

## Tools needed
Capability zk.finance; current host grants and eligible reviewed catalog; purpose-specific data access. Exact schemas in Tools registry. No invented permission or professional qualification.

## Quality checks
Run tests/test_reference.py; named case test_case_finance verifies actual semantic output and failure/recovery. Separate prepared artifact, human delivery observation, independent review, owner closure, outcome and payment. Model quality/live execution not run. Teach → Refine → Test → Save produces a new reviewed immutable version; imports quarantined and old accepted terms pinned.

## Reviewed delivery contract, revision 1.0.1
The independently pinned work/human-delivery-contracts.json defines the complete required delivered body and immutable mandatory criterion set for each artifact-producing method. A delivery must retain every required domain field, substantive test evidence and limitations, exact prepared id/revision/digest/method/Domain, and exact case/revision/asset context. Review recomputes both complete body digests and checks both authoritative current artifact heads. Removing a body field or criterion does not reduce the requirements. The protected synthetic evidence body is hashed into accepted review history. A passing fixture declaration demonstrates protocol integrity; it cannot prove physical performance. Complete success/failure/correction and qualified handoff bodies are materialized in examples/04-review-repairs/.


capacity_factor is funded staff availability in [0,1], never a free expansion multiplier. Values above 1, negative or non-finite values are unsupported and rejected before artifact writes. Additional hiring needs a separately costed and reviewed assumptions revision. Reducing availability leaves contracted labor cost payable; canonical 60-month scenario projections are unchanged.

## Limits

- Use only the capabilities the kit allows: zk.finance
