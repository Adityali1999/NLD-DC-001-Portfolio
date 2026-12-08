# Navisworks Clash Detective, NLD-DC-001 (M11-P4)

| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

Test: all vs all, hard, tolerance 1 mm, composite objects; report M11_clash_run2_111603.xml; Navisworks Manage 2026; total 2538

| Verdict | Class | Clashes | Max overlap (m) | Example marks | Model x, y, z range (m) |
|---|---|---|---|---|---|
| GENUINE design note M11-C2: real pad tops <= -0.75 under pavements (not modelled, L1) | external pavement over grid F pads F1, F2, F8, F9 | 12 | 0.400 | CE-F1 x CV-WEST-LVL; CE-F2 x CV-WEST-LVL; CE-F8 x CV-EAST-STRIP | 0..80, 55..56, -0.40..-0.17 |
| GENUINE minor M11-C3: fire-stopped penetration detail | slotted joint tie through the REI 30 wall head | 6 | 0.100 | EN-FIREWALL-5 x XTJ2-A5; EN-FIREWALL-5 x XTJ2-B5; EN-FIREWALL-5 x XTJ2-C5 | 40..40, 0..55, 8.80..8.80 |
| INTENTIONAL | bollard cast into footing / dock slab | 15 | 0.150 | CNS-BOL-CA-1 x CNS-FTG-CA-1; CNS-BOL-CA-2 x CNS-FTG-CA-2; CNS-BOL-CA-3 x CNS-FTG-CA-3 | 20..60, 57..64, 0.00..0.00 |
| INTENTIONAL | tie fins / cast-in plates in column heads | 12 | 0.020 | COL-A5E x XTJ2-A5; COL-A5W x XTJ2-A5; COL-B5E x XTJ2-B5 | 40..40, 0..55, 8.99..8.99 |
| INTENTIONAL | dock wall/base/key pieces at monolithic corners | 9 | 0.437 | DK-B1 x DK-RWB; DK-B1 x DK-WB1; DK-B4 x DK-REB | 18..82, 57..59, -2.34..-0.20 |
| INTENTIONAL (dowels through pad into beam and column) | dowel / bearing pad placeholders at beam seats | 300 | 0.147 | BM-1A-B x DW3-BM-1A-B-E; BM-1A-B x DW3-BM-1A-B-S; BM-1B-C x DW3-BM-1B-C-E | -0..80, 0..55, 8.99..9.00 |
| INTENTIONAL (modelling convention) | rebar/rebar in the same host (mat layers, laps modelled collinear, links round bars) | 146 | 0.002 | R3-BM-1A-B-B x R3-BM-1A-B-S1; R3-BM-1A-B-B x R3-BM-1A-B-S2; R3-BM-1B-C-B x R3-BM-1B-C-S1 | -0..99, -0..77, -2.05..9.21 |
| INTENTIONAL (monolithic joint) | gatehouse columns into roof slab | 4 | 0.150 | GH-COL-GHA-GH1 x GH-ROOF; GH-COL-GHA-GH2 x GH-ROOF; GH-COL-GHB-GH1 x GH-ROOF | 95..99, 74..77, 1.15..1.15 |
| INTENTIONAL (pre-earthworks ground) | existing ground mesh vs any element | 277 | 1.094 | CE-A1 x TR-EXIST; CE-A2 x TR-EXIST; CE-A3 x TR-EXIST | -40..113, -32..108, -2.51..0.01 |
| INTENTIONAL (pre-earthworks ground) | rebar below existing ground mesh | 76 | 0.531 | R3-FTG-A4-HT2 x TR-EXIST; R3-FTG-A7-HT2 x TR-EXIST; R3-FTG-A8-HT2 x TR-EXIST | -0..99, -16..77, -1.18..-0.06 |
| INTENTIONAL (rebar embedded; anchorage into supports) | rebar in concrete / placeholder | 1233 | 3.560 | CNS-BOL-IN-1 x R3-FTG-F3-TX3; CNS-BOL-IN-1 x R3-FTG-F3-TY2b; CNS-BOL-IN-2 x R3-FTG-F4-TX3 | -0..99, -16..77, -1.85..9.05 |
| INTENTIONAL (trivial, <= 49 mm) | presentation placeholders (pond, bay markings) | 2 | 0.049 | EN-BAYS-ACC x EN-BAYS-N; EN-POND-BANKS x EN-POND-WATER | -55..35, -12..103, -1.95..-0.14 |
| LIMITATION M11-L1 (pad tops at FFL) / placeholder overlap | unnamed IFC slab layer parts at FFL / roof | 60 | 0.150 | EN-ROOF-DECK x Layer (unnamed IFC part); FTG-A1 x Layer (unnamed IFC part); FTG-A2 x Layer (unnamed IFC part) | -0..80, -16..55, -0.15..10.30 |
| LIMITATION M11-L1 (pad tops modelled at FFL) | slab / mesh / landscape / exit landing over pad, pocket or stub | 279 | 0.250 | CE-A1 x SLAB-WH; CE-A2 x SLAB-WH; CE-A3 x SLAB-WH | -0..99, -17..77, -1.85..0.00 |
| RESOLVED by detail (step not modelled, L1) | pit walls on the F5 step (M11-C1 option A) | 4 | 0.250 | DK-PIT4-BACK x FTG-F5; DK-PIT4-R x FTG-F5; DK-PIT5-BACK x FTG-F5 | 38..42, 55..57, -0.60..-0.08 |
| REVIEW: detailing | rebar/rebar of different hosts (beam bars through column cages, starters into columns) | 103 | 0.002 | R3-GH-BM-1-B2 x R3-GH-BM-2-LK; R3-GH-BM-2-B2 x R3-GH-BM-3-LK; R3-GH-COL-GHA-GH1-LK x R3-GH-FTG-GHA-GH1-ST2 | 2..99, -16..77, -1.04..7.00 |
