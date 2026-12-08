---
name: survey-design
description: Scope and execute defensible institutional field surveys; use for The Field Guide field-learning and evidence workflows.
---

## Purpose
Scope and execute defensible institutional field surveys. This method teaches preparation and review; host grants and professional judgment remain separate.

## When to use
Invoke when scope and execute defensible institutional field surveys is the requested finite result. Select this package rather than loading every method.

## Inputs
buyer decision, site boundaries, sampling protocol, permit, qualified personnel, QA budget. Also require authenticated principal, Activity/case revision, permission references, exact selected method version and stop conditions. Unknowns remain explicit.

## Steps
1. Turn buyer purpose into a contract acceptance table: spatial frame, season, taxon, sampling effort, raw data, uncertainty, reporting and excluded regulatory claims.

2. Lay out transects/plots and time/effort records with detection limits. A non-detection is not species absence; retain weather and observer effects.

3. Bind principal investigator, assistants and reviewer to method-specific qualifications, actual permit conditions and conflict declarations.

4. Collect uniquely identified observations/samples, calibration references and chain-of-custody events. Never expand specimen collection because a survey budget exists.

5. Run duplicate/metadata checks, blind QA sample and taxonomic review. Resolve disagreement to supported rank; preserve competing identifications and original bytes.

6. Deliver versioned raw and interpreted datasets plus method/limits to the licensed audience; buyer acceptance, invoice, Activity closure and measured ecological change remain distinct.

## Output
### Complete worked example

Buyer asks for creek macroinvertebrate baseline, not compliance certification. Scope: 3 fixed reaches, 2 person-hours/reach, paired 10% QA. Output survey S-12 rev1: 6 effort-hours, 45 raw records, 2 duplicate links, 43 unique observations, 8 genus-only identifications, sampling limits and no absence conclusion. Reviewer requests a missing calibration record; delivery held until corrected rev2 with original retained.

Output envelope contains proposed/held/reviewed status, exact case/resource revision, artifact paths, evidence limits, accountable human and next permitted step. No mock result is field evidence.

## Quality checks
Check the actual output against each step, preserve provenance and accepted terms, and confirm independent domain review before delivery/publication. The paired offline test `test_taxonomy_license` probes the named failure; model use quality is not established by it.

## Limits
No named qualified reviewer, conflicting permit methods, unsafe access, inadequate effort or buyer demanding unsupported certification: hold relevant delivery and quote scope revision.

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
