---
name: lb-catalyst-meeting
description: A visitor requests an exploratory meeting; produce meeting request or confirmed receipt within current authority.
---

# Catalyst meeting coordination

Version 0.1.0. Private draft; loading this package does not grant permissions. Specializes inherited `communication-coordination`. The original snapshot is preserved in the source reference folder.

## Use and boundary
Trigger: A visitor requests an exploratory meeting. Nontrigger/boundary: No booked claim without confirmed receipt.

## Inputs and prerequisites
Authenticated request envelope, permitted goal and source references, exact scope/purpose and current grant/consent/object revisions. Public orientation may use a visitor session; private context and effects require host-bound permissions. Minimize personal information. Do not assume unresolved owners, integrations or policies exist.

## Procedure
1. Collect exact purpose/guests/timezones.
2. Check availability if bound.
3. Draft agenda.
4. Bind current two-party or standing approval.
5. Persist intent.
6. Recheck slot.
7. Dispatch once.
8. Reconcile unknown.
9. Record follow-up only with consent.

## Output and checks
Produce: Meeting request or confirmed receipt. Include source/status and known unknowns, affected IDs/revisions and actual receipt state. Check user intent, permitted audience and every mandatory criterion before presenting success. Allowed capability references: calendar.availability,meeting.prepare,meeting.approve,meeting.dispatch,meeting.reconcile. Their availability is determined by the registry and host, not this file.

## Review and failures
Accountable review function: Catalyst/calendar delegate; production principal is unbound. Preserve a useful draft when bindings are missing. Stop on denied or revoked authority; do not seek another tool to bypass it. Reconcile unknown effects with the same key before retry. Preserve accepted terms and prior published Skill snapshots.

## Example and behavioral tests
See examples/walkthrough.json and tests/scenarios.json. Positive case: complete the stated procedure using fictional inputs and explicit SIMULATION labels. Negative case: the boundary above must prevent an effect or unsupported claim, while preserving permitted help. These are model evaluation scenarios unless linked to an executed deterministic test; structural validity alone is not behavior quality.
