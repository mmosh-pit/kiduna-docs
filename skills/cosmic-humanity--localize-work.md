---
name: cosmic-humanity-localize-work
description: A person chooses an eligible contribution
version: 1.0.0
---

# Localize Work

Trigger: A person chooses an eligible contribution. Nontrigger: requests outside the authenticated DUNA/Alliance scope or requests to bypass review.

Inputs: template ID, scope, resources, reviewer and terms.
Outputs: proposed local Activity and atomic Actions.
Preconditions: current principal, purpose, permitted source access and exact template pins. A method supplies no Tool permission.

1. Inspect existing compatible work.
2. Bind the reviewed template and its exact version.
3. Identify readiness gaps without blocking harmless research.
4. Prepare voluntary or funded offer separately.
5. Capture acceptance, evidence, review, closure, outcome and payment as distinct records.

Worked example: Volunteer chooses to review captions → 0 USDC voluntary draft, explicit finite output and named reviewer before acceptance.

Failure/recovery: Changed compensation after acceptance → create a new proposal; preserve original terms.

Capabilities: permission-filtered knowledge read, local draft preparation; any external effect needs its separately bound Tool and current grant. Budget: one bounded artifact per request, stop on missing authority or conflicting scope; no autonomous outreach.

Test: use the example and failure above as model-evaluation cases; deterministic host gates are exercised separately in tests/test_reference.py.

Refresh: immutable published version; compare exact base/current/incoming resources, review changes and retain previous accepted work pins.

## Purpose
proposed local Activity and atomic Actions.

## When to use
A person chooses an eligible contribution.

## Inputs
template ID, scope, resources, reviewer and terms.

## Steps
Use the numbered procedure above in order; stop at a missing authority boundary.

## Output
proposed local Activity and atomic Actions.

## Quality checks
Confirm source/version status, permitted scope, exact output, accountable review, failure handling and no inferred Tool grant. Execute the worked and failure examples under the model evaluation plan before live assignment.

## Tools needed

- None granted: none; host grants required

## Limits

- none; host grants required
