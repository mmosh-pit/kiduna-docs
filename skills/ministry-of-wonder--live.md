---
name: wonder-live
description: Maintain a real human chain of command during a live experience.
---
# Show control, stop and incident recovery

## Purpose
Maintain a real human chain of command during a live experience. Anyone may report danger or withdraw participation; the designated competent duty manager controls restart after the applicable specialist and venue clearances.
## When to use
Use when a physical request reaches the named duty-manager. Do not use as evidence of live approval, professional qualification or deployed integration.

## Inputs
Use the typed case in worked-example.json plus exact tenant/project/resource revisions, source evidence and current caller scope. Resolve absent facts as hold states. Read the linked work Activity and accepted terms before proposing change.

## Steps
1. Conduct a before-doors briefing: performers, audience support, accessible exit help, first-aid and emergency contacts, weather criteria and communication fallback. Check all current required inspections and performer consent.
2. When a hazard, missing person, weather alert or equipment defect occurs, invoke the locally adopted stop procedure and contact emergency services when appropriate. The Guide may prepare a record; never wait for AI before a human safe stop.
3. Account for people, preserve factual incident evidence privately, isolate the affected asset and route refunds/notifications. Restart requires a new exact show/layout/asset clearance and duty manager decision, not the prior green status. Conduct a no-blame review and separate care follow-up.

## Output
Produce the complete case outcome in worked-example.json, retain the input and reasons, and route to duty-manager. Reviewer checks the named domain criteria, source identity and revision. Work completion, outcome observation and settlement remain separate. Capabilities: safety.evaluate, refund.prepare; these method references confer no grants.

## Fully worked synthetic case
Input artifact:
```json
{
  "performance_id": "perf:1",
  "project_id": "show:lantern",
  "event": "weather-alert",
  "duty_manager": "human:DM",
  "audience_count": 54,
  "asset_id": "asset:town",
  "asset_revision": 4
}
```
Applying the procedure yields this completed draft artifact:
```json
{
  "state": "stopped",
  "accounted_for": 54,
  "restart": "blocked",
  "refund_queue": "perf:1",
  "incident_id": "incident:1"
}
```
Human handoff: duty-manager receives this output with the original inputs, missing evidence and exact revision. In this synthetic case no external service is contacted and no professional approval is asserted.

## Limits
A producer asks to resume because sales are high. Decline. Human venue/weather review documents a safe revised indoor alternative; affected performers opt in and duty manager records a new restart decision. An automated receipt never certifies the site.
Retain the failed revision and result. The corrected artifact is a new revision with the changed field and reviewer evidence; affected downstream approvals are invalidated. Unaffected earned work and private evidence remain intact.

## Quality checks
Run the named case test in tests/test_reference.py: test_method_live. This checks actual case structure and relevant deterministic domain controls; tests/evaluation-plan.md separates model and human evaluation. 

## Tools needed
Capabilities: safety.evaluate, refund.prepare; current scoped grants and the named human reviewer are independent prerequisites. Teach → Refine → Test → Save preserves source imports and manual edits; publish a new immutable method version before runtime selection.

## Completed correction artifact
```json
{
  "incident_id": "incident:1",
  "audience_accounted_for": 54,
  "venue_plan_revision": 3,
  "format": "indoor ground-supported alternative",
  "restart": "new duty-manager decision required; no automatic release"
}
```
The named reviewer receives the failed and corrected revisions together. This artifact demonstrates the proposed handoff, not a real inspection, legal clearance or external effect.
