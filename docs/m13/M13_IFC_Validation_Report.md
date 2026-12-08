# M13 IFC validation report (DRAFT)

| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

Generated 2026-11-29 21:00 by M13 model qa from `issued IFC model`.

| Check | Result | Status |
|---|---|---|
| Schema | IFC4 (Reference View export, Revit 2026 IFC exporter) | OK |
| File size | 10.2 MB | OK (< 100 MB) |
| Units | METRE MILLI, METRE, RADIAN | OK (mm length) |
| Projected CRS | EPSG:27700 | OK |
| Map conversion | #13,#19,0.,0.,0.,1.,6.123233995736766E-017,0.001 | OK |
| Site placement point (mm) | 504700000., 287980000., 25300. | OK (E 504 700, N 287 980, FFL 25.30 m AOD) |
| Footing classification | IfcFooting 104; types: DC Pocket Footing 3500x3500x1500 x48, DC Pocket Footing 1800x1800x600 x9, DC Pocket Footing 4500x3500x1500 x6, DC Pad Footing 2000x2000x600 x6, DC Pad Footing 1300x2600x600 x5, DC Pad Footing 2000x2000x1000 x5, DC Pad Footing 1200x1200x500 x4 | OK (Footing-Rectangular mapped to IfcFooting PAD_FOOTING) |
| Building storeys | 9 | OK |
| Property sets | Revit default Psets only; no project Pset or classification (Uniclass) mapping | LIMITATION |

## Product entities

| IFC class | Count |
|---|---|
| IFCCOLUMN | 154 |
| IFCBEAM | 121 |
| IFCFOOTING | 104 |
| IFCSLAB | 29 |
| IFCWALL | 13 |
| IFCMEMBER | 142 |
| IFCPLATE | 10 |
| IFCDOOR | 24 |
| IFCWINDOW | 8 |
| IFCROOF | 2 |
| IFCCOVERING | 12 |
| IFCREINFORCINGBAR | 1704 |
| IFCREINFORCINGMESH | 42 |
| IFCDISCRETEACCESSORY | 420 |
| IFCBUILDINGELEMENTPROXY | 62 |
| IFCGEOGRAPHICELEMENT | 10 |

Not validated: geometry validity in an independent viewer (Navisworks opened and clash-tested this IFC family in M11; no BIMcollab/Solibri run).
