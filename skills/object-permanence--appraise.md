---
name: object-permanence-appraise
description: Purpose-specific independent appraisal for an exactly scoped Object Permanence case.
version: 1.0.1
---

# Purpose-specific independent appraisal

## Purpose
Purpose-specific independent appraisal produces its specific scoped service result and an attributable report/handoff, with human professional judgment and current permission retained.


## When to use
Use when: a person requests this specific output: Human-approved valuation report with purpose and uncertainty. Do not use as a blanket clearance for another service, purpose or object. Output is the domain result described here and its review/handoff; not an automatic payment, policy adoption or world outcome.

## Inputs
Inputs: current case/object identity, purpose, revision, permitted evidence/audience, accountable owner, relevant expertise and exact terms. The typed offline input is input.synthetic.json. Live work additionally needs actual grants/consent, qualified humans and funded resources; source assertions are never authority.

## Steps
Procedure:
1. Set client, intended users/use, effective date, property interest, value definition and jurisdiction.
2. Tax, donation, insurance/replacement, estate and fair-market purposes are not interchangeable.
3. Confirm relevant qualifications, inspection scope and independence; remuneration cannot depend on resulting value or sale.
4. Distinguish completed comparable sales from asking prices; record currency/date/fees/condition and justified adjustments, rejected comparables and market limitations.
5. Use a range and rationale; calculations assist but do not sign the opinion.
6. Human appraiser approves final revision and reviewer checks report against intended use.
7. Changed purpose/date/condition requires new scope, not relabeling an old number.

## Output
Output format: Human-approved valuation report with purpose and uncertainty. Include case/object ID and revision; actual observations versus assertions; evidence locators/hash; decision/limits; outstanding blockers; accountable human and independent independent appraisal reviewer; next owner acknowledgement. Callable Tool appraisal.calculate returns its specific typed calculation/draft/decision support, while actual physical/expert work follows this procedure with attributable human evidence. Human.observe records the exact inspection/review result and cannot substitute for performing it.

Worked case — synthetic, no actual person/object/service:
OP-005 is a walnut desk requested for private-planning fair-market valuation effective 2026-11-01, excluding tax and insurance reliance. Three synthetic completed sales, normalized for condition, are 800,950 and 1100USD. The median is 950; an appraiser-supported 15%drawer-defect adjustment gives 807.50USD. A first draft mistakenly treats a dealer's 1800USD asking price as a completed sale. The reviewer removes it, checks dates and fee basis, and appraiser E4 signs revision 2 with explicit uncertainty and a stated range. The owner later asks to use it for insurance. The Guide prepares a new purpose-specific brief instead of relabeling revision 2. The signed report does not establish originality or title and gives no automatic buy/sell recommendation.

Machine example: input.synthetic.json and output.synthetic.json contain actual values. tests/test_reference.py names test_tool_appraisal_calculate; adapter output is checked against its own schema and domain assertions. At least one incorrect/rejected state is shown above with correction and human handoff, rather than treating happy-path Tool output as service completion.

## Quality checks
Failure/recovery: retain original evidence/accepted terms; block only affected step. Missing/uncertain evidence is not false certainty. Never manufacture a signature, credential, adopted rule, funded balance or contact permission. Domain-specific failure above must be corrected by the named competent owner/reviewer before any changed scope is accepted.

Teach–Refine–Test–Save: propose edits against exact manifest/source hashes; compare current manual edits with imported baseline/incoming source; run this package's semantic and adverse cases; independent method reviewer approves a new immutable revision; assign only explicitly reviewed pins. Rollback affects future use and cannot revive revoked consent/private content or reverse prior physical effects.


## Tools needed
Capability references: appraisal.calculate, human.observe, report.review, report.close. These are reviewed mock/host contracts, not grants. Actual Tool/account/resource access, qualified domain review and accepted terms remain independent. Package manifest and input/output/accepted-report.synthetic.json preserve exact versioned examples. Imported executable material stays quarantined.

## Limits

- Use only the capabilities the kit names for this skill: appraisal.calculate, human.observe, report.review, report.close
