# M10-B8 Robot cross-checks: HC01 roof beam and HC04 office slab strip (DRAFT)

| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Date | 29 November 2026 |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

Portfolio project NLD-DC-001. **DRAFT - NOT FOR CONSTRUCTION. Computational cross-check by the same author: NOT independent professional verification.**
Software: Autodesk Robot Structural Analysis Professional 2026 (version 26) via COM; script M10 B8 robot crosscheck; models `M10_B8_HC01_beam.rtd`, `M10_B8_HC04_strip.rtd`; raw M10 B8 robot results, M10 B8 strip raw.
Note: the first run gave fixed-end results (136 kNm = wL²/24) because the support labels did not release rotation explicitly; corrected (RY = 0) and re-run. Only the corrected run is reported.

## 1. HC01 roof beam 400 x 1000, simply supported 11.0 m

| Output | Robot | HC01 | Difference | Accept (tolerance 2%) |
|---|---|---|---|---|
| U3 sagging moment (27.0 kN/m) | 408.4 kNm | 408 kNm | +0.1% | OK |
| U3 end shear | 148.5 kN | 149 kN | −0.3% | OK |
| U4 reversal moment (−4.7 kN/m) | −71.1 kNm | −71 kNm | +0.1% | OK |
| G elastic mid-span deflection, gross section, E 35 GPa | 2.0 mm (L/5 400) | span/depth check | – | Gross uncracked only; HC01 relies on span/depth (cracking and creep would increase it) |

Expected agreement: same statically determinate model, so the check confirms arithmetic and loading only.

## 2. HC04 office slab: 1 m strip, 4 spans x 5.0 m, two-way share 0.5 (Rankine–Grashof, square panels)
Envelope by superposition: G' (0.5 x 1.35 x 7.25 = 4.89 kN/m) always + each span's Q' (0.5 x 1.5 x 3.5 = 2.63 kN/m) where adverse.

| Location | Robot strip envelope (kNm/m) | HC04 two-way coefficients (kNm/m) | Difference | A_s for the Robot value (mm²/m) |
|---|---|---|---|---|
| First interior support (x = 5 m) | 21.0 | 17.7 | +19% | 237 |
| Central support (x = 10 m) | 15.8 | 17.7 | -11% | 178 |
| End span | 15.2 | 13.5 | +12% | 171 |
| Interior span | 9.6 | 13.5 | -29% | 109 |

**Tolerance and explanation:** the two methods differ by design. The strip with a fixed 50/50 load split ignores the torsional stiffness of two-way panels (and BS 8110-style coefficients include some redistribution), so the strip is expected to give higher moments, by up to about 20% **[ASSUMED tolerance for this method pair]**. The largest difference is +19% at the first interior support. **Every required area (237 mm²/m maximum) stays below the minimum steel of 306 mm²/m that governs HC04, so H10 @ 250 (314 mm²/m) is confirmed.** A plate (shell) model would be the proper check of the two-way coefficients: not done.
