# M10-F1/F2 Verification register and assumptions register (DRAFT)

| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Date | 29 November 2026 |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

Verification levels used here (distinct, never merged):
- **SC: self-check**: the same author rechecks by hand, script or a second method.
- **CX: computational cross-check**: a different program, by the same author (SA01 plane-frame analysis; Autodesk Robot 2026). **Not independent.**
- **IR: independent professional review**: a qualified engineer not involved in the design. **None exists for this project.**

## F1 Verification register

| Item | Result | Level | Evidence | Standards / clauses actually checked (read locally) | Open |
|---|---|---|---|---|---|
| HC01 roof beam | M 408 / −71 kNm, V 149 kN | SC + **CX (Robot, ±0.3%)** | HC01; M10_B8 | EC2:2023 8.1, 8.2 (bending, shear) per HC01; EN 1990 UK NA Table NA.A1.1 (ψ) | Cracked deflection by span/depth only |
| HC02 column (second order) | 0.73 with joint | SC + CX (SA01, SA02) | HC02, SA01, SA02 | EC2:2023 second-order (nominal curvature) per HC02 | IR |
| HC03 / HC16 footings | bearing ≤ 0.85 adverse | SC | HC03, HC16, T06, M10_A6 | EN 1997-1 DA1 (2004 edition principles; 2024 held, DRM) | GI; IR |
| HC04 office slab | H10 @ 250 (min steel) | SC + **CX (Robot strip, +12 to +19%, explained)** | HC04; M10_B8 | EC2:2023 minimum steel (UK NA NA.4.60 per HC04) | Plate model |
| HC05 bearing, HC06 ties | as calcs | SC | HC05, HC06; M10_B4 sketches | EC2:2023 12.7; EN 1993-1-8 values from public sources | EN 1993-1-8 [CHECK] |
| HC07 / HC19 canopy | 0.53 governing (base) | SC | HC07, HC19 | EN 1993-1-8, EN 1992-4 (not held: public formulae) | [CHECK] standards |
| HC08 office frame | SA01 envelope | SC + CX (SA01, SA02 61/64) | HC08, SA01, SA02 | – | IR |
| HC12 ground slab | 0.63 | SC | HC12 | TR34 not held | TR34 |
| HC13 dock wall | sliding 0.62 at GW 23.5 | SC | HC13, M10_A6 | EN 1997-1 EQU / DA1 | GI |
| HC14 / M10-B2 secondary steel | 0.89 purlins; rails ≤ 0.86 | SC against **published catalogues** | M10_B2 | Manufacturer tables (Metsec, Kingspan); EN 1993-1-3 not held | Supplier design |
| HC15 thermal | joint adopted | SC | HC15; ψ0 0.6 confirmed (M10_B7) | EN 1990 UK NA Table NA.A1.1 | – |
| HC17 laps | 12/12 | SC | HC17 | EC2:2023 11.4.2, 11.4.4, 11.5.2, 12.2 + UK NA | – |
| HC18 joint tie | 0.86 | SC | HC18 | EN 1993-1-8 (public formulae) | [CHECK] |
| T13 / T13b cracking | pass; 50% GGBS | SC | T13, T13b | EC2:2023 9.2, Annex D; BS 8500-1 A.8.2 | Heat data |
| T06 + UKPD + M10-A6 foundations | settlement ≤ 53 mm adverse | SC (sensitivity) | T06, UKPD, M10_A6 | EN 1997-1:2004 Annex H criteria (informative) | GI, oedometer |
| Load combinations (all) | factors agree | SC against the NA | M10_B7 | EN 1990 UK NA Tables NA.A1.1, NA.A1.2(A), (B) | – |
| Model geometry / clashes | 0 Revit warnings; **pocket top-mat conflict found** (M10_B5) | SC (Revit audit, script) | model check records; M10_B5 | – | Navisworks clash (M11); fix top mat (M11) |
| Drawings vs calcs | PF notes quote the calcs | SC | calc index §D | – | IR |
| **Independent professional review** | **none** | – | – | – | Whole package |

## F2 Assumptions register

| # | Assumption | Value | Class | Evidence / basis | Replaced by |
|---|---|---|---|---|---|
| A1 | Ground model | Terrace gravel over Upper Lias Clay | INFER | 3 logs within 1.1 km; map says Stamford Member | GI boreholes ≥ 10 m |
| A2 | Clay top | 21.0 m AOD (20.0–22.45) | INFER | OUNDLE 10 at 143 m | GI |
| A3 | c_u at clay top | 50 kPa (35–75) | ASSUME | Typical firm Lias clay | Triaxial tests |
| A4 | Clay m_v | T06 profile (x0.7 to x1.5) | ASSUME | Typical; governs settlement | Oedometer tests |
| A5 | Gravel φ'k | 33° (30–33) | ASSUME | Grading 3–7% fines (1974 lab) | SPT / CPT |
| A6 | Groundwater | 22.5 design; 23.0 recharge; **23.5 adverse retained** | INFER / ASSUME | Strikes 21.5 (1974); 1930s range 1.5 m; no monitoring within 13 km | Winter standpipe monitoring |
| A7 | Sulfate class | AC-2s | ASSUME | Pyritic Lias possible | BRE SD1 testing |
| A8 | Ground gas | Moderate until monitored | INFER | Gravel pit 0.3–0.5 km; 2020 Phase I | Gas monitoring (6 visits / 3 months) |
| A9 | Design rainfall | FEH-type values | ASSUME | FEH licensed (not purchased) | FEH data (approval) |
| A10 | Discharge | 5 l/s to the Nene floodplain | ASSUME | QBAR / blockage minimum | LLFA, EA permit, landowner |
| A11 | Junction flows | AADF 21 381 (link, 2.7 km away) | NEAR | DfT count | Turning counts + Junctions model |
| A12 | Cement heat of hydration | 370 kJ/kg (50% GGBS) | ASSUME | Typical | Supplier data |
| A13 | Secondary steel | Metsec 302Z23 / 342Z23; KS1000 RW 100 | Published catalogue | M10_B2 | Supplier design |
| A14 | Precast connections | Pads, dowels, plates as HC05/HC06 | ASSUME | Calcs + sketches | Precaster design |
| A15 | Movement-joint capacity office/warehouse | ≥ ±15 mm vertical | ASSUME (requirement) | M10_A6 | Joint detail |
| A16 | Finishes tolerance | 1/500 | ASSUME | M10_A6 | Architect / specification |
