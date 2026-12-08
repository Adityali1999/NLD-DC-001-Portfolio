# NLD-DC-001 Drawing and sketch register (DRAFT)

| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Date | 29 November 2026 |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

Every sheet and sketch is marked as DRAFT and not for construction:
- the Revit sheets carry the stamp "DRAFT - PORTFOLIO DESIGN - NOT FOR CONSTRUCTION" (drawing stamp) and revision P01;
- the sketches carry a DRAFT / not-for-construction footer.

Paths are relative to `projects/industrial-distribution-centre/` in the private repository.

## A. Model-generated sheets (Revit, regenerated from the model on every update)

| No. | Title | Rev | Source | Files |
|---|---|---|---|---|
| PF-01 | Site general arrangement and drainage strategy | P01 | Model views; drainage is indicative linework from T21 | NLD-DC-001 - Sheet - PF-01 - Site GA and drainage, combined PDF |
| PF-02 | Foundation general arrangement | P01 | Model | PF-02 - Foundation GA |
| PF-03 | Structural framing general arrangement | P01 | Model | PF-03 - Framing GA |
| PF-04 | Building elevations and sections | P01 | Model | PF-04 - Elevations and sections |
| PF-05 | Pocket footing and movement joint details (HC03, HC16, HC18 notes) | P01 | Model + note fixes | PF-05 - Pocket and joint details |
| PF-06 | Loading dock, retaining wall and canopy base details (HC13, HC19) | P01 | Model + note fixes | PF-06 - Dock and wall details |
| Set | Combined drawings PDF | P01 | `drawings.export_portfolio` | NLD-DC-001 PF Drawings P01 |

## B. Engineering sketches (script-generated SVG/PNG from calculation values)

| Ref | Content | Discipline | Files |
|---|---|---|---|
| M11-C01 | Levels, grading, drainage and exceedance plan | Civil / drainage | M11-C01 levels grading drainage |
| M12-S01 | Earthworks sections A-A, B-B, C-C (existing vs proposed) | Earthworks | M12 Earthworks Sections |
| M11-G01 | Inferred ground profile vs foundation levels | Geotechnical | M11 Ground Profile |
| M11-S01 | Governing member force diagrams (BMD/SFD/axial/deflection) | Structural | M11 P2 force diagrams |
| M11-D2 | F5 footing step under leveller pits 4/5 | Structural | M11 C1 F5 step detail |
| HC18 | Slotted robustness tie at the grid-5 joint | Connections | HC18 slotted joint tie detail |
| HC19 | Canopy holding-down detail | Connections | HC19 canopy holding down detail |
| M10-B4a/b | Beam bearing and head tie details | Connections | M10 B4 bearing detail, `M10_B4_head_tie_detail.png` |
| T17c | Vehicle Tracking drawing (base + paths + swept paths runs 1–2, R8 kerb) | Highways | T17b Vehicle Tracking Base (Civil 3D 2027, Education licence) and `.dxf` |

## C. Schedules

| Ref | Content | Files |
|---|---|---|
| BBS | Bar bending schedule in BS 8666 format from the model rebar (not checked, not for fabrication) | NLD-DC-001 BBS, summary `.md` |
| Model schedules | Revit schedules on the docs phase | in NLD-DC-001 model |
| Member / element inventory | 2 877 marked elements | M13 Model Element Inventory |

## D. Not produced (honest gaps)
- Reinforcement detail drawings per member; setting-out drawings.
- Drainage long sections; kerb, road and junction design drawings.
- Fabrication drawings for the precast units and steel canopy.
