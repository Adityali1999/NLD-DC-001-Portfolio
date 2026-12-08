# M10-B7 Governing load-combination audit (DRAFT)

| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Date | 29 November 2026 |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

Basis read from the licensed copies held locally (not reproduced): **NA to BS EN 1990:2002+A1:2005**, Table NA.A1.1 (ψ factors), Table NA.A1.2(A) (EQU: γG,sup 1.10, γG,inf 0.90, γQ 1.5), Table NA.A1.2(B) note (Expression 6.10 or 6.10a/6.10b "as desired"). The project uses **Expression 6.10** (γG 1.35, γQ 1.5) throughout: conservative against 6.10a/b.

## ψ factors used vs UK NA (verified 2026-11-29)

| Action | Used in the calcs | UK NA Table NA.A1.1 | Result |
|---|---|---|---|
| Roof imposed, category H | ψ0 0.7, ψ2 0; not combined with snow or wind | 0.7 / 0 / 0 (EN 1991-1-1 3.3.2) | Agrees |
| Snow, altitude ≤ 1 000 m | ψ0 0.5, ψ2 0 | 0.5 / 0.2 / 0 | Agrees |
| Wind | ψ0 0.5, ψ2 0 | 0.5 / 0.2 / 0 | Agrees |
| Temperature | ψ0 0.6 (HC15, marked [CHECK]) | 0.6 / 0.5 / 0 | **Agrees: [CHECK] closed** |
| Storage, category E (racking, T06) | ψ2 0.8 | 1.0 / 0.9 / 0.8 | Agrees |
| Office, category B (HC04, HC08) | ψ0 0.7, ψ2 0.3 | 0.7 / 0.5 / 0.3 | Agrees |
| EQU (HC05 uplift, HC07 pads, HC13) | 0.9 G favourable | γG,inf 0.90 | Agrees |

## Governing combinations by member

| Member (calc) | Governing ULS | Value | Use | Governing SLS | Gaps found |
|---|---|---|---|---|---|
| Roof beam 400 x 1000 (HC01) | **U3 1.35G + 1.5W_down + 0.75S = 27.0 kN/m** (doors open, internal suction); reversal U4 1.0G + 1.5W_up = −4.7 kN/m | M_Ed 408 / −71 kNm | as HC01 | Quasi-permanent G only (crack width 0.18 mm, T13); deflection by span/depth | None |
| Precast column (HC02, HC15) | C1 1.35G + 1.5W + 1.5·0.6T (wind leading) | 505 kNm (12H25, M_Rd 697) | 0.73 | Characteristic wind sway 16 mm (H/300 limit 33) | Vehicle impact not checked: internal forklift impact [TBC, EN 1991-1-7] |
| Pocket / joint footings (HC03, HC16, T06) | DA1-C1 1.35G + 1.5W; DA1-C2 1.0G + 1.3W | bearing use ≤ 0.28 base, ≤ 0.85 all adverse | 0.85 | Quasi-permanent (G + 0.8 racking): settlement 17–34 mm | See A6 review |
| Bearings and dowels (HC05) | EQU 0.9G + 1.5W uplift (doors open) | 33 kN per dowel | as HC05 | – | None |
| Head ties (HC06, HC15) | 1.5W + 1.5·0.6T persistent (non-slip); accidental tie 110/150 kN | 56 kN vs slip 66 | 0.85 | – | None |
| Canopy steel (HC07, HC19) | Accidental snow drift G + A_d (beam); 1.0G − 1.5W uplift (base) | 159 kNm; uplift 34 kN | as HC07 | Sway H/329 characteristic | Uplift LTB on beam marked [TBC] in HC07 |
| Office slab (HC04) | 1.35G + 1.5Q_B | as HC04 | as HC04 | Quasi-perm G + 0.3Q (T13 uncracked) | None |
| Office frame (HC08, SA01) | 1.35G + 1.5Q (patterns) ± 1.5W (SA01, no ψ0 reduction: conservative) | beams 2–3H20 | ≤ 0.9 (SA01) | Wind sway 0.5 mm | SA01 envelope combined 1.35G + 1.5Q **and** ±1.5W together (no ψ0 reduction): more severe than 6.10 (1.35G + 1.5Q + 0.75W or 1.35G + 1.05Q + 1.5W), so it covers both: **closes the HC08 "covered by margin" note** |
| Gatehouse (HC09) | 1.35G + 1.5Q | 200 mm roof | as HC09 | Deflection governed (150 failed) | None |
| Ground slab (HC12) | 1.5 x racking point loads (TR34 style) | use 0.63 | 0.63 | – | TR34 not held: combination factors per TR34 unchecked |
| Dock wall (HC13) | DA1-C2 drained sliding; EQU overturning | sliding 0.55; EQU 2.64 | 0.55 | – | EQU used 0.9G: agrees with UK NA |
| Secondary steel (HC14) | 1.35G + 1.5Q; 1.0G + 1.5W uplift | purlin M 22.3 kNm | supplier | Deflection L/180 imposed | Selection pending (B2) |
| Joint tie (HC18), canopy base (HC19) | Accidental 150 kN; 1.0G − 1.5W | | 0.86 / 0.53 | – | None |

## Outcome
All ψ factors and partial factors used agree with the UK NA (the HC15 [CHECK] is closed). Two combination gaps remain, both outside the current scope: vehicle/forklift impact on internal columns (EN 1991-1-7, accidental) and canopy beam uplift LTB (HC07 [TBC]). One open note is closed: the office frame wind-plus-imposed combination is covered by the SA01 envelope.
