---
name: face-value-loyalty
description: "Prepare reconciled reward-event proposal and provider liability schedule with current scope, exact accepted terms and qualified independent review."
version: 1.0.2
---
# Opt-in network loyalty and provider obligations

## Purpose
reconciled reward-event proposal and provider liability schedule. Fully authored inactive pathway.

## When to use
Use only on an explicit scoped request or accepted delegated Activity; offer decline/save/adapt. No automatic enrollment or grants.

## Inputs
program terms, opt-in, qualifying transaction, provider participation, earned balance, funding reserve, cross-provider settlement agreement. [Specification](specification.schema.json) and [planning input](domain-input.schema.json) define draft shapes.

## Steps
1. Confirm voluntary customer enrollment and current program/participating-provider terms; separate loyalty consent from marketing and service access. Resolve issuer and redeeming business independently.
2. Verify one settled eligible transaction and unique event, compute the adopted earning rule, reserve issuer-funded liability and show the customer an auditable balance; disputed or refunded transactions do not silently create rewards.
3. For redemption, bind exact reward units, eligible invoice and current balance; reserve once, require participating business acceptance and reconcile cross-provider reimbursement separately. Reverse only the exact prior event under accepted remedy terms.
4. Reconcile earned, redeemed, reversed and outstanding units per issuer and customer; handle duplicate, dispute, departure and transfer without erasing liabilities. Report aggregate cost without joining private client histories.
Read the complete [operating procedure](PROCEDURE.md) before using this method.

## Output
reconciled reward-event proposal and provider liability schedule. [Method result](result.schema.json), [planning result](domain-result.schema.json), [worked record](worked-example.json) and [positive/negative case](domain-worked.json). Actual accepted plan or ledger event needs separate host authority.

## Quality checks
- customer chooses participation and exact terms
- transaction and balance conserve provider-funded obligations
- redemption and reversal preserve original liability and privacy
A redemption of80 against65 available is blocked; unknown provider result keeps the same40-unit reservation until verified reconciliation. A departing issuer cannot erase outstanding accepted obligations.

## Tools needed
Declared typed Tool IDs: authorized.retrieve, work.draft, evidence.append, review.prepare. No imported grant. Exact effect schemas/resources are in manifest.json. Use independent loyalty-ledger-reviewer, treasury-reviewer. Current host identity, records, consent, funding and qualifications are separate activation requirements. KI is compute; legitimate pay obligations require exact lawful terms.

[Actual atomic draft results and negative examples](atomic-drafts.worked.json) use four strict action-specific receipt schemas. These preparation receipts never replace the separate result.schema.json method outcome or its actual criterion evidence.

Read [current consumer and complete envelope contract](LOCAL-RUNTIME.md) before invoking the offline reference or exporting a Scout.

The [immutable named dependency contract](dependency-contract.json) defines every required current fact for this method and its recovery operations. Missing names cannot reduce these requirements.

## Limits

- Use only the capabilities the kit allows: authorized.retrieve, work.draft, evidence.append, review.prepare
