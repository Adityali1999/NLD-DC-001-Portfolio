# M11 / T17c swept-path study, HGV access and dock D8 (DRAFT)

| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Date | 29 November 2026 |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

Portfolio project NLD-DC-001. **DRAFT - NOT FOR CONSTRUCTION. Self-check; Education licence (non-commercial).**

## Status note (13 December 2026)

![Vehicle Tracking runs 1 and 2 on the base drawing](../assets/images/T17c_vehicle_tracking_runs.png)

*Screen capture of the Civil 3D base drawing: inbound run 1 from the access road and forward run 2 along the north strip, with the FTA 2016 design articulated vehicle (16.48 m). The 8 m kerb radius at the road/apron corner is shown.*

| Item | Status |
|---|---|
| HGV access from the access road to the apron (runs 1 and 2) | Done in Vehicle Tracking; corner finding T17c-1 fixed with an 8 m kerb radius |
| Reverse docking, all 8 docks | **Not verified in Vehicle Tracking.** Checked with a project kinematic model (T23): 8 of 8 docks feasible with both neighbours occupied, smallest clearance 1.38 m; docks D6 to D8 need a blind-side reverse |
| Outbound runs, other docks, fire appliance route | Not run in Vehicle Tracking |

Until the reverse runs are done in Vehicle Tracking (Park Vehicle or AutoDrive), the 40 m apron depth rests on the T23 self-check only.

Software: Autodesk Civil 3D 2027 with Vehicle Tracking 2027 (Education).
- **Base:** `T17b_Vehicle_Tracking_Base.dxf`, regenerated 29/11/2026 from config D1t. Layer VT-PATH holds the design paths; the D8 trailer is on its own layer and frozen for the test.
- **Vehicle:** FTA 2016 Design Articulated Vehicle (British library): 16.48 m long, 2.55 m wide, 6.6 m kerb-to-kerb turning radius, 3.0 s lock-to-lock.
- **Settings:** 1 drawing unit = 1 m; UK left-hand driving.
- **Mode:** Follow (vehicle follows a polyline). Where the default design speed could not track the line, Vehicle Tracking's "fastest speed at which the line can be followed" was accepted (low yard speed).

| Run | Path | Result |
|---|---|---|
| 1 Inbound | A605 access road (left lane, y 64.5) → apron → staging (70, 86) | **Completed.** Envelope stays within the 10 m road and the apron. **Finding T17c-1: the inner envelope touches the square corner where the access road meets the apron (x 80, y 72)**, with about zero clearance. That corner needs a kerb radius or taper (about 6–10 m [TBC by re-run]) |
| 2 Forward along the north strip | (70, 86) → (62, 88.5) → (42, 88), heading west past D8 | **Completed.** Clears the parked trailers on D5–D7 (which end at y 73.8) by about 12 m. The automatic start pose puts the trailer east of the apron edge: an artefact of starting this run separately. In the real sequence the vehicle arrives from run 1 heading NNW |
| 3 Reverse into D8 | (42, 88) → swing south-east → x 57 down to the dock face | **Not achieved.** Follow in reverse could not plan the articulated reverse. Attempt 1 (about 5 m radius) needed 183% of the steering capability; attempt 2 (about 11 m radius) left an unresolved link to the D8 target. Both were undone. A dock reverse needs Park Vehicle or interactive AutoDrive (not done) |
| 4 Outbound | D8 → access road (right lane, y 69.5) | Not run (depends on 3) |

**Status:** swept paths for HGV *access* to the apron are done (two runs, one corner finding). **Docking at D8 is not verified.**

**Not done:**
- reverse docking;
- outbound run;
- re-run with a corner radius at (80, 72);
- other docks;
- fire appliance on the fire route (the London Fire Brigade library is available);
Drawing saved by Aditya at 14:10:30 as T17b Vehicle Tracking Base (535 KB), containing runs 1 and 2 and the M11 paths.

## T17c-1 resolved (14:22)
- **Drawing:** an 8 m kerb radius was added on VT-PAVED at the road/apron inner corner, centred at (88, 80) and running from (80, 80) to (88, 72). The DWG was saved at about 14:22 and the radius was added to the DXF generator.
- **Clearance:** the run-1 envelope passes through the old square corner at about 45°. The nearest kerb point is the arc midpoint (82.3, 74.3), **about 3.3 m** from the envelope; the old corner gave about 0 m.
- **No re-run:** the envelope depends only on the path and the vehicle, which are unchanged, so a re-run would give an identical envelope.
- **Model:** taper pavement CV-ACCESS-NE-TAPER (8 x 8 m, HD 250, same fall as CV-ACCESS2: −1.52 at x 88 to −1.20 at x 80). model issue 29/11/2026 issued: 1 created, 0 failed, 0/0 warnings; in-model clash check 0 genuine / 0 unclassified. Model saved 14:21:22. The square taper is conservative (more paving than the fillet).

