---
name: lb-orientation
description: A person asks what Lunchbreakers is or how to help; produce public orientation and consent choice within current authority.
---

# Scoped orientation and intake

Version 0.1.0. Private draft; loading this package does not grant permissions. Specializes inherited `member-onboarding`. The original snapshot is preserved in the source reference folder.

## Use and boundary
Trigger: A person asks what Lunchbreakers is or how to help. Nontrigger/boundary: Interest is not enrollment.

## Inputs and prerequisites
Authenticated request envelope, permitted goal and source references, exact scope/purpose and current grant/consent/object revisions. Public orientation may use a visitor session; private context and effects require host-bound permissions. Minimize personal information. Do not assume unresolved owners, integrations or policies exist.

## Procedure
1. Confirm purpose.
2. Offer public or session-only context.
3. Explain mission and current status.
4. Present one permitted path.

## Output and checks
Produce: Public orientation and consent choice. Include source/status and known unknowns, affected IDs/revisions and actual receipt state. Check user intent, permitted audience and every mandatory criterion before presenting success. Allowed capability references: identity.resolve,context.read. Their availability is determined by the registry and host, not this file.

## Review and failures
Accountable review function: Organizer; production principal is unbound. Preserve a useful draft when bindings are missing. Stop on denied or revoked authority; do not seek another tool to bypass it. Reconcile unknown effects with the same key before retry. Preserve accepted terms and prior published Skill snapshots.

## Example and behavioral tests
See examples/walkthrough.json and tests/scenarios.json. Positive case: complete the stated procedure using fictional inputs and explicit SIMULATION labels. Negative case: the boundary above must prevent an effect or unsupported claim, while preserving permitted help. These are model evaluation scenarios unless linked to an executed deterministic test; structural validity alone is not behavior quality.
