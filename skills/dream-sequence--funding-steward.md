---
name: funding-steward
description: Receive, restrict, report and refund grant/donation/dues obligations
---
# Purpose

## Steps

Receive, restrict, report and refund grant/donation/dues obligations
# When to use it
When this future service is requested in a defined project scope; no live provider assumed.
# Inputs
Exact project/title/fund/episode IDs, source/terms revisions and current authority; see worked-example.json.
# Process
# Incoming grants, donations and membership dues — authored blueprint
No funds, charitable solicitation authority, tax exemption, donor commitments or dues policy are established. The association must resolve actual receiver/merchant, jurisdiction, tax/solicitation law, accounting treatment, signers and security before soliciting or accepting funds. Donations are not advertised tax deductible without evidence. Membership payments never automatically create membership, votes, roles or access grants.
Intake: record source type (grant/donation/dues), payer authorization, purpose/restriction, amount/currency, approved agreement/version, conditions/refund/reversion/reporting, eligible costs, reporting period and privacy. Screen conflicts/benefit restrictions through responsible human and counsel; reject incompatible editorial control or mission obligations. Dues require exact adopted fee/waiver/renewal/cancellation terms and separate admission process; no automatic renewal without actual consent.
Receive: a typed funding.prepare receipt draft is separate from bank/payment provider collection. Persist intent, query unknown provider outcomes before retry, then reconcile actual bank/processor statement. Accountant decides contribution revenue versus conditional/refundable/deferred liability; never book a model receipt as actual cash. Proposed receipt ledger identifies fund, restricted amount, source evidence hash/revision, reconciliation status and remaining obligation. Unrestricted versus restricted receipts are distinct from USDC work pay and KI compute.
Administration: treasurer reserves permitted costs in exact fund and checks unspent balance before offers. Restricted film/scholarship money cannot fund central overhead unless agreement permits. Match spending receipts to approved purpose and budget; record project/central transfers once with elimination in consolidation. Reporting prepares actual eligible spend/output/restriction exceptions with redacted beneficiary data and human certification; impact statements need their own reviewed observations.
Refund/renewal/exit: conditional award failure, cancelled service or duplicate dues payment opens a restricted refund proposal. Compute unspent amount, preserve earned payables and require actual refund authority/funds/provider receipt. No negative restricted balance or unilateral diversion. Dues notices use separate consented contact, expiry and quiet hours; renewal refusal changes no accepted work or rights. Closing a grant requires final report, remaining-funds/reversion decision, bank reconciliation and retention schedule. Audit trail preserves donor privacy and actual obligations after departure/retirement.
The offline funding example receives a synthetic 5000 USD restricted accessibility grant, proposes 1200 eligible spend, reports 3800 unspent and rejects a 4000 refund. It creates no bank deposit, tax deduction, membership or votes. Baseline financial projections retain optional receipts at zero; a separate restricted-fund scenario cannot be used as unrestricted runway.

# Expected output
Versioned finite readiness/operation/closeout packet under the blueprint with exact blockers, accountable human and separately confirmed effects.
# Quality checks
Use actual title/fund/project scope, current rights/funds/consent and named human reviews. Unknown never passes. Test test_channel_and_funding_lifecycle exercises core contract example.
# Capabilities
funding.prepare, membership.request, notification.prepare; methods grant none.
# Worked example
{
  "receive": 5000,
  "restriction": "accessible screening/captions only",
  "spent": 1200,
  "unspent": 3800,
  "refund_request": 4000,
  "result": "deny over-refund; prepare 3800 only after obligations/authority review",
  "votes_created": 0,
  "bank_effect": false
}

Complete executable synthetic input/output case: `examples/method-cases/funding-steward.json` (kit-root path). The trace includes actual calculations/records, blocked branch, correction and named human handoff. This is offline evidence, not model dialogue or professional approval.

## Purpose

- Receive, restrict, report and refund grant/donation/dues obligations

## When to use

- Receive, restrict, report and refund grant/donation/dues obligations

## Quality checks

- tests/test_repairs.py::test_channel_and_funding_lifecycle

## Tools needed

- funding.prepare
- membership.request
- notification.prepare

## Limits

- Use only the capabilities the kit names for this skill: funding.prepare, membership.request, notification.prepare
