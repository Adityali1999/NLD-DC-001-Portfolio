# NLD-DC-001 M13: Verification and QA report (DRAFT)

| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Date | 29 November 2026 |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

Portfolio project. **DRAFT. Distinguishes self-check (S), alternative calculation (A), commercial software cross-check (C) and independent professional review (I). There is no I in this project.**

## 1. Computational verification
Full register: M13 Computational Verification Register (20 governing components).

| Level reached | Components |
|---|---|
| S + A + C | Roof beam (Robot), column C1 and global sway (Robot SA02), office frame (Robot SA02), office slab (Robot plate A/B), HGV access (Vehicle Tracking), BIM clashes (Navisworks) |
| S + A | Footing (T06 re-check), F5 step, canopy LTB, purlins/rails (manufacturer tables), **dock wall sliding (new alternative calculation, same workflow, not independent: 0.71/0.50 bracket 0.55)**, pond storage, earthworks sections, georeference |
| S only | Forklift impact (new), ground slab (TR34 not held), pond uplift ballast |
| I | **None** |

**Errors found and corrected by verification in M11–M13:**
- **Zone H roof suction:** M10-B2 used the zone I value (0.67 → 1.08 kN/m²; panel still OK, use 0.34).
- **Side rails:** sized on the purlin table, now re-selected from the side-rail table (302 Z 20 / 302 Z 23).
- **Office slab:** coefficients unconservative at the supports (plate +23–45%) and spans (+40% with flexible beams). Steel still adequate.
- **Gatehouse concrete:** labelled C32/40 in the model; now C40/50.
- **Footing level:** documented gap corrected from "0.20 m" to the true **350 mm** (T06).
- **Earlier in M11:** pocket rebar through voids; hoop/link clashes; pit/F5 clash; road/apron corner.

## 2. BIM coordination and model QA

| Deliverable | Result | File |
|---|---|---|
| Corrected IFC | IFC4, 10.2 MB, EPSG:27700 + IfcMapConversion, 104 IfcFooting (PAD_FOOTING), 1 704 IfcReinforcingBar | M13 IFC Validation Report |
| Navisworks clash detection | 2 561 → 2 538 hard clashes (1 mm), 0 unclassified; 2 placeholder errors fixed (rail/beam, apron/wall); 2 genuine design notes (C2 pads under pavement, C3 tie through REI wall) | M11 clash run2 111603 classified |
In-model checks (every run) | 0 bars in pocket voids; 0 rebar clashes in pocket footings; 0 genuine / 0 unclassified solid pairs (model update) | clash |
| Model element inventory | 2 881 marked elements (after D1v) (1 704 rebar sets, 480 connections, 332 generic, 116 framing, ...) | `M13_Model_Element_Inventory.md` |
| Calculation-to-model consistency | 21 rows (after D1v, model update): 17 match, 3 documented mismatches (350 mm pad level; purlin/rail placeholder depth 200 vs 302 Z), 1 partial (F5 step); pond ballast and parking now modelled | `M13_Calc_to_Model_Consistency_Matrix.md` |
| Revit warnings | 0 / 0 on every committed run (155557, 160440). **Zero warnings is not evidence of zero clashes:** model update had 0 warnings and 144 rebar clashes |

**Before/after evidence:**
- **Rebar clashes:** clash reports 041955 (144), 054819 (144), 055019 (0).
- **Navisworks:** run 1 and run 2 XML reports.
- **Screenshots:** not saved as images. One capture contained unrelated personal files and was not used. The classified reports are the record.

## 3. Remaining QA limitations
- No independent model checker (Solibri/BIMcollab); MEP not modelled.
- The 350 mm footing level stays a modelled limitation (X14).
- Placeholder purlin/rail depth (LOD 300).
- 103 bar near-contacts (≤ 2 mm) in beam–column joints are left for detailing.
