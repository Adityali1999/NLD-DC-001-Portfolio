# M11-P2 structural checks: forklift impact, canopy uplift LTB, office slab plate model (DRAFT)

| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Date | 29 November 2026 |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

Scripts and results: M11 P2 forklift canopy calc / results; M11 P2 robot slab plate / M11 P2 robot slab plate results; Robot models `M11_P2_slab_A_h100/h50/h25.rtd`.

## 1. Forklift accidental impact on internal warehouse columns
Basis: BS EN 1991-1-7:2006+A1 4.4 with UK NA NA.2.21 (recommended value): **F = 5W at 0.75 m** above floor; W from BS EN 1991-1-1 Table 6.5. Accidental combination, γ_c 1.2, γ_s 1.0 (EC2 Table 2.1N). **Forklift class FL3 (W = 69 kN) [ASSUMED: 2.5 t counterbalance / reach trucks; confirm with the operator].**

| Check (600 x 600 C40/50, 12H25, H10 @ 300, cantilever fixed in pocket) | Action | Resistance | Use |
|---|---|---|---|
| Base bending | F 345 kN x 0.75 = 259 kNm | M_Rd 799 kNm (N = 318 kN) | **0.32** |
| Shear, load near support (β = 0.42) | 144 kN | V_Rd,c 268 kN | 0.54 |
| Shear, links only (no β), 4 legs H10 @ 300 | 345 kN | V_Rd,s 633 kN | 0.54 |
| Pocket / footing moment | 259 kNm | ≤ HC02 wind ULS 404 kNm already designed (HC03) | covered |
| **Footing sliding** | 345 kN | friction 243 + half passive 92 = 335 kN; full passive 427 kN | **1.03 / 0.81** |

Result: column section OK for FL3. **Footing sliding governs: OK only with full passive resistance (about 10–20 mm movement, acceptable for an accidental action [ASSUMED]) or slab restraint.** Classes: FL4 (500 kN) bending 0.47 but shear β-route 0.78 and sliding fails; FL5/FL6 fail shear. **Recommendation: steel column guards (or rack-end protection) on aisle columns for FL4+ trucks, and in any case to protect finishes.** Dock-line canopy columns are protected by bollards (HC07).

## 2. Canopy beam UB 305 x 165 x 40 S355 under uplift (cross-check of HC07 Part 2)
Uplift 1.0G − 1.5W: M = 54 kNm hogging, bottom flange in compression, unrestrained over 7.0 m (purlin torsional restraint ignored).

| C1 assumption | M_cr | λ̄_LT | χ_LT,mod (UK NA 6.3.2.3, curve b) | M_b,Rd | Use |
|---|---|---|---|---|---|
| 1.13 (UDL at shear centre; HC07 basis) | 88 kNm | 1.58 | 0.393 | 87 kNm | **0.62** (matches HC07) |
| 1.00 (uniform moment, lower bound) | 78 kNm | 1.68 | 0.353 | 78 kNm | 0.69 |

Uplift acts through the deck on the top (tension) flange: stabilising. **OK in both cases.** The HC07 [TBC] flag on line 30 is closed by HC07 Part 2 and this cross-check.

## 3. Office slab: Robot plate (shell) model vs HC04 (the M10-B8 19% discrepancy)
Model A: 250 mm C32/40 plate (E 33 GPa, ν 0.2), 4 x 3 bays of 5.0 m, rigid line supports on every grid line (pinned), own regular quad mesh; G 7.25 kN/m² everywhere, Q 3.5 kN/m² per bay (12 cases), ULS envelope 1.35G + 1.5 x adverse bays by superposition. Moments are node averages over the adjacent elements.
### Mesh convergence (ULS envelope, kNm/m)

| Location | h 1.0 m | h 0.5 m | h 0.25 m | Change 0.5 → 0.25 |
|---|---|---|---|---|
| First interior support x = 5, middle row (hogging) | 19.75 | 21.62 | **21.68** | +0.3% |
| First interior support x = 5, edge row (beside corner panels) | 24.66 | 25.44 | **25.62** | +0.7% |
| Central support x = 10 | 19.55 | 21.30 | **21.35** | +0.2% |
| First interior support y = 5 (Y) | 19.96 | 21.79 | **21.86** | +0.3% |
| End span, corner panel (sagging) | 13.23 | 12.26 | **12.09** | −1.4% |
| End span, middle row | 9.88 | 9.62 | **9.39** | −2.4% |
| Interior span | 9.55 | 9.80 | **9.54** | −2.7% |

Converged at h = 0.25 m (support moments within 1%, span moments within 3%).
### Comparison and explanation

| Location | Plate (h 0.25) | M10-B8 strip | HC04 coefficients | Plate vs HC04 |
|---|---|---|---|---|
| First interior support | 21.7 (middle row) to 25.6 (edge row) | 21.0 | 17.7 | **+23% to +45%** |
| Central support | 21.4 | 15.8 | 17.7 | +21% |
| End span | 9.4 to 12.1 | 15.2 | 13.5 | −30% to −10% |
| Interior span | 9.5 | 9.6 | 13.5 | −29% |

**The 19% is explained, and HC04's coefficients are unconservative at the supports:** the BS 8110-style two-way coefficients (Table 3.14 type) assume about 20% moment redistribution from supports to spans, averaged over the middle strip; the elastic plate has none, so support moments are higher and span moments lower. The strip (M10-B8) sits between the two because it ignores two-way torsion. Peaks are at the line-support centreline; at the 300 mm beam face they would be about 10% lower (EC2 5.3.2.2(4)) **[not taken]**.
### Reinforcement verification (H10 @ 250 top and bottom both ways, 314 mm²/m; cover 25 [HC04])

| Moment | d (inner layer) | A_s,req = M / (0.87 f_yk 0.95 d) | Provided | Result |
|---|---|---|---|---|
| 25.6 kNm/m hogging (worst, edge row) | 205 mm (HC04 d 215 less one bar) | 302 mm²/m | 314 | **OK (0.96)** |
| 21.7 kNm/m hogging (typical) | 205 mm | 256 mm²/m | 314 | OK |
| 12.1 kNm/m sagging (corner panel) | 205 mm | 143 mm²/m | 314 | OK (minimum governs) |

**H10 @ 250 is confirmed with the elastic plate moments, but with only 4% reserve at the supports beside the corner panels.** No redistribution is needed. Deflection and cracking were not re-checked with plate moments.
### Model B (300 x 600 beams as bars on the grid lines, columns as point supports): done 29/11/2026 10:48
The first attempt returned zero results because the bars were numbered 1..N and overwrote the 12 panel objects (Robot shares object numbers between bars and panels). Bars renumbered from 1001; calc status −1 (success), mid-panel G deflection 0.64 mm.

| Location (ULS, kNm/m) | B h 0.5 | B h 0.25 | A h 0.25 (rigid) | Envelope A/B |
|---|---|---|---|---|
| First interior support x = 5, middle row | 18.69 | 18.91 | 21.68 | 21.7 |
| First interior support x = 5, edge row | 13.79 | 13.94 | 25.62 | 25.6 |
| Central support x = 10 | 14.46 | 14.64 | 21.35 | 21.4 |
| First interior support y = 5 | 17.22 | 17.42 | 21.86 | 21.9 |
| End span x = 2.5, middle row (sagging) | 18.34 | 18.25 | 9.39 | 18.3 |
| End span x = 2.5, corner panel | 17.81 | 17.72 | 12.09 | 17.7 |
| End span y = 2.5 (Y) | 19.00 | **18.91** | 9.55 | **18.9** |
| Interior span x = 7.5 | 11.71 | 11.59 | 9.54 | 11.6 |

Converged (h 0.5 → 0.25 within 1.5%). Beam flexibility moves moment from the supports (−14% to −46% at mid-beam) to the spans (up to +98%). The beams are concentric rectangles without a T-flange or offset, so B is the softest bound; the real slab lies between A and B.
**Reinforcement on the A/B envelope:** hogging 25.6 kNm/m (A) → 302 mm²/m (0.96); **sagging 18.9 kNm/m (B) → 223 mm²/m (0.71)**; both within H10 @ 250 (314). **H10 @ 250 confirmed for both support assumptions.** HC04's span coefficient (13.5) is unconservative for flexible beams (18.9, +40%), as its support coefficient is for rigid ones: the minimum steel covers both.
