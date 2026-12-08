# BM10 Shared coordinates and georeferencing report (DRAFT)

| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Date | 1 December 2026 |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

Portfolio project, DRAFT.

## 1. Datum

| Item | Value | Source |
|---|---|---|
| Revit internal origin | British National Grid E 504 700, N 287 980 | `config.SITE_E`, `SITE_N`; setup _site_position` |
| Model elevation 0.00 | FFL = 25.30 m AOD (ODN) | `config.SITE_FFL_AOD` (T19, raised from 25.00, decision 28/11/2026) |
| Geographic position (sun studies) | 52.4797 N, 0.4598 W | `config.SITE_LAT/LON` (M11 correction) |
| Horizontal CRS | OSGB36 / British National Grid, EPSG:27700 | `config.IFC_GEOREF` |
| Vertical datum | Ordnance Datum Newlyn (named in the CRS description) | `config.IFC_GEOREF` |
| Project north | Grid aligned to BNG (no rotation) | setup |

## 2. Model levels relative to the datum

| Level / item | Model (m) | m AOD |
|---|---|---|
| Warehouse FFL | 0.00 | 25.30 |
| Dock apron | −1.20 | 24.10 |
| A605 tie-in | −3.10 | 22.20 |
| Pond floor / TWL / bank | −2.30 / −1.90 / −1.60 | 23.00 / 23.40 / 23.70 |
| Pocket pad top (design, T06) | −0.35 | 24.95 (model shows 0.00: M11-L1 limitation) |

## 3. IFC export
IFC4 export (docs.export_ifc) passes the georeference options `GeoRefEPSGCode`, `GeoRefCRSName`, `GeoRefCRSDesc`, `GeoRefGeodeticDatum`, `GeoRefMapUnit` to `IFCExportOptions.AddOption`. The IFC files contain `IfcProjectedCRS` (EPSG:27700) and `IfcMapConversion` (verified 29/11/2026 10:51, M11 report).

## 4. Checks done

| Check | Result | Evidence |
|---|---|---|
| BNG → WGS84 conversion of the origin | Within 1 m of an independent conversion | M11 report P3 |
| LiDAR terrain mesh position | EA 1 m / 5 m DTM tiles placed at true BNG | terrain, T03 |
| IFC site placement | E 504 700, N 287 980, 25.30 m AOD | M11 report |

## 5. Limitations
Single model, so no cross-model shared-coordinate acquisition was needed. Survey control points do not exist (no topographic survey; LiDAR only).
