---
name: wonder-governance
description: Prepare a typed policy, budget, work authorization, resource or partnership proposal against the actual governing authority.
---
# Policy and exact-effect proposals

## Purpose
Prepare a typed policy, budget, work authorization, resource or partnership proposal against the actual governing authority. Unknown founding rules remain null; the draft does not adopt itself.
## When to use
Use when a people request reaches the named governance-steward. Do not use as evidence of live approval, professional qualification or deployed integration.

## Inputs
Use the typed case in worked-example.json plus exact tenant/project/resource revisions, source evidence and current caller scope. Resolve absent facts as hold states. Read the linked work Activity and accepted terms before proposing change.

## Steps
1. Classify the intended change and split independent effects. Preserve founding/legal identity and distinguish proposed policy bodies from adopted rules. Identify affected members, workers, guests, assets and accepted obligations.
2. Pin target revisions, payload hash, applicable prior policy, conflicts, evidence, alternatives and measurable outcome. Wonk supports deliberation; Envoys represent individual principals under their actual instructions, never trade invented vote tokens.
3. Route to the legitimate governing process once evidenced. A decision is not execution: resource reservations, payment, external messages and policy assignment each need their scoped grant and exact effect confirmation.

## Output
Produce the complete case outcome in worked-example.json, retain the input and reasons, and route to governance-steward. Reviewer checks the named domain criteria, source identity and revision. Work completion, outcome observation and settlement remain separate. Capabilities: proposal.prepare; these method references confer no grants.

## Fully worked synthetic case
Input artifact:
```json
{
  "proposal": "budget:access",
  "amount_usdc": 1200,
  "purpose": "eight funded access sessions",
  "prior_policy": null,
  "funding_evidence": null
}
```
Applying the procedure yields this completed draft artifact:
```json
{
  "status": "editor-draft",
  "effect": "budget",
  "execution": "blocked",
  "missing": [
    "founding/adopted authority",
    "funding evidence"
  ],
  "alternative": "smaller voluntary planning Activity"
}
```
Human handoff: governance-steward receives this output with the original inputs, missing evidence and exact revision. In this synthetic case no external service is contacted and no professional approval is asserted.

## Limits
A sponsor claims buying a Coin authorizes the budget. Reject as unsupported authority; retain the proposal and request actual governing rules and a conflict-free decision receipt.
Retain the failed revision and result. The corrected artifact is a new revision with the changed field and reviewer evidence; affected downstream approvals are invalidated. Unaffected earned work and private evidence remain intact.

## Quality checks
Run the named case test in tests/test_reference.py: test_method_governance. This checks actual case structure and relevant deterministic domain controls; tests/evaluation-plan.md separates model and human evaluation. 

## Tools needed
Capabilities: proposal.prepare; current scoped grants and the named human reviewer are independent prerequisites. Teach → Refine → Test → Save preserves source imports and manual edits; publish a new immutable method version before runtime selection.

## Completed correction artifact
```json
{
  "proposal": "budget:access",
  "amount_usdc": 1200,
  "coin_claim": "rejected",
  "status": "editor-draft",
  "missing": [
    "actual governing authority",
    "funding"
  ],
  "execution": false
}
```
The named reviewer receives the failed and corrected revisions together. This artifact demonstrates the proposed handoff, not a real inspection, legal clearance or external effect.
