# UK public-data site investigation and geotechnical reassessment: NLD-DC-001 (DRAFT)

| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Date | 29 November 2026 |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

Portfolio project, fictional client, hypothetical scheme on a real location: east of Oundle, Northamptonshire, west of the A605 bypass. Project origin **E 504 700, N 287 980** (BNG), 52.477 N, 0.465 W.
**Status: desk study only. No data was purchased. The model and the engineering calculations have NOT been changed; recommended corrections are in §8 for review.** Nothing here is a measurement at the project site: every value is a public record from elsewhere, an inference, or an assumption, and is labelled as such.

Evidence classes used below: **[SITE]** measured at the project footprint · **[NEAR]** measured elsewhere, distance given · **[INFER]** inferred from [NEAR] or maps · **[ASSUME]** engineering assumption.

## 1. Datasets retrieved

| # | Dataset | Source / URL | Date | Coverage | Accuracy | Licence | Limitations | Relevance |
|---|---|---|---|---|---|---|---|---|
| D1 | BGS borehole index (GeoIndex Onshore, layer 0) | https://map.bgs.ac.uk/arcgis/rest/services/GeoIndex_Onshore/boreholes/MapServer/0 (queried live, UKPD bgs rings) | Index updated 2013; records 1891 to 2023 | 10 x 10 km box | Positions ±10 m (some ±100 m) | BGS © UKRI; index free to view, scans free for non-commercial use with attribution | Many logs are 1974 mineral-assessment percussion holes ≤ 9 m; confidential holes not shown | Borehole density and nearest logs (§2) |
| D2 | BGS borehole scans OUNDLE 10, 11, 2, Barnwell 13, Ashton Mill, Oundle School (well) | BGS (downloaded 28/11/2026 with Aditya's permission, T05) | 1937 to 1974 | 140 m to 1.1 km | Descriptive logs, grading for MA holes | As D1 | No SPT, no c_u, no lab strength | Strata and water strikes (§2) |
| D3 | BGS DiGMapGB-50 geology, sheet E171 | BGS WMS (T05) | Current | Site | Boundaries ±25 to 50 m | OGL (BGS 1:50k) | Interpretive map | Bedrock identity conflict (§3) |
| D4 | BGS SI-report index | GeoIndex layer 3 | – | 5 km tile only | Tile-level | Index free; reports held by BGS | Report contents not public online; copies may carry a fee | Biggin Grange, Oundle Substation, Oundle Mill reports exist (§2) |
| D5 | EA LiDAR DTM 1 m (T03) | EA Defra Survey Data Download | Composite 2020-22 [per T03] | Site | ±0.15 m vertical typical | OGL v3 | Bare-earth model | **[SITE]** ground levels 24.5 to 25.2 m AOD under the warehouse (T19) |
| D6 | EA Flood Map for Planning (T04) | EA | Current | Site | Model-based | OGL v3 | Rivers and sea only | Footprint Flood Zone 1 **[SITE map]** |
| D7 | EA Hydrology API, groundwater stations | https://environment.data.gov.uk/hydrology/id/stations?observedProperty=groundwaterLevel (UKPD ea dft query) | Live 29/11/2026 | 25 km | Station-based | OGL v3 | **Nearest station 13.2 km (Sutton, different aquifer setting)** | No local groundwater monitoring exists (§4) |
| D8 | EA flood-monitoring API, river levels | https://environment.data.gov.uk/flood-monitoring/id/stations?parameter=level | Live | 8 km | Gauged | OGL v3 | Upstream gauge | River Nene at **Lilford, 4.2 km upstream**: datum 21.8 m AOD, typical 0.29 to 1.30 m (**22.1 to 23.1 m AOD**), max on record **2.36 m = 24.16 m AOD on 27/11/2024** (Storm Bert) **[NEAR]** |
| D9 | EA rainfall gauges | Same API, parameter=rainfall | Live | 15 km | Tipping-bucket | OGL v3 | Gauge records, not design rainfall | Gauge E2544 at TL 039 897, about 1.9 km NNW **[NEAR]** |
| D10 | DfT road traffic statistics, count point 37397 | https://roadtraffic.dft.gov.uk/count-points/37397 | 2023 manual count (2024-25 estimated) | A605, A427 to authority boundary, 3.8 mi link, E 506 067 N 290 344 (2.7 km NNE) | Manual count | OGL v3 | Not the bypass frontage itself | **AADF 21 381 vehicles/day, HGV 2 358 (11.0%), 2023** **[NEAR]** |
| D11 | MOLA archaeological excavation, land off St Christopher's Drive (report 22/051) | https://her.northamptonshire.gov.uk/... (Northamptonshire HER) | Fieldwork Mar–Apr 2022, final issue 06/01/2023 | TL 04823 87822, **about 200 m SSE** | Excavation records | © MOLA; quoted for research | Archaeological, not geotechnical | Natural "loose, friable light brown-yellow sand with pebbles" at **c. 0.95 m bgl**; ground about 28.0 m OD; **western half formerly quarried** **[NEAR]** |
| D12 | Committee report 19/01355/OUT, land between St Christopher's Drive and A605 Oundle Bypass | https://northnorthants.moderngov.co.uk/documents/s9690/Annex%20B1.pdf | March 2020 | Adjoining land (about 200 m SSE) | Planning record | © NNC; quoted | No GI data in the report | Phase I contamination: **ground gas from historic infilled land (possible landfill)**; outline consent for up to 65 dwellings + 65 extra-care units **[NEAR]** |
| D13 | Flood Risk Assessment, Prince William School extension (Couch Consulting, P03 10/11/2023) | https://docs.planning.org.uk/20240109/190/S6Y1HNGOGJJ00/tmwbes0vhzbduu9c.pdf | GI by Geosphere Environmental, January 2022 | Herne Road, Oundle, **about 1 to 1.5 km W [distance estimated from the address]** | Summarises the GI | © authors; quoted | Full GI report not published with the FRA | "Cohesive" subsoil; made ground to about 1 m; **groundwater not encountered**; infiltration **0.0315 m/h (8.7 x 10⁻⁶ m/s)** outside the building area only; FEH rainfall, +25% climate change **[NEAR]** |
| D14 | NNC flood investigation reports 2024 | https://www.northnorthants.gov.uk/flooding/flood-investigation-reports/2024-flood-investigation-reports | 2024 | District | Section 19 reports | © NNC | – | **No Oundle, Ashton, Barnwell, Cotterstock, Polebrook or Stoke Doyle event listed** |
| D15 | EA SPZ, permitted landfill (T05) | EA WFS | Current | 2 km | – | OGL v3 | Historic landfill layer not reached | Site in **SPZ 3**; no permitted landfill within 2 km |
| D16 | Peikko HPKM column shoe, Technical Manual (ETA-18/0037) | https://www.peikko.com/products/product/hpkm-column-shoe/ | Manual 05/2014 | Product | Manufacturer | © Peikko | Alternative to pockets, not adopted | Bolted precast column base option |
| D17 | Kingspan KS1000 RW roof panel design guide and load-span tables | https://damcdn.kingspan.com/assets/product/public/original/ASS_1270553.pdf ; .../ASS_1346007.pdf | Current | Product | Manufacturer | © Kingspan | Supplier design | Purlin spacing / roof panel spans (HC14) |

**Searched but not found publicly (not fabricated):** the Oundle School January 2023 geotechnical investigation (no public copy found; BGS lists only a 1930s Oundle School well, D2); the full Geosphere 2022 GI report (only its FRA summary, D13); any GI for the St Christopher's Drive housing (only the archaeology and planning records, D11 and D12); official Bekaert/TR34 floor documents (only unofficial uploads of a licensed publication were found: **not used**); Planning Inspectorate cases at the site (none found).

## 2. Historical boreholes (D1, D2)

| Ring from E 504 700, N 287 980 | Records | ≥ 10 m deep | Notes |
|---|---|---|---|
| ≤ 500 m | **3** | 0 | OUNDLE 10 (143 m, 4.5 m), Ashton Mill well (449 m, 8.8 m), OUNDLE 2 (500 m, 5.2 m) |
| ≤ 1 km | **17** | 0 | 1974 BGS mineral-assessment holes and 1936–49 Barnwell pumping-station wells |
| ≤ 2 km | **43** | 3 | Includes **Gas Council GH10, 290 m deep, 1.4 km E** (deep stratigraphy) and **Barnwell Country Park 1 (2005, 10 m), 1.3 km SW** |
| ≤ 5 km | **399** | 219 | Mainly 1960s–70s ironstone/limestone exploration west of Oundle; Polebrook Hall 1 (2023, 75 m) |
| BGS SI reports in the 5 km tile | 3 | | Biggin Grange, Oundle Substation, Oundle Mill: held by BGS, not reviewed (copy request needs approval) |

Nearest logs (already read in T05, **[NEAR]**):

| BH | Distance | Ground (m AOD) | Profile | Water |
|---|---|---|---|---|
| OUNDLE 10 (1974) | 143 m N | 23.5 | 1.2 m soil/made ground; 0.8 m alluvial clay; 1.5 m sandy gravel (7% fines, 50% sand, 43% gravel); **Upper Lias Clay from 3.5 m (20.0 m AOD)** | 21.5 m AOD (July) |
| OUNDLE 2 | 500 m S | 28.9 | Second Terrace gravel 0.9–5.2 m+ | Not struck |
| OUNDLE 11 | 600 m SW | 21.3 | Gravel 1.6–3.7; **Upper Lias Clay, firm, blue-grey** from 3.7 m | 19.7 m AOD |
| Barnwell 13 | 1.06 km S | 20.1 | Alluvial clay to 2.3; gravel to 5.2; **Upper Lias Clay, firm** from 5.2 m | 17.8 m AOD |

Laboratory data available publicly: **particle grading only** (1974 MA holes: fines 3–7%). No public SPT, c_u, plasticity, sulfate or CBR results were found within 2 km.

## 3. Is the Upper Lias Clay ground model supported?

| Evidence | Says | Weight |
|---|---|---|
| Logs OUNDLE 10, OUNDLE 11, Barnwell 13 (143 m to 1.06 km) | Terrace gravel over **firm Upper Lias Clay** at 20.0 / 17.6 / 14.9 m AOD | Direct observation **[NEAR]**: strong |
| BGS 1:50k map (D3), repeated in MOLA 2022 and the PWS FRA | Terrace gravel over **Stamford Member** (sandstone/siltstone) or Rutland Formation | Interpretive; boundary ±25–50 m; MOLA and PWS quote the map, not new boreholes |
| MOLA 2022 excavation (200 m SSE) | Granular natural (sand with pebbles) from 0.95 m; ground 28 m OD (higher terrace) | Confirms the **granular upper layer** **[NEAR]** |
| PWS GI 2022 (about 1–1.5 km W) | "Cohesive" subsoil, no groundwater | Cohesive material can be near surface locally **[NEAR]** |

**Conclusion:** the **two-layer form (terrace sand and gravel over Jurassic) is supported**. The **lower layer's identity is unresolved**: the nearest observations say Upper Lias Clay, the map says Stamford Member. Clay is the more cautious assumption for bearing and settlement, so **design model A (T05) stays the right preliminary basis**. It remains [INFER], not [SITE].

## 4. Groundwater and flooding

| Item | Evidence | Class |
|---|---|---|
| Water in the gravel | 21.5 m AOD at OUNDLE 10 (July 1974); 19.7 and 17.8 at lower holes | [NEAR] |
| Seasonal range | 1930s wells: about 1.5 m (T05) | [NEAR] |
| River Nene (controls the gravel water) | Lilford 4.2 km upstream: typical 22.1–23.1 m AOD, **record 24.16 m AOD (27/11/2024)** | [NEAR] |
| Groundwater monitoring | **None within 13 km** (D7) | – |
| Design groundwater (DBR P30) | 22.5 m AOD (winter 22.0–23.0) | [ASSUME] |
| Flood zone | Zone 1 at the footprint (D6); no Section 19 events in the Oundle area in 2024 (D14) | [SITE map] |

**Correction (2026-11-29, correction 1):** the Lilford record (24.16 m AOD) is 4.5 km upstream; the river falls towards the site. T04 (EA flood extents on LiDAR) puts the **1% AEP level at the site reach at about 21.2 m AOD** (design flood level 22.0, conservative). River floods therefore cannot raise the gravel water under the site (ground 24.5) to 23.5. Groundwater under the terrace is driven by recharge: summer 21.5 + seasonal 1.5 m = **23.0 m AOD upper level, as already checked in T06 Part 2** (pond base 23.00 OK; dock key 0.10 m below it: temporary dewatering). The 23.5 case in §7 is kept only as an extreme bound.

## 5. Rainfall, drainage, traffic and environment

| Topic | Finding | Class | Use |
|---|---|---|---|
| Design rainfall | FEH depth-duration-frequency data is licensed (paid): **not purchased**. EA gauge E2544 (1.9 km) has records, not design statistics | – | T21 keeps assumed FEH values; PWS FRA (D13) confirms FEH + 25% climate change is the local practice |
| Infiltration | 8.7 x 10⁻⁶ m/s only in part of the PWS site; "no potential" in its cohesive area; site in SPZ 3 | [NEAR] | Supports T21: **no infiltration**, lined pond, 5 l/s outfall |
| A605 traffic | AADF 21 381, HGV 11% (2023) | [NEAR] | Junction capacity (T16) and the access-road pavement; site HGVs add about 5–10% [ASSUME] |
| Ground gas / infilled land | Possible landfill / infilled quarry on the adjoining St Christopher's Drive land (D11, D12) | [NEAR] | **New hazard**: gas risk assessment (CIRIA C665 / BS 8485) and historical-map check before design |
| Neighbouring land use | Outline housing consent (2020) on the adjoining land | [NEAR] | Noise/amenity of HGV yard; A605 access spacing |
| SPZ / landfill / radon | SPZ 3; no permitted landfill within 2 km; radon class 2 (T05) | [SITE map] | Unchanged |

## 6. Preliminary evidence-backed ground model (for review; replaces nothing yet)

| Stratum | Top (m AOD) | Thickness | Basis | Characteristic values (preliminary) |
|---|---|---|---|---|
| Topsoil / made ground | 24.5–25.2 (LiDAR) | 0.3–1.2 m | [SITE] levels; [NEAR] made ground 1.2 m at OUNDLE 10 | Strip; check for infill near the south boundary |
| Alluvial clay (local, north) | – | 0–0.8 m | [NEAR] OUNDLE 10 | Remove |
| River Terrace sand and gravel | about 24.0 | **2 to 4 m (range 1.0–4.5)** | [NEAR] 4 logs + MOLA | φ'k 33° (sensitivity 30°); γ 19/20; fines 3–7% [NEAR lab grading] |
| Upper Lias Clay (or Stamford Member) | **21.0 (range 20.0–22.45)** | Tens of m | [NEAR] 3 logs; map conflict | c_u,k 50 kPa at top (range 35–75); m_v as T06 (x0.7 to x1.5) |
| Groundwater | **22.5 design (range 21.5–23.5)** | – | [NEAR] strikes + river record | Check buoyancy at 23.5 |

## 7. Sensitivity of the current foundations (T06 model re-run, UKPD ground sensitivity; T06 files unchanged)

| Case | Worst ULS use | Max settlement (mm) | Worst frame distortion | Office/warehouse pair |
|---|---|---|---|---|
| Base (T06) | 0.54 | 34.0 | 1/1114 | 1/339 |
| Clay high, 22.45 (gravel 1.0 m under pads) | 0.54 | 36.0 | 1/1112 | 1/348 |
| Clay low, 20.0 | 0.54 | 33.2 | 1/1119 | 1/341 |
| Groundwater 23.5 (extreme bound, not credible: §4) | 0.59 | 34.0 | 1/1114 | 1/339 |
| Groundwater 21.5 | 0.54 | 34.0 | 1/1114 | 1/339 |
| Clay m_v x 1.5 | 0.54 | 49.6 | 1/755 | 1/251 |
| Clay m_v x 0.7 | 0.54 | 24.6 | 1/1560 | 1/429 |
| c_u 35 / 75 kPa | 0.54 | 34.0 | 1/1114 | 1/339 |
| Gravel φ' 30° | 0.78 | 34.0 | 1/1114 | 1/339 |
| **All adverse together** | **0.85** | **53.4 (over 50)** | 1/746 | 1/257 |

Reading: **bearing is robust** (worst 0.85). **Settlement is governed by clay compressibility**, the one parameter no public source measures; only the combined-adverse case exceeds 50 mm. Frame distortion stays within 1/500 in every case. The office/warehouse pair is across the movement joint, so the joint must take the differential settlement (as T06 already states); with soft clay it reaches 1/251.

## 8. Comparison with DBR P30 and recommended corrections (none applied)

| DBR P30 item | Current | Evidence now | Recommendation |
|---|---|---|---|
| Ground model (§5, T05 model A) | Gravel over Upper Lias Clay | Supported in form; bedrock identity unresolved | **Keep**; state the map conflict; GI must resolve it |
| Clay top 21.0 m AOD | [ASSUME] | 20.0 at 143 m; range 20.0–22.45 | Keep 21.0; carry the range |
| c_u,k 50 kPa | [ASSUME] | No public test data | Keep; insensitive (§7) |
| Clay m_v | [ASSUME] | No public data; governs settlement | **Keep, add the ±50% range and the combined-adverse 53 mm to the DBR** |
| Design groundwater 22.5 | [ASSUME] | River record 24.16 is upstream; site-reach 1% AEP about 21.2 (T04) | **No change**: upper level 23.0 (recharge) already checked in T06 Part 2; record the reasoning in the DBR (correction 1 done) |
| Infiltration | Not used | 8.7 x 10⁻⁶ m/s nearby, locally nil; SPZ 3 | Keep: evidence supports it |
| FEH rainfall | Assumed | Licensed, not purchased | Keep [ASSUME]; buy FEH only with approval |
| Sulfate AC-2s | [ASSUME] | No public data | Keep [TBC]; BRE SD1 testing in the GI |
| Contamination / ground gas | Light screen | **Possible infilled land / landfill gas adjoining (2020 Phase I)** | **New: add ground-gas risk and historical-map review to the DBR and GI scope** |
| A605 access | T16 layout | AADF 21 381, HGV 11% | Add to T16 as the junction design flow |
| Site context | Hypothetical site | Adjoining land has housing consent | State in the DBR site section; HGV noise at the boundary |

## 9. Outstanding engineering tasks: what this information allows

| Task | Can it be completed now? | Using |
|---|---|---|
| Confirm the two-layer ground model form | **Yes (desk level)** | D1, D2, D11 |
| Resolve clay vs Stamford Member at the footprint | No: needs site boreholes | – |
| Settlement range for the DBR | **Yes** | §7 |
| Flood-peak groundwater check (pond uplift, dock key) | **Done**: not governing (§4 correction) | D8 + T04 + T06 Part 2 |
| Ground-gas preliminary risk statement | **Partly**: hazard identified; needs historical maps (NLS free viewer) and monitoring | D11, D12 |
| Drainage strategy (no infiltration, 5 l/s) | **Yes**, confirmed | D13, D15 |
| FEH-based drainage network model | No: FEH licence needed (paid, approval required) | – |
| A605 junction capacity (PICADY) | Partly: flows available; software and turning counts not | D10 |
| Sulfate class, c_u, m_v, SPT, CBR | No: GI and lab testing | – |
| Supplier items (panels, column shoes) | Partly: public manufacturer data | D16, D17 |
| BGS SI reports (3 in the tile) | No: request from BGS, possible fee, needs approval | D4 |

## Files
UKPD bgs rings / results (D1), UKPD ea dft query / UKPD ea dft results (D7–D10), UKPD ground sensitivity / results (§7). Earlier: T03, T04, T05, T06 in this folder.

## 10. Corrections applied (2026-11-29 03:46, after review request "All five in order")

| # | Correction | Status |
|---|---|---|
| 1 | Flood-peak groundwater | **Done, no design change**: river floods do not govern under the site (site-reach 1% AEP about 21.2, T04); upper level 23.0 kept (§4 corrected) |
| 2 | Ground gas | **Done**: DBR row + T05 addendum; OS six-inch 1888-1915 shows a gravel pit about 0.3 to 0.5 km S [position from screen scale, ±100 m]; GI gas monitoring added |
| 3 | Settlement range | **Done**: DBR row (17 to 34 mm design, up to 53 mm combined adverse) |
| 4 | A605 flows | **Done**: T16 addendum |
| 5 | Bedrock conflict and neighbouring housing | **Done**: DBR rows (§5 table and site section) |

Also found: `config.SITE_LAT/LON` is the old site point (470 m SW). It affects only the Revit sun/site location (not the IFC, which uses BNG). The EA gauge distances in §1 were measured from it (error ≤ 0.5 km, no conclusion changes). Not changed in the model [follow-up].

