# M10-A6 Reopened serviceability review: groundwater 23.5, settlement and differential movement (DRAFT)

| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Date | 29 November 2026 |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

Calculation: M10 A6 serviceability calc (runs T06 and T06 Part 2 in memory; their files unchanged), results M10 A6 serviceability results.
Review instruction (2026-11-29): retain 23.5 m AOD as an adverse groundwater scenario; reassess settlement serviceability; do not redesign until the governing criteria are justified.

## 1. Groundwater 23.5 m AOD (retained as an adverse scenario)
Mechanisms that could produce it despite the low river level at the site reach (about 21.2 m AOD, 1% AEP): a winter recharge mound in the terrace gravel sitting on low-permeability clay; perched water in made ground or above clay lenses; local ponding where the alluvial clay cap (OUNDLE 10) impedes drainage. None is measured; none can be excluded without standpipe monitoring over a winter.

| Element | Level (m AOD) | At 23.0 (T06 Part 2) | At 23.5 (this review) | Consequence |
|---|---|---|---|---|
| Pocket footing formation | 23.45 | 0.45 m above | **0.05 m below** | Excavations reach water: sump pumping in gravel; formation protection (blinding the same day) |
| Dock wall base / key | 23.40 / 22.90 | key 0.10 m below | base 0.10, key 0.60 m below | Sliding C2 0.55 → **0.62 (OK)**; water behind the wall needs a drainage layer and weep outlets (HC13) |
| Bearing (all pads) | – | 0.54 | **0.59 (OK)** | – |
| Pond base (option C) | 23.00 | at base | **0.5 m above base** | Unlined: all storage lost (917 m³, 127%). Lined: liner uplift **fails** without ballast |
| Access road formation near the A605 | 21.6–22.7 | below | below | Subgrade drainage (already noted in T06 Part 2) |

### Pond: options (significant change: for decision, not applied)

| Option | What it means | Difference | Consequences | Safe? |
|---|---|---|---|---|
| A: underdrain | Drainage layer and perforated pipe under the liner to the outfall chamber, invert ≤ 22.9, non-return valve | Keeps the base at 23.00 | Needs the 300 m gravity outfall (T21) below 22.9 (river about 19.3: feasible). The flap valve may close in a river flood, so relief fails exactly when the river is high | Yes, with maintenance |
| B: ballast | 0.6 to 0.77 m soil over the liner (liner at 22.2 to 22.4) | Deeper excavation | Excavation below groundwater, dewatering; larger earthworks | Yes |
| C: sealed tank | Anchored geocellular tank instead of the pond | Different system | Higher cost; loses the SuDS amenity and treatment of an open pond | Yes |
| **D: monitor first (recommended)** | Keep option C (base 23.00) as the design; add winter standpipe monitoring to the GI; choose A or B if monitoring exceeds 23.0 | No change now | Follows the review instruction (no redesign until justified); the risk stays stated | Yes, as a preliminary design |

## 2. Settlement serviceability (combined adverse: clay top 22.45, m_v x 1.5, c_u 35, φ' 30, groundwater 23.5)

| Location | Settlement (mm) |
|---|---|
| Joint pad interior (governs) | **53.4** |
| Warehouse centre / neighbour of joint | 48.2 / 47.9 |
| Office north / interior / corner | 42.1 / 42.2 / 16.6 |
| Floor slab centre / mid gable | 40.4 / 23.8 |
| Corner pad | 26.5 |

### Criteria (justification)

| Criterion | Value | Source / reason |
|---|---|---|
| Total settlement, open pad foundations | about 50 mm | EN 1997-1:2004 Annex H (informative), as used in T06. The 2024 edition is held but DRM-protected and was not re-read **[CHECK]** |
| Relative rotation, frames | 1/500 | Same; precast simply-supported beams are tolerant (pinned on pads) |
| Brittle finishes (office partitions) | 1/500 **[ASSUMED]** | Visible damage commonly from about 1/300; 1/500 keeps margin for plasterboard |
| Across a movement joint | Joint vertical capacity, not rotation | No structural continuity across the joint |

### Compatibility assessment

| Item | Movement (combined adverse) | Assessment |
|---|---|---|
| Warehouse frame | 13.4 mm over 10 m = 1/746 | **OK** (1/500) |
| Joint pad vs neighbour | 1/1808 | OK |
| Total settlement | 53.4 mm max (joint pad) vs about 50 | **Exceeds by 3.4 mm, only with all five adverse values together**; base case 34 mm. Uniform part of the settlement is harmless to the frame; the criterion protects services and levels |
| Office / warehouse movement joint | 9.7 mm between pads 2.5 m apart (1/257) | **Acceptable only if the joint detail allows at least ±15 mm vertical slip [ASSUMED requirement]**: link corridor (not modelled), roof and wall flashings, floor cover plate |
| Office internal (frame + partitions) | 25.6 mm over 14.1 m = 1/552 | **OK but small margin** (1/500): partition head details with ±15 mm deflection heads, movement joints in screeds |
| Cladding (sandwich panels on rails) | 1/746 between columns | OK against typical supplier tolerance **[TBC supplier]** |
| Drainage connections at the building line | 30 to 53 mm building settlement vs external drains | **Needs flexible joints or rocker pipes at every building exit** (pads settle; external drains do not) |
| Dock levellers and dock wall | Floor slab near line F about 24–30 mm vs dock wall (lightly loaded) | **Pit cast with the dock wall; slab-to-pit joint with a sliding dowel or cover plate**; leveller lip tolerance by supplier |
| Floor slab (racking) | 16.6 mm over 34.5 m = 1/2074 long-wave | OK for long-wave tilt; floor flatness classes by TR34 (not held) |

**Conclusion:** no foundation redesign is justified. The combined-adverse case exceeds the total-settlement guide by 3.4 mm at one pad, with all five parameters adverse at once. The movements require **detailing measures** (joint slip capacity, flexible drain connections, partition heads, dock pit joint), recorded in the DBR. Clay compressibility must be measured (oedometer tests) before final design.

## 3. Ground model scenarios (preliminary model kept: gravel over Upper Lias Clay)

| Scenario | Evidence | Effect on the foundations | Resolvable without GI? |
|---|---|---|---|
| Gravel over Upper Lias Clay (adopted) | 3 nearest logs | As T06 / this review | No: thickness and strength need boreholes |
| Gravel over Stamford Member sandstone/siltstone | BGS map | Stiffer, stronger: settlement lower (m_v about x0.5 or less **[ASSUMED]**), bearing better: **the adopted model is the cautious one** | No |
| Local quarry infill under part of the footprint | Gravel pit about 0.3–0.5 km S (OS 1888–1915); adjoining land partly quarried | Loose, variable infill: pads unsuitable where present (excavate and replace, or vibro / piles); ground gas source | **No**: needs trial pits, historical maps at a finer date range and gas monitoring |
| Alluvial clay cap at the north | OUNDLE 10 | Soft pockets under the apron north edge and the pond: remove and replace | Partly (LiDAR shows the level change; extent needs trial pits) |

## 4. Drainage (preliminary assumptions retained)

| Item | Status |
|---|---|
| Receiving system | River Nene floodplain to the north by a gravity pipe about 300 m long with a flap valve (T21). **Landowner consent, EA permit (and Anglian Water if a sewer route is used) TBC** |
| Discharge justification | 5 l/s = QBAR raised to the common blockage minimum (T21) **[CHECK LLFA]**; infiltration rejected (SPZ 3, local tests show little or no infiltration) |
| Climate change | 1% AEP +25% central, **+40% upper end** (EA, Nene): storage about 840 m³ at +40% (T21) |
| Freeboard | 0.3 m (pond) |
| Exceedance | **Not yet defined: gap.** Overland flow routes for events above 1% AEP + CC must be shown away from buildings (apron falls to the north edge, levels from T19) |

## 5. Highways (correction to the T16 addendum wording)
The DfT count point 37397 (2.7 km NNE) gives **link AADF on the A605, not junction turning flows**. Turning movements at the proposed access are **not measured**; development flows are assumed. **No junction capacity has been verified** (no Junctions/PICADY model).
