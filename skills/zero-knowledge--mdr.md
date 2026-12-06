---
name: zero-knowledge-mdr
description: Triage synthetic monitoring alerts and coverage for one scoped synthetic or separately authorized professional case.
---
# Triage synthetic monitoring alerts and coverage
Version1.0.1.

## Purpose
A prioritized triage queue, escalation draft, uncertainty and actual coverage capacity gate. A method grants no access.

## When to use
Use for one explicitly authorized triage synthetic monitoring alerts and coverage case; all examples use isolated synthetic assets.
No network scan, exploit, client credential/log collection or live operational action is available.

## Inputs
```json
{
  "asset_id": "asset-app",
  "alerts": [
    {
      "id": "A1",
      "asset_id": "asset-app",
      "severity": "high",
      "indicator": "synthetic failed-login burst"
    },
    {
      "id": "A2",
      "asset_id": "asset-app",
      "severity": "low",
      "indicator": "synthetic update"
    }
  ],
  "coverage": "business-hours"
}
```
Host supplies exact identity/scope separately.

## Steps
1. Validate scoped telemetry consent, source integrity, retention and current service tier. Receive only synthetic normalized events in this reference; no real client logs are accessed.
2. Correlate duplicates, assess asset criticality, classify severity and identify missing context. Preserve uncertainty; an alert is not a proven compromise. Suppress only reviewed false positives with traceability.
3. Route high alerts to the named duty human using the separately approved contact path. Containment needs exact authorized human decision; no autonomous isolation or notification is implied.
4. Review backlog, handover and coverage capacity. Business-hours service explicitly excludes overnight monitoring. A 24/7 promise requires funded primary rota, backup, leave/training relief, qualified lead and incident surge; verify those before sale and on staffing changes.

## Output
A prioritized triage queue, escalation draft, uncertainty and actual coverage capacity gate. Accountable role: SOC duty lead. Use materialized body/revision/digest and separately authenticated human evidence. Actual checks appear in examples/cases/mdr.json and its walkthrough.

## Worked example
See examples/cases/mdr.md for actual input, procedural decisions, resulting body and failure/correction. The file is a complete case, not a planned exercise.

## Tools needed
Capability zk.mdr; current host grants and eligible reviewed catalog; purpose-specific data access. Exact schemas in Tools registry. No invented permission or professional qualification.

## Quality checks
Run tests/test_reference.py; named case test_case_mdr verifies actual semantic output and failure/recovery. Separate prepared artifact, human delivery observation, independent review, owner closure, outcome and payment. Model quality/live execution not run. Teach → Refine → Test → Save produces a new reviewed immutable version; imports quarantined and old accepted terms pinned.

## Reviewed delivery contract, revision 1.0.1
The independently pinned work/human-delivery-contracts.json defines the complete required delivered body and immutable mandatory criterion set for each artifact-producing method. A delivery must retain every required domain field, substantive test evidence and limitations, exact prepared id/revision/digest/method/Domain, and exact case/revision/asset context. Review recomputes both complete body digests and checks both authoritative current artifact heads. Removing a body field or criterion does not reduce the requirements. The protected synthetic evidence body is hashed into accepted review history. A passing fixture declaration demonstrates protocol integrity; it cannot prove physical performance. Complete success/failure/correction and qualified handoff bodies are materialized in examples/04-review-repairs/.

## Limits

- Use only the capabilities the kit allows: zk.mdr
