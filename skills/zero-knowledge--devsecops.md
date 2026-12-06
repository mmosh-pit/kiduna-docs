---
name: zero-knowledge-devsecops
description: Evaluate a secure delivery pipeline for one scoped synthetic or separately authorized professional case.
---
# Evaluate a secure delivery pipeline
Version1.0.1.

## Purpose
A commit-bound pipeline release gate with blockers and remediation/retest requirements. A method grants no access.

## When to use
Use for one explicitly authorized evaluate a secure delivery pipeline case; all examples use isolated synthetic assets.
No network scan, exploit, client credential/log collection or live operational action is available.

## Inputs
```json
{
  "asset_id": "asset-app",
  "commit": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
  "dependencies": [
    {
      "name": "demo-lib",
      "version": "1.0",
      "severity": "high",
      "fixed_version": "1.1"
    }
  ],
  "signed": false,
  "tests_passed": true
}
```
Host supplies exact identity/scope separately.

## Steps
1. Pin repository, commit, builder identity, dependency lock and sanitized scan provenance. Review allowed code locally; never run untrusted package scripts as a consequence of importing an SBOM.
2. Triage dependency findings for actual use/exposure; require evidence-backed exceptions with owner/expiry. Check secret-handling design, tests and build/signature provenance separately.
3. Block release recommendation on unresolved high findings, failed tests or missing provenance. Propose fixed dependency versions and reproducible build/retest rather than silently rewriting code.
4. Qualified maintainer reviews patch and independent checks; release approval pins exact artifact hash and deployment rollback. A synthetic gate result is not an actual CI execution.

## Output
A commit-bound pipeline release gate with blockers and remediation/retest requirements. Accountable role: DevSecOps lead. Use materialized body/revision/digest and separately authenticated human evidence. Actual checks appear in examples/cases/devsecops.json and its walkthrough.

## Worked example
See examples/cases/devsecops.md for actual input, procedural decisions, resulting body and failure/correction. The file is a complete case, not a planned exercise.

## Tools needed
Capability zk.devsecops; current host grants and eligible reviewed catalog; purpose-specific data access. Exact schemas in Tools registry. No invented permission or professional qualification.

## Quality checks
Run tests/test_reference.py; named case test_case_devsecops verifies actual semantic output and failure/recovery. Separate prepared artifact, human delivery observation, independent review, owner closure, outcome and payment. Model quality/live execution not run. Teach → Refine → Test → Save produces a new reviewed immutable version; imports quarantined and old accepted terms pinned.

## Reviewed delivery contract, revision 1.0.1
The independently pinned work/human-delivery-contracts.json defines the complete required delivered body and immutable mandatory criterion set for each artifact-producing method. A delivery must retain every required domain field, substantive test evidence and limitations, exact prepared id/revision/digest/method/Domain, and exact case/revision/asset context. Review recomputes both complete body digests and checks both authoritative current artifact heads. Removing a body field or criterion does not reduce the requirements. The protected synthetic evidence body is hashed into accepted review history. A passing fixture declaration demonstrates protocol integrity; it cannot prove physical performance. Complete success/failure/correction and qualified handoff bodies are materialized in examples/04-review-repairs/.

## Limits

- Use only the capabilities the kit allows: zk.devsecops
