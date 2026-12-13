# Industrial Distribution Centre (NLD-DC-001): final delivery audit (Rev 8)

| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

Audit 2026-11-28 18:10 (Europe/London). Read-only: the engineering model was not modified during this audit. Audit type: self-check, **not independent**. Portfolio project, fictional client, real location (east Oundle). **DRAFT - PORTFOLIO DESIGN - NOT FOR CONSTRUCTION.** Target LOD 300.


> **Update 03/12/2026:** two limitations below are now closed. The surface-water network is designed (T22: layout, inverts, cover, footing clearance, long sections; 0 failures, 3 short links protected) and modelled in Revit/IFC, and the 54 pocket footings now have real pocket voids cut in the model (rebar unchanged). Rainfall is still assumed (FEH22 needed) and there is still no independent review.
## 1. Execution results (final execution directive, Phases 1–7)

| Task | Status | Evidence | Remaining work | Est. time |
|---|---|---|---|---|
| 1 Consistency, DBR P30 | Completed | NLD-DC-001 Design Basis Report Rev P30 + HC17/HC18/T13b rows | – | – |
| 2 Complete the model (envelope, site) | Completed (LOD 300) | model issue 28/11/2026 onward; D1o envelope | – | – |
| 3 Six engineering sheets | Completed | PF-01 to PF-06 P01, `Portfolio/PF_20261128_180137/` | Optional quality pass | 1 h |
| 4 Views, case study, summary | Completed, partly stale | `Portfolio/Case_Study/*_DRAFT.pdf` (6 + 1 pages) | Add HC17, HC18, T13b, BBS | 0.5 h |
| 5 Twenty interview Q&As | Completed | `Portfolio/Interview_Prep_20_Questions_DRAFT.md` | – | – |
| 6a SA02 commercial cross-check | Completed | `Calcs/SA02_compare_results.md`: 61/64, 3 by rounding | – | – |
| 6b Vehicle Tracking | Not done (user task) | T17b brief + base DXF | Run in Vehicle Tracking | 2–3 h (Aditya) |
| 6c Calculation index, consistency | Completed | `Calcs/CALCULATION_PACKAGE_INDEX.md` | – | – |
| Extra (after directive): T13b, HC17 + BBS, HC18 | Completed | Notes in the project records | – | – |

## 2. Physical model audit (model issue 28/11/2026, issued, 0 failed, warnings 0 / 0; saved 18:02:21, 10.9 MB)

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

Screenshots (actual exports from model update, `audit_img/`):
![Exterior](audit_img/Exterior_perspective.png)
![Aerial](audit_img/Aerial_site.png)
![Interior](audit_img/Warehouse_interior.png)
![Structure](audit_img/Structural_framework.png)
![Foundations](audit_img/Foundations_and_reinforcement.png)
![Loading area](audit_img/Loading_dock_and_HGV_yard.png)

## 3. Engineering and documentation audit

| Item | Finding |
|---|---|
| DBR | Rev P30 (+ HC17, HC18, T13b register rows) |
| Calculation package | 18 hand checks HC01–HC18, SA01, SA02, T03–T21, T13/T13b, T14; indexed |
| Analysis / verification | SA01 plane-frame analysis; SA02 Robot 2026 confirms (2D frames). **No independent engineer review** |
| Assumptions | No GI (ground assumed); FEH rainfall assumed; heat of hydration assumed (T13b); EN 1993-1-8/EN 1090-2, TR34, CIRIA C766 not held |
| Drawings | PF-01–PF-06 P01, notes current; PF-05 shows the joint tie as a note (sketch `HC18_slotted_joint_tie_detail.png`) |
| Warnings / clashes | 0 Revit warnings; intentional placeholder solid contacts; no Navisworks clash run |
| Latest checkpoint | model issue 28/11/2026; issued IFC model |
