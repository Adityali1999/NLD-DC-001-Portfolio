# M11 Preliminary ground investigation specification (DRAFT)

| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Date | 29 November 2026 |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

Portfolio project NLD-DC-001. **DRAFT - scope for future validation, not a contract specification.**

It consolidates:
- T05 §10 (desk study GI scope);
- the UK public-data investigation (ground gas from the historic gravel pit 0.3–0.5 km south; bedrock conflict);
- M10-A6 (adverse groundwater 23.5 m AOD, settlement up to 53.4 mm);
- M11-P1 (pond ballast);
- M11-L1 (pad levels).

Basis: the intent of BS 5930 and EN 1997-2 (licensed texts not reproduced).

**Every item exists to close a named design uncertainty.** Each one is ranked:
- **A:** changes a size or level;
- **B:** confirms an assumption;
- **C:** construction or environmental.

## 1. Exploratory holes (about 14 positions; model coordinates in m)

| Ref | Type, depth | Position | Closes | Rank |
|---|---|---|---|---|
| BH1–BH4 | Cable percussion to 15 m or 5 m into competent clay/mudstone, SPT every 1.5 m, U100/UT samples in clay | Warehouse corners (0,0), (80,0), (0,55), (80,55) | Two-layer model A: gravel thickness, clay c_u profile; whether the Stamford Member or Upper Lias lies beneath (T05 conflict) | A |
| BH5 | As BH1 to 20 m | Grid-5 joint footing (40, 27.5) | Governing 53.4 mm settlement pad; consolidation parameters | A |
| BH6 | As BH1 to 10 m | Office (12, -8) | Office pads; office/warehouse differential (1/257 across the joint) | A |
| BH7 | As BH1 to 10 m | Pond centre (-30, 82) | Pond floor/liner level vs groundwater; ballast design (M11-P1 B) | A |
| WS1–WS5 | Window samples to 5 m | Apron, docks (40, 70), access road (100, 67), car park (50, -20), gatehouse (97, 76) | Pavement subgrade (T20 CBR assumption), dock wall founding (HC13) | B |
| TP1–TP4 | Machine trial pits to 3 m, pit-wall logging, plate load test at formation | Two warehouse pads, dock wall, apron | Gravel density, stability and inflow at 23.45 formation (M10-A6 sump pumping) | B/C |

## 2. In-situ testing

| Test | Where | Closes |
|---|---|---|
| SPT N with depth; energy-ratio certificate | All BHs | Gravel φ', settlement E' (T06 used E' 30–50 MPa) |
| Falling- or rising-head permeability | BH7 and two warehouse BHs | Pond underdrain option A discharge (1.8 l/s used an **assumed** k of 5 x 10⁻⁴ m/s); dewatering for 23.45 formations |
| BRE 365 soakage | Car park, WS4 | Infiltration (T21 assumed no infiltration) |
| CBR (plate or DCP) | Apron, road, car park | T20 pavement thickness |

## 3. Groundwater and gas monitoring

| Item | Duration | Closes |
|---|---|---|
| Standpipes with data loggers in BH1, BH5, BH7, plus one at the north site edge | **Over a full winter (October to April), plus a pre-construction summer reading** | Adverse 23.5 m AOD retained in M10-A6; pond uplift (M11-P1); dock key 22.90 and pad formations 23.45 relative to the water table. Monitoring **confirms** the assumption; it does not replace the ballast |
| Ground-gas monitoring (CH₄, CO₂, O₂, flow, atmospheric pressure) | 6 visits over 3 months, including falling pressure (CIRIA C665 intent) | Historic gravel pit 0.3–0.5 km south (UKPD correction 2); gas protection measures for the office and gatehouse |
| River level correlation (EA gauge data) | Same period | Groundwater–Nene continuity (T05) |

## 4. Laboratory testing

| Test | Samples | Closes |
|---|---|---|
| Classification: moisture content, Atterberg limits, PSD | All strata | Shrink–swell (gatehouse, kerbs), gravel fines |
| Undrained triaxial / consolidation (oedometer) | Clay U100s from BH1–BH6 | c_u,k 50 kPa at the top (T05) and settlement parameters |
| BRE SD1 suite: pH, water-soluble and total sulfate, total sulfur (pyrite) | Clay and groundwater | Concrete class: **AC-2s is assumed**; pyritic Upper Lias could raise it (T05) |
| Contamination screen (metals, PAH, TPH, asbestos) | Topsoil and any made ground | Reuse of the 2 400 m³ surplus and ballast soil (M11-P1 needs γ ≥ 18 kN/m³ compacted) |
| Compaction tests (Proctor) on site-won soil | Gravel and clay | Ballast density for the pond and platform fill |

## 5. Deliverables expected from the GI contractor
- **Factual report:** AGS 4 data and logs.
- **Interpretative report:**
 - ground model revision;
 - characteristic values;
 - groundwater regime;
 - gas risk;
 - aggressive ground.
- **Then the designer re-runs T05/T06, M10-A6 and M11-P1, and revisits the 350 mm pad level (M11-L1) once the as-designed formation is confirmed.**

## 6. Not included (state, do not assume)
- Geophysics (only needed if karst or old pit backfill extends onto the site).
- Pile tests (no piles proposed).
- An archaeology watching brief (planning condition, not geotechnical).
- Costs and programme (portfolio project).

See also `M11_Ground_Profile_DRAFT.png` (inferred strata against every foundation level).
