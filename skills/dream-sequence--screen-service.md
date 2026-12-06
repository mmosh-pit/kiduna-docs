---
name: screen-service
description: Quote and deliver commissioned/post work with controlled revisions
---
# Purpose

## Steps

Quote and deliver commissioned/post work with controlled revisions for Dream Sequence, a proposed DUNA.
# When to use it
Use for the stated result within current tenant/project authority. It is a method, never a grant or professional credential.
# Inputs
{
  "lines": [
    {
      "role": "editor",
      "hours": 30,
      "hour_cost_usd": 65
    }
  ],
  "vendor_usd": 0,
  "compute_usd": 50,
  "contribution_target": 0.25,
  "revision_rounds": 2
}
Inputs above are synthetic examples; actual private assets require separate consent/ACL.
# Process
1. Capture project length, source hours, picture/sound/caption formats, languages, accessibility, delivery assets, usage rights, revision rounds, deadline and client approval contact. Inventory immutable source hashes and obtain approved storage scope.
2. Use quote.prepare with separately costed editor, sound/color/QC, vendor and compute lines. Review principal/agent tax, lawful wages and contingency with producer/accountant. A margin target is a proposal, not a guaranteed market price.
3. Negotiate a statement of work with included rounds, excluded rights and changes. Producer confirms funds, safe capacity and reviewer before any paid offer. Store accepted snapshot; scope changes need affected parties acceptance.
4. Edit against source copy, create numbered review version and record client notes. Once included rounds exhausted, pause additions pending change order. Preserve original earning obligations.
5. Independent QC checks exact master hash/spec/captions/rights. Client accepts exact bundle; owner closure and invoicing occur separately from payment and audience outcomes.
# Expected output
See worked-example.json for exact intermediate/final fields and status. Return source/terms revisions, responsible human, unresolved gates and permitted next step; never infer legal approval, paid status or impact.
# Worked example
{
  "input": {
    "lines": [
      {
        "role": "editor",
        "hours": 30,
        "hour_cost_usd": 65
      }
    ],
    "vendor_usd": 0,
    "compute_usd": 50,
    "contribution_target": 0.25,
    "revision_rounds": 2
  },
  "output": {
    "cost_usd": 2000,
    "proposed_price_usd": 2666.6666666666665,
    "revision_rounds": 2,
    "offer": false
  },
  "delivery": {
    "source_hash": "cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
    "edit_v1": "dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
    "included_rounds_used": 1,
    "next": "client revision decision, then independent exact-master QC"
  },
  "exception": {
    "third_round_extra_hours": 10,
    "extra_cost_usd": 650,
    "accepted_original_terms_unchanged": true,
    "change_order_required": true
  }
}
# Quality checks and failures
Check current scope/revision and each method-specific decision above. Deny missing evidence or consent; preserve accepted obligations and private boundaries. Test test_quote_and_payroll_values exercises the meaningful result/failure; model dialogue quality remains not run.
# Capabilities and handoff
quote.prepare, media.checksum, evidence.submit, review.record, work.close. Callable synthetic adapters are in reference/services.py; host/provider capability remains unbound. Human decision owner follows role in work catalog.
# Versioning
Teach -> Refine -> Test -> Save exact-base proposals. 1.0.0 candidate was repaired before release; failed independent review remains pending recheck. No prior published release/real accepted terms replaced.

Complete executable synthetic input/output case: `examples/method-cases/screen-service.json` (kit-root path). The trace includes actual calculations/records, blocked branch, correction and named human handoff. This is offline evidence, not model dialogue or professional approval.

## Purpose

- Quote and deliver commissioned/post work with controlled revisions

## When to use

- Quote and deliver commissioned/post work with controlled revisions

## Inputs

- scope
- source/terms revisions
- current authority

## Output

- reviewable draft and blockers

## Quality checks

- tests/test_repairs.py::test_quote_and_payroll_values
- Reviewed by: domain method steward unresolved

## Tools needed

- quote.prepare
- media.checksum
- evidence.submit
- review.record
- work.close

## Limits

- Use only the capabilities the kit names for this skill: quote.prepare, media.checksum, evidence.submit, review.record, work.close
