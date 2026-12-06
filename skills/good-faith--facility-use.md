---
name: good-faith-facility-use
description: a host receives a room/maintenance request; prepare bounded proposed work using reviewed templates.
version: 1.0.0
---
# Facility Use

Trigger: a host receives a room/maintenance request. Nontrigger: unrequested contact, automatic enrollment, unknown executable behavior or professional certification.
Inputs: Venue ID, exact purpose/use, host rights, qualified review route.
Outputs: the complete facility-use body and exact domain failure/handoff shown below, with no inferred authority.

Procedure: Check permitted use, access/capacity, ritual restrictions, insurance and actual availability. Inspect with human host; distinguish calendar reservation from safe occupancy. Record setup, food/ritual conditions, custody, cleanup and cancellation. For defect hold use and route qualified trade review. Prepare exact agreement and booking intent separately.

Preconditions: current principal/representation, exact catalog pins, purpose-limited evidence and actual resource/qualification review for affected operations. Missing production grants still permits public explanation/local authoring.
Allowed capabilities: resources.reserve, calendar.prepare. Each is a typed offline capability with production binding absent; the method grants no access.
Reviewer: activity-specific qualified independent role in work/activities.json. Return material exceptions with owner and acceptance criterion.

## Purpose
Produce the concrete facility-use result below while preserving Good Faith autonomy, actual scope and professional boundaries.

## When to use
Use the trigger and nontrigger above. This case is synthetic; it does not appoint operators or activate services.

## Inputs
The complete input and resulting artifacts are in [worked-case.json](worked-case.json).

```json
{
  "venue": "synthetic:gf:hall-A",
  "revision": 3,
  "capacity": 20,
  "attendees": 16,
  "slot": "2026-12-01T10:00:00-05:00",
  "use": "interfaith cleanup orientation, no worship",
  "conditions": [
    "no food in prayer room",
    "host handles sacred items"
  ],
  "accessible_entry": true,
  "host_release": {
    "venue": "synthetic:gf:hall-A",
    "revision": 3,
    "inspected": true
  },
  "existing_slot_booking": null
}
```

## Steps
1. Validate venue/revision and exact use against the actual host release and insurance/local-use review.
2. Check 16 attendees ≤ 20 capacity and accessible entrance; preserve sacred-item/food restrictions.
3. Check authoritative slot availability and prepare one exact use agreement with setup/cleanup/cancellation.
4. Human host releases actual room; draft reservation never proves occupancy or building safety.

## Output
```json
{
  "kind": "facility-use",
  "venue": "synthetic:gf:hall-A",
  "revision": 3,
  "capacity_margin": 4,
  "use": "interfaith cleanup orientation, no worship",
  "conditions": [
    "no food in prayer room",
    "host handles sacred items"
  ],
  "reservation_state": "proposed",
  "occupancy_proven": false
}
```

## Human review and return handoff
Facility host approves exact agreement, qualified local route handles defects, organizer checks access and attendee plan.

## Failure, correction and recovered result
Failure input: another group holds the same slot.
Expected hold: conflict; no double reservation.
Correction: host confirms 11:00 slot with new exact inspection/use binding.
Recovered output: "new proposed 11:00 reservation, old booking preserved".

## Quality checks
Match the exact input/output body and digest, mandatory domain lines, scope/revision and required qualification. Do not confuse local artifact construction with actual delivery, adoption or settlement. Tests: `test_repaired.test_method_facility_use` validates the computed outputs and failure/correction. Language quality/model evaluation remains not run.

## Tools needed

- resources.reserve
- calendar.prepare

## Limits

- Use only the capabilities the kit names for this skill: resources.reserve, calendar.prepare
