# M13 Computational verification register (DRAFT)

| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Date | 29 November 2026 |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

Portfolio project NLD-DC-001.

**Verification levels used in this project:**
- **S:** self-check (author's calculation re-read or re-run).
- **A:** alternative calculation (a different method or tool within the same workflow).
- **C:** commercial software cross-check (Robot, Navisworks, Vehicle Tracking).
- **I:** independent professional review. **None exists. No row below is independently verified.**

| # | Component | Original calc | Key assumptions | Governing case | Alternative / software check | Result of comparison | Discrepancy explained / corrected | Level | Remaining limitation |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Roof beam BM 400 x 1000 | HC01 | Simply supported 11.0 m on pads; C40/50 | U3 1.35G + 1.5W_down + 0.75S, M 408 kNm | Robot 2026 bar model (M10-B8) | 408.4 vs 408 kNm (+0.1%); V 149 | First Robot run gave fixed ends (support labels): corrected, re-run | S, A, C | Deflection from span/depth only (gross 2.0 mm Robot) |
| 2 | Warehouse column C1 | HC02 + SA01 | Cantilever fixed in pocket, f_r1 base flexibility, P-Delta | 1.35G + 1.5W + 0.75S, MEd 405 kNm | Robot SA02 Model A (14 models: linear, P-Delta, 0.5/0.3 EI, tie slip) | Within 0.3–2.2% (61 of 64 outputs within tolerance; 3 outside by rounding) | – | S, A, C | Base stiffness depends on ground (no GI) |
| 3 | Global stability, sway | SA01 | Cantilever columns, head ties, joint at grid 5 | A-SLS sway | Robot SA02 | 5.1 vs 5.2 mm; tie-slip case 40.2 vs 41.1 mm | – | S, A, C | Erection-stage stability not analysed |
| 4 | Office frame (Y line) | HC08 / SA01 | 3 x 5 m bays, fixed/pinned bases, P-Delta | 15 ULS combinations | Robot SA02 Model B | Beam moments within 0.6%; columns within 3.1% | – | S, A, C | – |
| 5 | Office slab 250 mm | HC04 coefficients | Two-way coefficients with redistribution | ULS pattern loading | Robot strip (M10-B8) + plate models A (rigid) and B (flexible beams), mesh-converged (M11-P2) | Supports +23 to +45% vs coefficients (A); spans up to +40% (B) | **Explained:** coefficients assume redistribution and rigid supports. H10 @ 250 OK on the A/B envelope (0.96 / 0.71) | S, A, C | Beams without T-flange in B; deflection and crack width not rechecked with plate moments |
| 6 | Pocket footing 3.5 x 3.5 x 1.5 | HC03 → T06 | Two-layer ground model A, groundwater 22.5 (adverse 23.5) | Bearing, settlement 53.4 mm adverse | T06 two-layer re-check; M10-A6 serviceability | Bearing use 0.24 (T06); settlement 34 mm base / 53.4 mm adverse | 350 mm level discrepancy model vs design (M11-L1) **documented, not corrected** | S, A | No GI; no software geotechnical model |
| 7 | Pocket footing rebar | HC03 | Top mat through pocket (defect M10-B5) | Constructability | In-model clash check + Navisworks Clash Detective | 0 bars in voids; 0 rebar-rebar clashes in pockets; Navisworks 103 near-contacts (≤ 2 mm) in other hosts | **Corrected** (top mat cut, hoops lowered, JL3 gap 3 mm) | S, C | Near-contacts in beam-column joints to be resolved in detailing |
| 8 | Joint footing grid 5 + F5 step | HC16 + M11-C1 | Strut-and-tie central wall | Bearing 0.24 | M11 step check | Step face use 0.01 | Pit/F5 clash (6 pairs) **resolved by option A** | S, C | Step not modelled |
| 9 | Canopy beam UB 305 uplift LTB | HC07 Part 2 | C1 1.13, top flange restraint ignored | Uplift 54 kNm | Independent M_cr formula (M11-P2) | 0.62 (C1 1.13) / 0.69 (C1 1.0) | HC07 curve choice corrected earlier (0.78 → 0.62) | S, A | – |
| 10 | Forklift impact on columns | M11-P2 | FL3 assumed, F = 5W at 0.75 m | Accidental | M13b: Annex C dynamic formula F = v sqrt(km) (bracket on 5W); fibre-integration M_Rd with all 12 bars; sliding friction from tan delta | Dynamic F 69-138 kN at 1.5-3 m/s (0.2-0.4 of 5W): static governs; M_Rd 727/796 vs 729/799 kNm (-0.4%); sliding 0.85 (half passive, delta 2/3 phi) vs original 1.03 with mu 0.31 | Original mu 0.31 is the cautious bound; guards still recommended | S, A | Forklift class and speed from the operator; truck stiffness k assumed |
| 11 | Purlins / rails / roof panels | HC14 → M10-B2 → M11-B2R | Manufacturer tables (working loads) | Gravity 0.89; rails 0.84/0.88 | Manufacturer published tables | Purlin-proxy rails replaced by side-rail data | **Zone H suction error corrected** (0.67 → 1.08 kN/m², use 0.34) | S, A | Supplier design |
| 12 | Dock wall | HC13 / T15 + T06 Part 2 | Backfill phi' 35, q 10 kPa, gravel founding phi' 33, GW below base | Drained sliding with 500 mm key: C2 use 0.55 | Alternative re-derivation (same workflow) from config geometry (M13 dock wall alt check): sliding plane at the key underside | Use 0.71 (half passive) / 0.50 (full passive): brackets 0.55; no key 1.22 fails (as HC13) | – | S, A | Relies on passive in front of the key (no excavation within 1.5 m) |
| 13 | Ground slab (steel fibre) | HC12 | TR34 method (not held) | Racking legs, forklift wheels | M13b: Westergaard elastic first-crack stresses (no fibres) | Leg pair interior 4.43 MPa, leg at doweled joint 3.15 MPa vs plain flexural strength 4.20 (mean) / 2.94 (char.): local cracking expected at joints; yield-line ULS (with fibres) 0.61/0.63 unaffected | Not a contradiction: ULS relies on fibre post-crack moment | S, A | TR34 and supplier fibre data; k by plate test |
| 14 | Attenuation pond storage | T21 | 1% AEP +40%, 5 l/s, placeholder rainfall | 760 m³ | Alternative prismoidal stage-storage (M11-P3) | 760 m³ reproduced; peak 23.39, freeboard 0.31 m; half-drain 17.7 h | – | S, A | FEH22 rainfall needed |
| 15 | Pond uplift | M10-A6 → M11-P1 | Adverse groundwater 23.5 | Uplift 12.96/12.75 = 1.02 at γ 18 | M13b: global FoS and limiting groundwater level | FoS 1.13 at γ 18 (agrees); limit 23.52 m AOD (+0.02 m); γ 17 fails | Specification tightened to γ ≥ 19 kN/m³ tested (limit 23.59, FoS 1.19), M11-P1 addendum | S, A | Ballast density to be tested; winter groundwater (X2) |
| 16 | Earthworks | T19 | DTM 5 m, formation depths | Net surplus about 2 400 m³ incl. pond | M12 sections from the DTM vs config surfaces | Max fill 0.64 m, max cut 1.45 m on sections; consistent with T19 zones | – | S, A | Volume not re-integrated independently |
| 17 | HGV access | T17 (manual) | FTA 2016 artic | Inbound and north strip | Autodesk Vehicle Tracking 2027 (M11-T17c) | Pass after the corner fix | Corner defect T17c-1 **found and corrected** | S, C | Reverse docking not verified |
| 18 | Georeferencing | M11-P3 | BNG origin | – | Independent OS TM + Helmert transform; IFC MapConversion | 1 m agreement; EPSG:27700 in the IFC | Lat/lon corrected | S, A | – |
| 19 | Model–calculation consistency | config | – | – | M13 consistency matrix (21 rows after D1v) | 17 match, 3 mismatch (documented), 1 partial | Gatehouse grade fixed; purlin/rail labels fixed | S | Placeholder depths and the 350 mm pad level |
| 20 | BIM clashes | – | – | – In-model checks + Navisworks (2 561 → 2 538, 0 unclassified) | 2 genuine design notes (C2 pads under pavement, C3 tie through REI wall) | 2 placeholder errors fixed | S, C | MEP not modelled |

Summary:
- 20 components.
- With an alternative calculation (A): 16 (rows 10, 13, 15 added by M13b, 30/11/2026).
- With a commercial software cross-check (C): 10.
- Self-check only (S): 0.
- Independently reviewed (I): 0.

Every row now has at least an alternative calculation or a software cross-check. All are by the same author and workflow; none is independent.
