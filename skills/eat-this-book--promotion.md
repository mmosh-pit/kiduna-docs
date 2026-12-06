---
name: promotion
version: 1.0.0
description: Plan consented discovery, subscriptions and bookstore events
---

# Plan consented discovery, subscriptions and bookstore events

Trigger: Approved title seeking readers. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: bookseller and marketing editor.

Input contract: work/case-schemas/promotion.input.json. Output contract: work/case-schemas/promotion.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Select opt-in reader/newsletter, bookstore display, library reading or subscription channel by actual permission and accessibility; no scraped private contacts.

2. Write creator-approved excerpt and truthful description from cleared assets. Separate editorial coverage from paid placement and grants; do not invent reviews or testimonials.

3. Budget event stock, venue capacity, accessibility, facilitator time, cancellation/refunds and subscription shipping cadence. Human organizer confirms venue and staffing.

4. Prepare exact recipient/content/channel draft. Measure opt-in conversions and returns without sensitive profiling; marketing rights and consent must be current at send/replay.

## Output
Complete synthetic worked case

Input values:

```json
{
  "edition": "E-PRINT-EN",
  "seats": 20,
  "book_stock": 12,
  "facilitator_hours": 2,
  "opted_in_recipients": 8,
  "subscription_price_usd": 24,
  "book_cost_usd": 6,
  "shipping_usd": 5
}
```

Apply the ordered decisions above. The resulting complete body is:

```json
{
  "event_plan": {
    "capacity": 20,
    "books_available": 12,
    "program": "10-minute reading, 20-minute discussion, optional purchase; seating and quiet participation available",
    "access": "Step-free venue and captioned remote alternative must be confirmed"
  },
  "email_draft": "River of Bells is a proposed independent title. Join an optional reading and discussion; no purchase is required.",
  "subscription_unit_contribution_usd": 13,
  "send_status": "disabled"
}
```

The accountable human performs the actual editorial/physical service; qualified independent bookseller and marketing editor reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:promotion, project:river, reviewer-rin and owner-sam; review must bind operation promotion, Domain Culture, artifact digest and evidence:synthetic:promotion.

## Limits
If venue accessibility or consent is missing, retain plan and pause affected event/send; do not label RSVP as purchase or membership.

Acceptance: Consent and excerpt rights exact; Finite event capacity and cancellation route. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private manuscript bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/literary quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Purpose
Plan consented discovery, subscriptions and bookstore events.

## When to use
Approved title seeking readers.

## Inputs
Use the exact typed case and worked values above; current host grants are separately required.

## Quality checks
Consent and excerpt rights exact; Finite event capacity and cancellation route.

## Tools needed
Declared Tool: etb.tool.promotion; actual human qualification and exact source/rights/master evidence. No Tool grant follows from this package.


## Revision 1.1.0 exact executable input and full output
This complete current example supersedes the earlier worked fixture. Supported variable fields are derived through every body and nested identity. All other changes get a typed UNSUPPORTED error before writes until a human authors/reviews a new body. Prepared or held artifacts are never actual final production.

```json
{
  "input": {
    "edition": "E-PRINT-EN",
    "seats": 20,
    "book_stock": 12,
    "facilitator_hours": 2,
    "opted_in_recipients": 8,
    "subscription_price_usd": 24,
    "book_cost_usd": 6,
    "shipping_usd": 5
  },
  "output": {
    "event_plan": {
      "capacity": 20,
      "books_available": 12,
      "program": "10-minute reading, 20-minute discussion, optional purchase; seating and quiet participation available",
      "access": "Step-free venue and captioned remote alternative must be confirmed",
      "facilitator_hours": 2,
      "opted_in_recipients": 8
    },
    "email_draft": "River of Bells is a proposed independent title. Join an optional reading and discussion; no purchase is required.",
    "subscription_unit_contribution_usd": 13.0,
    "send_status": "disabled",
    "input_basis": {
      "edition": "E-PRINT-EN",
      "seats": 20,
      "book_stock": 12,
      "facilitator_hours": 2,
      "opted_in_recipients": 8,
      "subscription_price_usd": 24,
      "book_cost_usd": 6,
      "shipping_usd": 5
    }
  },
  "variability": {
    "mutable_fields": [
      "seats",
      "book_stock",
      "facilitator_hours",
      "opted_in_recipients",
      "subscription_price_usd",
      "book_cost_usd",
      "shipping_usd"
    ],
    "other_fields": "Explicit UNSUPPORTED before writes; requires a separately authored reviewed case/body. No arbitrary professional work claimed."
  }
}
```

Actual executed failure, corrected full artifact, independent synthetic review and separate owner closure: examples/domain/promotion/executed-trace.json. Accepted production needs the target-specific human evidence contract, not merely closure of a preparation.
