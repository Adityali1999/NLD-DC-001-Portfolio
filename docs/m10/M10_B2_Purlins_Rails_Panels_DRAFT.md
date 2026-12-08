# M10-B2 Preliminary purlin, side-rail and roof-panel selection from published manufacturer tables (DRAFT)

| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Date | 29 November 2026 |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

Selections are **preliminary, against published catalogue data only: they are not supplier design or supplier approval**. EN 1993-1-3 is not held; capacities are the manufacturers' published values. Demands from HC14 (DBR §8: q_p 0.81 kN/m², roof G 0.25, Q 0.6 kN/m², doors-open internal pressure).

## Sources (public)

| Source | URL | Basis stated by the source |
|---|---|---|
| Metsec sleeved purlin system load table | https://www.metsec.com/products/purlins-side-rails/technical-details/load-tables/sleeved-purlin-system-load-table/ | Ultimate UDL in kN per span, deflection loads (span/180, span/360), uplift capacity with 0, 1 or 2 rows of anti-sag rods; valid when fixed as Metsec's manual describes |
| Kingspan KS1000 RW data sheet (via distributor PIRS Ltd) | https://www.pirsltd.co.uk/wp-content/uploads/2019/07/12578_Kingspan_PIR_Trapezoidal_Roof_KS1000RW_Datasheet-_EN_UK.pdf | Unfactored load/span, BS EN 14509:2013, 0.5/0.4 mm steel; deflection L/200 pressure, L/150 suction; fixings checked separately |

## 1. Purlins: span 10.0 m between roof beams, double-span sleeved, spacing 1.8 m (0.9 m in corner and edge zones F, G)

| Case (HC14) | Demand per span | Metsec 302 Z 23 (10.0 m table) | Use |
|---|---|---|---|
| Gravity ULS 1.35G + 1.5Q: 2.23 kN/m | 22.3 kN | Ultimate UDL 25.06 kN | **0.89** |
| Imposed deflection (Q 0.6 x 1.8 = 1.08 kN/m, unfactored) | 10.8 kN | span/360 load 12.09 kN | 0.89 (L/360 met) |
| Uplift zone I: 1.37 kN/m | 13.7 kN | 1 row of anti-sag rods: 44.54 kN | 0.31 |
| Uplift zone H: 2.46 kN/m | 24.6 kN | 44.54 kN | 0.55 |
| Uplift corner F at 0.9 m centres: 5.30 / 2 = 2.65 kN/m | 26.5 kN | 44.54 kN | 0.60 |

Next size down (302 Z 20: 21.90 kN gravity) fails gravity (use 1.02). **Selection: Metsec 302 Z 23 sleeved, 1 row of anti-sag rods, 1.8 m centres (0.9 m in zones F and G).** Weight 9.00 kg/m.

## 2. Side rails (spacing 1.8 m; 1.2 m in the 4 m corner zones, D-HC14-1)
Assumption: the published purlin uplift capacities are used as a proxy for rail suction capacity (inner flange unrestrained in both cases). **Side-rail tables from the supplier must confirm this [TBC].**

| Wall | Demand (HC14, zone B, doors open) | Candidate (Metsec table) | Capacity | Use |
|---|---|---|---|---|
| Long walls, 10.0 m | 3.13 kN/m → 31.3 kN | 302 Z 23, 1 anti-sag row | 44.54 kN | 0.70 |
| Long walls, characteristic deflection | 31.3 / 1.5 = 20.9 kN | span/180 load | 25.06 kN | 0.83 (L/180; HC14 asked L/150: met) |
| Gables, 11.0 m | 3.13 kN/m → 34.4 kN | 302 Z 25, 1 anti-sag row (11.0 m table) | 46.01 kN | 0.75 |
| Gables, characteristic deflection | 22.9 kN | span/180 load 22.62 kN (302 Z 25) | | **1.01: marginal**: use 342 Z 23 (span/180 27.59 kN, uplift 40.03 kN with 1 row: uses 0.83 / 0.86) |

**Selection: long walls 302 Z 23; gables 342 Z 23 (11 m), 1 row of anti-sag rods each.**

## 3. Roof panels: Kingspan KS1000 RW, double span over purlins at 1.8 m

| Load (unfactored, as the table requires) | Demand | 80 mm core (U 0.25) | 100 mm core (U 0.20) |
|---|---|---|---|
| Downward: imposed 0.6 or snow (uniform, highest roof) **[DBR §8]** | ≤ 1.0 kN/m² | 2.88 | 3.18 |
| Suction, zone H: (1.37/1.8 + 0.25)/1.5 | about 0.67 kN/m² | 3.09 | 3.19 |
| Suction, corner F at 0.9 m purlins: (2.94 + 0.25)/1.5 | about 2.1 kN/m² | > 3.68 at spans ≤ 1.6 m | > 3.78 |

Panels have large spare capacity; **thickness will be set by Part L thermal requirements, not strength: 100 mm (U 0.20) proposed [Part L compliance TBC]**. Fastener numbers and pull-out in the corner zones are by the supplier (data-sheet note 4).

## Summary

| Item | Preliminary selection | Governing use | Supplier action |
|---|---|---|---|
| Purlins | Metsec 302 Z 23 sleeved @ 1.8 m (0.9 m in F/G), 1 anti-sag row | 0.89 gravity | Confirm system, cleats, bracing |
| Rails, long walls | 302 Z 23 @ 1.8 m (1.2 m in corners) | 0.83 deflection | Confirm with side-rail tables |
| Rails, gables | 342 Z 23 @ 1.8 m | 0.86 | Same |
| Roof panel | KS1000 RW 100 mm, double span | thermal | Fixings, Part L |

HC14's "indicative 2xx Z" sections are superseded by these catalogue-checked sizes. The model's purlin and rail placeholder solids remain LOD 300 placeholders (no change).
