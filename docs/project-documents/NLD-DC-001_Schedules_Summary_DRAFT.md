# NLD-DC-001 model schedules and quantity take-off (DRAFT)
Generated 2026-12-01 20:15 by `lib/dc/schedules.py` (phase 6f, read-only) from `NLD-DC-001.rvt`, design revision D1w. **LOD 300 placeholders: not for fabrication, procurement or pricing.** Volumes are Revit computed volumes or solid geometry; steel mass = volume x 7 850 kg/m3 only for true-section placeholders.

| Schedule | File | Rows | Total volume (m3) |
|---|---|---|---|
| FB02 precast and RC columns | `FB02_Precast_Column_Schedule_DRAFT.csv` | 84 | 217.5 |
| FB03 beams | `FB03_Beam_Schedule_DRAFT.csv` | 116 | 255.5 |
| FB04 foundations | `FB04_Foundation_Schedule_DRAFT.csv` | 83 | 1088.7 |
| FB07 steel placeholders | `FB07_Steel_Placeholder_Schedule_DRAFT.csv` | 161 | mass 2.0 t for true-section items only (UB beams, plates); SHS and Metsec Z members are solid placeholders, mass needs section tables |
| AR08 doors and windows | `AR08_Door_and_Opening_Schedule_DRAFT.csv` | 32 | - |
| FB13 quantity take-off | `FB13_Quantity_Takeoff_DRAFT.csv` | 21 groups | 7962.1 |

## Quantity take-off by category and material

| Category | Material | Count | Volume (m3) | Area (m2) |
|---|---|---|---|---|
| Floors | DC Concrete C32/40 | 32 | 2418.31 | 11262.5 |
| Floors | DC Concrete C40/50 | 1 | 2.4 | 12.0 |
| Generic Models | (no material) | 233 | 202.58 | 0.0 |
| Generic Models | DC Blockwork | 1 | 122.4 | 0.0 |
| Generic Models | DC Clay liner | 1 | 35.24 | 0.0 |
| Generic Models | DC Dock door | 1 | 0.29 | 0.0 |
| Generic Models | DC Grass | 9 | 2072.66 | 0.0 |
| Generic Models | DC Hatch yellow | 1 | 0.18 | 0.0 |
| Generic Models | DC Hydrant | 2 | 0.09 | 0.0 |
| Generic Models | DC Line marking | 4 | 0.52 | 0.0 |
| Generic Models | DC Steel galvanised | 82 | 112.48 | 0.0 |
| Generic Models | DC Tank | 1 | 445.32 | 0.0 |
| Generic Models | DC Water | 1 | 102.09 | 0.0 |
| Roofs | DC Roof deck | 1 | 450.86 | 0.0 |
| Structural Columns | Concrete, Cast-in-Place gray | 84 | 217.48 | 794.6 |
| Structural Connections | (no material) | 480 | 15.31 | 0.0 |
| Structural Foundations | Concrete - Cast-in-Place Concrete | 83 | 1088.67 | 778.3 |
| Structural Framing | Concrete, Cast-in-Place gray | 116 | 255.5 | 1023.1 |
| Walls | DC Blockwork | 1 | 107.82 | 0.0 |
| Walls | DC Cladding panel | 4 | 277.7 | 0.0 |
| Walls | DC Office cladding | 8 | 34.16 | 0.0 |

Limitations: pad footings are modelled 350 mm higher than the T06 design (M11-L1), so foundation and pocket quantities include that error; rebar is in the BBS (18_Final_Delivery/BBS), not here; DirectShape placeholders carry no Revit material unless assigned.
