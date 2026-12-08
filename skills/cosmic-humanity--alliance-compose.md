---
name: cosmic-humanity-alliance-compose
description: A collaboration need lacks a suitable visible group
version: 1.0.0
---

# Alliance Compose

Trigger: A collaboration need lacks a suitable visible group. Nontrigger: requests outside the authenticated DUNA/Alliance scope or requests to bypass review.

Inputs: typed spawn request, reviewed archetype and six component pins.
Outputs: draft Alliance/Scout with gaps.
Preconditions: current principal, purpose, permitted source access and exact template pins. A method supplies no Tool permission.

1. Validate principal and purpose.
2. Discover authorized compatible groups; distinguish failure from empty.
3. Recommend reuse or bounded new draft.
4. Select reviewed archetype, intersect scopes and validate all pins.
5. Reserve duplicate key and atomically write linked drafts.
6. Return separate provisioning, invitation, membership and appointment intents.

Worked example: Temporary Berlin translation/event team → temporary-mixed archetype with local jurisdiction review and no wallet.

Failure/recovery: Public/private overlay conflict or inaccessible discovery → block creation rather than union access.

Capabilities: permission-filtered knowledge read, local draft preparation; any external effect needs its separately bound Tool and current grant. Budget: one bounded artifact per request, stop on missing authority or conflicting scope; no autonomous outreach.

Test: use the example and failure above as model-evaluation cases; deterministic host gates are exercised separately in tests/test_reference.py.

Refresh: immutable published version; compare exact base/current/incoming resources, review changes and retain previous accepted work pins.

## Purpose
draft Alliance/Scout with gaps.

## When to use
A collaboration need lacks a suitable visible group.

## Inputs
typed spawn request, reviewed archetype and six component pins.

## Steps
Use the numbered procedure above in order; stop at a missing authority boundary.

## Output
draft Alliance/Scout with gaps.

## Quality checks
Confirm source/version status, permitted scope, exact output, accountable review, failure handling and no inferred Tool grant. Execute the worked and failure examples under the model evaluation plan before live assignment.

## Tools needed

- None granted: none; host grants required

## Limits

- none; host grants required
