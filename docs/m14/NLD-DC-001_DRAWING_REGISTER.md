# NLD-DC-001 Drawing and sketch register (DRAFT)
Written 2026-11-29 20:52 (Europe/London).

Every sheet and sketch is marked as DRAFT and not for construction:
- the Revit sheets carry the stamp "DRAFT - PORTFOLIO DESIGN - NOT FOR CONSTRUCTION" (`lib/dc/drawings.py` STAMP) and revision P01;
- the sketches carry a DRAFT / not-for-construction footer.

Paths are relative to `projects/industrial-distribution-centre/` in the private repository.

## A. Model-generated sheets (Revit, regenerated from the model on every update)

| No. | Title | Rev | Source | Files |
|---|---|---|---|---|
| PF-01 | Site general arrangement and drainage strategy | P01 | Model views; drainage is indicative linework from T21 | `13_Drawings/NLD-DC-001 - Sheet - PF-01 - Site GA and drainage.png`, combined PDF |
| PF-02 | Foundation general arrangement | P01 | Model | `13_Drawings/...PF-02 - Foundation GA.png` |
| PF-03 | Structural framing general arrangement | P01 | Model | `13_Drawings/...PF-03 - Framing GA.png` |
| PF-04 | Building elevations and sections | P01 | Model | `13_Drawings/...PF-04 - Elevations and sections.png` |
| PF-05 | Pocket footing and movement joint details (HC03, HC16, HC18 notes) | P01 | Model + note fixes | `13_Drawings/...PF-05 - Pocket and joint details.png` |
| PF-06 | Loading dock, retaining wall and canopy base details (HC13, HC19) | P01 | Model + note fixes | `13_Drawings/...PF-06 - Dock and wall details.png` |
| Set | Combined drawings PDF | P01 | `drawings.export_portfolio` | `13_Drawings/NLD-DC-001_PF_Drawings_P01.pdf` |

## B. Engineering sketches (script-generated SVG/PNG from calculation values)

| Ref | Content | Discipline | Files |
|---|---|---|---|
| M11-C01 | Levels, grading, drainage and exceedance plan | Civil / drainage | `08_Drainage_and_SuDS/M11-C01_levels_grading_drainage_DRAFT.png` |
| M12-S01 | Earthworks sections A-A, B-B, C-C (existing vs proposed) | Earthworks | `06_Civil_Engineering/M12_Earthworks_Sections_DRAFT.png` |
| M11-G01 | Inferred ground profile vs foundation levels | Geotechnical | `04_Site_and_Geotechnical/M11_Ground_Profile_DRAFT.png` |
| M11-S01 | Governing member force diagrams (BMD/SFD/axial/deflection) | Structural | `05_Structural_Engineering/M11_P2_force_diagrams.png` |
| M11-D2 | F5 footing step under leveller pits 4/5 | Structural | `05_Structural_Engineering/M11_C1_F5_step_detail.png` |
| HC18 | Slotted robustness tie at the grid-5 joint | Connections | `05_Structural_Engineering/HC18_slotted_joint_tie_detail.png` |
| HC19 | Canopy holding-down detail | Connections | `05_Structural_Engineering/HC19_canopy_holding_down_detail.png` |
| M10-B4a/b | Beam bearing and head tie details | Connections | `05_Structural_Engineering/M10_B4_bearing_detail.png`, `M10_B4_head_tie_detail.png` |
| T17c | Vehicle Tracking drawing (base + paths + swept paths runs 1–2, R8 kerb) | Highways | `07_Highways/T17b_Vehicle_Tracking_Base.dwg` (Civil 3D 2027, Education licence) and `.dxf` |

## C. Schedules

| Ref | Content | Files |
|---|---|---|
| BBS | Bar bending schedule in BS 8666 format from the model rebar (not checked, not for fabrication) | `14_Schedules/NLD-DC-001_BBS_DRAFT_*.csv`, summary `.md` |
| Model schedules | Revit schedules on the docs phase | in `10_BIM_Models/NLD-DC-001.rvt` |
| Member / element inventory | 2 877 marked elements | `15_Verification_and_QA/M13_Model_Element_Inventory.md` |

## D. Not produced (honest gaps)
- Reinforcement detail drawings per member; setting-out drawings.
- Drainage long sections; kerb, road and junction design drawings.
- Fabrication drawings for the precast units and steel canopy.
