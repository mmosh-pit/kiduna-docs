# Care assistance, donations and provider economics

## Steps

Version 1.0.1; proposed reviewed-method candidate, not authority. Trigger: a consenting participant requests this bounded service. Do not trigger from scraped need, a medical prediction or an unsolicited marketing inference.

Owner: Treasury steward. Independent reviewer: Independent finance reviewer. Inputs and outputs: input.schema.json and result.schema.json; complete synthetic values in input.json/result.json.

1. Verify real donor/award terms, recipient legal capacity, banking custody and purpose restrictions. Donated or promised funds are not automatically tax-deductible or available cash. No KI sale finances human services.
2. Assistance panel applies adopted fair criteria and conflicts controls to exact eligible case, quote/invoice and remaining need; navigator sees minimum financial data. Do not condition emergency referral on approval.
3. Bind clinic invoice, assistance limit, guardian share, cancellation/refund and direct-provider payment terms. Duplicate aliases of one invoice remain one canonical liability.
4. Reserve spendable eligible cash excluding other restrictions and commitments, and require current independent signer permissions. Paid contributor offers use explicit USDC; provider invoices remain their accepted currency.
5. Resolve independent upstream liability review and owner acceptance as specified below, then pay only verified eligible liability under exact confirmation through unbound adapter when activated; unknown outcomes retain obligation/fund reservations until authenticated reconciliation.
6. Reconcile award ledger, payment receipt, unused assistance and refunds against original capture; publish aggregate access/finance results without beneficiary identity. Surplus stays for adopted public benefit and reserves, never investor distributions.

Acceptance: award/cash/restriction and independent eligibility evidence; one invoice liability and no overspend; guardian/clinic split and receipt reconciled.

Failure and recovery: Funds are all restricted for food while case needs veterinary care: deny the reservation, seek a separately authorized eligible fund; do not relabel the invoice.

Evidence and authority: resolve immutable accepted terms, stored attributed observations and professional appointments. Tool grants and guardian/record consent are separate from this method. Hold unknown outcomes, safety holds and capacity until authenticated recovery. A photo, reservation or payment does not prove care or health.

Teach → Refine → Test → Save: capture the proposed improvement against this exact package hash; preserve imported/manual material; test realistic synthetic success and failure; independent publication review assigns a new version. Runtime cannot invent this procedure or code.

## Exact upstream liability acceptance
Before assistance.settle, the independent finance reviewer uses pp.liability.review to resolve the canonical clinic service-acceptance record pinned by ID, revision and content hash. The record binds the case, canonical invoice, clinic, guardian, person, service commitment, scope, full invoice amount and accepted service-result hash. Navigation completion, an aid reservation, a claimed review ID or a copied clinic receipt alone is insufficient. Both required criteria (exact-clinic-invoice-accepted and eligible-assistance-share) need current attributed observations bound to that same service revision and result; the observer and reviewer are independently appointed and cannot be the submitter or owner.

The appointed owner then uses pp.liability.authorize with that exact canonical review ID. This records accepted-liability in the upstream liability ledger. It is not the final assistance WorkUnit closure and does not itself pay or release funds. The settlement Action re-resolves source, observations, reviewer/owner appointments and accepted-liability record immediately before dispatch, cached return and unknown reconciliation. Missing, borrowed, revoked or stale evidence blocks settlement while preserving reservations. No circular dependency: reserve aid → independently review existing clinic service liability → owner accepts that liability → settle/reconcile aid → independently review aid accounting result → owner closes the assistance WorkUnit. Service acceptance does not claim a cure or authorize clinical treatment.

The executable example in examples/upstream-liability.json binds a $95 clinic invoice, $40 assistance and $55 guardian share. The upstream canonical source and observations are synthetic; no clinical care is verified. Successful offline review/acceptance has no external effect. A changed invoice or service revision requires a newly accepted source and review; never rewrite the old acceptance or retry an unknown payment under an alias.

## Purpose

- Care assistance, donations and provider economics

## Quality checks

- Reviewed by: Independent finance reviewer

## Tools needed

- pp.assistance.reserve
- pp.assistance.settle
- pp.liability.review
- pp.liability.authorize

## Limits

- Use only the capabilities the kit names for this skill: pp.assistance.reserve, pp.assistance.settle, pp.liability.review, pp.liability.authorize
- The kit grants this skill no permissions.
