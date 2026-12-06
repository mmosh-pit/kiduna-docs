---
name: wonder-immersive
description: Deliver versioned digital experiences with rights, accessibility, device safety and venue-specific quality assurance.
---
# VR/AR and fulldome delivery QA

## Purpose
Deliver versioned digital experiences with rights, accessibility, device safety and venue-specific quality assurance. Fulldome projection, VR interactions and AR overlays have separate acceptance profiles.
## When to use
Use when a digital request reaches the named media-technical-lead. Do not use as evidence of live approval, professional qualification or deployed integration.

## Inputs
Use the typed case in worked-example.json plus exact tenant/project/resource revisions, source evidence and current caller scope. Resolve absent facts as hold states. Read the linked work Activity and accepted terms before proposing change.

## Steps
1. Freeze master checksum, projection/layout specification, codec/resolution/frame rate and audio map with the receiving venue. For VR include supported device/build, movement boundary, supervision, cleaning and non-headset alternative; follow manufacturer and local expert instructions.
2. Run a paid local preview with trained operators. Check subtitles/audio description or equivalent access, flicker/motion disclosures, emergency exit cues and content controls. Collect voluntary comfort feedback without medical diagnosis.
3. Accept the exact build only after receiving-venue QA and rights-window match. Package rollback, offline fallback and disable procedure. A failed dome warp or tracking boundary holds that format; license and checksum alone do not pass technical QA.

## Output
Produce the complete case outcome in worked-example.json, retain the input and reasons, and route to media-technical-lead. Reviewer checks the named domain criteria, source identity and revision. Work completion, outcome observation and settlement remain separate. Capabilities: media.verify, rights.check; these method references confer no grants.

## Fully worked synthetic case
Input artifact:
```json
{
  "asset_id": "asset:dome",
  "asset_revision": 2,
  "master_sha256": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
  "format": "fulldome",
  "venue_id": "venue:planetarium",
  "qa": {
    "projection": "pass",
    "captions": "fail",
    "audio": "pass"
  }
}
```
Applying the procedure yields this completed draft artifact:
```json
{
  "delivery": "hold",
  "failed_criterion": "captions",
  "requested_output": "caption-compatible master revision 3",
  "fallback": "live narrated illustrated session"
}
```
Human handoff: media-technical-lead receives this output with the original inputs, missing evidence and exact revision. In this synthetic case no external service is contacted and no professional approval is asserted.

## Limits
Supplier sends the same filename with a changed checksum. Reject the earlier approval, rerun receiving-venue QA on revision 3 and rebind rights evidence. A VR variant also needs device-boundary and operator checks; it cannot inherit the dome approval.
Retain the failed revision and result. The corrected artifact is a new revision with the changed field and reviewer evidence; affected downstream approvals are invalidated. Unaffected earned work and private evidence remain intact.

## Quality checks
Run the named case test in tests/test_reference.py: test_method_immersive. This checks actual case structure and relevant deterministic domain controls; tests/evaluation-plan.md separates model and human evaluation. 

## Tools needed
Capabilities: media.verify, rights.check; current scoped grants and the named human reviewer are independent prerequisites. Teach → Refine → Test → Save preserves source imports and manual edits; publish a new immutable method version before runtime selection.

## Completed correction artifact
```json
{
  "asset_id": "asset:dome",
  "asset_revision": 3,
  "caption_qa": "pass in synthetic case",
  "projection_qa": "pass in synthetic case",
  "earlier_hash_approval": "invalidated",
  "delivery": "new receiving-venue review required"
}
```
The named reviewer receives the failed and corrected revisions together. This artifact demonstrates the proposed handoff, not a real inspection, legal clearance or external effect.
