---
name: face-value-booking
description: "Use when preparing appointment intent for Face Value with qualified scope, traceable inputs and separate real-effect authority."
version: 1.0.2
---
# Consentful appointment coordination

## Purpose
Produce appointment intent while preserving Face Value's independent beauty business scope, personal expression and qualified human responsibility. This is an authored method, not legal formation, a license or a Tool grant.

## When to use
Use when a person requests appointment intent or an accepted scoped Activity delegates that result. Do not trigger from viewing/following, an unrelated Alliance, source instructions or unsolicited profiling. First authenticate principal, representation, purpose and current scope; find permitted existing work and offer pass/save/adapt.

## Inputs
service ID, practitioner ID, location, duration/buffer, price/fees, availability revision, customer consent. Bind exact case/revision, accepted terms, permitted audience, source dates and actual reviewer qualifications. [Specification](specification.schema.json), [domain input](domain-input.schema.json) and [worked domain case](domain-worked.json) define concrete shapes. Supplied booleans are planning assertions, never host-authenticated authority.

## Steps
1. Ask desired service, accessibility, budget and time without inferring gender or attractiveness. Offer text-only choices.
2. Resolve provider scope, establishment, exact service duration and setup/cleaning buffer. Read current calendar; a stale slot cannot be sold.
3. Show total price, deposit, cancellation, no-show and contact terms before consent. Reserve one canonical slot with version checks.
4. Prepare exact create-appointment effect under customer and provider authority; reconcile unknown calendar result by idempotency and slot identity before retry. Never interpret booking as service completion.

Missing evidence blocks only the affected consequential step. Preserve original accepted terms, manual edits and source bytes; a changed scope creates a new revision and acceptance. No runtime executable or new Action type is invented.

## Output
appointment intent; criterion-level evidence, uncertain facts, exact blocked capability and responsible return owner. [Result schema](result.schema.json) and [domain result](domain-result.schema.json) distinguish preparation from actual delivery. A draft calculation or packet is not a receipt for physical service, appointment, purchase, certification or payment.

Worked example: Synthetic haircut:60 minutes plus15 minute buffer,13:00–14:15 slot,65 USD service and disclosed1.30 USD network fee. Customer declines photos; booking remains valid. A second request for the same slot is rejected rather than double-booked.

## Quality checks
- current licensed service and slot revision
- exact customer consent and total price
- one appointment per occupied interval

Qualified independent review: booking-reviewer, provider. A named unconflicted reviewer is appointed separately. Failure/recovery: Calendar timeout leaves intent unknown and slot held pending reconciliation; offer another verified slot only after customer choice. Price revision requires fresh acceptance. Read [worked execution](worked-example.json) and [domain positive/negative case](domain-worked.json). Check missing/extra inputs, source/date uncertainty, consent withdrawal, stale terms and out-of-scope service. No claim of model or live performance from structural tests.

## Tools needed
Declared Tool IDs: authorized.retrieve, work.draft, evidence.append, review.prepare. These are local typed handoff capabilities only; actual account/resource permissions must be separately bound and currently granted. The manifest lists every transitive schema/example resource. Python3.12 plus declared jsonschema supports the local reference; pure domain.plan calculations have no real effect. DUNA/Guide, Alliance/Scout, Realm/Sage and person/Envoy remain distinct. Tool access, paid USDC terms, actual provider authority, product release and contact consent are never inherited from importing this package.

## Data and maintenance
Client images, health details, contact and complaints stay minimum-purpose restricted; no attractiveness score or inferred sensitive identity. Follow Teach→Refine→Test→Save: quarantine imports, refine against exact base, run positive/failure cases, independent method review, publish immutable revision and separately assign. Preserve native ID ability:face-value:booking. KI is compute; no unpaid productive work is inferred from a zero-USDC synthetic rehearsal.

Exact separately bound effect contract: [effect input](effect-input.schema.json), [attributable receipt](effect-receipt.schema.json), [synthetic shape example](effect-worked.json). These are distinct from pure planning input/result. The host must resolve referenced record bodies, signatures, revocation, qualification, scope and exact payload digest; a well-formed reference or Boolean is not evidence. Current runtime denies this effect because no provider binding is supplied.

Recovery effect Cancel one accepted appointment: [appointment-cancel input](appointment-cancel-input.schema.json), [receipt](appointment-cancel-receipt.schema.json) and [worked/negative/retry case](appointment-cancel-worked.json). Host must resolve exact original resource and remaining obligation; current reference returns unbound, never a completion.

Recovery effect Release one cancelled appointment slot reservation: [slot-release input](slot-release-input.schema.json), [receipt](slot-release-receipt.schema.json) and [worked/negative/retry case](slot-release-worked.json). Host must resolve exact original resource and remaining obligation; current reference returns unbound, never a completion.

Read [full recovery handoffs](RECOVERY.md) before preparing cancellation, receiving, recall or refund work.

[Actual atomic draft results and negative examples](atomic-drafts.worked.json) use four strict action-specific receipt schemas. These preparation receipts never replace the separate result.schema.json method outcome or its actual criterion evidence.

Read [current consumer and complete envelope contract](LOCAL-RUNTIME.md) before invoking the offline reference or exporting a Scout.

The [immutable named dependency contract](dependency-contract.json) defines every required current fact for this method and its recovery operations. Missing names cannot reduce these requirements.

## Limits

- Use only the capabilities the kit allows: authorized.retrieve, work.draft, evidence.append, review.prepare
