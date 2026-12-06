---
name: extracurricular-drone
description: Prepare drone activity evidence gaps for the exact permitted Extracurricular Activities case.
---
# Prepare drone activity evidence gaps
## Purpose
Aircraft/site/use-specific evidence matrix, honest gaps and nonflight alternative.
## When to use
Use for prepare drone activity evidence gaps with an authenticated scoped request. Do not infer permission, professional qualifications or live effects.
## Inputs
Synthetic worked input:
```json
{
  "asset_id": "drone-1",
  "use": "recreational-flight",
  "site_id": "field-1",
  "purpose": "personal-enjoyment",
  "participants": 4
}
```
## Steps
Start by classifying actual purpose, aircraft, place/time and responsible pilot with a qualified UAS lead; nonprofit affiliation or absence of pay does not by itself make a flight recreational. Verify current applicable FAA pathway, TRUST/registration and Remote ID where required, current exact airspace authorization if applicable, site permission, privacy, weather and supervised participant plan. Requirements derive from the reviewed category/use checklist, not the submitted evidence keys. Unknown/expired/wrong-site evidence appears as a gap. Pilot alone makes the live decision under actual rules and conditions. This kit never flies, grants airspace permission or certifies a pilot; a grounded simulator lesson is an available alternative.
## Output
Aircraft/site/use-specific evidence matrix, honest gaps and nonflight alternative.
Human owner: qualified UAS activity lead. Actual output body example is in examples/methods/drone.json. All domain-specific input values derive the output; no generic receipt substitutes for delivery.
## Worked example and correction
Drone-1 at field-1 lacks airspace evidence: output blocked with airspace-authorization gap. A record for field-2 cannot satisfy it. A qualified human supplies synthetic field-1/recreational-flight evidence for testing; the packet can become administratively complete but flight_authorized stays false.
The accountable operator records actual physical observations. Independent qualified review binds exact body, case, asset, use, method, Domain and revisions; the owner closes separately. No hash proves physical truth.
## Quality checks
Mandatory requirements: purpose-classification, pilot-qualification, registration-applicability, remote-id-applicability, airspace-authorization, site-permission, weather-decision. Test the named test_drone case and alternate valid input in tests/test_reference.py. Missing evidence cannot reduce this checklist. Safe gap reports remain possible under holds; consequential execution remains blocked.
## Tools needed
Capability ea.drone; current host scope, reviewed catalog and actual qualification/evidence are independent prerequisites. Methods grant no tools. Teach → Refine → Test → Save preserves source imports/manual changes; publication is a new reviewed immutable version.

## Executed recovery contract
See examples/recoveries/drone.json and reference/recovery_cases.py::exercise for actual failed input/state/result, exact correction, revised output and qualified or administrative handoff. Coordination uses exact result/receipt and authorized revision handoff; a human administrative declaration never becomes a physical inspection.

## Limits

- Use only the capabilities the kit allows: ea.drone
