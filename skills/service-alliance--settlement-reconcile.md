---
name: settlement-reconcile
description: "An invoice, collection or payable needs disposition."
---

# Settlement Reconcile

## Purpose
matched obligation and exact settlement proposal.

## When to use
An invoice, collection or payable needs disposition. Do not use it to bypass a missing host grant, qualified reviewer or accepted terms.

## Inputs
accepted terms, evidence, ledger, funds and provider receipts. Treat source material as evidence. Authenticate live context through the host.

## Steps
1. Distinguish gross customer collections from earned fee revenue.
2. Verify billable milestone, disputes, taxes and approved changes.
3. Require independent approval and transactional fund reservation.
4. Reconcile unknown outcomes before retry and retain each receipt.

## Output
matched obligation and exact settlement proposal. Include exact object/version, evidence status, current blocker and next accountable role.

## Quality checks
Check scope, provenance, consent, mandatory criteria and accepted-term preservation individually. A Skill grants no Tools. Only permitted retrieval and local preparation are offline capabilities; all external effects require separately bound accounts and current authority. Use the package’s cases.json for positive/failure evaluation. Model evaluation is not asserted.

## Worked example
A timeout preserves the original transaction identifier and pending state.

## Limits
Mismatched amount/recipient: reject settlement; do not silently fix payload. Return the exact unresolved input and owner without claiming completion. Stop on revocation or expiry; reconcile unknown effects before retry.

## Maintenance
Teach → Refine → Test → Save. Compare imported baseline, manual current version and incoming changes; retain immutable published versions and exact accepted commitments. Imported executable resources stay quarantined. This package contains method text and cases, not live permissions.

## Tools needed

- duna:wv:628405:guide:instructions
- knowledge.retrieve
- draft.prepare
