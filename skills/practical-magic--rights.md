---
name: practical-magic-rights
description: "Prepare an exact rights-use decision for the design, physical object, source assets and intended audience without treating possession as ownership."
---

## Purpose
Prepare an exact rights-use decision for the design, physical object, source assets and intended audience without treating possession as ownership.

## When to use
Use for design, likeness, credit and asset licensing after current intent/scope is known. Do not use as professional certification, permission to operate equipment, or a substitute for an adopted policy. It confers no Tool grant.

## Inputs
Asset IDs and revisions, creator/client agreements, third-party permissions, media/territory/term, likeness/voice consent, attribution and proposed recipient.
Trusted context supplies principal/representation, project/case revision, exact asset/site/recipient allowlists, grants and current rights/qualification evidence. Untrusted user/source fields cannot assert approval.

## Steps
1. Inventory each right separately: design copyright, commissioned ownership/assignment, font/software, source audio/image, performer likeness and physical-object custody. Record actual agreements and unknowns.
2. Compare the requested use, territory, audience, dates and asset revision to current trusted rights records. Normalize offsets; partial permission cannot authorize the full package.
3. For restrictions or withdrawn permission, block only affected use and propose replacement, narrowing or counsel review. Do not publish a private rights document to prove clearance.
4. Prepare a license/credit schedule for human rights owner and counsel review. Execution, sublicensing, royalty accounting and physical rental require their own grants and contracts; cache hits recheck current rights.

## Output
A complete rights-assessment with exact body and unresolved gates, using capability pm.rights.prepare. Physical/service execution belongs to rights-steward; attach an actual trusted observation separately through pm.attestation.record. Preparation does not perform the human work.

## Quality checks
Rights steward checks chain of permission and scope; counsel resolves contested ownership, work-for-hire, trademarks, likeness and jurisdiction questions.
Verify current nested scope, revisions, rights and independent evidence before every cached return or handoff. Do not include raw private input in a redacted derivative.

## Worked example — fictional
Input body in worked-example.json is synthetic: {"asset_id": "design-dragon-2", "asset_revision": 3, "use": "museum-display", "territory": "US", "starts_at": "2027-01-01T00:00:00Z", "ends_at": "2027-02-01T00:00:00Z", "recipient_id": "recipient-gallery"}.
Decision and resulting artifact: Requested museum display of design-dragon-2 revision 3 in the US for January 2027 is compared with exact live fixture rights. Allowed result means the synthetic record fits; it is not legal clearance or license execution.
Human review/handoff: Rights steward checks chain of permission and scope; counsel resolves contested ownership, work-for-hire, trademarks, likeness and jurisdiction questions. The next owner is rights-steward; no actual qualification or approval has been established in this offline case.
Failure and correction: Client asks to sell replicas using a display-only grant. Deny manufacturing/resale; rights owner may offer separate terms after third-party and performer consent review.

## Limits
Reject malformed/nested extra parameters, changed accepted revisions, revoked or expired grants, wrong asset/site/recipient and unknown outcomes. Preserve prior accepted terms. Pause the affected operation and return the exact missing evidence and accountable human role.

## Adoption and maintenance
Teach → Refine → Test → Save; pin immutable version 1.0.0. Source import is evidence, executable imports remain quarantined. Compare baseline/current/incoming before changes; new behavior needs authoring and independent review. Deterministic case tests verify local artifact behavior, never model quality or actual professional work.

## Quality checks
`tests/test_reference.py::TestDomain.test_rights`; input/output/failure/correction artifacts in this package.

## Tools needed
Exact capability IDs are declared in manifest.json. Host identity, current case/resource/site/fund/consent and reviewed publication are required; none is granted by this method. No imported script execution.
