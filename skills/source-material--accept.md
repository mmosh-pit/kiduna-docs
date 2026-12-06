---
name: source-material-accept
description: Record immutable accepted work terms for an exact permitted Source Material case.
---
# Record immutable accepted work terms

## Purpose
Immutable synthetic work-acceptance snapshot. Use only for this reviewed operation, not to infer live authority, quality certification or new behavior.

## When to use
Use the declared exact operation when an authenticated case needs the stated output; do not perform live handling, certification or external effects.

## Inputs
```json
{
  "offer_id": "offer-1",
  "offer_revision": 1,
  "person_id": "person-1"
}
```

## Steps
Authenticate representation, exact current published offer, funded USDC amount and reviewer readiness; acceptance is a deliberate separate bounded event. Save immutable offer revision/body/digest and natural contributor/offer/revision identity. Later offer changes create another potential acceptance and never overwrite prior obligations. Missing funds or reviewer leaves a draft.

## Output
Immutable synthetic work-acceptance snapshot. Accountable role: Represented contributor and work owner. Actual synthetic body and complete failure/correction/review/handoff chain: examples/methods/accept.json. No generic digest substitutes for the service result.

## Worked decision
Offer-1r1 at0USDC is voluntarily accepted byPerson-1 in synthetic ledger. Offer-r2 at20USDC requires actual funding and new acceptance; r1 remains unchanged.

## Quality checks
published-scoped-offer; representation-consent; funding-and-reviewer-ready. Requirements derive from reviewed method and applicable category, never caller evidence keys or an empty per-case array. Under holds prepare honest gaps where allowed; consequential effects stay gated. Test test_accept plus alternate-input and scope controls.

## Tools needed
Capability sm.accept; methods grant no tools. Dependencies: exact authenticated case and relevant evidence. Teach → Refine → Test → Save; retain original/manual changes, proposed revisions and exact published pins. Qualified operation report → independent exact review → separate owner closure; payment and impact remain distinct.

## Limits

- Use only the capabilities the kit allows: sm.accept
