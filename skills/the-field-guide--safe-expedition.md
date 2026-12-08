---
name: safe-expedition
description: Prepare a safe route and cancellation decision; use for The Field Guide field-learning and evidence workflows.
---

## Purpose
Prepare a safe route and cancellation decision. This method teaches preparation and review; host grants and professional judgment remain separate.

## When to use
Invoke when prepare a safe route and cancellation decision is the requested finite result. Select this package rather than loading every method.

## Inputs
route, site authority, forecast observation time, group needs, available paid staff. Also require authenticated principal, Activity/case revision, permission references, exact selected method version and stop conditions. Unknowns remain explicit.

## Steps
1. Ask the human lead for route distance, terrain, shelter access, communications and evacuation rendezvous; compare travel time to warning lead time.

2. Inspect exact site/service permit and validity window, named operator and group limit. A park pass or unrelated permit is insufficient.

3. Reserve lead and assistant preparation/travel/delivery hours before opening seats; cap at the stricter permit, gear, transport and staffing limits.

4. Prepare participant pack with honest effort/accessibility descriptions, alternative route and cancellation/refund choices; collect only necessary private accommodation information.

5. At departure obtain human go/no-go from actual conditions. Thunder, storm warning or absent communications creates a hold and direct human escalation, not an AI safety verdict.

6. On cancellation freeze original booking terms, propose a new dated offer or refund, and recheck consent/permits/capacity; after delivery account for participants and record incidents separately from learning outcomes.

## Output
### Complete worked example

Synthetic case walk-001: 10 seats requested, permit P-1 covers site creek-A on 2027-05-06 until 18:00, shelter 8 min away; two qualified staff provide 16 combined paid hours. At 09:10 thunder is reported. Output: {case: walk-001, decision: hold-weather, human_owner: field-lead, booking_revision:1, next_choices:[refund-under-terms,rebook-new-offer], resume_not_before:last_thunder+30min, additional_gate:human-reassessment}. Do not infer resumption at exactly 30 minutes.

Output envelope contains proposed/held/reviewed status, exact case/resource revision, artifact paths, evidence limits, accountable human and next permitted step. No mock result is field evidence.

## Quality checks
Check the actual output against each step, preserve provenance and accepted terms, and confirm independent domain review before delivery/publication. The paired offline test `test_storm_rebooking` probes the named failure; model use quality is not established by it.

## Limits
Forecast older than agreed freshness, missing qualified assistant, expired permit, fire/flood or accessible route mismatch blocks departure; an indoor alternative requires its own accepted offer.

## Capabilities and dependencies
Typed Tool `weather.check` is mocked/offline; import is a method, not permission. Only assigned reviewed version may run, and actual external use requires separate account/grant/current consent. See manifest for executable dependency declaration. Scripts imported with Skills remain quarantined; kit reference code is reviewed authoring code, not imported user execution.

## Full input-to-handoff artifact
See [worked-case.json](worked-case.json) for actual input values, step decisions, complete output, handoff and failure/correction. These are authored synthetic examples; executable counterpart is in the named test.

## Executed typed artifacts
Read `runtime-cases.json` for this method’s complete synthetic inputs, actual dispatched typed outputs, exact-artifact review handoff and current-revision denial/correction. The original worked case above remains the full human procedure; these records expose its bounded callable preparation/claim contracts.

## Tools needed

- weather.check
- activity.close
- artifact.review
- physical.attest
- work.prepare
