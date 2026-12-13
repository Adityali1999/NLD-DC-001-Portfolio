# NLD-DC-001 Calculation package index (T28) - DRAFT

| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Date | 28 November 2026 |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

Every item is a preliminary calculation: **self-checked only, not independently verified** (status ladder: Modelled > Calculated > Analysed > Verified). Design basis: NLD-DC-001 Design Basis Report Rev P37. Decisions are recorded in each document with their date.

## A. Structural calculations
| ID | Subject | Calculation file(s) | Key result | Status |
|---|---|---|---|---|
| HC01 | Warehouse roof beam 400 x 1000 precast | (hand) | M_Ed 408 kNm, 4H20 B; shear H10 @ 300; 90° bend-up anchorage | Calculated |
| HC02 | Warehouse column 600 x 600 (second order, biaxial, grid F, corner, joint) | HC02 column, grid F, corner and joint calcs | 12H25; use 0.73 with the joint (0.88 flexible base); canopy separated (Part 6) | Calculated |
| HC03 | Pocket footing 3.5 x 3.5 x 1.5 | HC03 footing calc | Embedment 1.2 m; punching 0.54; hoops 4 + 3 H16; bearing superseded by T06 | Calculated (ground basis reconciled P30) |
| HC04 | Office slabs 250 mm | (hand) | H10 @ 250 both ways; span/depth OK | Calculated |
| HC05 | Roof beam bearing and uplift | (hand) | Pads set back 60 mm; end links | Calculated |
| HC06 | Steel head ties and plates | HC06 tie calc | SHS 150 x 6.3; preloaded bolts | Calculated |
| HC07 | Loading canopy steel frame | HC07 canopy calc; HC07 drift addendum calc; HC07 purlin layout calc | SHS 250 cantilevers, UB 305; CA pads 2.0 x 2.0 x 1.0. Addendum A2 (DBR P31 drift 2.88): frame conservative; wall-side edge member 0.95 (assumed SHS); purlins: decision 0.6 m centres (Aditya 12/12/2026), final layout (decision 'whole outer zone', Aditya 12/12/2026): 0.6 m to 3.0 m from the face, then 0.92 m, every bay, 8 per bay; worst 0.82 end bays / 0.78 middle; deck not verified | Calculated |
| HC08 | Office RC frame | HC08 office frame calc | Columns 4H16, beams 2-3H20; pads | Calculated + SA01 |
| HC09 | Gatehouse | (hand) | 200 mm roof (150 failed deflection) | Calculated |
| HC10 | Office pads and joint clearances | HC10 office pad calc, HC10 joint pad calc | H16 @ 200; north pads 1.3 x 2.6 lowered 250 mm | Calculated |
| HC11 | Precast lifting | HC11 lifting calc | Column tilting insert; inserts by supplier. Addendum A1 (D1x/D1z lengths, to 10.94 m): uncracked (69 < 92 kNm); tilting insert above 10.65 t, vertical lift above 15.06 t or two inserts | Calculated |
| HC12 | Ground slab (TR34-style) | HC12 slab calc | 200 mm steel fibre, ULS 0.63 (TR34 not held) | Calculated |
| HC13 | Dock and yard retaining walls | HC13 dock wall calc | 300 stem, 1.8 m base, 500 key; sliding 0.55 on gravel (T06) | Calculated V5 (13/12/2026): sliding 0.86 at groundwater 23.5 m AOD; V12: nominal cover 60 mm, XD3/XF4 mix (STD01), stem 0.77. |
| HC14 | Secondary steel | HC14 secondary steel calc | Purlins/rails to supplier tables; line F ties SHS 200 | Calculated (outline) |
| HC15 | Thermal movement and joint | HC15 thermal calc | Joint at grid 5 adopted | Calculated |
| HC16 | Combined joint footing | HC16 joint footing calc | H12 links in the central wall; beam shear 0.83 | Calculated |
| HC17 | Laps, anchorage and BBS (EC2:2023 11.4/11.5) | HC17 laps anchorage calc; BBS export from the model | 5 beam anchorage failures found, fixed in the model (D1p); 12 of 12 pass. BBS 73.8 t at D1p; 74.6 t, 1 704 sets at D1z (BBS 20261208_215551) | Calculated V2 (13/12/2026): starter laps c_d 38, k_ls 1.0: 522 mm (0.82) office, 467 mm gatehouse. |
| HC18 | Slotted robustness tie at the grid-5 joint | HC18 joint tie calc, HC18 detail sketch | 2 M24 8.8 in 26 x 90 slots, 20 mm fins, 2 cover plates 160 x 12; travel ±32 mm; 150 kN accidental, use 0.86 | Calculated O25 closed by Addendum A1 (13/12/2026): M30 end-stop tie rod in round holes, slots 26 x 100, use 0.75 (HC18 endstop calc). |
| HC19 | Canopy column base and holding-down bolts | HC19 canopy holding down calc, HC19 detail sketch | 450 x 450 x 25 plate, 4 M20 8.8 headed h_ef 400; 10/10 pass (bolt bending 0.53, edge distance 0.80) | Calculated |
| HC20 | Wind torsion case (UK NA NA.2.23), orography (EN A.3), Robot 3D check of the west half (Part C) | HC20 wind torsion calc, HC20 orography calc, HC20 robot corner, HC20 robot design check, HC20 gable bar options | Part C (Robot 2026, accurate biaxial section): second gable columns B1/E1/B9/E9, doors open under long-face wind 0.92 rigid, 0.93 f_r 0.15, 1.08 f_r1 0.5 (options 16H25 0.88, 12H32 0.76); corner A1 0.66 / 0.78 (supersedes Part A 0.86 / 1.08); X tie 57-63 kN, slip 0.95; Y joint 41 kN through the HC06 strap, 0.62 (HC05 TBC closed). Part A torsion: gable 0.73, line-2 edge 0.62; no diaphragm. Orography: phi max 0.057 (220 deg), c_o 1.046, q_p(SW) 0.85 with c_dir 1.0 / 0.77 with c_dir | Calculated Addendum A1 (13/12/2026): sensitivity at q_p 0.85 with the D1aa bars, all pass (B2 0.96 at f_r 0.5); adopted q_p stays 0.81. |
| M10 | B7 load combinations; A6 serviceability; B8 Robot HC01/HC04; B2 purlins/rails/panels; B4 connection sketches; B5 pocket coordination; F register | M10_*.md/.py/.ps1 (Calcs, the project records) | ψ/γ agree with UK NA; HC01 Robot ±0.3%; HC04 strip +12 to +19% (min steel governs); 302Z23/342Z23; pocket top-mat conflict found | Calculated / CX |
| SA01 | Project plane-frame solver (P-Delta) | sa frame, SA01 run | Within 8% of hand checks; ties must be non-slip | Analysed (project software; confirmed by SA02 in Robot) |
| SA02 | Commercial cross-check (Robot 2026) | SA02 robot modelA, SA02 robot full, SA02 compare (14 Robot models) | Warehouse line (linear, P-Delta, slip) and office frames: 61 of 64 within tolerance, 3 explained by rounding; SA01 confirmed | Analysed (commercial software) |
| T13 | Crack widths (EC2:2023 9.2 + UK NA) | T13 crack width calc | All pass (0.16 to 0.24 mm) | Calculated |
| T13b | Footing early-age thermal cracking (EC2:2023 Annex D) | T13b footing early age calc (2D heat model, 24 runs) | CEM I fails (82 °C, R_cr 1.09); 50% GGBS adopted: R_cr ≤ 0.70, core ≤ 60 °C | Calculated (assumed heat data) Addendum V3 (13/12/2026): 36 % GGBS lower bound passes (core 65.8 C, R_cr 0.83). |
| STD01 | Standards verification of review items V9–V16 against the licensed EC2:2023 + UK NA, BS 8500-1:2023, EN 1993-1-8:2024 | STD01_Standards_Verification_V9_V16_DRAFT.md | V11, V12 (dock wall nominal cover 60 mm, XD3/XF4 mix), V14, V15, V16 closed; V9 partly (new O25); V10, V13 external | Calculated (self-checked against the standard text) |
| T15 | Docks and dock wall arrangement | (note) | 8 docks, levellers, wall line | Calculated |

## B. Site, geotechnical and civil
| ID | Subject | Calculation file(s) | Key result | Status |
|---|---|---|---|---|
| T03 | Site levels from EA LiDAR | T03 read dtm, T03 sample levels, bng | Placement and platform levels | Desk study |
| T04 | Flood risk and FFL | (note) | Flood Zone 1; FFL set (now 25.30, T19) | Desk study (not an FRA) |
| T05 | Geotechnical desk study and GI scope | T05 bgs query, T05 bgs index | Two-layer ground model A; GI scope | Desk study |
| T06 | Foundations: bearing, settlement, f_r1, groundwater | T06 foundations calc, T06 groundwater calc | Bearing ≤ 0.28 / 0.54; settlement 17 to 34 mm; pond base 23.00 | Calculated (assumed parameters) Addenda V5 (dock wall at 23.5 m AOD, 0.86) and V6 (grid F settlement after D1z, 1/1 211), 13/12/2026. |
| T16 | Site layout and access | (note) | L1 layout to the A605 | Calculated |
| T17 / T17b | Swept paths / Vehicle Tracking brief and base DXF | T17 swept path, T17b make base dxf | Apron 40 m; forward swept paths later run in Vehicle Tracking (T17c); reverse docking self-checked in T23 | Partly |
| T19 | Earthworks | T19 earthworks, T19 C3 earthworks balance calc | FFL 25.30; net surplus about 2 500 m³ in place, pond included (Addendum C3, 13/12/2026); topsoil about 3 800 m³ | Calculated |
| T20 | Pavements | T20 pavement calc | 250 mm URC yard; 200 mm fire route | Calculated |
| T21 | Surface water and SuDS | T21 drainage calc, T21 network calc | 5 l/s; pond 760 m³; interceptor | Strategy (FEH, network model open) |
| T22 | Surface-water network layout, inverts, cover, footing clearance, long sections | T22 drainage design | R DN450 1 in 150 (193 l/s, cap 263); 0 failures; 3 links protected | Self-checked; modelled in Revit (DRA-); FEH22 and hydraulic model open |
| T23 | Reverse docking swept paths, all 8 docks (own kinematic model) | T23 reverse docking check | 8/8 docks feasible, both neighbours occupied, smallest clearance 1.38 m; D6-D8 blind side | Self-checked; Vehicle Tracking confirmation open |

## C. Fire
| ID | Subject | Calculation file(s) | Key result | Status |
|---|---|---|---|---|
| T14 | Outline fire strategy (AD B Vol 2) | T14 escape check, T14 fire path calc | Sprinklers + REI 30 wall; escape 28.7 m vs 30 m; fire route, hydrants | Outline (not a fire engineer's strategy) |

## D. Model, calculation and drawing consistency (checked 2026-11-28 16:53)

> **P03 note (9 December 2026, documentation review):** this section records the check of 28 November 2026 (model D1q). Superseded at D1z: rebar 1 704 sets, 14 244 bars, 74.6 t; warehouse pad tops lowered to the T06 level (D1x); pocket voids cut in the pocket footings; gatehouse roof uses its own C40/50 slab type; Navisworks clash detection run on the D1z IFC (2 724 clashes, all classified, one genuine item C3 open); T22 drainage network modelled. The table below is kept as the record of that date.

| Check | Result |
|---|---|
| Latest model issue | model issue 28/11/2026 (D1q): issued, 0 failed, Revit warnings 0 / 0; rebar 1 362 sets; model saved 18:02:21 (10.9 MB) |
| IFC | NLD-DC-001 DRAFT 20261128 180106 (BNG coordinates) |
| Member sizes model vs calcs | Columns 600 x 600, beams 400 x 1000, footings 3.5 / 4.5 m, office and gatehouse sizes, dock wall, canopy, pavements: match the calcs (generated from config, which cites the calcs) |
| Known model-vs-design differences (stated on the drawings) | Warehouse pad tops modelled at FFL (design 0.35 m below); pocket voids not cut (embedment shown by stubs); envelope, doors, purlins, sprinkler plant, pond and markings are LOD 300 placeholders; gatehouse roof shares a slab type labelled C32/40 (design C40/50) |
| Clashes | 0 Revit warnings. Intentional placeholder solid contacts: compartment wall crossing the joint link ties (fire-stopping detail), purlins on beams, cladding on column faces. No Navisworks clash run |
| Drawings vs calcs | PF-01 to PF-06 notes quote the values in this index; drawings are DRAFT P01 |
| Open verification | Vehicle Tracking; independent engineer review; GI; supplier heat data for T13b; 3D analysis models (optional) |
