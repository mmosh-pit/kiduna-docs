---
name: zero-knowledge-risk
description: Prioritize security risk and zero-trust architecture for one scoped synthetic or separately authorized professional case.
---
# Prioritize security risk and zero-trust architecture
Version1.0.1.

## Purpose
A ranked risk register, resource/session architecture decision record and phased treatment backlog. A method grants no access.

## When to use
Use for one explicitly authorized prioritize security risk and zero-trust architecture case; all examples use isolated synthetic assets.
No network scan, exploit, client credential/log collection or live operational action is available.

## Inputs
```json
{
  "asset_id": "asset-app",
  "threats": [
    {
      "id": "T1",
      "likelihood": 4,
      "impact": 5,
      "control": "session-bound authorization"
    },
    {
      "id": "T2",
      "likelihood": 2,
      "impact": 3,
      "control": "immutable backups"
    }
  ]
}
```
Host supplies exact identity/scope separately.

## Steps
1. Interview the accountable service owner about mission, data, dependencies and unacceptable interruption. Resolve the exact approved asset inventory; map subject/device, policy decision, policy enforcement and audit boundaries.
2. Draw trust flows before product selection. Identify threats at each boundary, current controls, evidence gaps and owner-assigned likelihood/impact on the explicit 1–5 planning scale. These are ordinal prioritization assumptions, not measured probabilities.
3. Rank likelihood×impact, retain ties and uncertainty, and propose risk treatment with accountable owners. Prefer explicit resource/session authorization, least privilege and isolated administrative paths; network location alone is not trust.
4. Record the target architecture, migration stages, break-glass controls, failure behavior and testable acceptance. Obtain independent architecture review and risk-owner acceptance; a document is not a deployed zero-trust system.

## Output
A ranked risk register, resource/session architecture decision record and phased treatment backlog. Accountable role: security architect. Use materialized body/revision/digest and separately authenticated human evidence. Actual checks appear in examples/cases/risk.json and its walkthrough.

## Worked example
See examples/cases/risk.md for actual input, procedural decisions, resulting body and failure/correction. The file is a complete case, not a planned exercise.

## Tools needed
Capability zk.risk; current host grants and eligible reviewed catalog; purpose-specific data access. Exact schemas in Tools registry. No invented permission or professional qualification.

## Quality checks
Run tests/test_reference.py; named case test_case_risk verifies actual semantic output and failure/recovery. Separate prepared artifact, human delivery observation, independent review, owner closure, outcome and payment. Model quality/live execution not run. Teach → Refine → Test → Save produces a new reviewed immutable version; imports quarantined and old accepted terms pinned.

## Reviewed delivery contract, revision 1.0.1
The independently pinned work/human-delivery-contracts.json defines the complete required delivered body and immutable mandatory criterion set for each artifact-producing method. A delivery must retain every required domain field, substantive test evidence and limitations, exact prepared id/revision/digest/method/Domain, and exact case/revision/asset context. Review recomputes both complete body digests and checks both authoritative current artifact heads. Removing a body field or criterion does not reduce the requirements. The protected synthetic evidence body is hashed into accepted review history. A passing fixture declaration demonstrates protocol integrity; it cannot prove physical performance. Complete success/failure/correction and qualified handoff bodies are materialized in examples/04-review-repairs/.

## Limits

- Use only the capabilities the kit allows: zk.risk
