---
name: civic-fury-factory
description: Compose an Alliance and Scout
version: 1.0.0
---

# Compose an Alliance and Scout

Trigger: Existing groups do not meet a scoped purpose.

Inputs: authenticated purpose, scope, owner, archetype, six pins.
Output: draft charter and resolved Scout.

## Steps
1. Discover only visible compatible groups.
2. Compare reuse, extension and new scope.
3. Select reviewed archetype; reject conflicting jurisdiction/privacy overlays.
4. Pin six component versions/digests and narrow capabilities.
5. Reserve duplicate key atomically; return linked draft IDs.
6. Separate accounts, invitations, memberships and grants.

## Worked example
A local listening Alliance reuses its existing draft on duplicate request.

## Limits
Changed idempotency payload fails; hidden groups are not disclosed. Return a precise blocker and the next permitted local preparation.

## Authority and maintenance
This method grants no Tools. Use only current host-authorized scopes and reviewed catalogs. Teach → Refine → Test → Save. Preserve source imports and exact-base manual edits; quarantine imported code. New versions do not rewrite accepted work. Review behavior against the named example and failure before publication.

## Purpose

- Compose an Alliance and Scout

## When to use

- Existing groups do not meet a scoped purpose
- Not for: unrelated work
- Not for: missing authority for external effects

## Inputs

- authenticated purpose, scope, owner, archetype, six pins

## Output

- draft charter and resolved Scout

## Quality checks

- {"case": "worked-example", "expected": "A local listening Alliance reuses its existing draft on duplicate request.", "kind": "authored"}
- {"case": "failure", "expected": "Changed idempotency payload fails; hidden groups are not disclosed.", "kind": "authored"}
- Reviewed by: authoring-agent

## Tools needed

- public-source.read
- authorized-record.read
- local.artifact.save
