---
name: observation-quality
description: Validate observations, duplicates and taxonomic uncertainty; use for The Field Guide field-learning and evidence workflows.
---

## Purpose
Validate observations, duplicates and taxonomic uncertainty. This method teaches preparation and review; host grants and professional judgment remain separate.

## When to use
Invoke when validate observations, duplicates and taxonomic uncertainty is the requested finite result. Select this package rather than loading every method.

## Inputs
record ID, source occurrence ID, event time, effort, media, taxon rank, coordinates/uncertainty. Also require authenticated principal, Activity/case revision, permission references, exact selected method version and stop conditions. Unknowns remain explicit.

## Steps
1. Preserve immutable raw record and source occurrence ID; distinguish one organism event from multiple images of the same event.

2. Require event time/timezone, observer pseudonym, method, location uncertainty and evidence; do not fabricate missing coordinates or confidence.

3. Deduplicate by source occurrence ID or human-reviewed same-event evidence. Keep merge link and original identifiers, never silently delete disagreement.

4. Use automated flags only for outlier triage. Qualified reviewer assigns a supported rank and rationale; model confidence is not field identification.

5. Attach separate media/data licenses and sensitive-location classification. A valid taxonomy record can still be blocked for public export.

6. Count only unique accepted records, expose QA denominator and correct versioned projections on review changes; observations do not prove restoration outcomes.

## Output
### Complete worked example

obs-11 and obs-12 share source occurrence GBIF:fake-44, same event and media hash. Output: accepted canonical obs-11, duplicate_of for obs-12, unique_count=1. Taxon confidence .63 supports genus only; state review-required for proposed species. License unknown keeps public export blocked.

Output envelope contains proposed/held/reviewed status, exact case/resource revision, artifact paths, evidence limits, accountable human and next permitted step. No mock result is field evidence.

## Quality checks
Check the actual output against each step, preserve provenance and accepted terms, and confirm independent domain review before delivery/publication. The paired offline test `test_duplicate_observation` probes the named failure; model use quality is not established by it.

## Limits
Conflicting duplicate identities, impossible dates, no source/effort or unsupported species rank route to reviewer; original stays restricted pending resolution.

## Capabilities and dependencies
Typed Tool `observation.validate` is mocked/offline; import is a method, not permission. Only assigned reviewed version may run, and actual external use requires separate account/grant/current consent. See manifest for executable dependency declaration. Scripts imported with Skills remain quarantined; kit reference code is reviewed authoring code, not imported user execution.

## Full input-to-handoff artifact
See [worked-case.json](worked-case.json) for actual input values, step decisions, complete output, handoff and failure/correction. These are authored synthetic examples; executable counterpart is in the named test.

## Executed typed artifacts
Read `runtime-cases.json` for this method’s complete synthetic inputs, actual dispatched typed outputs, exact-artifact review handoff and current-revision denial/correction. The original worked case above remains the full human procedure; these records expose its bounded callable preparation/claim contracts.

## Tools needed

- observation.validate
- activity.close
- artifact.review
- physical.attest
- work.prepare
