---
name: lb-blocker-handling
description: Accepted work is blocked; produce blocker record and proposed next action within current authority.
---

# Dependency and blocker coordination

Version 0.1.0. Private draft; loading this package does not grant permissions. Specializes inherited `work-lifecycle`. The original snapshot is preserved in the source reference folder.

## Use and boundary
Trigger: Accepted work is blocked. Nontrigger/boundary: Do not change accepted terms silently.

## Inputs and prerequisites
Authenticated request envelope, permitted goal and source references, exact scope/purpose and current grant/consent/object revisions. Public orientation may use a visitor session; private context and effects require host-bound permissions. Minimize personal information. Do not assume unresolved owners, integrations or policies exist.

## Procedure
1. Read exact work revision.
2. Classify blocked input/permission/evidence/resource.
3. Notify only permitted owner by draft.
4. Propose bounded remedy.
5. Preserve obligations and cancellation terms.

## Output and checks
Produce: Blocker record and proposed next action. Include source/status and known unknowns, affected IDs/revisions and actual receipt state. Check user intent, permitted audience and every mandatory criterion before presenting success. Allowed capability references: work.read,work.draft. Their availability is determined by the registry and host, not this file.

## Review and failures
Accountable review function: Organizer; production principal is unbound. Preserve a useful draft when bindings are missing. Stop on denied or revoked authority; do not seek another tool to bypass it. Reconcile unknown effects with the same key before retry. Preserve accepted terms and prior published Skill snapshots.

## Example and behavioral tests
See examples/walkthrough.json and tests/scenarios.json. Positive case: complete the stated procedure using fictional inputs and explicit SIMULATION labels. Negative case: the boundary above must prevent an effect or unsupported claim, while preserving permitted help. These are model evaluation scenarios unless linked to an executed deterministic test; structural validity alone is not behavior quality.
