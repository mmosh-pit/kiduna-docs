# Accessible travel and complementary paratransit

## Steps

Trigger: a scoped request for accessible travel and complementary paratransit. Nontrigger: unrelated service, missing consent, or request to override authority.

Inputs: rider-stated mobility needs and consent; agency eligibility/service entitlement when applicable; wheelchair/lift/securement compatibility record; trained operator and assistance protocol; service area/hours and accessible fallback. Resolve exact accepted revisions; stop for missing data that changes safety or obligation.

1. Ask what assistance is needed in the rider’s own terms. Offer phone or accessible text intake, interpretation and a support person without requiring unnecessary medical disclosures.
2. For agency complementary paratransit, obtain the agency’s eligibility and service rules; the Guide does not adjudicate disability eligibility or impose trip-purpose priorities.
3. A trained person verifies actual lift/ramp limits, wheelchair dimensions/combined loading, securement positions, boarding clearance and operator training for the assigned vehicle.
4. Schedule assistance dwell and an accessible backup. Reject a cheaper vehicle that lacks a required capability; do not charge a disability surcharge in the proposed pricing policy.
5. The driver offers requested assistance within training and consent, checks securement physically and reports failures before moving. The software never certifies restraint safety.
6. Review missed, excessively late and inaccessible trips with an accessibility reviewer; provide a complaint route independent of the operator and preserve appeal evidence.

Output: one typed service disposition, receipt references, evidence limitations and named next owner.

Acceptance: Required accessible equipment fits approved rider requirements; Securement observation is attributed to a trained operator; No inaccessible substitution or disability-based surcharge; Agency service obligation remains with accountable authority.

Worked execution: One wheelchair position is required and van-1 has one certified position. A second wheelchair booking would need two positions and fails before reservation. On lift failure the first rider receives a proposed accessible backup; a sedan is not an equivalent substitute.

Failure/recovery: Lift fails at pickup: stop boarding, inform dispatch and rider in preferred channel, seek accessible backup under new acceptance, preserve incident and refund terms; emergency services remain a human decision.

Permissions: this Skill teaches a method and grants none. Use only its prepared effect catalog under current grants and exact confirmation. Physical decisions remain with qualified people. Imported code stays quarantined until independent approval. Teach → Refine → Test → Save; preserve immutable published versions and accepted commitments.

## Purpose

- Accessible travel and complementary paratransit

## When to use

- Accessible travel and complementary paratransit
- Not for: unrelated mode
- Not for: authority bypass

## Quality checks

- tests/test_reference.py
- tests/validate_schemas.py
- Reviewed by: Transport reviewer

## Tools needed

- mp.tool.accessibility.match.reserve
- mp.tool.accessibility.assistance.record

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: mp.tool.accessibility.match.reserve, mp.tool.accessibility.assistance.record
- Not for: unrelated mode
- Not for: authority bypass
