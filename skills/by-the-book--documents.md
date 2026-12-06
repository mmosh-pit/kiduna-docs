---
name: good-standing-documents
description: Receive and index one source-document batch with exact client entity period evidence and independent qualified review.
---

# Receive and index one source-document batch

## Purpose
Produce a bounded receive and index one source-document batch handoff under Good Standing's proposed operating model. Accountable human: Records custodian; independent reviewer: Independent records reviewer. Actual appointments remain unfilled.

## When to use
Use for an explicitly requested scoped engagement service with current entity/period authorization. Do not use membership, public source text, generic chat or an agent title as authority. Provider mode is synthetic local calculation/draft only.

## Inputs
Use [input.schema.json](input.schema.json) and [example.json](example.json). Bind canonical client, entity, engagement, period, source revision, current grant, exact accepted terms, evidence requirements and independent reviewer. Source documents are restricted; fixture contains fictional references only.

## Steps
1. Client uses verified encrypted intake or custodian accepts sealed physical originals with dated chain of custody; do not request passwords by email.
2. Custodian counts pages/files, scans in approved isolated equipment, checks legibility/malware, hashes original bytes, labels entity/period/classification and retains original without alteration.
3. Match expected bank statements, receipts, invoices, opening balances and payroll records; document missing items and duplicates by content hash. OCR is draft evidence, not authoritative amount.
4. Restrict source batches to assigned engagement, approved location and purpose. Redact general lessons; store taxpayer, banking and worker data outside public Wisdom.
5. Return physical originals by recorded custody/receipt. Retention/deletion follows specific client/legal schedule and hold; do not invent universal seven-year retention or delete held evidence.

## Output
An exact typed [result.schema.json](result.schema.json) prepared artifact containing method-specific calculation/specification, inputs hash, source revision and status; no actual provider or professional-service receipt. Qualified physical/professional completion uses separately scoped attestation of exact work, evidence and reviewer; external dispatch requires actual host binding and human confirmation. Worked example in [example.json](example.json).

## Quality checks
- entity/period matches all nested documents
- expected list reconciled with gaps
- original hash/custody retained

Failure and recovery: Wrong entity or corrupt file is quarantined; authorized client supplies correction; no silent substitution. Preserve accepted terms and prior evidence, pause only affected scope, route to Records custodian. Changed source/base requires review again. Tests in [tests.json](tests.json) define positive and meaningful denial cases; runtime suite checks actual calculations and gates. Teach → Refine → Test → Save against exact base; preserve originals/manual edits and quarantine imported code.

## Tools needed
Declared Tool: gs.prepare for bounded local draft, gs.external.documents for unbound external specification where applicable. No Ability dependency and no grants implied. Portable supporting files are listed in manifest.json and included in owner ZIP roundtrip; production records and credentials are excluded. Requires actual role-specific competent human and independent qualified reviewer, separate client/employer authority and permitted storage. Capability remains unbound for live effects.

## Current dependency checks at every consumer
Use [CURRENT-DEPENDENCIES.md](CURRENT-DEPENDENCIES.md). Current predicates are canonical, complete and strictly typed; no removal of a required fact can turn unknown into accepted. Historical receipts are separately audited and never authorize a new effect.

## Typed current evidence
Resolve the independent host records in [CONCRETE-EVIDENCE.md](CONCRETE-EVIDENCE.md) before every operation. The accepted source snapshot and role-specific authority/qualification records remain separate from editable inputs and flags. Never promote the fictional fixture into an actual professional or legal claim.

## Limits

- Use only the capabilities the kit allows: gs.prepare, gs.record-work, gs.review, gs.close
