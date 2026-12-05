# NLD-DC-001 M11: Engineering Defect Resolution and Multidisciplinary Coordination Report
Written 2026-11-29 06:19, updated 11:21 (Europe/London: Navisworks run, M11-C1 option A, pond B confirmed, Robot model B, IFC georeference). Portfolio project, fictional client, real site east of Oundle. **DRAFT - NOT FOR CONSTRUCTION. Self-checked by the author's workflow only: no independent verification, no professional approval, no ground investigation.**

## 0. Summary

| Package | Done | Not done / limitation |
|---|---|---|
| P1 pond uplift | Options A/B/C compared; **B ballasted liner selected** (0.8 m soil over geomembrane at 22.20; 1.02 at γ 18) | Confirmed 29/11/2026 10:46 (choice delegated by Aditya); chamber flotation TBC |
| P1 pocket footing rebar | Top mat cut clear of the voids in the model; hoops lowered; **0 bars in voids, 0 rebar clashes**; trimming, anchorage, cover, spacing, load path checked | Hoop/link touch points below the EC2 clear-spacing rule (tied, normal practice) |
| P2 forklift impact | FL3 F = 345 kN: column 0.32 bending, 0.54 shear; **footing sliding 1.03 (half passive) / 0.81 (full passive)** | Forklift class assumed; guards recommended |
| P2 canopy uplift LTB | Cross-check of HC07: 0.62 (C1 1.13), 0.69 (C1 1.0) | – |
| P2 office slab plate | Robot plate models A (rigid supports) and B (flexible beams), both mesh-converged; 19% explained; **H10 @ 250 OK: hogging 0.96 (A), sagging 0.71 (B)** | Beams modelled without T-flange (B is the softest bound) |
| P3 terrain / georeferencing | EA LiDAR 5 m DTM in the model (TR-EXIST mesh); lat/lon corrected; **BNG→WGS84 independent check within 1 m; IFC site placement at E 504 700 N 287 980, 25.30 m AOD** | Proposed grading not surfaced; vertical datum (ODN) named in the CRS description only |
| P3 drainage | Pond stage-storage reproduces 760 m³; 1%+40% peak 23.39 (0.31 m freeboard); blocked outlet 24 h 23.59 (no overtopping); half-drain 17.7 h; free outfall in the design river flood; exceedance paths traced | Rainfall depths still assumed (FEH22 needed) |
| P3 drawings / VT | Sketch drawing M11-C01; Vehicle Tracking: 2 forward swept paths run (access OK; corner T17c-1 found and resolved) | Reverse docking at D8 and outbound not verified |
| P4 coordination | Fresh IFC; Revit-API clash checks: 0 unclassified pairs; **1 genuine clash (pits 4/5 vs F5) resolved by option A** (decision Aditya, run 080005); 1 documented limitation (pads at FFL) | Navisworks run (5.1): 2 538 clashes, 0 unclassified; 2 placeholder errors fixed; C2/C3 design notes; F5 step not modelled (L1) |
| P5 scoring | **Engineering 54.2% → 57.9%** (ceiling 62.4%); verification 17.1%; site evidence 20%; independent assurance 0% | – |

## 1. Model runs (evidence)

| Run | Mode | Created | Failed | Warnings | Notes |
|---|---|---|---|---|---|
| run_20261129_041855 | COMMITTED | 517 | 0 | 0 / 0 | D1r: top mats cut, HT2/JL2, terrain mesh, lat/lon; 174 superseded sets deleted; rebar 1 704 sets; BBS 73 395 kg |
| run_20261129_054713 | COMMITTED | 6 | 0 | 0 / 0 | HT3E (loop start on the outer leg) |
| run_20261129_054913 | COMMITTED | 6 | 0 | 0 / 0 | JL3 with 3 mm placing gap → 0 rebar clashes |
| run_20261129_080005 | COMMITTED | 2 | 0 | 0 / 0 | M11-C1 option A: pit 4/5 bases trimmed at F5 (BASE2); 0 genuine, 0 unclassified pairs |
| run_20261129_104939 | COMMITTED | 0 | 0 | 0 / 0 | IFC georeference options: IfcProjectedCRS + IfcMapConversion in IFC 104949 |

Model saved 29/11/2026 10:51:21 (earlier saves 05:50:48, 08:01:40) (`10_LOD400_Models/NLD-DC-001.rvt`, 11.1 MB). IFC `18_Final_Delivery/IFC/NLD-DC-001_DRAFT_20261129_054923.ifc`. Code backups `20_Project_Backups/code_before_M11_20261129`, `code_before_M11b_20261129`.

## 2. P1 critical defects
### 2.1 Pond uplift at the adverse 23.5 m AOD groundwater
File: `07_Civil_Engineering/M11_P1_Pond_Uplift_Mitigation_DRAFT.md`.

| Option | Principle | Main consequence | Verdict |
|---|---|---|---|
| A pressure-relief underdrain | gravel + pipe under the liner to the outfall chamber (22.9) | continuous groundwater discharge about 1.8 l/s in SPZ 3 (consent); blockage gives a sudden liner lift | rejected |
| **B ballasted liner** | **0.8 m compacted site soil over a geomembrane at 22.20; floor 23.00, TWL 23.40, bank 23.70 unchanged** | **about 1 800 m³ more dig and fill (from the T19 surplus); build in summer (formation above July water 21.5)** | **selected (preliminary)** |
| C sealed tank | geocellular tank under the apron | loses the open-pond SuDS and treatment; confined-space maintenance | rejected |

Uplift (EN 1997-1 UPL: 0.9 stabilising, 1.0 destabilising): 12.96 / 12.75 kPa = **1.02 at γ 18**, 1.07 at γ 19. Monitoring alone (previous option D) is superseded: it does not cure a failure; winter standpipes remain as verification. Inlet/outlet chamber flotation at 23.5 **[TBC]**.

### 2.2 Footing top mat through the pocket voids (M10-B5)
File: `05_Structural_Design/Calcs/M11_P1_P4_Pocket_and_Clash_Coordination_DRAFT.md`.
- Bars crossing a pocket now stop 81 mm outside the pocket face (`rebar._cut_top_mat`). The top hoops sit 105–300 mm below the footing top, clear of the mats. Joint links were rebuilt as JL3.
- Trimming: 4 H12 cut (452 mm²) per pocket per direction, so 226 mm² is needed each side. The 4 H16 hoop legs give 804 mm² per side.
- Strength: the top-steel demand is 333 mm² against 1 583 mm² in the uncut bars, so the cut bars are crack-control only and their ends carry no stress.
- Load path: column → grout bed → pocket base, with the pocket-wall couple taken by the hoops. The top mat is not in the load path.
- **Result: 0 bar sets in pocket voids; rebar-to-rebar clashes 144 → 0** (331 806 segment pairs tested; 35 088 intentional contacts).

## 3. P2 structural verification
File: `05_Structural_Design/Calcs/M11_P2_Structural_Checks_DRAFT.md` (scripts `M11_P2_forklift_canopy_calc.py`, `M11_P2_robot_slab_plate.ps1`).
### 3.1 Forklift impact (BS EN 1991-1-7 4.4, UK NA NA.2.21: F = 5W at 0.75 m)

| Item | FL3 [ASSUMED] | Use |
|---|---|---|
| Base moment 259 kNm vs M_Rd 799 kNm (γ_c 1.2, γ_s 1.0) | | 0.32 |
| Shear 345 kN (β-route 144 vs 268; links 345 vs 633) | | 0.54 |
| **Footing sliding** (friction 243 + passive 92 / 184 kN) | | **1.03 half passive / 0.81 full passive** |

**Barrier decision:** the columns need no guards for FL3. The footing passes only with full passive resistance, so **guards are recommended on aisle columns and required for FL4 or heavier**. The FL4–FL6 table is in the results file.
### 3.2 Canopy UB 305 x 165 x 40 uplift LTB
M_b,Rd 87 kNm (C1 1.13) / 78 kNm (C1 1.0) vs 54 kNm → **0.62 / 0.69 OK**. This agrees with HC07 Part 2.
### 3.3 Office slab plate model and the 19% discrepancy
Robot 2026 shell model, rigid line supports, own quad mesh h = 1.0 / 0.5 / 0.25 m, 13 load cases, ULS pattern envelope. **Converged** (support moments change < 1% from 0.5 to 0.25 m).

| Location | Plate | Strip (M10) | HC04 coefficients |
|---|---|---|---|
| First interior support | **21.7–25.6** | 21.0 | 17.7 |
| End span | 9.4–12.1 | 15.2 | 13.5 |
| Interior span | 9.5 | 9.6 | 13.5 |

**Explanation:** the coefficients include about 20% support-to-span redistribution, which the elastic plate does not. So the plate's support moments are 23–45% higher than the coefficients and its span moments 10–30% lower. The strip sits in between because it ignores two-way torsion.

**Reinforcement:** 25.6 kNm/m needs 302 mm²/m against 314 provided (**0.96, OK, 4% reserve**). HC04's support coefficients are unconservative as elastic values but are covered by the minimum steel.

**Model B (300 x 600 beams as bars, columns as points), 10:48:** first attempt gave zero results because bar numbers overwrote the panels; fixed (bars from 1001). Converged within 1.5%. Supports fall to 13.9–18.9 kNm/m, spans rise to 18.9 kNm/m (HC04 13.5: +40%). Sagging needs 223 mm²/m (0.71). **H10 @ 250 is confirmed on the A/B envelope.**

**Settlement limitations unchanged** (M10-A6: no GI, ranges only).

## 4. P3 civil and site integration

| Item | Result | Evidence |
|---|---|---|
| LiDAR terrain in the model | 39 x 35 point 5 m grid (EA LiDAR DTM, 20.85–25.61 m AOD), DirectShape mesh TR-EXIST, 2 584 triangles, Topography category; exports as the IfcSite representation | run 041855; `lib/dc/terrain.py`; `04_Site_and_Geotechnical/M11_terrain_grid.py` |
| Lat/long | config SITE_LAT/LON 52.477, −0.465 (old point) → **52.4797, −0.4598** | config D1r |
| BNG and IFC positioning | Independent OS TM inverse + Helmert: origin → 52.47971, −0.45978 (1 m from config). IfcSite RefLat/Long 52.47970, −0.45980; site placement (504 700 000, 287 980 000, 25 300) mm | `04_Site_and_Geotechnical/M11_bng_check.py` + output |
| IfcMapConversion (added 10:51) | IFC export options GeoRefEPSGCode etc. (config.IFC_GEOREF, docs.py): IFC 104949 has **IfcProjectedCRS EPSG:27700 (OSGB36) + IfcMapConversion** (offsets 0, no rotation, scale 0.001 mm→m), consistent with the site placement. Vertical datum not set as an attribute | run_20261129_104939 (0 failed, 0/0 warnings), saved 10:51:21 |
| Pond storage | 760 m³ at TWL, 1 406 m³ to bank (matches T21) | `07_Civil_Engineering/M11_P3_exceedance_pond.py` / `_results.md` |
| Freeboard | 1%+25%: 23.34 (0.36 m); **1%+40%: 23.39 (0.31 m)** | same |
| Blocked outlet, 1%+40% | 24 h runoff 1 159 m³ → 23.59: **no overtopping** | same |
| Half-drain | 17.7 h (≤ 24 h) | same |
| Flood routing / discharge | Outlet invert about 22.9 vs site-reach river 1% AEP 21.2–22.0: free outfall; flap valve for residual risk; 5 l/s | T04, T21 |
| Exceedance routes (D8 on EA DTM) | Apron → N/NW to the Nene floodplain (21.3); NE corner and gatehouse → NE (21.9–22.1); car park → S/SW (24.6); pond: lowest bank is the N side (existing 23.3 vs bank 23.70) → designated spill to the floodplain. Buildings 0.45–1.20 m above adjacent surfaces | same; drawing M11-C01 |
| Drawing | `07_Civil_Engineering/M11-C01_levels_grading_drainage_DRAFT.png/.svg`: 0.5 m contours, finished levels, pond, schematic carriers, exceedance arrows, title block | sketch, not a Revit sheet |
| Vehicle Tracking (run 14:12) | Civil 3D 2027 + Vehicle Tracking 2027 (Education), FTA 2016 design artic 16.48 m. Inbound from A605 and forward run along the north strip: **completed**. **Finding T17c-1: the road/apron inner corner (x 80, y 72) was touched (about zero clearance). Resolved 14:22: 8 m kerb radius in the VT drawing (clearance about 3.3 m) and taper pavement CV-ACCESS-NE-TAPER in the model (run 141952, 0 failed, 0/0 warnings, saved 14:21:22).** Reverse docking into D8: **not achieved** (Follow cannot plan articulated reversing; 2 attempts undone). Outbound not run | `07_Civil_Engineering/M11_T17c_Swept_Path_Results_DRAFT.md`; `T17b_Vehicle_Tracking_Base.dwg` (saved by Aditya 14:10) |

## 5. P4 BIM coordination
- **Zero Revit warnings did not mean zero clashes.** Run 041855 had 0 warnings and 144 rebar clashes plus 157 unclassified intersections.
- Run 054913 classification (run 080005 after option A: the 6 genuine pairs become 4 intentional wall-on-step pairs, 0 genuine):
  - intentional: 66 column stubs through the slab, 60 stubs in pockets, 75 envelope/frame/tie/pavement pairs, 15 bollards, 9 dock-wall corners;
  - **limitation M11-L1:** 61 pairs where the pad tops are modelled at FFL (real top at the slab soffit; about 132 m³ of double-counted concrete; the pads cannot be lowered because Revit drags them with the columns);
  - **genuine M11-C1:** 6 pairs where leveller pits 4/5 overlap the F5 footing by 250 mm;
  - unclassified: 0.
- **M11-C1 resolved, option A [DECISION, Aditya, 29/11/2026]:**
  - F5 top is stepped down to the pit floor (−0.60) in two 250 x 1 750 mm strips.
  - Step face check: 3.3 vs 350 kNm/m (use 0.01). The critical sections stay at full depth (HC16 ≤ 0.17).
  - Detailing: top bars stop 50 mm clear of the step and are anchored 1 150 mm (≥ 480); H12 L-bars round the corner; H10 starters for the pit walls.
  - Model: pit bases are trimmed (DK-PIT4/5-BASE2, run 080005), leaving 4 wall-on-step pairs. The step itself is not modelled (L1).
  - Files: `05_Structural_Design/Calcs/M11_C1_F5_step_detail.py` / `_results.txt` / `.png`.
  - Rejected: B (moves the doors; 0.65 m between doors); C (−11% bearing area, HC15/16 re-check).
- Fresh IFC re-exported (054923).
- Navisworks Clash Detective: run, see 5.1. MEP is not modelled.


### 5.1 Navisworks Clash Detective (added 11:21, approved by Aditya)
Navisworks Manage 2026, IFC opened directly. Test: whole model against itself, hard, 1 mm tolerance, composite objects.

Clashes are classified with `19_Automation_Logs/navisworks_M11/M11_navis_classify.py`. It uses a Revit element-id → DC mark map that `clash.py` writes on every run (`id_marks_latest.csv`).

| Run | IFC | Clashes | Unclassified |
|---|---|---|---|
| 1 | 104949 | 2 561 | 0 after rules |
| 2 (after fixes, run_20261129_111553) | 111603 | **2 538** | **0** |
| Verdict (run 2) | Class | Clashes | Max overlap |
|---|---|---|---|
| Intentional | rebar embedded in its host / anchored into supports | 1 233 | (bar length) |
| Intentional | dowels through bearing pads into beams and columns | 300 | 0.147 m |
| Intentional | existing-ground mesh (pre-earthworks) vs elements and bars | 353 | 1.09 m |
| Intentional | rebar/rebar in the same host (mat layers, collinear laps, links) | 146 | 2 mm |
| Intentional | bollards, dock corners, tie plates, gatehouse column heads, trivial placeholders | 42 | ≤ 0.44 m |
| Limitation M11-L1 | slabs / A142 mesh / landscape / exit landings / slab layer parts over pads at FFL | 339 | 0.25 m |
| Resolved by detail | pit walls on the F5 step (M11-C1 option A) | 4 | 0.25 m |
| Review (low) | rebar/rebar of different hosts touching (beam bars v adjacent links, column links v starters) | 103 | **2 mm** (placing tolerance) |
| **Genuine M11-C2** | external pavements (CV-WEST-LVL, CV-EAST-STRIP) over pads F1, F2, F8, F9 | 12 | 0.40 m |
| **Genuine M11-C3** | slotted joint tie XTJ2 through the REI 30 wall head on grid 5 | 6 | 0.10 m |

**Fixed in the model (run 111553, 0 failed, 0/0 warnings, saved 11:20:57):**
- The 9.6 m gable side rails sat inside the gable beam depth (10 rail/beam + 10 rail/rebar clashes). Rails above the beam soffit on the W/E gables are omitted (`envelope.py`).
- The HGV apron overlapped the west yard wall stem by 300 mm (3 clashes). The apron now starts at the wall face (CV-APRON40B, `config.PAVEMENTS`).

**Design notes (not modelled):**
- **C2:** pads under external pavements need their tops at ≤ −0.75 (below pavement plus sub-base), about 0.55 m lower than the internal pads. This adds column length below FFL; it is not modelled because of L1.
- **C3:** fire-stopped penetration (intumescent collar or board) where XTJ2 crosses the REI 30 blockwork head [supplier TBC].

**What Navisworks found that the Revit-API check had missed:** C2, C3, the rail and apron errors, and 103 near-contacts between bars of different hosts (the API check covered only pocket footings).

## 6. P5 scoring (method unchanged: 0.20 M + 0.55 C + 0.25 V; renormalised for n/a; engineering = mean of workstreams 1–20)
Full table: `01_Project_Management/M11_scoring_results.md` (script `M11_scoring.py`).

| # | Workstream | M10 % | M11 % | Change evidence |
|---|---|---|---|---|
| 2 | Primary framework | 72.6 | 74.4 | forklift, canopy LTB |
| 5 | Loading and analysis | 60.0 | 63.6 | accidental action, plate model |
| 6 | RC design | 66.6 | 72.2 | plate models A + B vs HC04, trimming |
| 7 | Foundations | 67.8 | 68.3 | sliding under impact |
| 8 | Connections and reinforcement | 53.8 | 59.5 | pocket rebar corrected, 0 clashes |
| 10 | Docks and retaining walls | 57.2 | 59.6 | pit/F5 clash resolved (option A) |
| 14 | Roads, parking, HGV | 42.2 | 46.5 | Vehicle Tracking swept paths (2 runs), corner T17c-1 |
| 12 | Office and gatehouse | 65.1 | 70.0 | plate models A + B |
| 15 | Terrain and earthworks | 38.1 | 48.7 | LiDAR mesh in model, exceedance |
| 16 | Drainage and SuDS | 38.0 | 48.2 | uplift mitigation, freeboard, half-drain |
| 18 | Calculations | 72.9 | 76.1 | M11 calcs |
| 19 | Drawings | 33.3 | 37.0 | M11-C01 sketch |
| 20 | BIM coordination | 58.4 | 76.2 | Revit-API + Navisworks clash runs, georef, IfcMapConversion |
| | Other 7 workstreams | unchanged | unchanged | |

| Measure | M10 | M11 |
|---|---|---|
| **Engineering completion (mean 1–20)** | 54.2% | **57.9%** |
| Projected ceiling (all A/B tasks, no GI, no review) | 60.5% | 62.4% |
| Preliminary completion (M + C only) | – | 73.6% |
| Computational and self verification (mean V) | – | 17.1% |
| Site-specific evidence | 2/10 | 2/10 (20%) |
| Independent professional assurance | 0% | 0% |

Alternative verification routes investigated:
- civil: independent stage-storage (reproduces T21), D8 flow paths;
- drainage: blocked-outlet and half-drain checks;
- drawings: consistent by construction, since the VT base DXF and the clash phase are generated from the same `config.py` as the model.

These raise V without independent assurance; they are self-checks.

## 7. Decisions for Aditya

| # | Decision | Options | Recommended |
|---|---|---|---|
| D1 | Pond uplift mitigation | A underdrain / B ballast / C tank | **B: confirmed 10:46 (delegated)** |
| D2 | Pits 4/5 vs F5 (M11-C1) | A step F5 / B move docks / C narrow F5 | **A: decided 29/11/2026 and done** |
| D3 | Forklift class and guards | FL3 no guards (sliding 0.81 needs full passive) / guards on aisle columns | **Guards on aisle columns** |

## 8. Remaining gaps (truthful)
- No GI, FEH rainfall, operator forklift data, or independent review.
- F5 step not modelled (Revit footing family has no recess); pad tops at FFL (L1) stay a documented limitation.
- Vehicle Tracking: reverse docking, outbound and fire-appliance runs not done; Proposed-grading surface and a Civil 3D drainage network model not done.
