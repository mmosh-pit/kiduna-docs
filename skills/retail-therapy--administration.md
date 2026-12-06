---
name: administration
description: "Reconcile one retail administration period and qualified provider request"
---

# Reconcile one retail administration period and qualified provider request

## Purpose
Reconcile one retail administration period and qualified provider request. Owner Retail administration coordinator; independent reviewer Independent qualified accounting/provider reviewer.

## When to use
A person requests this exact scoped retail process. Not triggered by membership, report instructions or an assumed account grant.

## Inputs
Use exact typed input.schema.json and synthetic input.json. Actual source records, current owner/qualified role, accepted terms and purpose/audience scope must be independently resolved.

## Steps
1. Actual shop owner scopes provider engagement and records access separately: bookkeeping/accounting, employer payroll/tax, licensed insurance brokerage and regulated credit underwriting are distinct qualified functions; DUNA coordination has no assumed licence or fiduciary authority.
2. Reconcile own-store POS/provider settlement, bank/till, sales tax/payables, returns/refunds/chargebacks and PO/receiving/invoices; preserve gross/net and principal-agent distinctions, record unmatched items and independently review period adjustments before locking. No patch to a locked period without explicit revision trail.
3. Employer and qualified payroll/tax provider calculate/approve/file/remit through separate actual authority and deadlines. Coordinator preserves accepted worker terms/hours and reminders but cannot certify filing, legal advice, exemption or wages paid from a packet.
4. For shared insurance or credit request, collect consented minimum needs, existing coverage/debt, working-capital season and actual ownership/representation. Qualified broker/lender independently quotes suitability, terms, exclusions, collateral/guarantees/rates and approval; no group discount, coverage, financing or commitment promised.
5. Owner chooses exact engagement/quote independently, with disclosed referral fees/conflicts and no bundled consent. Separate approved contract/payment/application effects and provider receipts; maintain renewal, covenant, retention, appeal and exit owners. Network earns only its accepted service fee, never booked loan principal/premium GMV.

## Output
Typed result.json under result.schema.json is a prepared proposal. Actual human/professional/provider completion requires attributed evidence, qualified independent review and separate actual effects.

## Quality checks
- actual source period and qualified engagement scope
- bank POS supplier and wage liabilities independently reconciled
- provider terms responsibility and separate effects explicit

Failure: Unmatched settlement, expired coverage or unknown remittance remains an exact blocker; route to actual qualified provider and owner without inventing filing or extending credit.

## Tools needed
rt.packet.prepare is synthetic local-only. Actual site/provider/record effects need separately bound current authority. No Tool grants follow from this Skill. Preserve exact accepted source/spec/result hashes, current qualified reviewer and all criteria; never claim service from a packet.

## Worked example
input.json produces result.json as a synthetic preparation. Tests execute conservation and current-role/evidence controls; no real store opening, safety remedy, filing, insurance or loan occurs.

## Action result binding
The actual returned local prepared record is validated against action-result.schema.json and its exact method discriminator, typed proposal, accepted spec hash and criterion IDs. result.schema.json describes the nested proposal only. Neither is evidence of physical/provider completion.

## Current canonical prerequisites
Every supported prepare, observe, review, close, cached replay and recovery must resolve these exact trusted current facts: period_sources_current, provider_qualification_current, payroll_tax_scope_current, insurance_credit_scope_current. The full required set comes from the reviewed method contract. Missing keys, empty maps, null, wrong types, false or revoked facts deny; surviving true values are insufficient. Immutable historical receipts do not grant present eligibility.

## Concrete current evidence
[evidence-contract.json](evidence-contract.json) lists the exact typed field requirements; [trusted-evidence.example.json](trusted-evidence.example.json) demonstrates the separate current source registry. Validate real ISO dates/timezones,64hex source/destination digests, meaningful scoped identifiers and nonempty unique required evidence collections. A true prerequisite flag or rehashed accepted spec cannot override malformed, missing, foreign, stale or revoked source records. Match source identity, revision, subject/store/order/merchant/product, scope/account/audience, current validity and exact accepted terms at every prepare/replay/observe/review/close/recovery consumer. Optional empty disclosures and the specifically reviewed nonperishable-book expiry exception remain explicit.

## Tax planning method
Use [hypothetical tax operands](tax-planning-assumptions.json) and the [worked numerical example](tax-worked-example.json). Canonical editable assumptions are duna/finance/tax-planning-assumptions.json. Preserve original pretax cash/result comparisons; separately compute positive taxable base, illustrative expense, payable, remittance lag, after-tax result and cash reserved for unpaid liabilities. Never count reserve twice as expense/payment or fund unrestricted tax from restricted grants. Distinguish merchant consumer taxes/refunds from DUNA fee-tax liabilities. Actual jurisdiction, exemption, treatment, deductions, payroll and rates require qualified adoption.

## Limits

- Use only the capabilities the kit allows: rt.packet.prepare
