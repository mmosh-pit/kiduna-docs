---
name: microscopy-kit
description: Deliver microscopy and mailed-kit instruction; use for The Field Guide field-learning and evidence workflows.
---

## Purpose
Deliver microscopy and mailed-kit instruction. This method teaches preparation and review; host grants and professional judgment remain separate.

## When to use
Invoke when deliver microscopy and mailed-kit instruction is the requested finite result. Select this package rather than loading every method.

## Inputs
lesson plan, serialized kit inventory, prepared slides, return address held privately. Also require authenticated principal, Activity/case revision, permission references, exact selected method version and stop conditions. Unknowns remain explicit.

## Steps
1. Define observable learning goal: focus, record calibrated scale bar and distinguish observation from inference; choose safe prepared samples and accessible image alternatives.

2. Inspect serial, electrical state, optics and calibration reference; prohibit hazardous reagents or live/wild biological shipment in the standard offer.

3. Prepare tracked shipment intent bound to learner/guardian-authorized destination; keep address out of public Wisdom and shipping separate from direct learner contact.

4. On delivery confirm count and damage privately. A missing or broken part pauses physical exercises and offers prerecorded images without charging for an unavailable kit.

5. Teach illumination, magnification and calibration; attach original image and scale metadata; a taxonomic guess remains tentative.

6. Issue prepaid return instructions and inspect upon receipt. Quarantine moisture/contamination until a named technician signs a serial-specific release; close deposit separately.

## Output
### Complete worked example

Kit M-07 contains microscope, power supply, 3 prepared slides and scale slide. Scale reference: 100 divisions = 1 mm; image has 20 divisions across 200 pixels, giving 1 micrometre/pixel. Output lesson artifact: image-07, calibration 1 um/px, tentative genus only, no hazardous content. Returned objective is wet: M-07 -> quarantined, replacement M-08 proposed, deposit pending human condition review.

Output envelope contains proposed/held/reviewed status, exact case/resource revision, artifact paths, evidence limits, accountable human and next permitted step. No mock result is field evidence.

## Quality checks
Check the actual output against each step, preserve provenance and accepted terms, and confirm independent domain review before delivery/publication. The paired offline test `test_gear_quarantine` probes the named failure; model use quality is not established by it.

## Limits
Uncertain power adapter, unsafe slide, missing return chain, minor contact lacking guardian or no inspected replacement: pause affected step and offer accessible image-only session.

## Capabilities and dependencies
Typed Tool `gear.transition` is mocked/offline; import is a method, not permission. Only assigned reviewed version may run, and actual external use requires separate account/grant/current consent. See manifest for executable dependency declaration. Scripts imported with Skills remain quarantined; kit reference code is reviewed authoring code, not imported user execution.

## Full input-to-handoff artifact
See [worked-case.json](worked-case.json) for actual input values, step decisions, complete output, handoff and failure/correction. These are authored synthetic examples; executable counterpart is in the named test.

## Executed typed artifacts
Read `runtime-cases.json` for this method’s complete synthetic inputs, actual dispatched typed outputs, exact-artifact review handoff and current-revision denial/correction. The original worked case above remains the full human procedure; these records expose its bounded callable preparation/claim contracts.

## Tools needed

- gear.transition
- activity.close
- artifact.review
- physical.attest
- work.prepare
