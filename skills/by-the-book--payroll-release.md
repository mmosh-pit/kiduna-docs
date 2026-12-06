---
name: good-standing-payroll-release
description: Specify one employer-approved payroll disbursement with exact client entity period evidence and independent qualified review.
---

# Specify one employer-approved payroll disbursement

## Purpose
Produce a bounded specify one employer-approved payroll disbursement handoff under Good Standing's proposed operating model. Accountable human: Employer authorized signer; independent reviewer: Independent payroll reviewer. Actual appointments remain unfilled.

## When to use
Use for an explicitly requested scoped engagement service with current entity/period authorization. Do not use membership, public source text, generic chat or an agent title as authority. Provider mode is unbound external specification only.

## Inputs
Use [input.schema.json](input.schema.json) and [example.json](example.json). Bind canonical client, entity, engagement, period, source revision, current grant, exact accepted terms, evidence requirements and independent reviewer. Source documents are restricted; fixture contains fictional references only.

## Steps
1. Resolve exact reviewed register and employer account; independently verify changed destination by known channel.
2. Bind each worker net obligation and destination token; sum net cents and check available funds; never send tax remittances as worker pay.
3. Employer signer confirms immutable payment hash, pay date and account under actual grant. Persist intent before provider dispatch.
4. Provider adapter remains UNBOUND. Future implementation must reserve unique employer/run/worker obligations across request aliases, reconcile timeout by authenticated provider status and never duplicate already-paid workers.
5. Use actual settlement/rejection receipts for completion; a bank file or approval is not received wages.

## Output
An exact typed [result.schema.json](result.schema.json) prepared artifact containing method-specific calculation/specification, inputs hash, source revision and status; no actual provider or professional-service receipt. Qualified physical/professional completion uses separately scoped attestation of exact work, evidence and reviewer; external dispatch requires actual host binding and human confirmation. Worked example in [example.json](example.json).

## Quality checks
- sum lines equals total_net
- account and underlying run approved
- provider settlement needed for actual payment

Failure and recovery: Unknown outcome blocks retry until each underlying worker obligation reconciles; no inferred success. Preserve accepted terms and prior evidence, pause only affected scope, route to Employer authorized signer. Changed source/base requires review again. Tests in [tests.json](tests.json) define positive and meaningful denial cases; runtime suite checks actual calculations and gates. Teach → Refine → Test → Save against exact base; preserve originals/manual edits and quarantine imported code.

## Tools needed
Declared Tool: gs.prepare for bounded local draft, gs.external.payroll-release for unbound external specification where applicable. No Ability dependency and no grants implied. Portable supporting files are listed in manifest.json and included in owner ZIP roundtrip; production records and credentials are excluded. Requires actual role-specific competent human and independent qualified reviewer, separate client/employer authority and permitted storage. Capability remains unbound for live effects.

## Current dependency checks at every consumer
Use [CURRENT-DEPENDENCIES.md](CURRENT-DEPENDENCIES.md). Current predicates are canonical, complete and strictly typed; no removal of a required fact can turn unknown into accepted. Historical receipts are separately audited and never authorize a new effect.

## Typed current evidence
Resolve the independent host records in [CONCRETE-EVIDENCE.md](CONCRETE-EVIDENCE.md) before every operation. The accepted source snapshot and role-specific authority/qualification records remain separate from editable inputs and flags. Never promote the fictional fixture into an actual professional or legal claim.

## Limits

- Use only the capabilities the kit allows: gs.prepare, gs.record-work, gs.review, gs.close
