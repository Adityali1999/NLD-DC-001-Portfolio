# M13 calculation-to-model consistency matrix (DRAFT)

| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

Generated 2026-11-30 00:22 by M13 model qa. Model values read from the model and the latest IFC.

| Component | Calc | Calculation value | Model value | Status | Note |
|---|---|---|---|---|---|
| Warehouse column | HC02 | 600 x 600, 12H25, H10 @ 300 | 600 x 600, 4 x 4 faces H25 (12 bars), H10 @ 300 | MATCH | |
| Roof beam | HC01/HC05 | 400 x 1000; 4H20 B, 2H20 T, H10 @ 300, end links | 400 x 1000; 4H20 B, 2H20 T, H10 @ 300 | MATCH | |
| Pocket footing | HC03 / T06 | 3.5 x 3.5 x 1.5; H16 @ 200 B, H12 @ 200 T; hoops 4 + 3 H16 | 3500 x 3500 x 1500; H16 @ 200 B, H12 @ 200 T; hoops 4 + 3 H16 | MATCH | Top mat cut at pockets (M11) |
| Pocket footing level | T06 | top 0.35 m below FFL; underside 23.45 m AOD | top at FFL; underside 23.80 m AOD | MISMATCH (documented, M11-L1) | Revit drags attached footings with columns; correction route needs Aditya's decision |
| Joint footing grid 5 | HC16 | 4.5 x 3.5 x 1.5, H12 links through central wall | 4500 x 3500 x 1500, JL3 links | MATCH | F5 step under pits 4/5 (M11-C1) not modelled |
| Office slab | HC04 / M11-P2 | 250 mm, H10 @ 250 both faces | 250 mm, H10 @ 250 | MATCH | Plate check 0.96 (A) / 0.71 (B) |
| Office columns | HC08 | 400 x 400, 4H16, H8 @ 300 | 400 x 400, 4H16, H8 @ 300 | MATCH | |
| Office beams | HC08 | 300 x 600; 2H20 B, 3H20 T | 300 x 600; 2H20 B, 3H20 T | MATCH | Continuous top lines, laps (D1p) |
| Gatehouse roof concrete | HC09 / DBR §7 | C40/50 (XC4) | floor type 'DC RC Slab 200 GH C40/50' (M11, IFC 155606) | MATCH (fixed M11) | was labelled C32/40 |
| Canopy beam | HC07 | UB 305 x 165 x 40 | placeholder solid 303 x 165 (flange t 10.2, web 6.0) | MATCH | Placeholder solid |
| Canopy base plate | HC19 | 450 x 450 x 25, 4 M20 8.8 | plate 450 x 25, grout 30 | MATCH (plate) | Bolts not modelled |
| Purlins | M10-B2 | Metsec 302 Z 23 sleeved @ 1.8 m (0.9 m in F/G) | placeholder relabelled 'Metsec 302 Z 23 sleeved' (model update), still 200 deep @ 1.8 m | MISMATCH (depth only, LOD 300 placeholder) | label matches; depth kept (geometry interfaces) |
| Side rails | M11-B2R | 302 Z 20 long walls, 302 Z 23 gables @ 1.8 m (1.2 m corners) | placeholders relabelled 302 Z 20 / 302 Z 23 (model update), still 200 deep @ 1.8 m | MISMATCH (depth only, LOD 300 placeholder) | as purlins |
| FFL | T04/T19 | 25.30 m AOD | 25.30 m AOD | MATCH | |
| Site origin | M11-P3 | E 504 700, N 287 980; lat 52.4797, lon -0.4598 | E 504700, N 287980; 52.4797, -0.4598 | MATCH | IfcMapConversion EPSG:27700 |
| HGV apron pavement | T20 | HD 250 at -1.20 | CV-APRON40B HD 250, top -1.20 | MATCH | starts at wall face (M11) |
| Road/apron corner | M11-T17c | 8 m kerb radius / taper | CV-ACCESS-NE-TAPER 8 x 8 m | MATCH (conservative square) | |
| Attenuation pond | T21 C + M11-P1 B | floor 23.00, TWL 23.40, bank 23.70; liner 22.20 under 0.8 m ballast | EN-POND-MEMBRANE at 22.20, EN-POND-BALLAST 22.20-23.00, water 23.40, banks 23.70 (model update, D1v) | MATCH | LOD 300 placeholder solid placeholders |
| Pedestrian routes | M12 highways review | drivers' walkway apron to gatehouse; 2 m footway from the A605 not crossing the HGV road | CV-WALK-DRV1/2, CV-FOOT-ACC, CV-FOOT-RD (model update, D1w; 4 LD 150 slabs in IFC 002041) | MATCH | barriers and crossing markings not modelled |
| Car park accessible / EV / cycle | M12 highways review | 3 accessible bays, EV-ready bays + charger, cycle shelter | EN-BAYS-ACC3 (3 bays), EN-EV-BAYS (9), EN-EV-CHARGER, EN-CYCLE-SHELTER (model update, D1v) | MATCH | markings and placeholders only; local parking standard not confirmed (X13) |
| Dock leveller pits 4/5 | M11-C1 | bases clear of F5; F5 stepped | DK-PIT4/5-BASE2 trimmed; step not modelled | PARTIAL | |
| Column embedment | HC03 | 1.2 m in pocket + 50 grout | CE- placeholder solid stubs 1.2 m | MATCH (placeholder) | Revit columns start at FFL |

Summary: MATCH 18, MISMATCH 3, PARTIAL 1 of 22 rows.
