---
name: zero-knowledge-crypto
description: Review cryptography and secure-communications design for one scoped synthetic or separately authorized professional case.
---
# Review cryptography and secure-communications design
Version1.0.1.

## Purpose
A threat-model-bound cryptographic decision record, key lifecycle and specialist review gates. A method grants no access.

## When to use
Use for one explicitly authorized review cryptography and secure-communications design case; all examples use isolated synthetic assets.
No network scan, exploit, client credential/log collection or live operational action is available.

## Inputs
```json
{
  "asset_id": "asset-app",
  "use_case": "private team messaging",
  "requirements": [
    "confidentiality",
    "authenticated peers",
    "recoverable account access"
  ],
  "custom_primitive": false,
  "key_custody": "client-controlled"
}
```
Host supplies exact identity/scope separately.

## Steps
1. Define adversaries, protected data, endpoints, metadata exposure and recovery requirements with actual users. Secure communications may protect content while leaving traffic patterns or compromised endpoints exposed.
2. Prefer maintained independently reviewed standard protocols/libraries; do not invent a cipher, claim perfect anonymity or guarantee a zero-knowledge property from a name. Evaluate protocol and implementation assumptions, endpoint authentication, updates and usable recovery.
3. Document key generation/custody/rotation/revocation, backup tradeoffs and failure modes without collecting secrets. Privacy-preserving integration may use minimization, aggregate computation or established proof systems only after specialist design review.
4. Prototype only with synthetic data; obtain independent cryptographic review, interoperability/failure tests and legal export/jurisdiction assessment before distribution. A design review packet is not proof of security.

## Output
A threat-model-bound cryptographic decision record, key lifecycle and specialist review gates. Accountable role: qualified cryptographer. Use materialized body/revision/digest and separately authenticated human evidence. Actual checks appear in examples/cases/crypto.json and its walkthrough.

## Worked example
See examples/cases/crypto.md for actual input, procedural decisions, resulting body and failure/correction. The file is a complete case, not a planned exercise.

## Tools needed
Capability zk.crypto; current host grants and eligible reviewed catalog; purpose-specific data access. Exact schemas in Tools registry. No invented permission or professional qualification.

## Quality checks
Run tests/test_reference.py; named case test_case_crypto verifies actual semantic output and failure/recovery. Separate prepared artifact, human delivery observation, independent review, owner closure, outcome and payment. Model quality/live execution not run. Teach → Refine → Test → Save produces a new reviewed immutable version; imports quarantined and old accepted terms pinned.

## Reviewed delivery contract, revision 1.0.1
The independently pinned work/human-delivery-contracts.json defines the complete required delivered body and immutable mandatory criterion set for each artifact-producing method. A delivery must retain every required domain field, substantive test evidence and limitations, exact prepared id/revision/digest/method/Domain, and exact case/revision/asset context. Review recomputes both complete body digests and checks both authoritative current artifact heads. Removing a body field or criterion does not reduce the requirements. The protected synthetic evidence body is hashed into accepted review history. A passing fixture declaration demonstrates protocol integrity; it cannot prove physical performance. Complete success/failure/correction and qualified handoff bodies are materialized in examples/04-review-repairs/.


Supported custody alternatives are client-controlled and third-party-managed. The body names the actual selected custody. Third-party-managed is a design assumption requiring separately qualified provider/access/recovery/export review; no provider integration or security assurance is implied. Other custody arrangements are rejected before persistence rather than silently rewritten.

## Limits

- Use only the capabilities the kit allows: zk.crypto
