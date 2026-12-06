---
name: lb-knowledge-maintenance
description: New source or correction changes a claim; produce reviewed change proposal and invalidation plan within current authority.
---

# Knowledge corrections and promotion

Version 0.1.0. Private draft; loading this package does not grant permissions. Specializes inherited `knowledge-graph-update`. The original snapshot is preserved in the source reference folder.

## Use and boundary
Trigger: New source or correction changes a claim. Nontrigger/boundary: Do not auto-promote unreviewed content.

## Inputs and prerequisites
Authenticated request envelope, permitted goal and source references, exact scope/purpose and current grant/consent/object revisions. Public orientation may use a visitor session; private context and effects require host-bound permissions. Minimize personal information. Do not assume unresolved owners, integrations or policies exist.

## Procedure
1. Classify source and permissions.
2. Deduplicate hash/lineage.
3. Propose new revision.
4. Review claim and acl.
5. Tombstone superseded chunks.
6. Invalidate projections.
7. Promote only approved release.

## Output and checks
Produce: Reviewed change proposal and invalidation plan. Include source/status and known unknowns, affected IDs/revisions and actual receipt state. Check user intent, permitted audience and every mandatory criterion before presenting success. Allowed capability references: knowledge.propose_update. Their availability is determined by the registry and host, not this file.

## Review and failures
Accountable review function: Creator/data steward; production principal is unbound. Preserve a useful draft when bindings are missing. Stop on denied or revoked authority; do not seek another tool to bypass it. Reconcile unknown effects with the same key before retry. Preserve accepted terms and prior published Skill snapshots.

## Example and behavioral tests
See examples/walkthrough.json and tests/scenarios.json. Positive case: complete the stated procedure using fictional inputs and explicit SIMULATION labels. Negative case: the boundary above must prevent an effect or unsupported claim, while preserving permitted help. These are model evaluation scenarios unless linked to an executed deterministic test; structural validity alone is not behavior quality.
