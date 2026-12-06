---
name: good-standing-ap-ar
description: Reconcile one payable/receivable and payment proposal with exact client entity period evidence and independent qualified review.
---

# Reconcile one payable/receivable and payment proposal

## Purpose
Produce a bounded reconcile one payable/receivable and payment proposal handoff under Good Standing's proposed operating model. Accountable human: Outsourced finance administrator; independent reviewer: Independent AP/AR reviewer. Actual appointments remain unfilled.

## When to use
Use for an explicitly requested scoped engagement service with current entity/period authorization. Do not use membership, public source text, generic chat or an agent title as authority. Provider mode is synthetic local calculation/draft only.

## Inputs
Use [input.schema.json](input.schema.json) and [example.json](example.json). Bind canonical client, entity, engagement, period, source revision, current grant, exact accepted terms, evidence requirements and independent reviewer. Source documents are restricted; fixture contains fictional references only.

## Steps
1. Match invoice to accepted order and actual goods/service acceptance; verify taxes, duplicate invoice number/hash, credit notes, entity and currency.
2. Validate supplier bank changes through independently known channel with separate verifier; invoice email is not destination authority.
3. Record AP/AR aging and disputed balance. Payment recommendation binds invoice, residual obligation, approved payer/account/destination and exact amount; receivable outreach uses separate consented contact action.
4. Client signer approves actual payment separately; reconcile bank settlement/credit to exact invoice, never double-count interentity transfers as sales.
5. Return dispute to supplier/client under accepted escalation; no payment until required evidence, but preserve lawful earned worker obligations on separate pathway.

## Output
An exact typed [result.schema.json](result.schema.json) prepared artifact containing method-specific calculation/specification, inputs hash, source revision and status; no actual provider or professional-service receipt. Qualified physical/professional completion uses separately scoped attestation of exact work, evidence and reviewer; external dispatch requires actual host binding and human confirmation. Worked example in [example.json](example.json).

## Quality checks
- amount within residual balance
- three-way match exact
- destination independently verified

Failure and recovery: Duplicate/changed banking request is held for independent verification; original obligation is not recreated under new invoice alias. Preserve accepted terms and prior evidence, pause only affected scope, route to Outsourced finance administrator. Changed source/base requires review again. Tests in [tests.json](tests.json) define positive and meaningful denial cases; runtime suite checks actual calculations and gates. Teach → Refine → Test → Save against exact base; preserve originals/manual edits and quarantine imported code.

## Tools needed
Declared Tool: gs.prepare for bounded local draft, gs.external.ap-ar for unbound external specification where applicable. No Ability dependency and no grants implied. Portable supporting files are listed in manifest.json and included in owner ZIP roundtrip; production records and credentials are excluded. Requires actual role-specific competent human and independent qualified reviewer, separate client/employer authority and permitted storage. Capability remains unbound for live effects.

## Full future scope: Pooled software, insurance and training procurement with local provider autonomy
Follow [future-pooled-secure-procurement.md](future-pooled-secure-procurement.md) and [future-pooled-secure-procurement.json](future-pooled-secure-procurement.json) for the complete professional workflow, exact scoped worksheet parameters, exception/return/credit rules and proposed unit economics; it is authored scope, with actual authority/provider binding separately gated.

## Current dependency checks at every consumer
Use [CURRENT-DEPENDENCIES.md](CURRENT-DEPENDENCIES.md). Current predicates are canonical, complete and strictly typed; no removal of a required fact can turn unknown into accepted. Historical receipts are separately audited and never authorize a new effect.

## Typed current evidence
Resolve the independent host records in [CONCRETE-EVIDENCE.md](CONCRETE-EVIDENCE.md) before every operation. The accepted source snapshot and role-specific authority/qualification records remain separate from editable inputs and flags. Never promote the fictional fixture into an actual professional or legal claim.

## Limits

- Use only the capabilities the kit allows: gs.prepare, gs.record-work, gs.review, gs.close
