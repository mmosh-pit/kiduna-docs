---
name: cosmic-humanity-rights-publish
description: A publication or recording is proposed
version: 1.0.0
---

# Rights Publish

Trigger: A publication or recording is proposed. Nontrigger: requests outside the authenticated DUNA/Alliance scope or requests to bypass review.

Inputs: exact content, claim review, rights, releases and audience.
Outputs: approved publication payload or rights gap.
Preconditions: current principal, purpose, permitted source access and exact template pins. A method supplies no Tool permission.

1. Match every item to a license or original author.
2. Separate participant recording/reuse consent from enrollment.
3. Review claims, accessibility and sponsor disclosure.
4. Confirm exact version and destination with authorized publisher.
5. Dispatch one effect and retain receipt/correction linkage.

Worked example: Publish an edited podcast only after speaker and included participant releases, captions and editorial approval.

Failure/recovery: Consent withdrawn before release → exclude that material and review a new payload.

Capabilities: permission-filtered knowledge read, local draft preparation; any external effect needs its separately bound Tool and current grant. Budget: one bounded artifact per request, stop on missing authority or conflicting scope; no autonomous outreach.

Test: use the example and failure above as model-evaluation cases; deterministic host gates are exercised separately in tests/test_reference.py.

Refresh: immutable published version; compare exact base/current/incoming resources, review changes and retain previous accepted work pins.

## Purpose
approved publication payload or rights gap.

## When to use
A publication or recording is proposed.

## Inputs
exact content, claim review, rights, releases and audience.

## Steps
Use the numbered procedure above in order; stop at a missing authority boundary.

## Output
approved publication payload or rights gap.

## Quality checks
Confirm source/version status, permitted scope, exact output, accountable review, failure handling and no inferred Tool grant. Execute the worked and failure examples under the model evaluation plan before live assignment.

## Tools needed

- None granted: none; host grants required

## Limits

- none; host grants required
