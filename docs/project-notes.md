
| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

---
title: NLD-DC-001 Industrial Distribution Centre
---

[Project presentation](./) · [Technical Library](library.html)

> **DRAFT – PORTFOLIO DESIGN – NOT FOR CONSTRUCTION.** Graduate civil and structural engineering portfolio project (UK). Fictional client, real site east of Oundle, Northamptonshire. Preliminary design at **LOD 300**, self-checked and cross-checked by software; **no independent engineering review, no ground investigation.**

![Exterior](assets/images/Cover_Exterior.png)

## The project at a glance

| Warehouse | Office | Loading docks | Attenuation pond | Model elements | Calculations |
|---|---|---|---|---|---|
| 4 400 m², 80 x 55 m, 10 m eaves | 600 m², 2 storeys | 8 raised docks + steel canopy | 760 m³, ballasted liner | 2 885 marked elements, IFC4 georeferenced | 19 hand checks, 2 analysis reports, 62 indexed notes |

| Item | Design |
|---|---|
| Warehouse structure | Precast RC cantilever columns 600 x 600 in 3.5 x 3.5 x 1.5 m pocket footings; precast roof beams 400 x 1000 spanning 11 m; steel head ties share gable wind; movement joint at grid 5 with a slotted robustness tie |
| Office and gatehouse | Cast-in-situ RC frames on pad footings |
| Site | 40 m HGV apron, access road from the A605 corridor, 44 car bays (3 accessible, 9 EV-ready), cycle shelter, drivers' walkway, staff footway |
| Drainage | Surface water to a lined attenuation pond, 5 l/s outfall; liner ballasted against groundwater uplift |
| Fire | Outline strategy: sprinklers, REI 30 compartment wall on the movement joint, appliance route and hydrants |
| Datum | FFL 25.30 m AOD; model origin BNG E 504 700 N 287 980 (EPSG:27700) |

## How complete is it?

| Measure | Value |
|---|---|
| Engineering completion (own reproducible scoring) | **60.1%** (ceiling without GI / independent review: 64%) |
| Necessary documents for a preliminary design package (124) | **87%** – 93 produced, 29 partial ([register](project-documents/NLD-DC-001_MASTER_DOCUMENT_REGISTER.md)) |
| All 205 documents of a full project register | 58% – construction, handover and MEP items are out of scope |
| Verification | Every governing component has an alternative calculation or a software cross-check (Robot, Navisworks, Vehicle Tracking); **0% independent review** |

## Explore

| Section | What you will find |
|---|---|
| [Scope of works](project-documents/PM03_Scope_of_Works_DRAFT.md) | What was designed, what was not, and why |
| [Calculation package](CALCULATION_PACKAGE_INDEX.md) | Hand checks HC01–HC19, technical notes, SA01/SA02 analysis |
| [Engineering drawings (PDF)](https://github.com/Adityali1999/NLD-DC-001-Portfolio/blob/main/drawings/NLD-DC-001_PF_Drawings_P01.pdf) | Six sheets PF-01 to PF-06: site GA, foundations, framing, elevations, pocket and joint details, dock and wall details |
| [Case study (PDF)](NLD-DC-001_Case_Study_DRAFT.pdf) · [One-page summary (PDF)](NLD-DC-001_One_Page_Summary_DRAFT.pdf) | The story of the design, challenges and results |
| [Site investigation from public data](UK_PUBLIC_DATA_SITE_INVESTIGATION.md) | BGS boreholes, EA flood and gauge data, LiDAR, DfT traffic |
| Milestone reports: [M10](m10/NLD-DC-001_M10_STRUCTURAL_VALIDATION_REPORT.md) · [M11](m11/NLD-DC-001_M11_ENGINEERING_COORDINATION_REPORT.md) · [M12](m12/NLD-DC-001_M12_CIVIL_AND_SPECIALIST_ENGINEERING_REPORT.md) · [M13](m13/NLD-DC-001_M13_VERIFICATION_AND_QA_REPORT.md) · [M14](m14/NLD-DC-001_M14_FINAL_DELIVERY_REPORT.md) | Structural validation, coordination, civil, verification, final delivery |
| [Master document register](project-documents/NLD-DC-001_MASTER_DOCUMENT_REGISTER.md) | All 205 project documents with status and evidence |
| [Final delivery audit](FINAL_DELIVERY_AUDIT.md) | Honest status, completion and limitations |
| [Interview questions](Interview_Prep_20_Questions_DRAFT.md) | 20 technical questions and answers on this design |

### Project documents (new)

| ID | Document |
|---|---|
| PM03 | [Scope of works](project-documents/PM03_Scope_of_Works_DRAFT.md) |
| PM06 | [Standards and guidance register](project-documents/PM06_Standards_Register_DRAFT.md) (generated from the citations) |
| PM07 | [Design inputs and assumptions register](project-documents/PM07_Design_Assumptions_Register_DRAFT.md) (generated) |
| PM08 | [Design decision register](project-documents/PM08_Design_Decision_Register_DRAFT.md) (generated, 90 decisions) |
| PM09 | [Project risk register](project-documents/PM09_Project_Risk_Register_DRAFT.md) |
| PM11 | [Responsibility matrix](project-documents/PM11_Responsibility_Matrix_DRAFT.md) |
| BM02 | [BIM execution plan](project-documents/BM02_BIM_Execution_Plan_DRAFT.md) (information requirements, LOIN, CDE, naming, federation) |
| BM10 | [Shared coordinates and georeferencing](project-documents/BM10_Shared_Coordinates_and_Georeferencing_DRAFT.md) |
| AR10 | [Building Regulations compliance matrix](project-documents/AR10_Building_Regulations_Compliance_Matrix_DRAFT.md) |
| CS01 | [CDM designer risk register](project-documents/CS01_CDM_Designer_Risk_Register_DRAFT.md) |
| FB08 | [Connection and bolt schedule](project-documents/FB08_Connection_and_Bolt_Schedule_DRAFT.md) |
| FB02–FB13 | [Model schedules and quantity take-off](project-documents/NLD-DC-001_Schedules_Summary_DRAFT.md) (generated from the Revit model) |
| QA01 | [Project quality plan](project-documents/QA01_Project_Quality_Plan_DRAFT.md) |
| QA12 | [Outstanding issues register](project-documents/QA12_Outstanding_Issues_Register_DRAFT.md) |

## Design highlights

- **Stability without bracing:** cantilever precast columns share gable wind through steel head ties; checked by hand, by an own plane-frame solver with P-Delta, and in Robot Structural Analysis 2026.
- **Checks that changed the design:** early-age thermal cracking (CEM I fails, 50% GGBS adopted); laps and anchorage (beam bars re-detailed into the columns); slotted robustness tie across the movement joint; pond ballast specification tightened after an alternative uplift check.
- **BIM:** Revit 2026 model with 0 failures and 0 warnings, model check records, georeferenced IFC4, bar bending schedule and model schedules generated on every run.
- **Coordination beyond "zero warnings":** in-model clash checks on every run plus Navisworks Clash Detective (2 538 hard clashes classified, 0 unclassified in that run). A re-run on the latest IFC remains outstanding.
- **Swept paths:** Autodesk Vehicle Tracking (FTA 2016 artic): inbound access and forward apron runs completed. The corner was revised to an 8 m kerb radius. Reverse docking and outbound tracking remain outstanding.

![Structural framework](assets/images/Structural_framework.png)
![Foundations and reinforcement](assets/images/Foundations_and_reinforcement.png)
![Loading dock and HGV yard](assets/images/Loading_dock_and_HGV_yard.png)
![Structural analysis results](assets/images/NLD-DC-001_structural_analysis_results.png)
![Force diagrams](assets/images/M11_P2_force_diagrams.png)
![Earthworks sections](assets/images/M12_Earthworks_Sections_DRAFT.png)
![Slotted joint tie detail](assets/images/HC18_slotted_joint_tie_detail.png)

## Limitations

No ground investigation (parameters inferred from public records); no independent engineer review; reverse docking swept paths outstanding; drainage is a strategy without a network model; supplier-designed items (cladding, purlins, doors, sprinklers, precast connections) are placeholders; MEP not designed; the warehouse pad footings are modelled 350 mm higher than designed (a documented Revit modelling limitation). Full list: [outstanding issues](project-documents/QA12_Outstanding_Issues_Register_DRAFT.md).

## How it was made

The brief and the key design decisions are the author's (recorded with options, consequences and dates in the [decision register](project-documents/PM08_Design_Decision_Register_DRAFT.md)). Every result is reproducible from the scripts in the project. Licensed standards are cited by clause and never reproduced.

[Source repository on GitHub](https://github.com/Adityali1999/NLD-DC-001-Portfolio)
