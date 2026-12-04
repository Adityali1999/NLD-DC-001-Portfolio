# NLD-DC-001 Calculation package index (T28) - DRAFT
Written 2026-11-28 16:53 (Europe/London). Portfolio project, fictional client. **DRAFT - PORTFOLIO DESIGN - NOT FOR CONSTRUCTION.**
Every item is a preliminary calculation by Aditya with AI-assisted scripting: **self-checked only, not independently verified** (status ladder: Modelled > Calculated > Analysed > Verified). Design basis: `05_Structural_Design/NLD-DC-001_Design_Basis_Report_DRAFT.md` Rev P30. Decisions are recorded in each document as [DECISION, Aditya, date].

## A. Structural calculations (`05_Structural_Design/Calcs`)

| ID | Subject | Script(s) | Key result | Status |
|---|---|---|---|---|
| HC01 | Warehouse roof beam 400 x 1000 precast | (hand, in .md) | M_Ed 408 kNm, 4H20 B; shear H10 @ 300; 90° bend-up anchorage | Calculated |
| HC02 | Warehouse column 600 x 600 (second order, biaxial, grid F, corner, joint) | hc02.py, HC02_column/gridF/corner/joint_calc.py | 12H25; use 0.73 with the joint (0.88 flexible base); canopy separated (Part 6) | Calculated |
| HC03 | Pocket footing 3.5 x 3.5 x 1.5 | HC03_footing_calc.py | Embedment 1.2 m; punching 0.54; hoops 4 + 3 H16; bearing superseded by T06 | Calculated (ground basis reconciled P30) |
| HC04 | Office slabs 250 mm | (hand) | H10 @ 250 both ways; span/depth OK | Calculated |
| HC05 | Roof beam bearing and uplift | (hand) | Pads set back 60 mm; end links | Calculated |
| HC06 | Steel head ties and plates | HC06_tie_calc.py | SHS 150 x 6.3; preloaded bolts | Calculated |
| HC07 | Loading canopy steel frame | HC07_canopy_calc.py | SHS 250 cantilevers, UB 305; CA pads 2.0 x 2.0 x 1.0 | Calculated |
| HC08 | Office RC frame | HC08_office_frame_calc.py | Columns 4H16, beams 2-3H20; pads | Calculated + SA01 |
| HC09 | Gatehouse | (hand) | 200 mm roof (150 failed deflection) | Calculated |
| HC10 | Office pads and joint clearances | HC10_office_pad_calc.py, HC10_joint_pad_calc.py | H16 @ 200; north pads 1.3 x 2.6 lowered 250 mm | Calculated |
| HC11 | Precast lifting | HC11_lifting_calc.py | Column tilting insert; inserts by supplier | Calculated |
| HC12 | Ground slab (TR34-style) | HC12_slab_calc.py | 200 mm steel fibre, ULS 0.63 (TR34 not held) | Calculated |
| HC13 | Dock and yard retaining walls | HC13_dock_wall_calc.py | 300 stem, 1.8 m base, 500 key; sliding 0.55 on gravel (T06) | Calculated |
| HC14 | Secondary steel | HC14_secondary_steel_calc.py | Purlins/rails to supplier tables; line F ties SHS 200 | Calculated (outline) |
| HC15 | Thermal movement and joint | HC15_thermal_calc.py | Joint at grid 5 adopted | Calculated |
| HC16 | Combined joint footing | HC16_joint_footing_calc.py | H12 links in the central wall; beam shear 0.83 | Calculated |
| HC17 | Laps, anchorage and BBS (EC2:2023 11.4/11.5) | HC17_laps_anchorage_calc.py; lib/dc/bbs.py (BBS export) | 5 beam anchorage failures found, fixed in the model (D1p); 12 of 12 pass. BBS 73.8 t | Calculated |
| HC18 | Slotted robustness tie at the grid-5 joint | HC18_joint_tie_calc.py, HC18_detail_sketch.py | 2 M24 8.8 in 26 x 90 slots, 20 mm fins, 2 cover plates 160 x 12; travel ±32 mm; 150 kN accidental, use 0.86 | Calculated |
| HC19 | Canopy column base and holding-down bolts | HC19_canopy_holding_down_calc.py, HC19_detail_sketch.py | 450 x 450 x 25 plate, 4 M20 8.8 headed h_ef 400; 10/10 pass (bolt bending 0.53, edge distance 0.80) | Calculated |
| SA01 | Own plane-frame solver (P-Delta) | sa_frame.py, SA01_run.py | Within 8% of hand checks; ties must be non-slip | Analysed (own software) |
| SA02 | Commercial cross-check (Robot 2026) | SA02_robot_modelA.ps1, SA02_robot_full.ps1, SA02_compare.py (14 Robot models) | Warehouse line (linear, P-Delta, slip) and office frames: 61 of 64 within tolerance, 3 explained by rounding; SA01 confirmed | Analysed (commercial software) |
| T13 | Crack widths (EC2:2023 9.2 + UK NA) | T13_crack_width_calc.py | All pass (0.16 to 0.24 mm) | Calculated |
| T13b | Footing early-age thermal cracking (EC2:2023 Annex D) | T13b_footing_early_age_calc.py (2D heat model, 24 runs) | CEM I fails (82 °C, R_cr 1.09); 50% GGBS adopted: R_cr ≤ 0.70, core ≤ 60 °C | Calculated (assumed heat data) |
| T15 | Docks and dock wall arrangement | (note) | 8 docks, levellers, wall line | Calculated |

## B. Site, geotechnical and civil (`04_Site_and_Geotechnical`, `07_Civil_Engineering`)

| ID | Subject | Script(s) | Key result | Status |
|---|---|---|---|---|
| T03 | Site levels from EA LiDAR | T03_read_dtm.py, T03_sample_levels.py, bng.py | Placement and platform levels | Desk study |
| T04 | Flood risk and FFL | (note) | Flood Zone 1; FFL set (now 25.30, T19) | Desk study (not an FRA) |
| T05 | Geotechnical desk study and GI scope | T05_bgs_query.py, T05_bgs_index.py | Two-layer ground model A; GI scope | Desk study |
| T06 | Foundations: bearing, settlement, f_r1, groundwater | T06_foundations_calc.py, T06_groundwater_calc.py | Bearing ≤ 0.28 / 0.54; settlement 17 to 34 mm; pond base 23.00 | Calculated (assumed parameters) |
| T16 | Site layout and access | (note) | L1 layout to the A605 | Calculated |
| T17 / T17b | Swept paths / Vehicle Tracking brief and base DXF | T17_swept_path.py, T17b_make_base_dxf.py | Apron 40 m; Vehicle Tracking run outstanding | Partly |
| T19 | Earthworks | T19_earthworks.py | FFL 25.30; surplus about 3 000 m³ | Calculated |
| T20 | Pavements | T20_pavement_calc.py | 250 mm URC yard; 200 mm fire route | Calculated |
| T21 | Surface water and SuDS | T21_drainage_calc.py, T21_network_calc.py | 5 l/s; pond 760 m³; interceptor | Strategy (FEH, network model open) |
| T22 | Surface-water network layout, inverts, cover, footing clearance, long sections | T22_drainage_design.py | R DN450 1 in 150 (193 l/s, capacity 263); 0 failures; 3 links protected | Self-checked; modelled in Revit; FEH22 and hydraulic model open |

## C. Fire (`16_Health_Safety_and_Compliance`)

| ID | Subject | Script(s) | Key result | Status |
|---|---|---|---|---|
| T14 | Outline fire strategy (AD B Vol 2) | T14_escape_check.py, T14_fire_path_calc.py | Sprinklers + REI 30 wall; escape 28.7 m vs 30 m; fire route, hydrants | Outline (not a fire engineer's strategy) |

## D. Model, calculation and drawing consistency (checked 2026-11-28 16:53)

| Check | Result |
|---|---|
| Latest committed model run | run_20261128_180055 (D1q): COMMITTED, 0 failed, Revit warnings 0 / 0; rebar 1 362 sets; model saved 18:02:21 (10.9 MB) |
| IFC | `18_Final_Delivery/IFC/NLD-DC-001_DRAFT_20261128_180106.ifc` (BNG coordinates) |
| Member sizes model vs calcs | Columns 600 x 600, beams 400 x 1000, footings 3.5 / 4.5 m, office and gatehouse sizes, dock wall, canopy, pavements: match the calcs (generated from `config.py`, which cites the calcs) |
| Known model-vs-design differences (stated on the drawings) | Warehouse pad tops modelled at FFL (design 0.35 m below); pocket voids not cut (embedment shown by stubs); envelope, doors, purlins, sprinkler plant, pond and markings are LOD 300 placeholders; gatehouse roof shares a slab type labelled C32/40 (design C40/50) |
| Clashes | 0 Revit warnings. Intentional DirectShape contacts: compartment wall crossing the joint link ties (fire-stopping detail), purlins on beams, cladding on column faces. No Navisworks clash run |
| Drawings vs calcs | PF-01 to PF-06 notes quote the values in this index; drawings are DRAFT P01 |
| Open verification | Vehicle Tracking; independent engineer review; GI; supplier heat data for T13b; 3D analysis models (optional) |
