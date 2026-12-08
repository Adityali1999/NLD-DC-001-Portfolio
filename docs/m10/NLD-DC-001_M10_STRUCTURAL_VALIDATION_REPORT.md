# NLD-DC-001 M10 Structural Validation Report (DRAFT)

| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

Issued 2026-11-29 04:07 (Europe/London) as a self-check, **not independent**. Portfolio project, fictional client, real location (E 504 700, N 287 980). **DRAFT - PORTFOLIO DESIGN - NOT FOR CONSTRUCTION. No construction readiness or independent professional approval is claimed.** Target LOD 300.
Responds to: "Independent review response and M10 execution directive" (review of Rev 9 and the public-data investigation).

## 1. Completed M10 tasks and evidence

| Task | Outcome | Evidence (project calculations unless stated) |
|---|---|---|
| **B7** governing ULS/SLS combinations | All ψ and γ factors used agree with **NA to BS EN 1990 Tables NA.A1.1, NA.A1.2(A)/(B)** (read locally). Expression 6.10 used throughout (allowed, conservative). HC15 ψ0 [CHECK] closed. SA01 combined 1.35G + 1.5Q ± 1.5W (more severe than 6.10): closes the HC08 note. Gaps: forklift impact on internal columns; canopy beam uplift LTB | `M10_B7_Load_Combination_Audit_DRAFT.md` |
| **A6** reopened serviceability | 23.5 m AOD retained. Bearing 0.59; dock-wall sliding 0.62; pocket formations meet water; **pond liner uplift fails at 23.5** without ballast (0.6–0.77 m) or an underdrain. Combined-adverse settlement 53.4 mm (joint pad) vs about 50 guide; frame 1/746; office internal 1/552 (vs 1/500); office/warehouse 1/257 across the joint (no continuity). **No foundation redesign justified**; detailing requirements recorded in the DBR | M10 A6 |
| **B8** Robot cross-checks | HC01: 408.4 vs 408 kNm, 148.5 vs 149 kN, −71.1 vs −71 kNm (±0.3%). HC04 strip (two-way share 0.5): support 21.0 vs 17.7 kNm/m (+19%), span 15.2 vs 13.5 (+12%): within the method tolerance; minimum steel 306 mm²/m still governs, H10 @ 250 confirmed. First run had fixed supports (default restraint): found, corrected, re-run | M10 B8 documents (+ 2 Robot models) |
| **B2** purlins, rails, panels | Metsec 302 Z 23 purlins (gravity 0.89, uplift ≤ 0.60); rails 302 Z 23 (long walls, 0.83) and 342 Z 23 (gables, 0.86); KS1000 RW 100 mm (strength spare; thickness set by Part L). **Published catalogue data, not supplier approval** | `M10_B2_Purlins_Rails_Panels_DRAFT.md` |
| **B4** connection details | Dimensioned sketches: roof-beam bearing and dowel (HC05 layout A); head-tie fin lap with 3 M20 (HC06). One drafting error in the head-tie geometry (bolts drawn through the SHS) found and corrected | `M10_B4_bearing_detail.png`, `M10_B4_head_tie_detail.png` |
| **B5** pocket coordination | Hoop cover 40 mm to the pocket face and the joint central wall (138 mm between legs) OK. **Conflict found: the top mat (H12 @ 200) runs through every pocket void in the model**: 4 bars each way per pocket footing, 4 + 8 per joint footing. Structurally the cut bars are not needed (565 vs 95 mm²/m; hoops trim the opening), but the model is wrong there | M10 B5 pocket rebar check / results |
| **F1–F2** registers | Verification register separates self-check (SC), computational cross-check (CX) and independent review (IR: none). 16 assumptions registered with class and replacement route | `M10_F_Verification_and_Assumptions_Register_DRAFT.md` |

**Not repeated:** A1–A5, C2–C5, D1–D6 (done in Rev 8/9 work).

## 2. Engineering corrections from the review (applied)

| Topic | Correction |
|---|---|
| Groundwater | 23.5 m AOD retained as an adverse scenario (the UKPD "not credible" wording is withdrawn as a basis); consequences in §1 A6 |
| Foundations | A6 reopened; criteria justified (EN 1997-1:2004 Annex H informative values used previously; 2024 edition held but DRM-protected, not re-read) |
| Ground model | Kept preliminary; sandstone/siltstone (better) and quarry-infill (worse, unresolved without trial pits) scenarios documented |
| Drainage | Receiving system: gravity pipe about 300 m to the Nene floodplain, flap valve; consents TBC. CC +40% upper end (about 840 m³); freeboard 0.3 m; **exceedance routes not yet defined (gap)** |
| Highways | DfT figure is link AADF 2.7 km away, **not turning flows**; no junction capacity verified (T16 wording corrected) |

## 3. Calculation and model changes
Calculations: new M10 notes and scripts as §1; DBR rows (groundwater adverse, detailing requirements); calculation index row. **Model: no change in M10** (last checkpoint unchanged). Model fixes proposed for M11: cut the footing top mat at pockets.

## 4. Progress scores (reproducible)
Method unchanged: workstream = 0.20 M + 0.55 C + 0.25 V; if M is n/a, (0.55 C + 0.25 V)/0.80; if C is n/a, (0.20 M + 0.25 V)/0.45. Engineering = mean of workstreams 1–20. Script: M10 scoring; full table: M10 scoring results.

| Measure | Rev 9 | M10 | Projected ceiling (all remaining A/B tasks, no GI, no IR) |
|---|---|---|---|
| Engineering completion (historical formula) | 52.5% | **54.2%** | 60.5% |
| Preliminary engineering completion (M + C only, renormalised) | – | 71.1% | – |
| Computational and self verification (mean V) | – | 10.0% | – |
| Site-specific evidence (key parameters measured at the site) | – | 20% (2 of 10: LiDAR levels, flood zone) | 20% without GI |
| Independent professional assurance | 0% | **0%** | 0% |

Workstreams changed in M10 (M/C/V → score): 2 Primary framework 88/84/35 → 72.5; 3 Secondary 60/75/0 → 53.3; 5 Loading 30/80/40 → 60.0; 6 RC 84/86/10 → 66.6; 7 Foundations 85/90/5 → 67.8; 8 Connections 60/76/0 → 53.8; 11 Roofing 70/40/0 → 36.0; 12 Office 88/75/25 → 65.1; 18 Calcs n/a/97/20 → 72.9; 20 BIM QA 95/58/30 → 58.4. No historical score was changed.
**Verification ceiling justification:** V is graded 0 (none), about 20 (self-check by a second method), 30 to 45 (cross-check of governing members in commercial software), 60+ only with independent professional review, 100 independently verified and approved. Without IR, analysed structural workstreams can reach 35 to 45; civil, drainage, fire and drawings only about 0 to 10 (no software cross-check available). The resulting average is about 30, hence the 82.5% bound (M = C = 100, V = 30) and the 60.5% workstream-level projection.

## 5. Remaining limitations
No GI; no independent review; FEH, TR34, EN 1993-1-3/1-8, EN 1992-4, CIRIA C665 not held; supplier designs outstanding; Vehicle Tracking outstanding (you); pond decision pending (23.5 adverse case); exceedance routes undefined; pocket top-mat conflict in the model; forklift impact and canopy uplift LTB unchecked; `config.SITE_LAT/LON` is the old site point (Revit sun only).

## 6. Latest verified checkpoint
model issue 29/11/2026: issued, 0 failed, Revit warnings 0 / 0; model saved 2026-11-29 03:35 (10.9 MB); IFC `issued IFC model`. Unchanged in M10.

## 7. Outstanding tasks for M11 (proposal, not started)

| Task | Class | Est. |
|---|---|---|
| Pond decision (A6 options A–D) | Your decision | – |
| Model: cut the footing top mat at pockets (+ trimmers) and re-run | A/B | 1.5 h |
| Navisworks clash check of the IFC | B | 2 h |
| Exceedance flow routes on PF-01 | A | 1.5 h |
| Forklift impact on internal columns (EN 1991-1-7) | A | 1.5 h |
| Canopy beam uplift LTB (HC07 [TBC]) | A | 1 h |
| LiDAR terrain in Revit; levels and drainage sheets | B | 6 h |
| Office slab plate model in Robot (two-way check) | A | 2 h |
| Vehicle Tracking run | You | 2–3 h |

M10 wall-clock time: about 20 minutes (03:52 to 04:07), against the 14–15 h estimate. The estimate assumed manual drafting; most tasks were short scripts reusing existing calculations. Speed is not evidence of quality: every result above is a self-check or computational cross-check only.
