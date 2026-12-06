---
name: zero-knowledge-incident
description: Prepare incident triage and forensic custody for one scoped synthetic or separately authorized professional case.
---
# Prepare incident triage and forensic custody
Version1.0.1.

## Purpose
An incident timeline, chain-of-custody record and human decision/notification hold packet. A method grants no access.

## When to use
Use for one explicitly authorized prepare incident triage and forensic custody case; all examples use isolated synthetic assets.
No network scan, exploit, client credential/log collection or live operational action is available.

## Inputs
```json
{
  "asset_id": "asset-app",
  "evidence_id": "ev-incident",
  "observations": [
    {
      "time": "2026-11-08T16:00:00Z",
      "event": "synthetic suspicious authentication"
    }
  ],
  "severity": "high"
}
```
Host supplies exact identity/scope separately.

## Steps
1. Open an incident case with authorized commander, legal/privacy contacts and exact affected asset scope. Preserve people’s safety and essential service needs; never infer power to disconnect systems.
2. Separate verified observations from hypotheses. Preserve original evidence hash, source time, collector, permitted method, custody transfers and protected storage references. Work from authorized copies and record transformations.
3. Prepare containment options with tradeoffs between service continuity and evidence preservation. Qualified owner selects exact action; counsel owns disclosure/notification assessment and deadlines.
4. Record chronological decisions, missing evidence and next owner. A hash proves byte consistency, not that evidence is genuine or collection lawful. Recovery and post-incident learning are separate reviewed Activities.

## Output
An incident timeline, chain-of-custody record and human decision/notification hold packet. Accountable role: incident commander and forensic lead. Use materialized body/revision/digest and separately authenticated human evidence. Actual checks appear in examples/cases/incident.json and its walkthrough.

## Worked example
See examples/cases/incident.md for actual input, procedural decisions, resulting body and failure/correction. The file is a complete case, not a planned exercise.

## Tools needed
Capability zk.incident; current host grants and eligible reviewed catalog; purpose-specific data access. Exact schemas in Tools registry. No invented permission or professional qualification.

## Quality checks
Run tests/test_reference.py; named case test_case_incident verifies actual semantic output and failure/recovery. Separate prepared artifact, human delivery observation, independent review, owner closure, outcome and payment. Model quality/live execution not run. Teach → Refine → Test → Save produces a new reviewed immutable version; imports quarantined and old accepted terms pinned.

## Reviewed delivery contract, revision 1.0.1
The independently pinned work/human-delivery-contracts.json defines the complete required delivered body and immutable mandatory criterion set for each artifact-producing method. A delivery must retain every required domain field, substantive test evidence and limitations, exact prepared id/revision/digest/method/Domain, and exact case/revision/asset context. Review recomputes both complete body digests and checks both authoritative current artifact heads. Removing a body field or criterion does not reduce the requirements. The protected synthetic evidence body is hashed into accepted review history. A passing fixture declaration demonstrates protocol integrity; it cannot prove physical performance. Complete success/failure/correction and qualified handoff bodies are materialized in examples/04-review-repairs/.

## Limits

- Use only the capabilities the kit allows: zk.incident
