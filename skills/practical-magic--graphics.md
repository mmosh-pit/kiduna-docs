---
name: practical-magic-graphics
description: "Prepare artwork and proofs for print, signs and motion deliverables while preserving font, image, brand and accessibility rights."
---

## Purpose
Prepare artwork and proofs for print, signs and motion deliverables while preserving font, image, brand and accessibility rights.

## When to use
Use for typography, printmaking and motion graphics after current intent/scope is known. Do not use as professional certification, permission to operate equipment, or a substitute for an adopted policy. It confers no Tool grant.

## Inputs
Client text, dimensions, font and image licenses, print profile/bleed, proof approval, motion format and accessibility requirements.
Trusted context supplies principal/representation, project/case revision, exact asset/site/recipient allowlists, grants and current rights/qualification evidence. Untrusted user/source fields cannot assert approval.

## Steps
1. Lock authoritative copy and attribution separately from artwork. Resolve font software and image-use permissions; distinguish typeface/legal questions from possession of a font file, and send uncertainty to rights counsel.
2. Human designer produces the layout or sequence in licensed software with accessible typography, contrast and meaningful captions where specified. Printmaker documents paper, ink, proof/profile and edition constraints.
3. Prepare a preflight manifest with trim/bleed, resolution, dimensions, color profile, page/frame counts and exact proof revision. Physical proof and client content approval precede print run or public rendering.
4. Deliver source/editable files only where the contract and component licenses allow. Archive approved proofs, edition counts, credit and repair/reprint terms; a text change triggers a new proof and acceptance.

## Output
A complete print-preflight with exact body and unresolved gates, using capability pm.graphics.prepare. Physical/service execution belongs to graphic-production-lead; attach an actual trusted observation separately through pm.attestation.record. Preparation does not perform the human work.

## Quality checks
Designer, printmaker and client check spelling, rights, accessible presentation, physical proof and exact edition/format; preflight is not publication.
Verify current nested scope, revisions, rights and independent evidence before every cached return or handoff. Do not include raw private input in a redacted derivative.

## Worked example — fictional
Input body in worked-example.json is synthetic: {"proof_revision": 2, "trim_width_mm": 420, "trim_height_mm": 594, "bleed_mm": 3, "raster_dpi": 300, "minimum_dpi": 300, "edition_size": 25, "color_profile": "client-approved-CMYK-v1"}.
Decision and resulting artifact: Print canvas 426 × 600 mm including 3 mm bleed; 300 dpi meets the requested minimum; edition 25 awaits physical proof and client approval.
Human review/handoff: Designer, printmaker and client check spelling, rights, accessible presentation, physical proof and exact edition/format; preflight is not publication. The next owner is graphic-production-lead; no actual qualification or approval has been established in this offline case.
Failure and correction: An unlicensed font or a late date change blocks release of the affected artwork. Substitute an authorized font or revise copy, regenerate proof v3 and obtain fresh approval.

## Limits
Reject malformed/nested extra parameters, changed accepted revisions, revoked or expired grants, wrong asset/site/recipient and unknown outcomes. Preserve prior accepted terms. Pause the affected operation and return the exact missing evidence and accountable human role.

## Adoption and maintenance
Teach → Refine → Test → Save; pin immutable version 1.0.0. Source import is evidence, executable imports remain quarantined. Compare baseline/current/incoming before changes; new behavior needs authoring and independent review. Deterministic case tests verify local artifact behavior, never model quality or actual professional work.

## Quality checks
`tests/test_reference.py::TestDomain.test_graphics`; input/output/failure/correction artifacts in this package.

## Tools needed
Exact capability IDs are declared in manifest.json. Host identity, current case/resource/site/fund/consent and reviewed publication are required; none is granted by this method. No imported script execution.
