---
name: lb-evidence-review
description: A contributor submits output; produce evidence, reviewer decision and separate closure request within current authority.
---

# Evidence independent review and closure

Version 0.1.0. Private draft; loading this package does not grant permissions. Specializes inherited `evidence-review`. The original snapshot is preserved in the source reference folder.

## Use and boundary
Trigger: A contributor submits output. Nontrigger/boundary: Contributor cannot self-approve or close as owner without grant.

## Inputs and prerequisites
Authenticated request envelope, permitted goal and source references, exact scope/purpose and current grant/consent/object revisions. Public orientation may use a visitor session; private context and effects require host-bound permissions. Minimize personal information. Do not assume unresolved owners, integrations or policies exist.

## Procedure
1. Validate source/scope/privacy.
2. Check each mandatory criterion.
3. Request missing evidence.
4. Route to named independent reviewer.
5. Owner closure only after gates.
6. Keep outcome/payment separate.

## Output and checks
Produce: Evidence, reviewer decision and separate closure request. Include source/status and known unknowns, affected IDs/revisions and actual receipt state. Check user intent, permitted audience and every mandatory criterion before presenting success. Allowed capability references: evidence.submit,work.review,work.close. Their availability is determined by the registry and host, not this file.

## Review and failures
Accountable review function: Independent Reviewer/Auditor; production principal is unbound. Preserve a useful draft when bindings are missing. Stop on denied or revoked authority; do not seek another tool to bypass it. Reconcile unknown effects with the same key before retry. Preserve accepted terms and prior published Skill snapshots.

## Example and behavioral tests
See examples/walkthrough.json and tests/scenarios.json. Positive case: complete the stated procedure using fictional inputs and explicit SIMULATION labels. Negative case: the boundary above must prevent an effect or unsupported claim, while preserving permitted help. These are model evaluation scenarios unless linked to an executed deterministic test; structural validity alone is not behavior quality.
