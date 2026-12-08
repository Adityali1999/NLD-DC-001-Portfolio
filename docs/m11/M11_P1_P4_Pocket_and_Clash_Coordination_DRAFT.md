# M11-P1 / P4: pocket footing rebar correction and clash coordination (DRAFT)

| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Date | 29 November 2026 |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

Evidence: model issue 29/11/2026 (all issued, 0 failed, warnings 0/0); clash reports clash 20261129 041955, `_054819.md`, `_055019.md`; model saved 29/11/2026 05:50:48 (11.1 MB).

## 1. Defect M10-B5: footing top mat through the pocket voids (fixed)

| Item | Before (D1q) | After (D1r, model update + 054913) |
|---|---|---|
| Top mat H12 @ 200 both ways (565 mm²/m) | Continuous through the 750 x 750 x 1250 pocket void | Bars crossing a pocket cut 81 mm outside the pocket face (`rebar._cut_top_mat`, marks `T{X/Y}{group}{a/b/c}`) |
| Top pocket hoops 4 H16 | z from top −300 to −60: crossed the top mat | From −300 to −105 (`config.POCKET_HOOP_TOP`), marks HT2 / HT3E |
| Grid-5 joint links H12 | JL (crossed the mats) | JL3, 3 mm placing gap to the hoops |
| Bar sets with segments inside a pocket void | many (M10-B5) | **0** (clash check 1) |
| Rebar-to-rebar clashes in pocket footings (overlap > 0.5 mm) | not checked | 144 HT2E/JL2 (041855) → 144 JL2/HT3E, 2.0 mm overlap (054713) → **0** (054913); 35 088 intentional contacts (crossing layers) |

Cause of the last 144: the JL links sat exactly r1 + r2 = 14 mm from the inner hoop legs; Revit's closed-stirrup geometry put the east hoop leg 2 mm closer. Fixed with a 3 mm placing gap (the cut-loop start was moved to the outer leg as well, HT3E).

### Trimming, anchorage, cover, spacing, load transfer (per pocket, each direction)

| Check | Value | Result |
|---|---|---|
| Bars cut by one pocket (750 mm wide at 200 mm centres) | 4 H12 = 452 mm² | |
| Trimming steel each side of the opening (cut area / 2) | 226 mm² needed | 4 H16 top hoop legs = 804 mm² per side, **OK** |
| Top steel demand (HC03 / M10-B5) vs remaining uncut bars over 3.5 m | 95 mm²/m x 3.5 = 333 mm² vs 14 H12 = 1 583 mm² | **OK**: the cut bars are not needed for strength (crack control only) |
| Anchorage of the cut ends | Bars end 81 mm beyond the pocket face (33 mm past the hoop centreline), above the hoops | Ends are unstressed (previous row); no lap with the hoops required **[engineering judgement]** |
| Cover | Top bars 50 mm (`REBAR_COVER_FOOTING`); hoops 105 mm below top | Hoops clear of both mat layers (vertical gap ≥ 23 mm) |
| Spacing | Mat 200 c/c unchanged away from pockets; hoop/link gap 3 mm placing tolerance | ≥ max(bar dia, d_g + 5) **not met at the hoop/link touch points**: links are tied to the hoop legs (normal practice for bundled tie points) **[CHECK in detailing]** |
| Local load transfer | Column → 50 mm grout bed → pocket base → footing; moments by the pocket-wall couple (hoops in tension, HC03) | Top mat is not in the load path; unchanged by the cut |

## 2. Clash coordination (in-model checks)
**Zero Revit warnings did not mean zero clashes:** model update had 0 warnings and still 144 rebar clashes and 157 unclassified solid intersections.

| Class (model update) | Pairs | Status |
|---|---|---|
| Column stub through ground slab (isolation joint) | 66 | Intentional |
| **Pad top modelled at FFL vs warehouse/office/dock slab (M11-L1)** | 61 | **Modelling limitation**: real pad top at the slab soffit (−0.20). Revit moves footings with their columns (project log 28/11/2026), so the pads cannot be lowered. Effect: about 54 x 3.5 x 3.5 x 0.2 ≈ 132 m³ double-counted concrete in model quantities. BBS unaffected. |
| Embedded stub in its pocket footing | 60 | Intentional |
| Envelope on frame; office/gatehouse frame joints; tie placeholders; pavements on formation | 75 | Intentional |
| Bollard base cast into footing | 15 | Intentional |
| Dock wall / base / key pieces at monolithic corners | 9 | Intentional |
| **Dock leveller pits 4 and 5 over joint footing F5** | 6 | **GENUINE** (below) |
| Unclassified | **0** | |

### Genuine clash M11-C1: leveller pits 4 and 5 vs footing F5 (grid-5 joint)
Pits 2.0 m wide at x 36.0–38.0 and 42.0–44.0 m, base −0.80; F5 footing 4.5 m wide (x 37.75–42.25), y 53.25–56.75. **Overlap 250 mm in plan over 1.75 m**, even with the real pad top at −0.20.

| Option | What changes | Effect | Safe? |
|---|---|---|---|
| **A: step the F5 footing top down to −0.80 under the two 250 mm strips (pit base cast on the footing)** | Footing detail only; top mat locally lowered | No layout change; footing loses about 0.1 m³ per side; pit walls bear on the footing (load small) | Yes, with a detail check **[recommended]** |
| B: move docks 4 and 5 outward 350 mm | DOCK_CENTRES_X; doors, levellers, shelters, markings move | Door centres 3.65 m (about 0.65 m between 3.0 m doors): tight for shelters | Yes, but reworks the envelope and docks |
| C: narrow F5 to 4.0 m | Footing retype | Bearing area −11% on the most loaded joint footing; HC15/HC16 re-check | Not without re-check |

Status: **option A adopted [Decision 29/11/2026]. Pit 4/5 bases trimmed in the model (DK-PIT4/5-BASE2, model issue 29/11/2026, issued, 0 failed, 0/0 warnings, saved 08:01:40); clash report clash_20261129_080111: 0 genuine, 0 unclassified. F5 step checked in M11 C1 F5 step detail (step face use 0.01); the step itself is not modelled (M11-L1).**

## 3. Not done (stated, not hidden)
- **Navisworks clash run not done**: Navisworks Manage 2026 is installed but was not run at this stage. The in-model clash checks above cover structure, rebar in pocket footings and generic placeholders; they do not cover MEP (none modelled), tolerance-based soft clashes or the full rebar set outside pocket footings.
- Rebar clash check limited to pocket footings (331 806 segment pairs); beams, columns and slabs not checked bar-to-bar.
