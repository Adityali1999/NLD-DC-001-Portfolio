# QA12 Outstanding issues register (DRAFT)

| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Date | 13 December 2026 |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

One list of everything still open. External items keep their X numbers from the external requirements register.

| # | Issue | Type | Owner | Unblocks | Status |
|---|---|---|---|---|---|
| O01 | No ground investigation (X1) and no winter groundwater record (X2) | External | Client / GI contractor | Foundations, pond, pavements | Open: GI specification ready (M11) |
| O02 | Pad footings modelled 350 mm above the T06 design level (M11-L1, X14); precast column length knock-on (10.19 m vs about 10.54 m) | Model | Aditya decision | Quantities, IFC levels, HC11 | **Closed 07/12/2026 (D1x, decision Aditya option B)**: 54 warehouse footings and 60 columns lowered 350 mm (model issue 7/12/2026, 0 failed, 0 warnings); IFC: footing tops 24.95, undersides 23.45 m AOD (T06), columns 9.34 m + 1.2 m stub = 10.54 m; voids, grout, stubs and rebar rebuilt; clash 0 genuine. HC11 lifting re-run at 10.54 / 10.94 m on 09/12/2026 (Addendum A1: insert classes raised) |
| O03 | Reverse docking swept path (X7) | Verification | Aditya at Vehicle Tracking | Docks, apron | **Part closed 07/12/2026**: own kinematic check T23 (self-checked, not Vehicle Tracking): all 8 docks feasible with both neighbours occupied, smallest clearance 1.38 m; D6-D8 reverse on the blind side. Vehicle Tracking confirmation still open |
| O04 | Independent professional review (X3) | External | Chartered engineer | All design | Open |
| O05 | Licensed rainfall FEH22 (X4); hydraulic network model | External | Client licence | Pond, network | Open |
| O06 | LLFA/EA consents, highway authority, junction capacity (X5, X6) | External | Regulators | Drainage, access | Open |
| O07 | Supplier designs: connections, cladding, purlins, levellers, sprinklers, fibre slab (X8) | External | Suppliers | FB08, slab, envelope | Open |
| O08 | Part L / SBEM (X9); fire approval (X10) | External | Assessor / Building Control | Envelope, fire | Open |
| O09 | Forklift class (X12) | External | Operator | Column guards, slab | Open; V7 closed by column guards round every warehouse column (decision 13/12/2026, CG-, guard product to the truck class) |
| O10 | External pads under pavements need tops at −0.75 or lower (Navisworks C2) | Design note | Designer | Tied to O02 | Closed in model: D1z model issue 8/12/2026 (decision Aditya 08/12): F1/F2/F8/F9 pad tops -0.75 (24.55 m AOD), columns 9 740 mm; 84 deleted / 84 created, 0 failed, 0 warnings. Navisworks re-run: C2 gone (2 724 clashes, 0 TBC). HC02/HC03 addenda D1z, T06 D1z gridF calc (bearing 0.37); settlement not re-run |
| O11 | Fire-stopped penetration of the tie through the REI 30 wall head (Navisworks C3) | Design note | Fire engineer / supplier | Fire | Open |
| O12 | Ground slab expected to crack locally at rack legs near joints (M13b) | Design note | Slab supplier | Fibre data, base plates | Open |
| O13 | Twinmotion 4K renders, cover and video | Portfolio | Aditya | Phase J | **Part closed 07/12/2026**: cover, 10 final renders and a 72 s walkthrough built (Renders/Final); D1x model not reimported into Twinmotion (render 07 shows pre-D1x purlins); D1y/D1z changes are below ground and invisible in renders (checked 08/12/2026) |
| O14 | Drawings not produced: per-member reinforcement details, road/junction design, fabrication | Documentation | Designer | DR series | Open (see FD07). Drainage long sections done 03/12/2026 (T22_long_sections.png) |
| O17 | Drainage network not modelled | Model | Designer | Coordination, IFC | **Closed 03/12/2026**: T22 network (DRA-, 20 elements) in Revit and IFC |
| O18 | Footing pockets not cut (pads solid, about 42 m³ double-counted with grout/stubs) | Model | Designer | Quantities, IFC | **Closed 03/12/2026**: 60 DC Pocket Void instances cut 54 footings (FTG-A1 18.375 → 17.672 m³); rebar unchanged |
| O19 | Columns, beams and footings carried template concrete names in the schedules (instance material overrode the type) | Model | Designer | FB02-FB04, FB13 | **Closed 07/12/2026 (D1x)**: instance Structural Material set: precast and gatehouse C40/50, in situ and footings C32/40 |
| O20 | Purlin/rail placeholders 200 deep vs Metsec 302 Z (M10-B2, M11-B2R); no 0.9 m edge-zone purlins | Model | Designer | Envelope, IFC | **Closed 07/12/2026 (D1x)**: purlins and rails 302 deep, roof deck raised 102 mm onto them, extra purlins at 0.9 m centres in the 2.1 m edge zones; rail 1.2 m corner-zone spacing not modelled (supplier detail) |
| O21 | F5 step to -0.60 under dock pits 4/5 not modelled (M11-C1 option A) | Model | Aditya decision (option A, 29/11/2026) | Docks | Open: documented; pit bases trimmed; 4 classified pairs in the Revit clash check |
| O22 | Warehouse columns now pass through the ground slab; Revit joins them and the floor cuts 0.036 m³ from each column in the schedule | Model | Designer | FB02 quantities | Open: documented (about 2 m³ in total); on site the slab is cut round the column (isolation joint) |
| O23 | Walkway CV-WALK-DRV2 over gatehouse pad GH-FTG-GHB-GH1, 150 mm (Navisworks C4, final run 07/12/2026) | Model | Aditya decision | Gatehouse, civil | Closed in model: D1y model issue 7/12/2026 (decision Aditya): pad lowered 400 mm, top -2.05 (23.25 m AOD), 250 mm below the walkway underside; column extended, 7 rebar sets rebuilt; 0 failed, 0 warnings; IFC checked; Navisworks re-run: clash gone (2 738, 0 TBC) |
| O24 | Grid F columns F1/F2/F8/F9 pass through the external pavement strip (200 mm, after D1x) | Model | Designer | Civil | Open: documented; box-out + isolation joint by detail. Also gatehouse column GHB-GH1 through walkway CV-WALK-DRV2 after D1y (Navisworks) |
| O25 | HC18 joint tie: bearing at the slot end acts along the slot; EN 1993-1-8:2024 Category A and Formula (5.10) cover slots perpendicular to the force only (STD01, 13/12/2026) | Design | Designer | Joint tie, PF-03/PF-05 | **Closed 13/12/2026**: option (c), M30 end-stop tie rod in round holes, slots 26 x 100 (HC18 Addendum A1, use 0.75); model D1ab XTJ3- |
| O15 | MEP design (all services) | Out of scope | – | – | Not planned |
