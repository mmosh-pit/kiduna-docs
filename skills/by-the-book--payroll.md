---
name: good-standing-payroll
description: Calculate and independently check one payroll register with exact client entity period evidence and independent qualified review.
---

# Calculate and independently check one payroll register

## Purpose
Produce a bounded calculate and independently check one payroll register handoff under Good Standing's proposed operating model. Accountable human: Payroll specialist; independent reviewer: Independent payroll reviewer. Actual appointments remain unfilled.

## When to use
Use for an explicitly requested scoped engagement service with current entity/period authorization. Do not use membership, public source text, generic chat or an agent title as authority. Provider mode is synthetic local calculation/draft only.

## Inputs
Use [input.schema.json](input.schema.json) and [example.json](example.json). Bind canonical client, entity, engagement, period, source revision, current grant, exact accepted terms, evidence requirements and independent reviewer. Source documents are restricted; fixture contains fictional references only.

## Steps
1. Employer approves actual time, leave, employment classification, jurisdictions and pay rates; specialist verifies wage/overtime, garnishment, benefits, onboarding and termination rules, never invents a legal multiplier from example.
2. Use current qualified payroll engine/tables for actual tax calculation and applicability; local arithmetic accepts supplied reviewed cents only and does not calculate statutory taxes. Reconcile employee identifiers and changed bank details by trusted callback.
3. Compute gross, deductions, net, employer tax and total funding; compare prior run and explain variances and negative pay. Employee and employer obligations remain separately identified.
4. Distinct reviewer validates exact register/revision, employee count, funded account, approved time, lawful rates, effective tables and reconciliation. Employer separately authorizes exact payment payload; review does not release payroll.
5. After actual provider release, reconcile paystubs and bank settlement, reject/return statuses and tax liabilities. Failed deposit needs employer continuity/escalation; do not rerun whole payroll or withhold earned statutory wages.

## Output
An exact typed [result.schema.json](result.schema.json) prepared artifact containing method-specific calculation/specification, inputs hash, source revision and status; no actual provider or professional-service receipt. Qualified physical/professional completion uses separately scoped attestation of exact work, evidence and reviewer; external dispatch requires actual host binding and human confirmation. Worked example in [example.json](example.json).

## Quality checks
- gross minus employee deductions equals net
- funding covers net plus all withheld and employer tax liabilities
- independent current register review

Failure and recovery: Missing time, unknown table or insufficient funding holds release; employer must resolve timely-pay duty through qualified fallback. Preserve accepted terms and prior evidence, pause only affected scope, route to Payroll specialist. Changed source/base requires review again. Tests in [tests.json](tests.json) define positive and meaningful denial cases; runtime suite checks actual calculations and gates. Teach → Refine → Test → Save against exact base; preserve originals/manual edits and quarantine imported code.

## Tools needed
Declared Tool: gs.prepare for bounded local draft, gs.external.payroll for unbound external specification where applicable. No Ability dependency and no grants implied. Portable supporting files are listed in manifest.json and included in owner ZIP roundtrip; production records and credentials are excluded. Requires actual role-specific competent human and independent qualified reviewer, separate client/employer authority and permitted storage. Capability remains unbound for live effects.

## Full future scope: Multi-state and separately qualified international payroll
Follow [future-multi-state-international-payroll.md](future-multi-state-international-payroll.md) and [future-multi-state-international-payroll.json](future-multi-state-international-payroll.json) for the complete professional workflow, exact scoped worksheet parameters, exception/return/credit rules and proposed unit economics; it is authored scope, with actual authority/provider binding separately gated.

## Current dependency checks at every consumer
Use [CURRENT-DEPENDENCIES.md](CURRENT-DEPENDENCIES.md). Current predicates are canonical, complete and strictly typed; no removal of a required fact can turn unknown into accepted. Historical receipts are separately audited and never authorize a new effect.

## Typed current evidence
Resolve the independent host records in [CONCRETE-EVIDENCE.md](CONCRETE-EVIDENCE.md) before every operation. The accepted source snapshot and role-specific authority/qualification records remain separate from editable inputs and flags. Never promote the fictional fixture into an actual professional or legal claim.

## Limits

- Use only the capabilities the kit allows: gs.prepare, gs.record-work, gs.review, gs.close
