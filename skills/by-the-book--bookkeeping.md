---
name: good-standing-bookkeeping
description: Reconcile and prepare one monthly close with exact client entity period evidence and independent qualified review.
---

# Reconcile and prepare one monthly close

## Purpose
Produce a bounded reconcile and prepare one monthly close handoff under Good Standing's proposed operating model. Accountable human: Assigned bookkeeper; independent reviewer: Independent accounting reviewer. Actual appointments remain unfilled.

## When to use
Use for an explicitly requested scoped engagement service with current entity/period authorization. Do not use membership, public source text, generic chat or an agent title as authority. Provider mode is synthetic local calculation/draft only.

## Inputs
Use [input.schema.json](input.schema.json) and [example.json](example.json). Bind canonical client, entity, engagement, period, source revision, current grant, exact accepted terms, evidence requirements and independent reviewer. Source documents are restricted; fixture contains fictional references only.

## Steps
1. Verify complete dated statement and exact account/entity; roll forward reviewed opening balance. Import read-only staging with external IDs and source hashes, rejecting duplicate transactions.
2. Bookkeeper checks each source amount/date/payee, separates owner draws, loans, transfers, taxes and revenue; applies accepted basis and chart. Unknown coding goes to suspense with explicit question, never guessed deductible status.
3. Match cleared movements to statement; list outstanding deposits/checks with original IDs, age and later clearance. Compute adjusted bank and adjusted books; unexplained variance prevents close.
4. Review AP/AR, accruals, prepayments, fixed assets, restricted funds and intercompany due-to/due-from; eliminate only proper consolidated transfers. Obtain qualified adjustments and client factual responses.
5. Independent reviewer inspects every mandatory reconciliation and sampling rationale, ties trial balance, confirms exception resolution and proposes lock. Provider journal posting and period lock require their own exact authorized effects.
6. Deliver reviewed package to authorized client with basis, limitations, open issues and acknowledgment. Export does not establish audit assurance or actual provider posting.

## Output
An exact typed [result.schema.json](result.schema.json) prepared artifact containing method-specific calculation/specification, inputs hash, source revision and status; no actual provider or professional-service receipt. Qualified physical/professional completion uses separately scoped attestation of exact work, evidence and reviewer; external dispatch requires actual host binding and human confirmation. Worked example in [example.json](example.json).

## Quality checks
- statement rollforward exact
- adjusted bank equals adjusted books
- transaction capacity and source completeness checked

Failure and recovery: Unexplained variance remains open; do not force a balancing plug or claim timely close. Preserve accepted terms and prior evidence, pause only affected scope, route to Assigned bookkeeper. Changed source/base requires review again. Tests in [tests.json](tests.json) define positive and meaningful denial cases; runtime suite checks actual calculations and gates. Teach → Refine → Test → Save against exact base; preserve originals/manual edits and quarantine imported code.

## Tools needed
Declared Tool: gs.prepare for bounded local draft, gs.external.bookkeeping for unbound external specification where applicable. No Ability dependency and no grants implied. Portable supporting files are listed in manifest.json and included in owner ZIP roundtrip; production records and credentials are excluded. Requires actual role-specific competent human and independent qualified reviewer, separate client/employer authority and permitted storage. Capability remains unbound for live effects.

## Current dependency checks at every consumer
Use [CURRENT-DEPENDENCIES.md](CURRENT-DEPENDENCIES.md). Current predicates are canonical, complete and strictly typed; no removal of a required fact can turn unknown into accepted. Historical receipts are separately audited and never authorize a new effect.

## Typed current evidence
Resolve the independent host records in [CONCRETE-EVIDENCE.md](CONCRETE-EVIDENCE.md) before every operation. The accepted source snapshot and role-specific authority/qualification records remain separate from editable inputs and flags. Never promote the fictional fixture into an actual professional or legal claim.

## Limits

- Use only the capabilities the kit allows: gs.prepare, gs.record-work, gs.review, gs.close
