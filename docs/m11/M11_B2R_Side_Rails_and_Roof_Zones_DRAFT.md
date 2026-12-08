# M11-B2R Corrections to M10-B2: roof zone H suction and side rails from the manufacturer's side-rail table (DRAFT)

| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Date | 29 November 2026 |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

Portfolio project NLD-DC-001. **DRAFT - NOT FOR CONSTRUCTION. Self-check against published catalogue data; not supplier design or approval.**

## 1. Roof panel suction, zone H (error in M10-B2 row 34)
- **The error:** M10-B2 labelled the row "zone H" but used the **zone I** purlin line load (1.37 kN/m). The zone H line load in HC14 is **2.46 kN/m** (ULS net uplift, 1.0G − 1.5W, purlins at 1.8 m).
- **Corrected characteristic suction:** w_k = (2.46 / 1.8 + 0.25) / 1.5 = **1.08 kN/m²**, not 0.67.
- **Panel check:** KS1000 RW 100 mm double span allows 3.19 kN/m² suction (unfactored, L/150), so the use is **0.34. Still OK.** Zone I (0.67 kN/m², use 0.21) was the value M10-B2 actually computed.
- The panel thickness is still set by Part L (100 mm, U 0.20 [Part L TBC]). Purlin uplift rows 15–17 were labelled correctly and stand.

## 2. Side rails: actual side-rail capacities (replaces the purlin-proxy assumption)
- **Source:** Metsec sleeved side rail system load table, https://www.metsec.com/products/purlins-side-rails/technical-details/load-tables/sleeved-side-rail-system-load-table/ (read 29/11/2026).
- **Table basis:** stated on the page as **"Working loads"**, with a deflection limit of span/150 and a cladding weight of 12.5 kg/m² on elevation. The main figure is the total working UDL per span in kN; the centre columns give the pressure capacity in kN/m² at 1.0, 1.5, 1.8 and 2.0 m rail centres.
- **Demand (HC14, governing doors-open cases):** ULS divided by 1.5 to give the characteristic (working) value, to compare like with like:
 - zone B at 1.8 m centres: 3.13 / 1.5 / 1.8 = **1.16 kN/m²**;
 - corner zone A at 1.2 m centres: 2.67 / 1.5 / 1.2 = **1.48 kN/m²**.

| Wall | Zone, centres | Demand (kN/m², working) | Section (table) | Capacity (kN/m²) | Use |
|---|---|---|---|---|---|
| Long walls, 10.0 m | B, 1.8 m | 1.16 | 302 Z 20 (24.92 kN; 7.86 kg/m) | 1.38 | **0.84** |
| Long walls, 10.0 m | A, 1.2 m | 1.48 | 302 Z 20: 24.92 / (10 x 1.2) | 2.08 | 0.71 |
| Gables, 11.0 m | B, 1.8 m | 1.16 | 302 Z 23 (26.22 kN) | 1.32 | **0.88** |
| Gables, 11.0 m | A, 1.2 m | 1.48 | 302 Z 23: 26.22 / (11 x 1.2) | 1.99 | 0.74 |

The table capacities already respect span/150, so the HC14 deflection requirement (L/150) is met.

**Revised selection:**
- **Long walls:** 302 Z 20 sleeved side rails. M10-B2 had 302 Z 23 on the purlin proxy, so this is one gauge lighter.
- **Gables:** 302 Z 23. M10-B2 had 342 Z 23, because the purlin proxy marked 302 Z 25 as "1.01 marginal" on deflection.

**Rail centres:** 1.8 m in general, 1.2 m in the 4 m corner zones (D-HC14-1 unchanged).

**Why M10-B2 differed:** the purlin table uses span/180 deflection loads and is laid out differently. The published side-rail table is the right source and gives more capacity at span/150.

**Limits:**
- Single-span versus sleeved arrangement, anti-sag/cleat details and fixings are for the supplier.
- The 12.5 kg/m² cladding allowance is assumed to cover the chosen wall cladding (to be confirmed).
- The table is assumed to cover the doors-open internal pressure case as a pure working load.

The model rail placeholder solids stay LOD 300 placeholders; their geometry is not changed by gauge.
