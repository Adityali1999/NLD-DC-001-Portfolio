# NLD-DC-001 M12: Civil and specialist engineering report (DRAFT)
Written 2026-11-29 16:25 (Europe/London). Portfolio project, fictional client, real site east of Oundle. **DRAFT - NOT FOR CONSTRUCTION. Self-checked only; no independent review; no ground investigation.**

M12 built on the M11 civil work (terrain, pond, exceedance, Vehicle Tracking). Earlier studies are reused, not repeated:
- T16 site layout;
- T19 earthworks;
- T20 pavements;
- T21 drainage;
- HC12 floor;
- HC13 / T15 docks.

## 1. Terrain and earthworks (phase 4)

| Item | Result | Evidence |
|---|---|---|
| EA LiDAR terrain in Revit | Done in M11: TR-EXIST mesh, 39 x 35 points at 5 m | `lib/dc/terrain.py`, run 041855 |
| Lat/long, BNG, shared coordinates, IFC positioning | Done in M11: 1 m agreement; IfcProjectedCRS EPSG:27700 + IfcMapConversion | `04_Site_and_Geotechnical/M11_bng_check.py`, IFC 104949 onward |
| **Earthworks sections A-A, B-B, C-C (new)** | Existing DTM vs proposed finished surface computed from the model's config. Max fill 0.64 m (warehouse west), max cut 1.45 m (apron/pond). Consistent with the T19 zones (apron cut up to 1.2 m, warehouse fill up to 0.7 m) | `07_Civil_Engineering/M12_earthworks_sections.py`, `M12_Earthworks_Sections_DRAFT.png` |
| Existing topography / proposed grading plans | M11-C01 (0.5 m contours, finished levels, exceedance) | `08_Drainage_and_SuDS/M11-C01_levels_grading_drainage_DRAFT.png` |
| Cut-and-fill quantities | T19: cut 3 011 m³, fill 1 894 m³ at FFL 25.30, pond +1 300 m³ → surplus about 2 400 m³; **M11-P1 ballast uses about 1 800 m³ of it** | T19, M11-P1 |
| Terrain/foundation interfaces | TR-EXIST is pre-earthworks ground: Navisworks pairs classed intentional; proposed grading surface not modelled as a surface | M11 §5.1 |

## 2. Roads and highways (phase 5)
- **New review:** `07_Highways/M12_Highways_and_Circulation_Review_DRAFT.md`.
- **Parking:** 45 spaces counted from the model (43 + 2 accessible).
- **Gaps found (recommended additions, not modelled):**
  - probable shortfall of 1 accessible bay (5%);
  - **no EV charge point or cable routes** (AD S: more than 10 spaces);
  - no cycle parking;
  - undefined driver walkway and footway/crossing.
- **Segregation:** good by layout (HGVs north of the building, cars south).
- **Swept paths:** forward runs verified with Vehicle Tracking 2027 (FTA artic). Corner T17c-1 found and fixed (8 m radius; model taper CV-ACCESS-NE-TAPER). **Reverse docking not verified** (external requirement X7).
- **Junction capacity: not claimed** (AADF link flows only).

## 3. Drainage and SuDS (phase 6)

| Item | Status |
|---|---|
| Catchments, discharge 5 l/s, CC +25/+40% | T21 (rainfall depths are placeholders: X4) |
| Pond storage, freeboard, half-drain, blocked outlet | M11-P3: 760 m³ reproduced; 1%+40% peak 23.39 (0.31 m freeboard); half-drain 17.7 h; no overtopping with a blocked outlet |
| **Pond uplift at 23.5** | **Resolved by design: option B ballast** (0.8 m soil over the geomembrane at 22.20; 1.02 at γ 18). Choice delegated by Aditya; monitoring kept only as verification |
| Storage after mitigation | Unchanged: the floor stays at 23.00 (ballast sits below the floor) |
| Overflow / exceedance | North bank is the designated spill (existing ground 23.3) towards the Nene floodplain; apron exceedance N/NW; buildings 0.45–1.20 m above adjacent surfaces |
| Embankment stability | Pond in cut except a low (about 0.4 m) north bank: low risk [not calculated] |
| Network model | Not done (Civil 3D drainage network not built) |

## 4. Industrial floor and loading infrastructure (phase 7)

| Item | Status |
|---|---|
| Steel-fibre floor (HC12) | Outline to TR34 principles (TR34 not held); **supplier verification required (X8)**; settlement compatibility from M10-A6 (1/2074 long-wave, OK) |
| Dock wall (HC13 / T15 / T06) | **New M13 alternative check:** drained sliding re-derived from config geometry gives 0.71 (half passive) / 0.50 (full) against HC13/T06 0.55: consistent. No-key sliding fails (1.22) as HC13 found, so the key and the "no excavation in front" note are essential |
| Leveller pits vs F5 | Resolved (option A step; pit bases trimmed in the model) |
| Vehicle protection | Bollards at canopy columns (HC07); column guards recommended for FL4+ forklifts (M11-P2) |

## 5. Building coordination (phase 8)

| Item | Result |
|---|---|
| **Gatehouse concrete grade discrepancy** | **Fixed:** DBR materials row corrected; the gatehouse roof now has its own floor type 'DC RC Slab 200 GH C40/50' (run 155557, IFC 155606 checked) |
| Fire: compartmentation, escape, access | T14 outline; joint tie through the REI 30 wall head needs a fire-stopped penetration (Navisworks C3) |
| Office/warehouse interface | Movement joint 9.7 mm differential (1/257): ±15 mm slip detail required (M10-A6) |
| Drainage at the building line | Flexible joints / rocker pipes at every exit (30–53 mm settlement, M10-A6) |
| External pads under pavements (F1, F2, F8, F9) | Navisworks C2: design tops must be ≤ −0.75 under pavement build-up (not modelled; tied to M11-L1) |

## 6. Not done in M12 (external or deferred)
- Junction design (X6);
- reverse docking (X7);
- the drainage network model;
- the proposed-grading TIN in Civil 3D;
- parking/EV additions in the model;
- Part L (X9).
