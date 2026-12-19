# BM02 BIM execution plan, with information requirements (DRAFT)

| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Date | 1 December 2026 |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

Portfolio project. Follows the ISO 19650 structure in outline (standard not reproduced). Covers BM01 (information requirements), BM03 (delivery plan), BM05 (level of information need), BM07 (CDE), BM08 (naming and revisions), BM09 (federation), BM11 (authoring standards) and BM14 (exchanges).

## 1. Information requirements (BM01)

| Purpose | Information needed | Format |
|---|---|---|
| Portfolio demonstration of a coordinated preliminary design | Federated structural/civil model, drawings, calculations, verification evidence | RVT, IFC4, PDF, MD |
| Coordination | Clash-free primary structure, documented clash classes | IFC4 → Navisworks; in-model checks every run |
| Quantities (indicative) | Concrete, steel placeholder, rebar mass | CSV schedules, BBS |
| Georeferenced exchange | Real-world coordinates | IFC4 with IfcMapConversion, EPSG:27700 (BM10) |

## 2. Model authoring (BM11)
- Authoring tool: Revit 2026, template `Structural Analysis-DefaultGBRENU.rte`.
- Every model change passes a model check gate: it is accepted only if every check passes, 0 failures and no new warnings; otherwise roll back. Every run writes run <stamp>.
- Every model element carries a unique mark (instance comments). Marks are the key between model, IFC, clash reports and schedules (id marks latest).
- placeholder solid is used for placeholders without families (connections, envelope, steel); names never contain ':' or ';'.
- Design revisions D1 to D1w are recorded in the design decision register; superseded elements are removed at each revision.

## 3. Level of information need (BM05)

| Element group | Geometry | Information | Documentation |
|---|---|---|---|
| Precast columns, beams, pocket footings | LOD 300: true size, position, length | Type, concrete grade, mark | HC01–HC03, schedules FB02–FB04 |
| Reinforcement | Modelled bars (placeholder rules from hand checks) | Bar mark, diameter, shape, length | BBS (not for fabrication) |
| Office and gatehouse frames | LOD 300 | Type, grade | HC08–HC10 |
| Connections, bearings, ties | Placeholder solids at true position | Name with design reference | HC05, HC06, HC18, HC19, FB08 |
| Envelope, secondary steel | Placeholder solids, true zones | Section label (Metsec / SHS / UB) | M10-B2, M11-B2R |
| External works, pavements, pond | Slabs with true levels and falls | Pavement class (HD 250 / FR 200 / LD 150) | T20, T21, M11-P1 |
| Terrain | EA LiDAR mesh (TR-EXIST) | Source and resolution | T03 |
| MEP | Not modelled | – | Out of scope |

## 4. Common data environment (BM07)

| State | Location |
|---|---|
| Work in progress | Local project folder `C:\DC_Distribution_Centre_2026` (numbered discipline folders) |
| Shared / checked | Private project repository `BIM-Automation-Workspace` (branches per milestone, merged by pull request) |
| Published | Public project website `NLD-DC-001-Portfolio` |
| Archive | the project records (code and model before each revision) |

Files over 25 MB are not uploaded; they are listed with SHA-256 in `SKIPPED_FILES_MANIFEST.md`. Licensed standards are never uploaded.

## 5. Naming and revisions (BM08)

| Item | Convention | Example |
|---|---|---|
| Project code | NLD-DC-001 | – |
| Calculations | `<series><nn>_<Title>_DRAFT.md`; series HC (hand check), T (technical note), SA (structural analysis), M1x (milestone work) | `HC03_Warehouse_Pocket_Footing_DRAFT.md` |
| Drawings | `PF-0n` sheets, revision P01 (preliminary) | PF-03 Framing GA |
| Model exports | `NLD-DC-001_DRAFT_<yyyymmdd_hhmmss>.ifc` | – |
| Run logs | `run_<yyyymmdd_hhmmss>.md` | – |
| Element marks | Discipline prefix + grid | `COL-A1`, `FTG-C5`, `BM-1A-B`, `CV-APRON40B` |
| Document IDs (register) | PM, SI, BM, ST, CE, AR, ME, DR, FB, QA, CS, FD + number | `BM02` |
| Status words | DRAFT on every document; no "approved", "issued for construction" | – |

## 6. Federation and coordination (BM09)
- Single authoring model (structure, civil, envelope placeholders) exported to IFC4 each run.
In-model checks every run (pocket voids, rebar segment clashes, classified solid intersections) and Navisworks Clash Detective on the IFC (M11: 2 538 hard clashes, all classified, 0 unclassified).
- Vehicle Tracking (Civil 3D 2027) on a DXF/DWG base exported from the layout (T17b).

## 7. Information exchanges and delivery plan (BM03, BM14)

| Exchange | From → to | Format | Frequency |
|---|---|---|---|
| Model → IFC | Revit → the project records | IFC4 georeferenced | Every model update |
| Model → drawings | Revit sheets PF-01–06 → PDF/PNG | PDF, PNG | Every run |
| Model → schedules | Revit → CSV/MD | CSV | Every run (phases 6d, 6f) |
| Model → visualisation | Revit → Datasmith → Twinmotion | .udatasmith, .tm | On demand |
| Structure → analysis | Hand data → Robot (COM) | .rtd | SA02, M11-P2 |
| Project → repositories | Local → online repository | Git (branch + PR) | Each milestone |

The deliverables themselves are listed in FD07 (master document register) and the repository index.

## 8. Quality checks on information
See QA01 (quality plan): model check records, model check gate, IFC validation (M13), consistency matrix, verification register.
