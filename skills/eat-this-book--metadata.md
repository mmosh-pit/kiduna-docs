---
name: metadata
version: 1.0.0
description: Prepare edition-specific channel metadata
---

# Prepare edition-specific channel metadata

Trigger: Rights and production-approved edition enters a channel. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: metadata librarian.

Input contract: work/case-schemas/metadata.input.json. Output contract: work/case-schemas/metadata.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Keep work identity separate from edition/format/language/ISBN. Obtain identifier assignment evidence from authorized publisher; never fabricate a valid ISBN or infer rights from it.

2. Compose title/subtitle/contributors/roles/language/subjects/audience/description/price/territory/availability/returns/accessibility fields from reviewed values. Check contributor credit and cover revision.

3. Map retailer, library, school and direct fields explicitly; proposed ONIX/MARC integration remains unbound. School procurement may require content/accessibility approval and purchase order.

4. Validate required fields and send only through an authorized channel operator after exact payload review. Archive receipt and reconcile rejection per edition; source metadata corrections do not overwrite creator-approved text silently.

## Output
Complete synthetic worked case

Input values:

```json
{
  "work": "W-RIVER",
  "edition": "E-PRINT-EN",
  "format": "paperback",
  "language": "en",
  "identifier": "pending-authorized-assignment",
  "title": "River of Bells",
  "creator": "Ada Example",
  "price_usd": 18,
  "channel": "library"
}
```

Apply the ordered decisions above. The resulting complete body is:

```json
{
  "metadata_packet": {
    "title": "River of Bells",
    "contributor": "Ada Example — author",
    "format": "paperback",
    "language": "en",
    "description": "A fictional river story about memory and listening.",
    "price": {
      "amount": 18,
      "currency": "USD"
    },
    "availability": "proposed",
    "identifier_status": "pending-authorized-assignment",
    "channel": "library"
  },
  "blocked_fields": [
    "authorized identifier and supplier record"
  ],
  "dispatch": false
}
```

The accountable human performs the actual editorial/physical service; qualified independent metadata librarian reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:metadata, project:river, reviewer-rin and owner-sam; review must bind operation metadata, Domain Technology, artifact digest and evidence:synthetic:metadata.

## Limits
An ebook identifier supplied for paperback is rejected. Library accessible-format requirements are resolved before procurement, not bypassed by a direct-channel record.

Acceptance: No invented ISBN; Channel-specific requirements and rights checked. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private manuscript bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/literary quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Purpose
Prepare edition-specific channel metadata.

## When to use
Rights and production-approved edition enters a channel.

## Inputs
Use the exact typed case and worked values above; current host grants are separately required.

## Quality checks
No invented ISBN; Channel-specific requirements and rights checked.

## Tools needed
Declared Tool: etb.tool.metadata; actual human qualification and exact source/rights/master evidence. No Tool grant follows from this package.


## Channel-specific procurement
Require exactly the applicable reviewed fields, in addition to common work/edition/identifier/credit/language/rights/price metadata. No free-text channel bypass.

```json
{
  "direct": {
    "required_fields": [
      "seller_of_record",
      "ship_to_consent_ref",
      "shipping_terms",
      "returns_terms",
      "tax_treatment",
      "payment_currency"
    ],
    "example": {
      "seller_of_record": "synthetic-etb",
      "ship_to_consent_ref": "CONSENT-SHIP-1",
      "shipping_terms": "USD7 tracked delivery; actual acceptance required",
      "returns_terms": "30-day proposed return terms; accepted sale snapshot controls",
      "tax_treatment": "Jurisdiction review pending; tax not included in modeled revenue",
      "payment_currency": "USD"
    }
  },
  "retail": {
    "required_fields": [
      "retailer_id",
      "supplier_id",
      "wholesale_discount",
      "returnability",
      "payment_terms",
      "onix_payload_ref"
    ],
    "example": {
      "retailer_id": "SHOP-1",
      "supplier_id": "SUPPLIER-SYNTHETIC",
      "wholesale_discount": "55% proposed; exact accepted order controls",
      "returnability": "Returnable under signed agreement revision1",
      "payment_terms": "Net30 proposed",
      "onix_payload_ref": "ONIX-DRAFT-1"
    }
  },
  "library": {
    "required_fields": [
      "supplier_id",
      "purchase_order",
      "catalog_record",
      "license_model",
      "accessibility_statement"
    ],
    "example": {
      "supplier_id": "SUPPLIER-SYNTHETIC",
      "purchase_order": "PO-LIB-1",
      "catalog_record": "MARC-DRAFT-1",
      "license_model": "physical-copy",
      "accessibility_statement": "print; accessible ebook separately available after review"
    }
  },
  "school": {
    "required_fields": [
      "district_vendor_id",
      "purchase_order",
      "approved_audience",
      "curriculum_review_ref",
      "accessibility_review_ref",
      "delivery_window",
      "invoice_terms"
    ],
    "example": {
      "district_vendor_id": "DISTRICT-VENDOR-SYNTHETIC",
      "purchase_order": "PO-SCHOOL-1",
      "approved_audience": "Teacher-selected general fiction; no student profiling",
      "curriculum_review_ref": "HUMAN-TEACHER-REVIEW-1",
      "accessibility_review_ref": "HUMAN-ACCESS-REVIEW-1",
      "delivery_window": "After accepted purchase order; no promised date",
      "invoice_terms": "USD invoice matched to district PO and received copies"
    }
  }
}
```


## Revision 1.1.0 exact executable input and full output
This complete current example supersedes the earlier worked fixture. Supported variable fields are derived through every body and nested identity. All other changes get a typed UNSUPPORTED error before writes until a human authors/reviews a new body. Prepared or held artifacts are never actual final production.

```json
{
  "input": {
    "work": "W-RIVER",
    "edition": "E-PRINT-EN",
    "format": "paperback",
    "language": "en",
    "identifier": "pending-authorized-assignment",
    "title": "River of Bells",
    "creator": "Ada Example",
    "price_usd": 18,
    "channel": "library",
    "channel_fields": {
      "supplier_id": "SUPPLIER-SYNTHETIC",
      "purchase_order": "PO-LIB-1",
      "catalog_record": "MARC-DRAFT-1",
      "license_model": "physical-copy",
      "accessibility_statement": "print; accessible ebook separately available after review"
    }
  },
  "output": {
    "metadata_packet": {
      "title": "River of Bells",
      "contributor": "Ada Example — author",
      "format": "paperback",
      "language": "en",
      "description": "Proposed River of Bells by Ada Example; descriptive copy requires separate creator review.",
      "price": {
        "amount": 18,
        "currency": "USD"
      },
      "availability": "proposed",
      "identifier_status": "pending-authorized-assignment",
      "channel": "library",
      "work": "W-RIVER",
      "edition": "E-PRINT-EN",
      "identifier": "pending-authorized-assignment",
      "channel_fields": {
        "supplier_id": "SUPPLIER-SYNTHETIC",
        "purchase_order": "PO-LIB-1",
        "catalog_record": "MARC-DRAFT-1",
        "license_model": "physical-copy",
        "accessibility_statement": "print; accessible ebook separately available after review"
      }
    },
    "blocked_fields": [
      "Authorized identifier assignment and exact channel payload review"
    ],
    "dispatch": false,
    "input_basis": {
      "work": "W-RIVER",
      "edition": "E-PRINT-EN",
      "format": "paperback",
      "language": "en",
      "identifier": "pending-authorized-assignment",
      "title": "River of Bells",
      "creator": "Ada Example",
      "price_usd": 18,
      "channel": "library",
      "channel_fields": {
        "supplier_id": "SUPPLIER-SYNTHETIC",
        "purchase_order": "PO-LIB-1",
        "catalog_record": "MARC-DRAFT-1",
        "license_model": "physical-copy",
        "accessibility_statement": "print; accessible ebook separately available after review"
      }
    }
  },
  "variability": {
    "mutable_fields": [
      "work",
      "edition",
      "format",
      "language",
      "identifier",
      "title",
      "creator",
      "price_usd",
      "channel",
      "channel_fields"
    ],
    "other_fields": "Explicit UNSUPPORTED before writes; requires a separately authored reviewed case/body. No arbitrary professional work claimed."
  }
}
```

Actual executed failure, corrected full artifact, independent synthetic review and separate owner closure: examples/domain/metadata/executed-trace.json. Accepted production needs the target-specific human evidence contract, not merely closure of a preparation.
