---
name: good-faith-quote-compare
description: a member asks about shared purchasing; prepare bounded proposed work using reviewed templates.
version: 1.0.0
---
# Quote Compare

Trigger: a member asks about shared purchasing. Nontrigger: unrequested contact, automatic enrollment, unknown executable behavior or professional certification.
Inputs: Opted-in spec, buyer authority, prior comparable cost and vendor quotes.
Outputs: the complete purchase-comparison body and exact domain failure/handoff shown below, with no inferred authority.

Procedure: Normalize quantity, quality, tax/delivery, warranty, cancellation and returns. Disclose fees and conflicts. Compare landed cost net of administration effort; document insufficient quotes. Buyer chooses; create one exact direct-vendor intent. Signer separately confirms; reconcile provider uncertainty before replay.

Preconditions: current principal/representation, exact catalog pins, purpose-limited evidence and actual resource/qualification review for affected operations. Missing production grants still permits public explanation/local authoring.
Allowed capabilities: finance.prepare, payments.prepare. Each is a typed offline capability with production binding absent; the method grants no access.
Reviewer: activity-specific qualified independent role in work/activities.json. Return material exceptions with owner and acceptance criterion.

## Purpose
Produce the concrete purchase-comparison result below while preserving Good Faith autonomy, actual scope and professional boundaries.

## When to use
Use the trigger and nontrigger above. This case is synthetic; it does not appoint operators or activate services.

## Inputs
The complete input and resulting artifacts are in [worked-case.json](worked-case.json).

```json
{
  "basket": "synthetic:gf:cleaning-1",
  "quantity": 10,
  "baseline_landed_cost": 260,
  "currency": "USD",
  "quotes": [
    {
      "vendor": "A",
      "unit": 20,
      "shipping": 30,
      "fee": 10,
      "quality": "matched",
      "conflict": false
    },
    {
      "vendor": "B",
      "unit": 22,
      "shipping": 0,
      "fee": 10,
      "quality": "matched",
      "conflict": false
    }
  ]
}
```

## Steps
1. Match quantity, quality, return/warranty conditions and actual tax/delivery costs; unknown items stay incomparable.
2. Compute A: 10×20 +30+10 =240 USD; B: 10×22 +0+10 =230 USD.
3. Disclose fee and conflicts, select B only as an option for authorized buyer; net comparable saving 260−230 =30 USD.
4. Prepare direct-vendor order intent with exact selected quote; no pooled custody or automatic purchase.

## Output
```json
{
  "kind": "purchase-comparison",
  "currency": "USD",
  "normalized": [
    {
      "vendor": "A",
      "landed_cost": 240
    },
    {
      "vendor": "B",
      "landed_cost": 230
    }
  ],
  "suggested_vendor": "B",
  "net_saving": 30,
  "purchased": false
}
```

## Human review and return handoff
Nonconflicted procurement reviewer verifies comparison; actual buyer/signers approve exact order and provider reconciliation.

## Failure, correction and recovered result
Failure input: B substitutes a different quality/spec after approval.
Expected hold: invalidate quote comparison/confirmation for B; no order retry.
Correction: buyer accepts a new comparable exact spec or chooses A at 240; fresh confirmation required.
Recovered output: "A comparison net saving 20 USD, unpurchased".

## Quality checks
Match the exact input/output body and digest, mandatory domain lines, scope/revision and required qualification. Do not confuse local artifact construction with actual delivery, adoption or settlement. Tests: `test_repaired.test_method_quote_compare` validates the computed outputs and failure/correction. Language quality/model evaluation remains not run.

## Tools needed

- finance.prepare
- payments.prepare

## Limits

- Use only the capabilities the kit names for this skill: finance.prepare, payments.prepare
