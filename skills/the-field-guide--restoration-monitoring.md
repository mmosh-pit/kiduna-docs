---
name: restoration-monitoring
description: Plan a steward-authorized restoration and measure results; use for The Field Guide field-learning and evidence workflows.
---

## Purpose
Plan a steward-authorized restoration and measure results. This method teaches preparation and review; host grants and professional judgment remain separate.

## When to use
Invoke when plan a steward-authorized restoration and measure results is the requested finite result. Select this package rather than loading every method.

## Inputs
land steward plan, baseline plots, provenance, staff/tool safety, follow-up sampling. Also require authenticated principal, Activity/case revision, permission references, exact selected method version and stop conditions. Unknowns remain explicit.

## Steps
1. Ask what ecological outcome is intended and who controls the site; no volunteer majority can grant habitat-alteration authority.

2. Design restoration plan with native/provenance choices, biosecurity, disposal and avoidance of regulated chemicals or protected-species handling outside qualified scope.

3. Set pre-intervention baseline and comparison/follow-up method; record area units and sampling uncertainty. Missing baseline remains null.

4. Train volunteers with PPE and named human supervision; paid essential safety work stays funded. Offer nonphysical accessible contributions.

5. Record actual intervention, effort, material provenance and incident checks; distinguish stems planted/area worked from survival or habitat quality.

6. At follow-up use same plots and method, independent review and weather/context limitations. Report no measured outcome until supported evidence exists.

## Output
### Complete worked example

Steward authorizes 100 nursery-native plants in plot R1. Output event: 92 planted, 8 retained, 12 volunteer-hours, 6 paid staff-hours. Baseline survival not applicable; after 90 days sample counts 72/92 living (78.3%), comparison plot unresolved. Claim: survival estimate only, no causal biodiversity gain.

Output envelope contains proposed/held/reviewed status, exact case/resource revision, artifact paths, evidence limits, accountable human and next permitted step. No mock result is field evidence.

## Quality checks
Check the actual output against each step, preserve provenance and accepted terms, and confirm independent domain review before delivery/publication. The paired offline test `test_outcome_separation` probes the named failure; model use quality is not established by it.

## Limits
Missing land approval, invasive material, unsafe tools or absent outcome baseline prevents intervention/outcome claim; observation and desk planning may continue.

## Capabilities and dependencies
Typed Tool `restoration.assess` is mocked/offline; import is a method, not permission. Only assigned reviewed version may run, and actual external use requires separate account/grant/current consent. See manifest for executable dependency declaration. Scripts imported with Skills remain quarantined; kit reference code is reviewed authoring code, not imported user execution.

## Full input-to-handoff artifact
See [worked-case.json](worked-case.json) for actual input values, step decisions, complete output, handoff and failure/correction. These are authored synthetic examples; executable counterpart is in the named test.

## Executed typed artifacts
Read `runtime-cases.json` for this method’s complete synthetic inputs, actual dispatched typed outputs, exact-artifact review handoff and current-revision denial/correction. The original worked case above remains the full human procedure; these records expose its bounded callable preparation/claim contracts.

## Tools needed

- restoration.assess
- activity.close
- artifact.review
- physical.attest
- work.prepare
