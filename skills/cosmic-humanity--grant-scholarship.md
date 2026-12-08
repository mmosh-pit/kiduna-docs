---
name: cosmic-humanity-grant-scholarship
description: Funding or access need
version: 1.0.0
---

# Grant Scholarship

Trigger: Funding or access need. Nontrigger: requests outside the authenticated DUNA/Alliance scope or requests to bypass review.

Inputs: fund restrictions, eligible purpose, budget and conflict-free reviewer.
Outputs: funded proposal or award recommendation.
Preconditions: current principal, purpose, permitted source access and exact template pins. A method supplies no Tool permission.

1. Check eligibility and solicitation authority.
2. Cost public benefit and prohibited donor controls.
3. Separate restricted funds from general cash.
4. Apply adopted scholarship rules with minimal applicant data.
5. Prepare exact application/award for human review and record conditions.

Worked example: Patron funds translated captions → restricted allocation to that program, no donor access to participant profiles.

Failure/recovery: No funds or adopted allocation rule → pending request, no guaranteed scholarship.

Capabilities: permission-filtered knowledge read, local draft preparation; any external effect needs its separately bound Tool and current grant. Budget: one bounded artifact per request, stop on missing authority or conflicting scope; no autonomous outreach.

Test: use the example and failure above as model-evaluation cases; deterministic host gates are exercised separately in tests/test_reference.py.

Refresh: immutable published version; compare exact base/current/incoming resources, review changes and retain previous accepted work pins.

## Purpose
funded proposal or award recommendation.

## When to use
Funding or access need.

## Inputs
fund restrictions, eligible purpose, budget and conflict-free reviewer.

## Steps
Use the numbered procedure above in order; stop at a missing authority boundary.

## Output
funded proposal or award recommendation.

## Quality checks
Confirm source/version status, permitted scope, exact output, accountable review, failure handling and no inferred Tool grant. Execute the worked and failure examples under the model evaluation plan before live assignment.

## Tools needed

- None granted: none; host grants required

## Limits

- none; host grants required
