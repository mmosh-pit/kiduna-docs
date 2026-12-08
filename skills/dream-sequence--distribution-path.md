---
name: distribution-path
description: Compare deal routes and prepare owner-approved delivery
---
# Purpose

## Steps

Compare deal routes and prepare owner-approved delivery for Dream Sequence, a proposed DUNA.
# When to use it
Use for the stated result within current tenant/project authority. It is a method, never a grant or professional credential.
# Inputs
{
  "routes": [
    {
      "id": "festival-event",
      "modeled_receipts_usd": 10000,
      "fee_rate": 0.1,
      "capped_expenses_usd": 500,
      "term_months": 3
    },
    {
      "id": "digital-license",
      "modeled_receipts_usd": 8000,
      "fee_rate": 0.15,
      "capped_expenses_usd": 200,
      "term_months": 12
    }
  ]
}
Inputs above are synthetic examples; actual private assets require separate consent/ACL.
# Process
1. Confirm target title/master and full rights inventory for desired media/territory/date. Check festival premiere restrictions, existing exclusivity, publicity rights and technical/accessibility deliverables.
2. Collect each actual offer: term, territories/media, guaranteed versus modeled receipts, commission, capped/approval-controlled expenses, reporting/audit, reversion/takedown and residual responsibilities. A modeled net is not guaranteed cash.
3. Use distribution.prepare for transparent arithmetic, then compare control/access obligations and uncertain demand. Owner/counsel choose; the maximum numeric net cannot approve a license.
4. Prepare exact title/version/metadata/cleared assets, payee/reporting and expense cap. Owner confirms each deal/submission; provider binding/signature/fee payment remain separate.
5. After actual release collect statements, apply signed deal-specific waterfall, reconcile royalties and reserve obligations. On conflict/takedown freeze affected window and preserve reports/remaining commitments.
# Expected output
See worked-example.json for exact intermediate/final fields and status. Return source/terms revisions, responsible human, unresolved gates and permitted next step; never infer legal approval, paid status or impact.
# Worked example
{
  "input": {
    "routes": [
      {
        "id": "festival-event",
        "modeled_receipts_usd": 10000,
        "fee_rate": 0.1,
        "capped_expenses_usd": 500,
        "term_months": 3
      },
      {
        "id": "digital-license",
        "modeled_receipts_usd": 8000,
        "fee_rate": 0.15,
        "capped_expenses_usd": 200,
        "term_months": 12
      }
    ]
  },
  "output": {
    "festival_event_modeled_net": 8500,
    "digital_license_modeled_net": 6600,
    "decision": "owner/counsel review; festival reach/control and digital term need separate judgment"
  },
  "screening": "actual permission and caption playback test required"
}
# Quality checks and failures
Check current scope/revision and each method-specific decision above. Deny missing evidence or consent; preserve accepted obligations and private boundaries. Test test_distribution_comparison_and_checksum exercises the meaningful result/failure; model dialogue quality remains not run.
# Capabilities and handoff
rights.check, distribution.prepare, royalty.calculate. Callable synthetic adapters are in reference/services.py; host/provider capability remains unbound. Human decision owner follows role in work catalog.
# Versioning
Teach -> Refine -> Test -> Save exact-base proposals. 1.0.0 candidate was repaired before release; failed independent review remains pending recheck. No prior published release/real accepted terms replaced.

Complete executable synthetic input/output case: `examples/method-cases/distribution-path.json` (kit-root path). The trace includes actual calculations/records, blocked branch, correction and named human handoff. This is offline evidence, not model dialogue or professional approval.

## Purpose

- Compare deal routes and prepare owner-approved delivery

## When to use

- Compare deal routes and prepare owner-approved delivery

## Inputs

- scope
- source/terms revisions
- current authority

## Output

- reviewable draft and blockers

## Quality checks

- tests/test_repairs.py::test_distribution_comparison_and_checksum
- Reviewed by: domain method steward unresolved

## Tools needed

- rights.check
- distribution.prepare
- royalty.calculate

## Limits

- Use only the capabilities the kit names for this skill: rights.check, distribution.prepare, royalty.calculate
