# Industrial Distribution Centre (NLD-DC-001): portfolio design

**DRAFT - PORTFOLIO DESIGN - NOT FOR CONSTRUCTION.** Graduate civil and structural engineering portfolio project (UK). Fictional client, real location (east Oundle, Northamptonshire). Self-checked only; not independently verified.

![Exterior](images/Cover_Exterior.png)

## The scheme
| Item | Value |
|---|---|
| Warehouse | 80 x 55 m, eaves 10.5 m. Precast RC cantilever columns 600 x 600 in 3.5 x 3.5 x 1.5 m pocket footings, precast roof beams 400 x 1000, steel head ties, movement joint at grid 5 |
| Office | 20 x 15 m, two storeys, RC frame on pads |
| Site | 8 raised docks, 40 m HGV apron, 45 parking bays, 760 m³ lined attenuation pond (5 l/s outfall), fire route and hydrants |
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
| [`images/`](images/) | Model views and analysis results |

## Highlights
- **Stability without bracing:** cantilever precast columns share gable wind through steel head ties; checked by hand, by my own plane-frame solver with P-Delta, and in Robot Structural Analysis 2026 (61 of 64 results within tolerance, 3 differ by rounding).
- **Ground model from real data:** desk study with BGS borehole logs replaced a first assumption taken 500 m away; bearing, settlement and groundwater re-checked.
- **Checks that changed the design:** early-age thermal cracking (CEM I fails, 50% GGBS adopted); lap and anchorage check found beam bars not anchored in the columns (re-detailed in the model); slotted robustness tie across the movement joint; canopy column bases and holding-down bolts.
- **Automated BIM:** Revit 2026 model built and revised by a pyRevit / Revit API pipeline with a commit gate (0 failures, 0 warnings), run logs, IFC4 at British National Grid coordinates, and a bar bending schedule generated from the model (73.8 t).

![Structure](images/Structural_framework.png)
![Foundations](images/Foundations_and_reinforcement.png)
![Analysis](images/NLD-DC-001_structural_analysis_results.png)

## Limitations (stated in full in the audit)
No ground investigation (parameters assumed); no independent engineer review; swept-path check in Vehicle Tracking outstanding; drainage is a strategy without a network model; supplier-designed items (cladding, purlins, doors, sprinklers, precast connections) are placeholders; envelope at LOD 300.

## How it was made
I set the brief and made every design decision (recorded with options, consequences and dates). An AI assistant (Claude) wrote the automation and calculation scripts and drafted documents under my direction; I reviewed the results. Licensed standards were used locally and are not reproduced here.
