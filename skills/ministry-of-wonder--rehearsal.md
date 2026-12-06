---
name: wonder-rehearsal
description: Deliver a consent-based, paid rehearsal packet for magic, interactive theatre, circus or puppetry.
---
# Cast, fair pay and rehearsal readiness

## Purpose
Deliver a consent-based, paid rehearsal packet for magic, interactive theatre, circus or puppetry. The Guide organizes evidence; the performer and qualified director decide whether a sequence can be performed.
## When to use
Use when a creative request reaches the named stage-manager. Do not use as evidence of live approval, professional qualification or deployed integration.

## Inputs
Use the typed case in worked-example.json plus exact tenant/project/resource revisions, source evidence and current caller scope. Resolve absent facts as hold states. Read the linked work Activity and accepted terms before proposing change.

## Steps
1. Break the script into cast, cover, cue and audience-contact needs. Record work classification, paid preparation/rehearsal/show/travel time and cancellation terms for local labor review. Do not import screen-union rates as live-theatre law.
2. Run table work, blocking, technical and dress rehearsals. Log cue revisions and physical consent separately from publicity consent. No improvised dangerous substitution, restraint, touch or participation pressure is permitted.
3. Obtain performer availability and withdrawal acknowledgement, stage manager cue freeze and specialist review of relevant hazards. A missing cover causes rescheduling or omission of the act; it cannot be replaced by an agent approval.

## Output
Produce the complete case outcome in worked-example.json, retain the input and reasons, and route to stage-manager. Reviewer checks the named domain criteria, source identity and revision. Work completion, outcome observation and settlement remain separate. Capabilities: crew.check, case.plan; these method references confer no grants.

## Fully worked synthetic case
Input artifact:
```json
{
  "project_id": "show:lantern",
  "cast": 3,
  "rehearsal_hours_each": 12,
  "proposed_rate_usd": 35,
  "show_hours_each": 4,
  "travel_hours_each": 2,
  "withdrawn_role": "puppet-host"
}
```
Applying the procedure yields this completed draft artifact:
```json
{
  "pay_budget_usd": 1890,
  "coverage": "hold",
  "cue_revision": 3,
  "required_handoffs": [
    "labor reviewer",
    "director",
    "stage manager"
  ],
  "contact_rule": "opt-in; no-touch alternative"
}
```
Human handoff: stage-manager receives this output with the original inputs, missing evidence and exact revision. In this synthetic case no external service is contacted and no professional approval is asserted.

## Limits
The puppet host withdraws before dress rehearsal. Remove that scene, hire only a consented qualified cover under a new contract, rerun affected cues and freeze revision 4; preserve pay already earned and route cancellation terms to the producer.
Retain the failed revision and result. The corrected artifact is a new revision with the changed field and reviewer evidence; affected downstream approvals are invalidated. Unaffected earned work and private evidence remain intact.

## Quality checks
Run the named case test in tests/test_reference.py: test_method_rehearsal. This checks actual case structure and relevant deterministic domain controls; tests/evaluation-plan.md separates model and human evaluation. 

## Tools needed
Capabilities: crew.check, case.plan; current scoped grants and the named human reviewer are independent prerequisites. Teach → Refine → Test → Save preserves source imports and manual edits; publish a new immutable method version before runtime selection.

## Completed correction artifact
```json
{
  "cue_revision": 4,
  "cover": "synthetic consenting qualified cover",
  "affected_cues_rehearsed": true,
  "earned_pay_preserved_usd": 1890,
  "release": "human stage-manager review required"
}
```
The named reviewer receives the failed and corrected revisions together. This artifact demonstrates the proposed handoff, not a real inspection, legal clearance or external effect.

## Lifecycle and reporting adapter
work.accept pins the offered revision and funded synthetic terms; work.review requires the authenticated independent reviewer and exact evidence revision; work.close requires the owner and complete criteria, creates only a pending payable and leaves impact unassessed. Actual physical rehearsal and lawful funding are human/service evidence.
