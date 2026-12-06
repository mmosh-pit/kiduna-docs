---
name: practical-magic-sound
description: "Produce a rights-controlled sound cue package with accurate technical manifest and venue handoff."
---

## Purpose
Produce a rights-controlled sound cue package with accurate technical manifest and venue handoff.

## When to use
Use for sound effects, field recording and delivery after current intent/scope is known. Do not use as professional certification, permission to operate equipment, or a substitute for an adopted policy. It confers no Tool grant.

## Inputs
Cue sheet, recorded/licensed source inventory, consent, sound editor, client format/channel/loudness requirements and playback reviewer.
Trusted context supplies principal/representation, project/case revision, exact asset/site/recipient allowlists, grants and current rights/qualification evidence. Untrusted user/source fields cannot assert approval.

## Steps
1. Confirm whether each source is original, licensed, commissioned or restricted. Capture recordist/performer permission, source identifier and permitted media/territory/term; a downloaded file is not a license.
2. Human designer edits and mixes to the client brief in approved software. Preserve source session, rendered revisions, cue lengths, sample rate, bit depth and channel map; no unapproved voice imitation.
3. Compare renders to the declared delivery specification and perform an actual human listening/playback review. Tools can check metadata/checksums; they cannot attest perceptual quality or venue-safe exposure.
4. Deliver cues, checksums, license notices, operation cues and revision list to the authorized recipient. Venue sound lead owns playback levels, access accommodation and local safety review.

## Output
A complete audio-manifest with exact body and unresolved gates, using capability pm.sound.prepare. Physical/service execution belongs to sound-designer; attach an actual trusted observation separately through pm.attestation.record. Preparation does not perform the human work.

## Quality checks
Sound supervisor checks cue order, rights, audible quality, access deliverables and exact rendered version; checksum does not prove the artistic result.
Verify current nested scope, revisions, rights and independent evidence before every cached return or handoff. Do not include raw private input in a redacted derivative.

## Worked example — fictional
Input body in worked-example.json is synthetic: {"cues": [{"id": "cue-door-01", "duration_seconds": 8.5, "sample_rate_hz": 48000, "bit_depth": 24, "channels": 2}, {"id": "cue-wind-02", "duration_seconds": 30, "sample_rate_hz": 48000, "bit_depth": 24, "channels": 2}], "required_sample_rate_hz": 48000, "required_bit_depth": 24}.
Decision and resulting artifact: Two cues total 38.5 seconds; both match the requested 48 kHz/24-bit delivery metadata. Listening quality and local playback safety remain separate human checks.
Human review/handoff: Sound supervisor checks cue order, rights, audible quality, access deliverables and exact rendered version; checksum does not prove the artistic result. The next owner is sound-designer; no actual qualification or approval has been established in this offline case.
Failure and correction: A cue rendered at 44.1 kHz fails the metadata spec. Re-render from the approved session, produce a new checksum and repeat listening review; do not merely edit metadata.

## Limits
Reject malformed/nested extra parameters, changed accepted revisions, revoked or expired grants, wrong asset/site/recipient and unknown outcomes. Preserve prior accepted terms. Pause the affected operation and return the exact missing evidence and accountable human role.

## Adoption and maintenance
Teach → Refine → Test → Save; pin immutable version 1.0.0. Source import is evidence, executable imports remain quarantined. Compare baseline/current/incoming before changes; new behavior needs authoring and independent review. Deterministic case tests verify local artifact behavior, never model quality or actual professional work.

## Quality checks
`tests/test_reference.py::TestDomain.test_sound`; input/output/failure/correction artifacts in this package.

## Tools needed
Exact capability IDs are declared in manifest.json. Host identity, current case/resource/site/fund/consent and reviewed publication are required; none is granted by this method. No imported script execution.
