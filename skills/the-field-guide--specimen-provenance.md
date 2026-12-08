---
name: specimen-provenance
description: Handle lawful educational materials, cultivation and geological samples; use for The Field Guide field-learning and evidence workflows.
---

## Purpose
Handle lawful educational materials, cultivation and geological samples. This method teaches preparation and review; host grants and professional judgment remain separate.

## When to use
Invoke when handle lawful educational materials, cultivation and geological samples is the requested finite result. Select this package rather than loading every method.

## Inputs
source/collection permit, material identity, transfer conditions, intended educational use. Also require authenticated principal, Activity/case revision, permission references, exact selected method version and stop conditions. Unknowns remain explicit.

## Steps
1. Classify observe/image/collect/cultivate/transfer separately. Choose noncollection whenever permissions or risk are unclear.

2. Inspect actual landowner and collecting conditions, taxon/material, quantity, personnel and custody; a commercial access permit is not collecting permission.

3. For approved collection label unique sample, time, place, collector, permit and repository. Fossils/cultural materials require the relevant authority and must not be treated as ordinary merchandise.

4. For teaching/cultivation use documented safe source material and qualified protocol; do not instruct ingestion, uncontrolled release, unknown organism growth or hazardous processing.

5. Check transfer/sale/export restrictions before any specialist product; NPS material can retain government custody and additional use restrictions.

6. Dispose/return only under permit/repository terms and biosecurity plan. Publish licensed images instead where a physical transfer cannot be justified.

## Output
### Complete worked example

Educational fossil cast F-2 has vendor provenance and reproduction license; approved exhibition copy can proceed after safety review. Wild fungus sample W-4 has no collecting permission: output hold-collection, use photograph-only learning, no cultivation or sale. NPS sample N-3 remains restricted repository custody.

Output envelope contains proposed/held/reviewed status, exact case/resource revision, artifact paths, evidence limits, accountable human and next permitted step. No mock result is field evidence.

## Quality checks
Check the actual output against each step, preserve provenance and accepted terms, and confirm independent domain review before delivery/publication. The paired offline test `test_specimen_gate` probes the named failure; model use quality is not established by it.

## Limits
Missing source, protected taxa, cultural artifact, unknown biohazard or transfer restriction: stop physical handling and escalate to qualified custodian/counsel.

## Capabilities and dependencies
Typed Tool `provenance.check` is mocked/offline; import is a method, not permission. Only assigned reviewed version may run, and actual external use requires separate account/grant/current consent. See manifest for executable dependency declaration. Scripts imported with Skills remain quarantined; kit reference code is reviewed authoring code, not imported user execution.

## Full input-to-handoff artifact
See [worked-case.json](worked-case.json) for actual input values, step decisions, complete output, handoff and failure/correction. These are authored synthetic examples; executable counterpart is in the named test.

## Executed typed artifacts
Read `runtime-cases.json` for this method’s complete synthetic inputs, actual dispatched typed outputs, exact-artifact review handoff and current-revision denial/correction. The original worked case above remains the full human procedure; these records expose its bounded callable preparation/claim contracts.

## Tools needed

- provenance.check
- activity.close
- artifact.review
- physical.attest
- work.prepare
