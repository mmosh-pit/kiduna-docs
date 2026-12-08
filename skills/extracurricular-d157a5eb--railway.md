---
name: extracurricular-railway
description: Plan model railway and miniature build for the exact permitted Extracurricular Activities case.
---
# Plan model railway and miniature build
## Purpose
Module/interface plan, materials estimate, running-test checklist and storage handoff.
## When to use
Use for plan model railway and miniature build with an authenticated scoped request. Do not infer permission, professional qualifications or live effects.
## Inputs
Synthetic worked input:
```json
{
  "asset_id": "layout-1",
  "use": "model-build",
  "scale": "HO",
  "modules": 3,
  "materials_usd": 75.5
}
```
## Steps
Agree scale, module interfaces, intended exhibit versus play use, learner age needs and transport footprint. Mentor checks compatible low-voltage equipment under manufacturer guidance, small-part handling, stable supports and safe separation from mains equipment. Draft track/interface plan and scenic bill of materials; build and test one interface before replicating. Record running-test observations and repairable defects rather than treating a rendered drawing as a working layout. Miniature ecosystems additionally require actual species/material suitability and husbandry review; prohibit releases and unapproved live-animal handling. Handoff includes storage, maintenance and accessible descriptive interpretation.
## Output
Module/interface plan, materials estimate, running-test checklist and storage handoff.
Human owner: model railway mentor. Actual output body example is in examples/methods/railway.json. All domain-specific input values derive the output; no generic receipt substitutes for delivery.
## Worked example and correction
Three HO modules carry75.50 USD materials; interface2 has a recorded continuity gap. Mentor revises its join specification and supplies a new running-test record; independent reviewer accepts the new module revision. This is not electrical certification.
The accountable operator records actual physical observations. Independent qualified review binds exact body, case, asset, use, method, Domain and revisions; the owner closes separately. No hash proves physical truth.
## Quality checks
Mandatory requirements: interface-drawing, low-voltage-check, small-part-plan, running-test. Test the named test_railway case and alternate valid input in tests/test_reference.py. Missing evidence cannot reduce this checklist. Safe gap reports remain possible under holds; consequential execution remains blocked.
## Tools needed
Capability ea.railway; current host scope, reviewed catalog and actual qualification/evidence are independent prerequisites. Methods grant no tools. Teach → Refine → Test → Save preserves source imports/manual changes; publication is a new reviewed immutable version.

## Miniature ecosystem design variant
For the ecosystem variant, identify the exact enclosure and intended display context. Inventory each proposed species or inert material with provenance and ownership consent. A suitably qualified human reviews environmental suitability, containment, maintenance ownership and unresolved welfare/permit questions before any acquisition or handling. Prefer an inert educational mock-up while suitability is unresolved. Record a bounded design decision, limitations, maintenance schedule and handoff; do not prescribe husbandry, authorize animal handling or release organisms.
Required fields: enclosure ID/dimensions/context, species-or-material inventory and source/ownership, environmental suitability questions, containment, named maintenance owner/schedule, qualified exact design decision. Select variant=ecosystem and current ecosystem_revision. Example and executed correction: examples/methods/railway-ecosystem.json. No live work is conducted.

## Executed recovery contract
See examples/recoveries/railway.json and reference/recovery_cases.py::exercise for actual failed input/state/result, exact correction, revised output and qualified or administrative handoff. Miniature ecosystems use the bounded variant and exact enclosure/material/provenance/ownership/suitability/containment/maintenance/design-decision record. Failed interface2 and revised join are actual output fields, not prose claims. No animal work or release.

## Limits

- Use only the capabilities the kit allows: ea.railway
