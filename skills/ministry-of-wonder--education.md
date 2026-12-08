---
name: wonder-education
description: Design an educational performance or workshop with cultural contributors, safeguarding, accessibility and funded access places.
---
# Learning, living history and subsidized access

## Purpose
Design an educational performance or workshop with cultural contributors, safeguarding, accessibility and funded access places. Do not require children to disclose sensitive data or prove enjoyment to complete an experience.
## When to use
Use when a audience request reaches the named education-lead. Do not use as evidence of live approval, professional qualification or deployed integration.

## Inputs
Use the typed case in worked-example.json plus exact tenant/project/resource revisions, source evidence and current caller scope. Resolve absent facts as hold states. Read the linked work Activity and accepted terms before proposing change.

## Steps
1. Co-design learning intent with the host and relevant cultural contributors. Separate historical evidence, interpretation and fictional framing; obtain permission for sensitive traditions, recording and likeness use.
2. Set age/context suitability, supervision, consent/assent and opt-out choices. Avoid one-to-one unsupervised child contact in the proposed model. Publish touch, scare, sound, lighting and participation information; provide quiet/nonparticipatory routes.
3. Reserve funded access seats and transport/access support without stigmatizing attendees. Facilitator records attendance only as needed and anonymous learning feedback, never an inferred child profile. Review learning and cultural feedback separately from ticket settlement.

## Output
Produce the complete case outcome in worked-example.json, retain the input and reasons, and route to education-lead. Reviewer checks the named domain criteria, source identity and revision. Work completion, outcome observation and settlement remain separate. Capabilities: consent.check, funds.allocate; these method references confer no grants.

## Fully worked synthetic case
Input artifact:
```json
{
  "session": "learn:puppet-city",
  "places": 24,
  "subsidized_places": 8,
  "subsidy_usd_each": 15,
  "guardian_permission": false,
  "child_assent": true,
  "recording": false
}
```
Applying the procedure yields this completed draft artifact:
```json
{
  "access_budget_usd": 120,
  "participation": "observe-with-host",
  "interactive_child_role": "hold",
  "completion": "voluntary session participation",
  "private_fields": "none collected"
}
```
Human handoff: education-lead receives this output with the original inputs, missing evidence and exact revision. In this synthetic case no external service is contacted and no professional approval is asserted.

## Limits
A school asks for names and disability diagnoses in the public report. Refuse; send aggregate access counts with small-cell suppression. The host supplies appropriate permission and the child can still decline the puppet role.
Retain the failed revision and result. The corrected artifact is a new revision with the changed field and reviewer evidence; affected downstream approvals are invalidated. Unaffected earned work and private evidence remain intact.

## Quality checks
Run the named case test in tests/test_reference.py: test_method_education. This checks actual case structure and relevant deterministic domain controls; tests/evaluation-plan.md separates model and human evaluation. 

## Tools needed
Capabilities: consent.check, funds.allocate; current scoped grants and the named human reviewer are independent prerequisites. Teach → Refine → Test → Save preserves source imports and manual edits; publish a new immutable method version before runtime selection.

## Completed correction artifact
```json
{
  "session": "learn:puppet-city",
  "guardian_permission": true,
  "child_assent": "may still decline",
  "public_report": {
    "subsidized_places": 8,
    "access_budget_usd": 120
  },
  "names_and_diagnoses": "excluded"
}
```
The named reviewer receives the failed and corrected revisions together. This artifact demonstrates the proposed handoff, not a real inspection, legal clearance or external effect.
