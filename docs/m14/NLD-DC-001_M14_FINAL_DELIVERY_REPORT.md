# NLD-DC-001 M14: Final delivery report (DRAFT)
Written 2026-11-29 20:55 (Europe/London), autonomous block 15:51 to 01:00, interrupted 16:30–20:50 by a usage limit. Portfolio project. **DRAFT, preliminary, LOD 300, not for construction, not independently verified.**

## 1. Starting checkpoint
- **Model:** saved 14:21:22 after run 141952 (D1u, T17c corner taper).
- **Scores:** engineering 57.9% (M11).
- **Private branch:** `dc-m11-coordination` (db5c9ff).
- **Public main:** 41734ec (HC19 + site investigation merged).

## 2. Final checkpoint (at the time of writing)
- **Model:** file saved 16:06:15 (run `run_20261129_160440`). Run `run_20261129_205629` (D1v) COMMITTED (0 failed, 0/0 warnings), saved 30/11 00:07:44; re-run `run_20261130_000805` created 0 (gatehouse fix confirmed).
- **IFC:** IFC4 georeferenced.
- **Private branch:** `dc-master-delivery` (commits below).
- **Engineering completion:** **59.6%** (ceiling 63.6%).

## 3. Tasks completed

| Phase | Work | Evidence |
|---|---|---|
| 0 | Baseline, timestamped backup (`20_Project_Backups/checkpoint_M11M14_start_20261129_1552`), GitHub-first restructure (22 folders), re-runnable sync with a skipped-files manifest | `01_Project_Management/github_sync.py` |
| 1 | 350 mm footing level discrepancy traced (T06 top −0.35 vs model at FFL), corrected in all documents (was described as 0.20 m); preliminary GI specification; inferred ground profile vs every foundation level | `04_Site_and_Geotechnical/M11_*` |
| 2 | Force diagrams (BMD/SFD/axial/deflection) from HC01/HC02 + Robot values; earlier M11: forklift impact, canopy LTB, Robot plate models A and B | `05_Structural_Engineering/M11_P2_*` |
| 3 | Roof zone H suction error corrected; side rails re-selected from the manufacturer's side-rail table (302 Z 20 / 302 Z 23); purlin/rail placeholders relabelled in the model | `M11_B2R_*`, run 160440 |
| 4–6 | Earthworks sections A-A/B-B/C-C; highways and parking review (45 spaces; accessible/EV/cycle gaps); drainage confirmed (M11 pond B, freeboard, exceedance) | `M12_*`, M12 report |
| 7 | Dock wall drained sliding re-derived by an alternative calculation in the same workflow (0.71/0.50 vs 0.55; not independent) | `M13_dock_wall_alt_check.py` |
| 8 | Gatehouse concrete-grade discrepancy fixed in the DBR and the model (own C40/50 floor type, IFC-checked) | run 155557 |
| 9 | Computational verification register: 20 components (13 A, 10 C, 0 I) | `15_Verification_and_QA/M13_Computational_Verification_Register_DRAFT.md` |
| 10 | IFC validation, element inventory (2 881), calculation-to-model matrix (17/3/1 after D1v) | `15_Verification_and_QA/M13_*` |
| 11 | Drawing register (PF-01..06 + 9 sketches + BBS) | `13_Drawings/NLD-DC-001_DRAWING_REGISTER.md` |
| 13 | Final calculation index (57 notes, generated) | `NLD-DC-001_FINAL_CALCULATION_INDEX.md` |
| 15 | Interview pack: 73 questions + 10 tough questions, honest AI-assistance section | `17_Interview_Preparation/` |
| 12 | Visual learning package: 30 modules with project-specific diagrams | `16_Engineering_Learning/`, `NLD-DC-001_VISUAL_LEARNING_INDEX.md` (status in §13) |
| 14 | Public portfolio update branch | §15 |

## 4. Partially completed
- **Navisworks clash work:** done in M11, but its classified results are not yet re-run on the latest IFC. Revit-API clash checks run on every model run (0 genuine / 0 unclassified at run 160440).
- **Drawings:** sketches only for civil/geotechnical. No reinforcement detail sheets per member.

## 5. Blocked (external register X1–X15)
- GI and winter groundwater;
- independent review;
- FEH rainfall (licensed);
- LLFA/EA consents;
- junction capacity;
- reverse docking (needs Aditya at the screen);
- supplier designs;
- Part L;
- fire approval;
- forklift data;
- the 350 mm footing correction (needs Aditya's decision).

## 6. Engineering defects discovered (M11–M14)
1. Footing top mat through pocket voids.
2. Hoop/link clashes.
3. Dock pits over F5.
4. Pond uplift at 23.5.
5. Road/apron corner (T17c-1).
6. Placeholder rail inside the gable beams.
7. Apron overlapping the yard wall.
8. External pads under pavements (C2).
9. Tie through the REI wall head (C3).
10. Office slab coefficients unconservative.
11. Zone H suction error.
12. Rails sized on the purlin table.
13. Gatehouse concrete mislabelled.
14. Footing level gap mis-stated (0.20 → 0.35 m).

## 7. Defects resolved
- **In model and documents:** 1, 2, 3 (by detail + model trim), 4 (ballast design), 5, 6, 7, 11, 12, 13, 14.
- **Shown adequate:** 10 (steel adequate on the plate envelope).
- **Design notes only:** 8, 9.
- **Not modelled:** the 350 mm level itself (X14).

## 8. Assumptions changed
- Side-rail capacities: catalogue side-rail table instead of the purlin proxy.
- Pond: monitoring only → ballast B (choice delegated by Aditya).
- Forklift FL3 introduced.

## 9. Key calculation results

| Item | Result |
|---|---|
| Office slab plate (A/B) | 0.96 / 0.71 |
| Forklift column | 0.32 bending, 0.54 shear; footing sliding 0.81 full passive |
| Canopy LTB | 0.62 |
| Pond | 1%+40% peak 23.39, freeboard 0.31 m, uplift 1.02 |
| Dock wall sliding | 0.55 (alternative 0.50–0.71) |
| Side rails | 0.84 / 0.88 |
| Roof panel | 0.34 |

## 10. Model changes (this block)
- **Run 155557:** gatehouse roof retyped to C40/50.
- **Run 160440:** 80 purlin/rail placeholders relabelled.
- **Run 205629 (D1v):** pond membrane at 22.20 + ballast 22.20-23.00 (replaces EN-POND-LINER); 3 accessible bays, 9 EV-ready bays, charger post, cycle shelter (M12). COMMITTED, 0 failed, 0/0 warnings.
- **revise.py fix (D1v):** the HC09 gatehouse routine no longer forces the roof back to 'DC RC Slab 200' when it carries its own C40/50 duplicate type; this stops 44 gatehouse rebar sets being rebuilt every run. Confirmed by run 000805 (created 0).
- **Earlier today:**
  - pocket top mats;
  - HT3E/JL3;
  - terrain mesh;
  - lat/lon;
  - IFC georeference;
  - pit bases;
  - rails at 9.6 m removed;
  - apron at the wall face;
  - corner taper.

## 11. Verification results
See the M13 report. Software cross-checks:
- Robot (beam, column, frames, slab plate);
- Navisworks (2 538 clashes, 0 unclassified);
- Vehicle Tracking (forward runs).

## 12. Final scoring table
`01_Project_Management/M14_scoring_results.md`.

| Measure | Value |
|---|---|
| Engineering | 59.6% |
| Model (mean M) | 68.7% |
| Calculations (mean C) | 75.8% |
| Verification (mean V) | 20.1% |
| Drawings | 79% |
| Site evidence | 20% |
| Independent assurance | 0% |
| Interview | 100% of target |
| Portfolio publication readiness | update branch prepared (§15); main changes only on merge |

## 13. Deliverable inventory
- **Index:** `MASTER_DELIVERABLE_INDEX.md` (generated from the repository).
- **Learning package:** 30 module folders; READMEs completed by the end of the block (see `NLD-DC-001_VISUAL_LEARNING_INDEX.md` for per-module status).

## 14. Remaining external requirements
`21_External_Requirements/NLD-DC-001_EXTERNAL_REQUIREMENTS_REGISTER.md` (X1–X15).

## 15. GitHub commit references
**Private `BIM-Automation-Workspace`, branch `dc-master-delivery`:**

| Commit | Content |
|---|---|
| 69d8003 | Restructure |
| 87d9187 | M11–M13 checkpoint |
| a91a37d | M13 QA |
| 74daa59 | D1v sync: pond ballast + parking, QA matrix 17/3/1, visual learning index, learning links re-pointed |
| later | Further syncs (see `git log`) |

**Public `NLD-DC-001-Portfolio`:** branch `m11-m14-update`, commit 3a612f8 (from main 41734ec): README, docs/m10-m14, 7 new images. Not merged; Aditya merges.

## 16. Recommended next actions
1. Merge `dc-master-delivery` (private) and `m11-m14-update` (public) after review.
2. **Decide on the footing level correction (X14).** The options are:
   - **A:** leave it as a documented limitation;
   - **B:** a supervised model session to lower the pads 350 mm, with rebar/pocket/stub rebuild.
3. 30 minutes at Vehicle Tracking: reverse into D8 and outbound (X7).
4. Parking items: 3 accessible bays, 9 EV-ready bays, charger and cycle shelter now modelled (D1v, run 205629). Still open: driver walkway and footway crossing.
5. Alternative checks for the forklift (energy method) and pond uplift (second method).

## 17. Exact user actions required
1. Review and merge the two pull requests (links in the GitHub branch pages).
2. Choose X14 option A or B.
3. Run reverse docking in Vehicle Tracking: Civil 3D 2027, open `07_Highways/T17b_Vehicle_Tracking_Base.dwg`, Park Vehicle into D8; or ask Claude to drive it with you watching.

## Addendum A — 2026-11-30 00:23 (Europe/London)
Work after the main report, on Aditya's instruction "finish as much as possible".

| Item | Result | Evidence |
|---|---|---|
| D1v saved | Pond membrane + ballast, 3 accessible bays, 9 EV-ready bays, charger, cycle shelter; saved 30/11 00:07:44; re-run `run_20261130_000805` created 0 (gatehouse rebar ping-pong fix confirmed) | run logs |
| M13b alternative checks (same author, different method; not independent) | Forklift: Annex C dynamic force 0.2–0.4 of static 5W (static governs); fibre-integration M_Rd within 0.4% of M11-P2; sliding 0.85 with tan δ (M11-P2's 1.03 is the cautious bound). Ground slab: Westergaard first-crack stresses near or above plain flexural strength at rack legs near joints, so local cracking is expected and the fibre post-crack capacity is essential (HC12 ULS unchanged). Pond: FoS 1.13 agrees, but the limit is 23.52 m AOD at 18 kN/m³ (0.02 m margin) and 17 kN/m³ fails: **specification tightened to γ ≥ 19 kN/m³ tested** | `05_Structural_Engineering/M13b_alternative_checks_results.md`; M11-P1 addendum |
| Verification register | 0 self-check-only rows (was 3); all rows have an alternative calculation or a software cross-check; still 0 independent | M13 register |
| D1w pedestrian routes | Drivers' walkway apron → gatehouse (CV-WALK-DRV1/2); 2 m footway A605 → car park on the side away from HGVs (CV-FOOT-ACC/RD). `run_20261130_002032` COMMITTED, 4 created, 0 failed, 0/0 warnings, no clash pairs for review; 4 LD 150 slabs in IFC 002041; saved 00:21:51 | run log, clash report |
| Consistency matrix | 22 rows: 18 match, 3 documented mismatch, 1 partial | M13 matrix |
| Scores | Engineering **60.1%** (was 59.6%), ceiling 64.0%, preliminary 75.1%, mean M 69.3%, mean C 76.1%, mean V 21.1%, independent 0% | `01_Project_Management/M14_scoring_results.md` |

Still open: X14 footing level (default kept: documented limitation, option A), reverse docking swept path (needs Aditya at Vehicle Tracking), Navisworks re-run on the latest IFC, and the external items X1–X15.
