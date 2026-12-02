# Industrial Distribution Centre (NLD-DC-001): final delivery audit (Rev 8)
Audit 2026-11-28 18:10 (Europe/London). Read-only: the engineering model was not modified during this audit. Auditor: Claude (AI assistant that also built the automation and drafted the calculations): **not independent**. Portfolio project, fictional client, real location (east Oundle). **DRAFT - PORTFOLIO DESIGN - NOT FOR CONSTRUCTION.** Target LOD 300.

## Current status · D1w / M14 addendum

This Rev 8 audit records the 28 November 2026 checkpoint. Use the [M14 final delivery report and addendum](m14/NLD-DC-001_M14_FINAL_DELIVERY_REPORT.md) for current status.

- **Model and issue status.** D1w was saved on 30 November 2026 at 00:21:51 (Europe/London). It added the drivers’ walkway and the separate access footway. The public portfolio and GitHub Pages are now published. Earlier delivery blockers below are historical.
- **Engineering progress.** M14 reports 60.1% on its internal scoring method, with a 64.0% current ceiling and 0% independent verification. The D1w matrix records 18 matches, three documented mismatches and one partial match. Earlier Rev 8 percentages describe a different checkpoint.
- **Verification.** [M13b](m13/M13b_alternative_checks_results.md) provides alternative same-author checks, including the basis for specifying tested compacted pond ballast of at least 19 kN/m³. Latest IFC Navisworks re-run, ground investigation, independent engineering review and D8 reverse docking and outbound tracking remain open. The 350 mm modelled footing level discrepancy was retained as X14.
- **Portfolio material.** The PDFs in the [Technical Library](library.html) are earlier draft issues. Use the latest milestone reports for changes since those issues.

DRAFT · PORTFOLIO DESIGN · NOT FOR CONSTRUCTION · LOD 300

---

## 1. Progress summary (Rev 6 → now)
Method (unchanged since Rev 2): workstream % = 0.20 Modelled + 0.55 Calculated + 0.25 Verified (renormalised where a term is n/a). Figures below are **plain means of the workstream table**. Note: the Rev 6 (47%) and Rev 7 (52%) headlines used a weighting that cannot be reproduced from those documents; their plain means were 44.8% and 50.9%. Like-for-like plain means are given.

| Measure | Rev 6 | Now | Basis |
|---|---|---|---|
| Overall engineering design (workstreams 1–20) | 45% (headline 47%) | **52%** | Table §1a |
| Structural engineering (2, 3, 4, 5, 6, 8, 9, 10, 12) | 53% | **58%** | |
| Civil engineering (14, 15, 16) | 36% | **38%** | |
| Geotechnical engineering (7) | 62% | **64%** | T05, T06, T13b |
| Physical model (mean M) | 51% | **66%** | LOD 300 target |
| Engineering verification (mean V) | 3% | **8%** | Self-checks + Robot cross-check; no independent review |
| Engineering drawings (19) | 16% | **33%** | 6 PF sheets P01 |
| Portfolio publication readiness | 63% | **about 90%** | §5 |
| Interview readiness (22) | 50% | **62%** | 20 Q&As |

### 1a. Workstream table (now)
| # | Workstream | Rev 6 | Now | M | C | V | Change since Rev 7 (16:52) |
|---|---|---|---|---|---|---|---|
| 1 | Design basis | 65 | 68 | n/a | 96 | 5 | — |
| 2 | Primary framework | 65 | 70 | 88 | 82 | 30 | SA02 complete |
| 3 | Secondary framework | 39 | 45 | 60 | 60 | 0 | — |
| 4 | Stability | 64 | 71 | 85 | 84 | 30 | SA02; HC18 joint tie |
| 5 | Loading and analysis | 46 | 57 | 30 | 75 | 40 | SA02 |
| 6 | RC design | 61 | 65 | 84 | 86 | 5 | HC17 laps/anchorage, D1p |
| 7 | Foundations and geotechnics | 62 | 64 | 85 | 84 | 5 | T13b early-age cracking |
| 8 | Connections and reinforcement | 39 | 49 | 60 | 68 | 0 | HC17, HC18, BBS |
| 9 | Floor slab | 48 | 48 | 70 | 62 | 0 | — |
| 10 | Docks and walls | 55 | 57 | 80 | 75 | 0 | — |
| 11 | Roofing and cladding | 3 | 25 | 70 | 20 | 0 | — |
| 12 | Office and gatehouse | 59 | 64 | 88 | 75 | 20 | SA02 Model B |
| 13 | Operational layout | 40 | 42 | 60 | 55 | 0 | — |
| 14 | Roads, parking, HGV | 36 | 40 | 65 | 50 | 0 | — |
| 15 | Terrain and earthworks | 38 | 38 | 20 | 62 | 0 | — |
| 16 | Drainage and SuDS | 33 | 37 | 25 | 58 | 0 | — |
| 17 | Fire services | 26 | 38 | 40 | 55 | 0 | — |
| 18 | Calculations | 60 | 70 | n/a | 95 | 15 | Index, HC17, HC18, T13b, SA02 |
| 19 | Drawings and schedules | 16 | 33 | 75 | n/a | 0 | PF notes updated (18:01) |
| 20 | BIM coordination / QA | 40 | 57 | 95 | 55 | 30 | BBS export, 0-warning runs |
| 21 | Portfolio presentation | 41 | 58 | n/a | 85 | 0 | Case study not yet refreshed |
| 22 | Interview readiness | 50 | 62 | n/a | 90 | 0 | Q6/Q20 updated |

## 2. Execution results (final execution directive, Phases 1–7)
| Task | Status | Evidence | Remaining work | Est. time |
|---|---|---|---|---|
| 1 Consistency, DBR P30 | Completed | `05_Structural_Design/NLD-DC-001_Design_Basis_Report_DRAFT.md` Rev P30 + HC17/HC18/T13b rows | — | — |
| 2 Complete the model (envelope, site) | Completed (LOD 300) | run_20261128_161439 onward; D1o envelope | — | — |
| 3 Six engineering sheets | Completed | PF-01 to PF-06 P01, `Portfolio/PF_20261128_180137/` | Optional quality pass | 1 h |
| 4 Views, case study, summary | Completed, partly stale | `Portfolio/Case_Study/*_DRAFT.pdf` (6 + 1 pages) | Add HC17, HC18, T13b, BBS | 0.5 h |
| 5 Twenty interview Q&As | Completed | `Portfolio/Interview_Prep_20_Questions_DRAFT.md` | — | — |
| 6a SA02 commercial cross-check | Completed | `Calcs/SA02_compare_results.md`: 61/64, 3 by rounding | — | — |
| 6b Vehicle Tracking | Not done (user task) | T17b brief + base DXF | Run in Vehicle Tracking | 2–3 h (Aditya) |
| 6c Calculation index, consistency | Completed | `Calcs/CALCULATION_PACKAGE_INDEX.md` | — | — |
| 7 GitHub delivery | **Blocked** | §7 | Create repo | 0.2 h |
| Extra (after directive): T13b, HC17 + BBS, HC18 | Completed | Notes in `05_Structural_Design/Calcs/` | — | — |

## 3. Physical model audit (latest run run_20261128_180055, COMMITTED, 0 failed, warnings 0 / 0; saved 18:02:21, 10.9 MB)
| Element | Status |
|---|---|
| Primary framework | Modelled: 54+6 precast columns, 51 roof beams, SHS head ties, grid-5 joint pairs |
| Secondary framework | Purlins and rails as LOD 300 placeholders (supplier design) |
| Foundations and reinforcement | Pocket, joint, office and gatehouse footings; 1 362 rebar sets (BBS 73.8 t); pocket voids not cut (stubs) |
| Roofing and cladding | Deck and cladding with openings (LOD 300) |
| Docks, doors, canopy | 8 docks, levellers pits, dock/level/escape doors, steel canopy |
| Office and gatehouse | Frames, slabs, envelopes |
| Fire compartment wall | REI 30 placeholder on grid 5 + shutters |
| Roads, parking, HGV | Apron 40 m, access/car roads, fire route, 45 bays (pavement placeholders) |
| Terrain and earthworks | **Not modelled** (T19 calc only; Toposolid removed) |
| Drainage and pond | Pond modelled; pipe network **not** modelled (indicative on PF-01) |

Published model views (see the milestone reports for the latest model checkpoint):
![Exterior](assets/images/Cover_Exterior.png)
![Aerial](assets/images/Aerial_site.png)
![Interior](assets/images/Warehouse_interior.png)
![Structure](assets/images/Structural_framework.png)
![Foundations](assets/images/Foundations_and_reinforcement.png)
![Loading area](assets/images/Loading_dock_and_HGV_yard.png)

## 4. Engineering and documentation audit
| Item | Finding |
|---|---|
| DBR | Rev P30 (+ HC17, HC18, T13b register rows) |
| Calculation package | 18 hand checks HC01–HC18, SA01, SA02, T03–T21, T13/T13b, T14; indexed |
| Analysis / verification | SA01 own solver; SA02 Robot 2026 confirms (2D frames). **No independent engineer review** |
| Assumptions | No GI (ground assumed); FEH rainfall assumed; heat of hydration assumed (T13b); EN 1993-1-8/EN 1090-2, TR34, CIRIA C766 not held |
| Drawings | PF-01–PF-06 P01, notes current; PF-05 shows the joint tie as a note (sketch `HC18_slotted_joint_tie_detail.png`) |
| Warnings / clashes | 0 Revit warnings; intentional DirectShape contacts; no Navisworks clash run |
| Latest checkpoint | run_20261128_180055; IFC NLD-DC-001_DRAFT_20261128_180106.ifc |
| Inconsistencies | Case study and one-page summary predate HC17/HC18/T13b; laps modelled collinear; office bottom bars at interior columns exactly 10φ (1.00); `22_Headless` points at Project1.rvt |

## 5. Portfolio delivery
| Item | Ready? |
|---|---|
| Cover image | Nearly: exterior view usable, crop the empty sky |
| Six engineering sheets | Yes (DRAFT P01) |
| Structural analysis results | Yes (graphic + SA02 table) |
| Indexed calculation package | Yes |
| Case study (6 pages) | Yes, refresh with today's items |
| One-page summary | Yes, same refresh |
| 20 interview Q&As | Yes |
| Website materials | Partly: images and PDFs exist; no web page or repo |

## 6. Final publication decision
**READY WITH DOCUMENTED LIMITATIONS.**
Essential before publishing: (1) refresh case study + summary (0.5 h, 0 new scripts); (2) crop cover image (0.1 h); (3) create the GitHub repo (user, 0.2 h). Vehicle Tracking (2–3 h) strengthens but does not block. **Remaining: about 1 h for Claude + 0.2 h user; 0 additional scripts.**

## 7. GitHub delivery
- Local file: `C:\DC_Distribution_Centre_2026\18_Final_Delivery\GitHub_Delivery\INDUSTRIAL_DISTRIBUTION_CENTRE_FINAL_DELIVERY_AUDIT.md`
- **Blocked:** the GitHub connector is authenticated as `Adityali1999`, which has 0 public repositories; `BIM-Automation-Workspace` cannot be found (search: "resources do not exist or you do not have permission"). No file link or commit SHA exists. Nothing was created or pushed.
- Unblock: create the repository (or give the correct name / grant access), then the audit, roadmap and delivery files can be pushed.

DONE: model, calcs, sheets, case study, Q&As, SA02, T13b, HC17/BBS, HC18. NEXT: refresh case study, crop cover, publish. BLOCKED: GitHub repo; Vehicle Tracking (user).
FINISH → REVIEW → PUBLISH → NEXT PROJECT.

## Addendum 2026-11-29 01:01: GitHub delivery done
The MCP connector could not reach the private repo (Claude app authorized but not installed). Pushed instead with local git (Git Credential Manager, signed in by Aditya) to a new branch, `main` untouched.
| Item | Value |
|---|---|
| Repository | https://github.com/Adityali1999/BIM-Automation-Workspace (private) |
| Branch | `dc-portfolio-delivery` |
| Commit SHA | `8ce5f7050d371fefe143f18f2683bb5872645cfb` |
| Audit file | https://github.com/Adityali1999/BIM-Automation-Workspace/blob/dc-portfolio-delivery/projects/industrial-distribution-centre/INDUSTRIAL_DISTRIBUTION_CENTRE_FINAL_DELIVERY_AUDIT.md |
| Roadmap | https://github.com/Adityali1999/BIM-Automation-Workspace/blob/dc-portfolio-delivery/MASTER_PORTFOLIO_ROADMAP.md |
| Open a PR to merge | https://github.com/Adityali1999/BIM-Automation-Workspace/pull/new/dc-portfolio-delivery |

