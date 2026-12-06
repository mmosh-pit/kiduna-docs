---
name: good-faith-admin-pack
description: a treasurer requests a monthly pack; prepare bounded proposed work using reviewed templates.
version: 1.0.0
---
# Admin Pack

Trigger: a treasurer requests a monthly pack. Nontrigger: unrequested contact, automatic enrollment, unknown executable behavior or professional certification.
Inputs: Source statements and scoped ledger with actual grant.
Outputs: the complete admin-pack body and exact domain failure/handoff shown below, with no inferred authority.

Procedure: Match opening balance to prior close. Reconcile each transaction to source, classifying restrictions and unresolved lines. Draft schedules with exception owner and exact missing evidence. A nonexecutor bookkeeper checks every mandatory line. Treasurer accepts final pack; tax/payroll filings need actual qualified approval. Preserve exports and revoke temporary access.

Preconditions: current principal/representation, exact catalog pins, purpose-limited evidence and actual resource/qualification review for affected operations. Missing production grants still permits public explanation/local authoring.
Allowed capabilities: accounting.read, finance.prepare, review.request. Each is a typed offline capability with production binding absent; the method grants no access.
Reviewer: activity-specific qualified independent role in work/activities.json. Return material exceptions with owner and acceptance criterion.

## Purpose
Produce the concrete admin-pack result below while preserving Good Faith autonomy, actual scope and professional boundaries.

## When to use
Use the trigger and nontrigger above. This case is synthetic; it does not appoint operators or activate services.

## Inputs
The complete input and resulting artifacts are in [worked-case.json](worked-case.json).

```json
{
  "organization_id": "synthetic:gf:temple-A",
  "period": "2026-10",
  "currency": "USD",
  "opening": 1000,
  "transactions": [
    {
      "id": "donation-1",
      "amount": 200,
      "fund": "restricted-meals",
      "source": "statement-page-1"
    },
    {
      "id": "expense-1",
      "amount": -50,
      "fund": "unrestricted",
      "source": "statement-page-1"
    }
  ],
  "statement_ending": 1170,
  "statement_pages_present": [
    1
  ],
  "statement_pages_expected": [
    1,
    2
  ]
}
```

## Steps
1. Match opening 1000 to prior close; verify period/currency/source grant before ingestion.
2. Compute ledger ending 1000 + 200 − 50 = 1150; restricted meals receipts are 200, not operating revenue.
3. Compare bank statement 1170: discrepancy +20 and absent page 2 both remain exceptions. Do not insert a balancing transaction.
4. Return exception pack to treasurer; independent bookkeeper reviews source correction before pack can close.

## Output
```json
{
  "kind": "admin-pack",
  "period": "2026-10",
  "currency": "USD",
  "ledger_ending": 1150,
  "statement_ending": 1170,
  "unresolved_delta": 20,
  "restricted_receipts": 200,
  "exceptions": [
    "missing statement page 2",
    "unexplained bank/ledger difference 20 USD"
  ],
  "review_state": "held",
  "closure": false
}
```

## Human review and return handoff
Treasurer supplies actual source; independent bookkeeper signs mandatory-line review; owner closure and tax/payroll/payment remain separate.

## Failure, correction and recovered result
Failure input: page 2 unavailable and source balance disputed.
Expected hold: held pack; no filing/payment.
Correction: treasurer supplies complete statement showing ending 1150, source digest revision 2; qualified reviewer verifies no other line.
Recovered output: {"ledger_ending": 1150, "unresolved_delta": 0, "exceptions": [], "review_state": "ready-for-independent-review", "closure": false}.

## Quality checks
Match the exact input/output body and digest, mandatory domain lines, scope/revision and required qualification. Do not confuse local artifact construction with actual delivery, adoption or settlement. Tests: `test_repaired.test_method_admin_pack` validates the computed outputs and failure/correction. Language quality/model evaluation remains not run.

## Tools needed

- accounting.read
- finance.prepare
- review.request

## Limits

- Use only the capabilities the kit names for this skill: accounting.read, finance.prepare, review.request
