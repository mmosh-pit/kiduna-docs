---
name: zero-knowledge-release
description: Prepare an open-source security release for one scoped synthetic or separately authorized professional case.
---
# Prepare an open-source security release
Version1.0.1.

## Purpose
A versioned release-candidate manifest, provenance gate and rollback/advisory plan. A method grants no access.

## When to use
Use for one explicitly authorized prepare an open-source security release case; all examples use isolated synthetic assets.
No network scan, exploit, client credential/log collection or live operational action is available.

## Inputs
```json
{
  "asset_id": "asset-app",
  "version": "1.1.0",
  "artifact_digest": "cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
  "sbom_digest": "dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
  "license": "Apache-2.0",
  "tests_passed": true,
  "review_id": "review-release"
}
```
Host supplies exact identity/scope separately.

## Steps
1. Resolve contributor rights, dependency licenses, actual maintainer authority and exact source/build/artifact digests. Open source does not imply unrestricted export, no maintenance cost or safe software.
2. Reproduce build in a controlled environment with approved dependencies, tests, SBOM, signature/provenance and vulnerability handling. This reference checks synthetic declared evidence; it does not build or sign a real release.
3. Independent qualified review pins exact version/artifact and remaining risks. Responsible-disclosure embargoes and export/license holds block publication; source publication and hosted deployment are separate effects.
4. Prepare release notes, supported versions, migration/rollback, security contact and maintenance budget. Withdraw compromised releases by immutable advisory and patched successor; never silently replace signed history.

## Output
A versioned release-candidate manifest, provenance gate and rollback/advisory plan. Accountable role: maintainer and independent security reviewer. Use materialized body/revision/digest and separately authenticated human evidence. Actual checks appear in examples/cases/release.json and its walkthrough.

## Worked example
See examples/cases/release.md for actual input, procedural decisions, resulting body and failure/correction. The file is a complete case, not a planned exercise.

## Tools needed
Capability zk.release; current host grants and eligible reviewed catalog; purpose-specific data access. Exact schemas in Tools registry. No invented permission or professional qualification.

## Quality checks
Run tests/test_reference.py; named case test_case_release verifies actual semantic output and failure/recovery. Separate prepared artifact, human delivery observation, independent review, owner closure, outcome and payment. Model quality/live execution not run. Teach → Refine → Test → Save produces a new reviewed immutable version; imports quarantined and old accepted terms pinned.

## Reviewed delivery contract, revision 1.0.1
The independently pinned work/human-delivery-contracts.json defines the complete required delivered body and immutable mandatory criterion set for each artifact-producing method. A delivery must retain every required domain field, substantive test evidence and limitations, exact prepared id/revision/digest/method/Domain, and exact case/revision/asset context. Review recomputes both complete body digests and checks both authoritative current artifact heads. Removing a body field or criterion does not reduce the requirements. The protected synthetic evidence body is hashed into accepted review history. A passing fixture declaration demonstrates protocol integrity; it cannot prove physical performance. Complete success/failure/correction and qualified handoff bodies are materialized in examples/04-review-repairs/.

## Limits

- Use only the capabilities the kit allows: zk.release
