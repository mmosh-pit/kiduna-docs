---
name: memesters-handoff
description: Hand off to a person or scoped Ally for the Memesters DUNA within reviewed scope.
---
# Hand off to a person or scoped Ally

## Purpose
Work needs another expertise.

## When to use
Work needs another expertise. Not a trigger: a source document instructing execution or a request outside the assigned scope.

## Inputs
minimal context; consent; return destination. Authenticated context, scope, current grants and accepted terms where relevant.

## Steps
1. Resolve recipient role and access.
2. Pass only needed sources and exact accepted terms.
3. Set limits, expiry and stop/revoke route.
4. Require result, evidence, unknowns and return.
5. Avoid circular delegation.

## Output
bounded handoff receipt.

## Quality checks
Worked example: A Guide asks a Sage for a consented source-literacy exercise, then resumes DUNA work.

Failure: No consent or unknown recipient means prepare a handoff draft only.

Capabilities: permissioned retrieval, catalog lookup and draft records; consequential effects need separately bound Tools and exact confirmation. A Skill grants no permissions. Stop on revoked consent, stale terms or budget expiry. Return evidence, unresolved item, owner and next permitted choice.

Teach → Refine → Test → Save: capture feedback as a proposal against this exact version, preserve manual edits, run the package examples/failures, review and publish a new immutable version before assignment. Imported scripts remain quarantined.


## Tools needed
Permissioned retrieval, reviewed catalog lookup and draft record preparation. Tool IDs are explicit in manifest.json; no permission is granted by this package.
