---
name: crossplace-episode
description: Prepare one episodic/cross-place service order
---
# Purpose

## Steps

Prepare one episodic/cross-place service order
# When to use it
When this future service is requested in a defined project scope; no live provider assumed.
# Inputs
Exact project/title/fund/episode IDs, source/terms revisions and current authority; see worked-example.json.
# Process
# Episodic and cross-place delivery
Episodic order defines episode/season masters, scripts, chain-of-title, performer/crew agreements, series options, delivery cadence/dependencies and version-specific client acceptance; a season deal cannot erase each episode's credits/residuals. Each episode has a finite ingest/edit/QC/rights/release Activity linked to the relevant Cycle, with shared methods and separate accepted terms. Production concurrency must be priced and staffed, not assumed from season count.
Cross-place service order names lead contracting producer and local employer/payroll/union/safety/permit responsibilities, currency/tax/visa/incentive questions, rights territories, data-transfer terms, language/accessibility, bank/refund arrangements and dispute venue. Local counsel/qualified labor professionals answer jurisdiction-specific questions before work; US rules are not exported. Shared post work can use encrypted minimal licensed proxies and retained source custody. Local post supervisor verifies received/proxy/master hashes, translation/caption reviewer competence and actual hours/timezones; foreign contractor access is a separate grant. Co-production funding/incentive eligibility is a professional verification dependency, not forecast cash.
Worked proposal: synthetic US producer requests UK post-caption work on Episode 1. Only an authorized proxy/master hash and approved dialogue translation are shared. Local payroll/tax/data-transfer answers missing -> draft service order, no offer. With actual signed answers and qualified caption reviewer, prepare finite caption/QC offer; source English and translated caption versions remain distinct. Release waits on both territory/window evidence and target master QC. Follow-on episodes reuse reviewed template; they do not inherit automatic permission or funds.

# Expected output
Versioned finite readiness/operation/closeout packet under the blueprint with exact blockers, accountable human and separately confirmed effects.
# Quality checks
Use actual title/fund/project scope, current rights/funds/consent and named human reviews. Unknown never passes. Test test_channel_and_funding_lifecycle exercises core contract example.
# Capabilities
proposal.prepare, rights.check, media.checksum, review.record; methods grant none.
# Worked example
{
  "episode": "synthetic:episode1",
  "origin": "US",
  "proposed_service": "UK caption post",
  "share": "approved proxy/master hash and permitted dialogue only",
  "missing": [
    "local employer/payroll/tax",
    "data transfer",
    "counsel/rights territory review"
  ],
  "state": "draft-blocked-live",
  "next_episode": "new finite instance and own accepted terms"
}

Complete executable synthetic input/output case: `examples/method-cases/crossplace-episode.json` (kit-root path). The trace includes actual calculations/records, blocked branch, correction and named human handoff. This is offline evidence, not model dialogue or professional approval.

## Purpose

- Prepare one episodic/cross-place service order

## When to use

- Prepare one episodic/cross-place service order

## Quality checks

- tests/test_repairs.py::test_channel_and_funding_lifecycle

## Tools needed

- proposal.prepare
- rights.check
- media.checksum
- review.record

## Limits

- Use only the capabilities the kit names for this skill: proposal.prepare, rights.check, media.checksum, review.record
