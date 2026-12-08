# M12 Highways, parking and circulation review (DRAFT)

| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Date | 29 November 2026 |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

Portfolio project NLD-DC-001. **DRAFT. Self-check against the model and earlier studies; local standards are flagged [CHECK] where not held.**

Inputs:
- **Layout and levels:** T16 site layout (junction L1), T17/T17b Vehicle Tracking base, M11 T17c swept paths, T20 pavements, T14 fire route.
- **Car park:** config.PAVEMENTS and the car park markings in the model (bays counted below).

## 1. Access and junction

| Item | Status | Evidence | Gap |
|---|---|---|---|
| Single access from the A605 opposite the yard (L1), about 50 m road into the apron, 10 m wide, 1 in 25 | Modelled (CV-ACCESS2) | T16, T19 | Junction form (priority/ghost island), visibility splays and the stopping sight distance are not designed. **Junction capacity is not claimed**: AADF 21 839 is a link flow, and turning flows are unmeasured (T16) |
| Road level 22.2–22.6 m AOD vs design flood 22.0 | Recorded | T16, T04 | Safe access in the FRA [CHECK] |
| Road/apron inner corner (x 80, y 72) | **Resolved:** 8 m kerb radius / taper (about 3.3 m clearance), CV-ACCESS-NE-TAPER | M11-T17c | – |

## 2. HGV circulation and docking (Vehicle Tracking, FTA 2016 articulated vehicle)

| Manoeuvre | Result |
|---|---|
| A605 access road → apron | Pass (software swept path) after the corner fix |
| Forward along the north strip past the docks | Pass: about 12 m clear of trailers on D5–D7 |
| Reverse onto D8 (D7 occupied) | **Not verified:** Follow cannot plan articulated reversing; needs Park Vehicle or interactive AutoDrive (Aditya at the screen) |
| Outbound and other docks | Not run |
| Apron depth 40 m in front of the dock face | Consistent with common 35–40 m guidance for 16.5 m artics [CHECK operator] |

## 3. Car parking (counted from the model markings)

| Row | Bays | Size |
|---|---|---|
| North (x 31–70), less 5 bays given to accessible spaces (D1v) | 11 | 2.4 x 4.8 m |
| Accessible, nearest the office entrance (D1v, EN-BAYS-ACC3) | **3** | 3.6 x 4.8 m (2.4 m bay plus 1.2 m transfer zones) |
| South (x 31–70) | 16 | 2.4 x 4.8 m |
| East, along the car link | 14 | 2.4 x 4.8 m |
| **Total** | **44** (41 + 3) after D1v | Before D1v: 45 (43 + 2). T16 recorded "40 + 2" |

| Check | Value | Finding |
|---|---|---|
| Provision vs floor area | 5 000 m² GIA (warehouse about 4 400 + office 2 x 300) | 45 spaces is about 1 per 110 m². B8 standards are typically maximum rates around 1 per 150–250 m² for warehousing plus office rates [CHECK North Northamptonshire parking standard]. **Provision is plausible but unconfirmed** |
| Accessible bays | Before D1v 2 of 45 = 4.4%; **now 3 of 44 = 6.8%** | Common employment guidance is about 5% of capacity, with a minimum of 1 per disabled employee plus visitor bays [CHECK]: **probable shortfall of 1 bay** (3 needed at 5%) |
| EV charging (Approved Document S, other buildings: more than 10 spaces) | **D1v: 9 EV-ready bays (EN-EV-BAYS) + 1 charger post modelled** | Was a gap: new non-residential buildings with more than 10 spaces need at least one charge point plus cable routes to 1 in 5 spaces [CHECK current AD S]; that means about 9 cable routes and 1 charger |
| Cycle parking | **D1v: covered shelter, 10 Sheffield stands (EN-CYCLE-SHELTER)** | Number still to check against the local standard [CHECK] |
| HGV parking / drivers' welfare | None separate | Trailers wait on the docks or the north strip; driver welfare at the gatehouse [CHECK operator] |

## 4. Pedestrian and vehicle segregation

| Route | Arrangement | Finding |
|---|---|---|
| Car park → office entrance | Car park south of the building; HGVs confined to the north yard by the building itself | **Good inherent segregation:** no pedestrian route crosses the HGV yard |
| Fire appliance route along the car park aisle (FR 200, T14) | Shared with cars | Acceptable: low speed, hammerhead keep-clear hatched |
| Drivers from the yard to the gatehouse/office | **D1w: CV-WALK-DRV1/2, 1.8 m walkway from the apron east edge (north of the T17c taper) to the gatehouse** | Barriers at the dock fronts and the walkway edge still to detail |
| Footway from the A605 (bus or walk-in staff) | **D1w: CV-FOOT-ACC + CV-FOOT-RD, 2 m footway on the south side of the access road and the east side of the car road** | Routed so it never crosses the HGV road; one dropped-kerb crossing of the car road at the car park (markings not modelled) |

## 5. Pavements and drainage of roads
- **Construction:** T20 sets HD 250 (yard), FR 200 (fire route) and LD 150 (car park, permeable blocks in the north row). It needs a CBR from the GI (M11 GI spec §2).
- **Falls:** the apron falls north to F900 slot drains (T21). The road falls 1 in 25 to the A605. Kerbs and road edge drainage at the junction are not designed.

## 6. Outcome
- **Done:** access route geometry verified by software swept paths (forward), corner defect fixed, parking counted.
- **Not done:** reverse docking verification; junction design; parking/EV/cycle compliance against the local standard and AD S.
- **Recommended:**
 - add 1 accessible bay;
 - add EV cable routes (about 9) and 1 charger;
 - add covered cycle stands;
 - add a marked driver walkway and a footway with a crossing.

These are layout additions and are not modelled yet.
