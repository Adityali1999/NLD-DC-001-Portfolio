# Industrial Distribution Centre (NLD-DC-001): portfolio design

**DRAFT - PORTFOLIO DESIGN - NOT FOR CONSTRUCTION.** Graduate civil and structural engineering portfolio project (UK). Fictional client, real location (east Oundle, Northamptonshire). Self-checked only; not independently verified.

**Website:** https://adityali1999.github.io/NLD-DC-001-Portfolio/ (project pages built from `docs/`). **Document register:** [docs/project-documents/NLD-DC-001_MASTER_DOCUMENT_REGISTER.md](docs/project-documents/NLD-DC-001_MASTER_DOCUMENT_REGISTER.md)

![Exterior](images/Cover_Exterior.png)

## The scheme
| Item | Value |
|---|---|
| Warehouse | 80 x 55 m, eaves level 10.0 m (model level DC-L03). Precast RC cantilever columns 600 x 600 in 3.5 x 3.5 x 1.5 m pocket footings, precast roof beams 400 x 1000, steel head ties, movement joint at grid 5 |
| Office | 20 x 15 m, two storeys, RC frame on pads |
| Site | 8 raised docks, 40 m HGV apron, 44 parking bays (3 accessible, 9 EV-ready), drivers' walkway and footway, 760 m³ lined attenuation pond with ballast against groundwater uplift (5 l/s outfall), fire route and hydrants |
| Fire | Sprinklers + REI 30 compartment wall on the movement joint |
| Codes | EN 1990/1991 + UK NAs, BS EN 1992-1-1:2023 + UK NA, EN 1997-1, BS 8500, Approved Document B Vol 2 |

## What is in this repository
| Folder / file | Content |
|---|---|
| [`docs/NLD-DC-001_Case_Study_DRAFT.pdf`](docs/NLD-DC-001_Case_Study_DRAFT.pdf) | 6-page case study: design, challenges, results, limitations |
| [`docs/NLD-DC-001_One_Page_Summary_DRAFT.pdf`](docs/NLD-DC-001_One_Page_Summary_DRAFT.pdf) | One-page summary |
| [`drawings/NLD-DC-001_PF_Drawings_P01.pdf`](drawings/NLD-DC-001_PF_Drawings_P01.pdf) | Six engineering sheets PF-01 to PF-06 (site GA and drainage, foundation GA, framing GA, elevations and sections, pocket and joint details, dock and wall details) |
| [`docs/CALCULATION_PACKAGE_INDEX.md`](docs/CALCULATION_PACKAGE_INDEX.md) | Index of the calculation package with key results |
| [`docs/FINAL_DELIVERY_AUDIT.md`](docs/FINAL_DELIVERY_AUDIT.md) | Honest status audit: completion, verification, limitations |
| [`docs/Interview_Prep_20_Questions_DRAFT.md`](docs/Interview_Prep_20_Questions_DRAFT.md) | 20 technical questions and answers on the design |
| [`docs/UK_PUBLIC_DATA_SITE_INVESTIGATION.md`](docs/UK_PUBLIC_DATA_SITE_INVESTIGATION.md) | Public-data site investigation: BGS boreholes, nearby investigations, EA flood and gauge data, DfT traffic, ground-parameter sensitivity |
| [`docs/m10/`](docs/m10/), [`docs/m11/`](docs/m11/), [`docs/m12/`](docs/m12/), [`docs/m13/`](docs/m13/), [`docs/m14/`](docs/m14/) | Milestone reports: structural validation (M10), engineering coordination (M11), civil and specialist (M12), verification and QA (M13), final delivery (M14) |
| [`images/`](images/) | Model views, analysis results, sketches (force diagrams, earthworks sections, ground profile, levels and drainage) |

## Highlights
- **Stability without bracing:** cantilever precast columns share gable wind through steel head ties; checked by hand, by my own plane-frame solver with P-Delta, and in Robot Structural Analysis 2026 (61 of 64 results within tolerance, 3 differ by rounding).
- **Ground model from real data:** desk study with BGS borehole logs replaced a first assumption taken 500 m away; bearing, settlement and groundwater re-checked.
- **Checks that changed the design:** early-age thermal cracking (CEM I fails, 50% GGBS adopted); lap and anchorage check found beam bars not anchored in the columns (re-detailed in the model); slotted robustness tie across the movement joint; canopy column bases and holding-down bolts.
- **Automated BIM:** Revit 2026 model built and revised by a pyRevit / Revit API pipeline with a commit gate (0 failures, 0 warnings), run logs, georeferenced IFC4 (EPSG:27700 with map conversion), and a bar bending schedule generated from the model (about 73.4 t).
- **Coordination beyond "zero warnings":** Revit-API clash checks on every run plus Navisworks Clash Detective (2 538 hard clashes classified, 0 unclassified). Found and fixed real defects: footing reinforcement through pocket voids, dock leveller pits over a footing, a placeholder side rail inside the gable beams, an apron slab overlapping a retaining wall.
- **Verification register:** 20 governing components, each with its check level (self-check, alternative calculation, Robot / Navisworks / Vehicle Tracking cross-check). None is independently reviewed.
- **Swept paths:** Autodesk Vehicle Tracking 2027 (FTA 2016 artic): access into the yard verified; the road-to-yard corner failed and was fixed with an 8 m kerb radius. Reverse docking still to verify.
- **Office slab:** Robot plate models (rigid and flexible supports, mesh-converged) showed the hand-method coefficients were unconservative at supports and spans; the provided steel still passes (0.96 / 0.71).

![Structure](images/Structural_framework.png)
![Foundations](images/Foundations_and_reinforcement.png)
![Analysis](images/NLD-DC-001_structural_analysis_results.png)

## Limitations (stated in full in the audit)
No ground investigation (parameters inferred from public records); no independent engineer review; reverse docking swept paths outstanding; drainage is a strategy without a network model; supplier-designed items (cladding, purlins, doors, sprinklers, precast connections) are placeholders; model at LOD 300; the warehouse pad footings are modelled 350 mm higher than designed (a documented Revit modelling limitation). Engineering completion by my own reproducible scoring: **60.1%** (verification 21%, independent assurance 0%).

## How it was made
I set the brief and made the key design decisions (recorded with options, consequences and dates); some routine choices were delegated to the AI assistant and are recorded as such. An AI assistant (Claude) wrote the automation and calculation scripts, drove the engineering software, and drafted documents under my direction; I reviewed the results. Licensed standards were used locally and are not reproduced here.
