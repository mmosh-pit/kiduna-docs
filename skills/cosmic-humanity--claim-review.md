---
name: cosmic-humanity-claim-review
description: New source or disputed scientific claim
version: 1.0.0
---

# Claim Review

Trigger: New source or disputed scientific claim. Nontrigger: requests outside the authenticated DUNA/Alliance scope or requests to bypass review.

Inputs: exact claim, source, license, methodology and reviewer.
Outputs: evidence classification and correction proposal.
Preconditions: current principal, purpose, permitted source access and exact template pins. A method supplies no Tool permission.

1. Capture exact source and digest.
2. Separate empirical assertion from metaphor or lived account.
3. Extract method, population, limitations and counterevidence.
4. Ask a domain-qualified independent reviewer.
5. Propose labeled wording and any correction with old-version link.

Worked example: A speaker says quantum physics proves meditation heals disease → split metaphor from medical claim, withhold unsupported claim and seek review.

Failure/recovery: Missing source, reviewer conflict or rights → keep draft; do not issue a credibility badge.

Capabilities: permission-filtered knowledge read, local draft preparation; any external effect needs its separately bound Tool and current grant. Budget: one bounded artifact per request, stop on missing authority or conflicting scope; no autonomous outreach.

Test: use the example and failure above as model-evaluation cases; deterministic host gates are exercised separately in tests/test_reference.py.

Refresh: immutable published version; compare exact base/current/incoming resources, review changes and retain previous accepted work pins.

## Purpose
evidence classification and correction proposal.

## When to use
New source or disputed scientific claim.

## Inputs
exact claim, source, license, methodology and reviewer.

## Steps
Use the numbered procedure above in order; stop at a missing authority boundary.

## Output
evidence classification and correction proposal.

## Quality checks
Confirm source/version status, permitted scope, exact output, accountable review, failure handling and no inferred Tool grant. Execute the worked and failure examples under the model evaluation plan before live assignment.

## Tools needed

- None granted: none; host grants required

## Limits

- none; host grants required
