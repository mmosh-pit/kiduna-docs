---
name: zero-knowledge-dpia
description: Draft a privacy impact assessment for one scoped synthetic or separately authorized professional case.
---
# Draft a privacy impact assessment
Version1.0.1.

## Purpose
A DPIA draft with necessity, alternatives, residual-risk table and unresolved decision register. A method grants no access.

## When to use
Use for one explicitly authorized draft a privacy impact assessment case; all examples use isolated synthetic assets.
No network scan, exploit, client credential/log collection or live operational action is available.

## Inputs
```json
{
  "asset_id": "asset-app",
  "processing": "support diagnostics",
  "necessity": "resolve reported defects",
  "risks": [
    {
      "id": "P1",
      "likelihood": 4,
      "severity": 4,
      "mitigation": "remove raw identifiers",
      "residual_likelihood": 2
    }
  ]
}
```
Host supplies exact identity/scope separately.

## Steps
1. Use the validated processing map to describe purpose, necessity, alternatives, affected people and meaningful consultation. Resolve applicability with jurisdiction-qualified counsel rather than declaring every project subject to one regime.
2. Assess likelihood and severity of rights harms separately from business cybersecurity loss. Document evidence and uncertainty, discrimination/agency/access risks and less intrusive alternatives.
3. Evaluate mitigations and residual risks; preserve unresolved high risk for counsel and controller decision. Do not turn a numerical score into legal approval or suppress consultation concerns.
4. Deliver assessment, risk-owner decisions, conditions, review triggers and any required external consultation route. Processing remains held until actual required approvals, contracts and controls are evidenced.

## Output
A DPIA draft with necessity, alternatives, residual-risk table and unresolved decision register. Accountable role: privacy lead and qualified counsel. Use materialized body/revision/digest and separately authenticated human evidence. Actual checks appear in examples/cases/dpia.json and its walkthrough.

## Worked example
See examples/cases/dpia.md for actual input, procedural decisions, resulting body and failure/correction. The file is a complete case, not a planned exercise.

## Tools needed
Capability zk.dpia; current host grants and eligible reviewed catalog; purpose-specific data access. Exact schemas in Tools registry. No invented permission or professional qualification.

## Quality checks
Run tests/test_reference.py; named case test_case_dpia verifies actual semantic output and failure/recovery. Separate prepared artifact, human delivery observation, independent review, owner closure, outcome and payment. Model quality/live execution not run. Teach → Refine → Test → Save produces a new reviewed immutable version; imports quarantined and old accepted terms pinned.

## Reviewed delivery contract, revision 1.0.1
The independently pinned work/human-delivery-contracts.json defines the complete required delivered body and immutable mandatory criterion set for each artifact-producing method. A delivery must retain every required domain field, substantive test evidence and limitations, exact prepared id/revision/digest/method/Domain, and exact case/revision/asset context. Review recomputes both complete body digests and checks both authoritative current artifact heads. Removing a body field or criterion does not reduce the requirements. The protected synthetic evidence body is hashed into accepted review history. A passing fixture declaration demonstrates protocol integrity; it cannot prove physical performance. Complete success/failure/correction and qualified handoff bodies are materialized in examples/04-review-repairs/.

## Limits

- Use only the capabilities the kit allows: zk.dpia
