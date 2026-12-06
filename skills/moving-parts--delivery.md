# Consolidated last-mile delivery

## Steps

Trigger: a scoped request for consolidated last-mile delivery. Nontrigger: unrelated service, missing consent, or request to override authority.

Inputs: package IDs, dimensions, weight and handling class; shipper declaration and permitted goods; consented recipient handoff window; vehicle segregated cargo capacity; custody and failed-delivery terms. Resolve exact accepted revisions; stop for missing data that changes safety or obligation.

1. Check permitted goods, safe packaging and recipient authority. Exclude dangerous goods and temperature-sensitive medicines without specialized validated chain.
2. Measure aggregate weight/volume against remaining cargo capacity after passenger/accessibility equipment and axle limits. Never place unsecured cargo in passenger egress.
3. Pool stops only when every recipient window and maximum dwell is feasible; passenger trips cannot be degraded without applicable consent.
4. Scan or manually double-check each unique package ID into carrier custody and obtain attributed handoff acceptance; duplicate IDs are rejected.
5. At destination use the agreed signature/secure-location protocol without exposing addresses publicly. A photo of a door is not proof of recipient identity.
6. Record delivered, refused, damaged, missing and returned quantities. Reconcile custody before invoicing; no delivery charge for unsupported completion.

Output: one typed service disposition, receipt references, evidence limitations and named next owner.

Acceptance: Every package appears once in the manifest; Weight and volume remain within trusted capacity; Complete custody chain or explicit exception; No unauthorized passenger/cargo mixing.

Worked execution: Packages P1=6 kg/0.03 m³ and P2=4 kg/0.02 m³ fit a 20 kg/0.10 m³ compartment. Adding P1 again fails uniqueness. P2 refused at the door remains in courier custody and needs a return authorization; it cannot be billed as delivered.

Failure/recovery: Unattended handoff prohibited by terms: keep custody, contact through the consented channel, request a new window or authorized return, and preserve sealed contents.

Permissions: this Skill teaches a method and grants none. Use only its prepared effect catalog under current grants and exact confirmation. Physical decisions remain with qualified people. Imported code stays quarantined until independent approval. Teach → Refine → Test → Save; preserve immutable published versions and accepted commitments.

## Purpose

- Consolidated last-mile delivery

## When to use

- Consolidated last-mile delivery
- Not for: unrelated mode
- Not for: authority bypass

## Quality checks

- tests/test_reference.py
- tests/validate_schemas.py
- Reviewed by: Transport reviewer

## Tools needed

- mp.tool.delivery.manifest.commit
- mp.tool.delivery.custody.record

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: mp.tool.delivery.manifest.commit, mp.tool.delivery.custody.record
- Not for: unrelated mode
- Not for: authority bypass
