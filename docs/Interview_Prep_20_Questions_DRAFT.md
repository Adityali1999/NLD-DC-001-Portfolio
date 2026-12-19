# NLD-DC-001: 20 technical interview questions and answers (DRAFT)

| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Date | 28 November 2026 |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

Answers describe the actual decisions in the project files and their limits. Nothing here claims an independent check. Reference in brackets = the calculation or note to open if asked for detail.

## Precast reinforced-concrete design
**1. Why precast concrete rather than a steel portal frame?**
Precast concrete was chosen early in the project (14/11/2026) for a fire-tolerant, low-maintenance frame on a 10 x 11 m grid. Precast columns and beams are factory-made, erect quickly and need no fire protection in a single-storey storage building. The trade-off is slender cantilever columns and connection detailing at the heads, which drove most of the stability work. (DBR §9)

**2. How did you design the precast column?**
The 600 x 600 C40/50 column is a 10 m cantilever. Its effective length is about 22.3 m (2.23 l with a near-rigid pocket base), so the slenderness is 129 and second-order effects govern. The check uses the EC2:2023 nominal curvature method: e2 = 454 mm added about 50% to the first-order moment. 12H25 gives M_Rd 697 kNm against 505 kNm with the movement joint (use 0.73), or 0.88 if the footing is flexible. (HC02 Parts 2, 3, 8)

**3. How are the roof beams supported and checked?**
400 x 1000 C40/50 precast beams span 11 m in Y, simply supported on elastomeric pads 10 mm short of the column centres (a 20 mm joint). M_Ed 408 kNm with 4H20 bottom; the end anchorage uses a 90° bend-up because the bearing is short; crack width 0.18 mm against 0.3 mm. (HC01, HC05, T13)

**4. What crack width limits did you use and why?**
BS EN 1992-1-1:2023 with the UK National Annex: 0.3 mm x k_surf under quasi-permanent load for XC2 to XC4, and 0.4 mm for appearance only on the XC1 office. Roof actions have ψ2 = 0, so the roof beams are checked under permanent load. Most members do not crack under quasi-permanent load at all. (T13)

## Structural stability and load paths
**5. How is the warehouse kept stable without bracing?**
Every column is a vertical cantilever fixed in its pocket footing, in both directions. Steel head ties (SHS 150) join the column heads along each lettered line, so gable wind is shared by all the columns of the line. A gable column alone would carry 513 kNm; shared, it carries about 172 kNm. Bracing was rejected because every bay has a dock door, racking or an HGV path. (DBR §9, HC02 Part 1, HC06)

**6. How did you check that the ties really share the load?**
A plane-frame analysis with P-Delta (SA01) reproduced the hand base moment within 8% (186 vs 172 kNm) and showed one sensitivity that matters: if the tie bolts slip (stiffness x 0.01) the head sway rises to 41 mm, over the H/300 = 33 mm limit. So the ties need preloaded, non-slip bolts. The same frame was then rebuilt in Robot Structural Analysis 2026 (SA02): base moment 185.5 vs 186.1 kNm, tie force 33.4 vs 33.3 kN, sway 5.1 vs 5.1 mm, all within 0.3%. Then the P-Delta, cracked-stiffness and slip cases, and the two office frames under 18 load patterns: 61 of 64 results inside tolerances set beforehand, and the 3 outside are rounding (0.06% on total reactions). Robot confirms the SA01 analysis, but it checks the analysis, not the inputs: an engineer's review is still needed. (SA01, SA02)

**7. Describe the gravity and lateral load paths.**
Gravity: metal deck, Z purlins, precast roof beams, columns, pocket footings, then terrace gravel over Upper Lias Clay. Lateral: cladding, side rails, columns in cantilever bending, with the head ties redistributing gable wind; no roof diaphragm is relied on, because rooflights or later alterations could break it. (DBR §9)

**8. Why is the loading canopy a separate structure?**
Supported on corbels on the grid F columns, the canopy put a permanent 0.5 m eccentric load on slender columns. That load creeps, and the biaxial check failed (1.12); a global magnification method failed on a flexible base. So the canopy stands on its own steel cantilever columns with a movement joint at the wall. (HC02 Part 6, HC07)

## Pocket foundations
**9. How did you size the pocket footing?**
EC2:2023 13.7.3 requires an embedment of at least 2.0 h for a smooth pocket, so 1.2 m, plus 50 mm grout and a 250 mm floor: a 1.5 m deep footing. On plan, 3.5 m was the smallest size with full contact at SLS (e = 0.41 ≤ B/6) and a stiff enough base for the column design. Bending, punching under the pocket floor (use 0.54) and the pocket hoops (4 + 3 H16) all pass. (HC03)

**10. What was special about the movement-joint footing?**
The two joint columns, 1.0 m apart, share a combined 4.5 x 3.5 m footing with two pockets and a 250 mm wall between them. Under wind both columns lean the same way, so one column pushes on that wall with nothing behind it. The wall failed beam shear without links (1.76) and passed only by strut-and-tie, so closed H12 links at 150 mm were added (beam shear 0.83). (HC16)

## Settlement and ground
**11. What ground did you design for, and how do you know?**
There is no ground investigation. A desk study from BGS maps and scanned borehole logs showed River Terrace sand and gravel over Upper Lias Clay, with water at 21.5 m AOD in the nearest log. The desk study also showed that the first ground assumption had been taken from a point 500 m away. The design model is gravel (φ'k 33°) over clay (c_u,k 50 kPa at its top), groundwater 22.5 m AOD, all assumed typical values, with a written GI scope. (T05)

**12. How did you estimate settlement?**
Boussinesq stress superposition from every pad plus the racking floor load (15 kPa quasi-permanent), with E' 40 MPa for the gravel and m_v 0.10 to 0.02 m²/MN for the clay to 45 m depth. Result: 17 to 34 mm, mostly from the floor load consolidating the clay; worst angular distortion within a frame 1/1 114 (limit 1/500). The office and warehouse settle 7 mm differently, so the joint between them must allow about 10 mm. These depend heavily on the assumed m_v. (T06)

**13. What groundwater problems did you find?**
The dock-wall key (22.90 m AOD) can meet winter groundwater, so its trench needs sump pumping or summer casting. The attenuation pond base (22.60) was 0.4 m below winter groundwater: unlined, it would lose 45% of its storage and drain yard runoff into an SPZ 3 aquifer; lined, the liner would lift. The base was raised to 23.00 m AOD and the pond made wider and shallower. (T06 Part 2)

## Movement joints
**14. Why did you add a movement joint when the thermal check passed without one?**
The thermal study (±25 K) passed without a joint (column use 0.70, tie connections 0.85). A joint at grid 5 was still adopted: it halves the thermal movement, and later gave a natural fire-compartment line. The cost is that gable wind is now shared by 5 columns instead of 9, so the gable column use rose from 0.70 to 0.73. (HC15, HC02 Part 8)

**15. How do ties and robustness work across the joint?**
The head ties stop at the joint columns, and short link ties with slotted holes cross the 400 mm gap, so the robustness tie stays continuous while thermal movement is free. The slotted detail itself is not drawn yet. (HC15, DBR §12)

## Industrial floor slab
**16. How was the warehouse floor designed?**
A 200 mm steel-fibre slab (30 kg/m³) with large bays and armoured free-movement joints, 150 mm sub-base and slip membrane, to a TR34-style method for rack legs (60.4 kN) and reach-truck wheels: ULS use 0.63, floor category FM2. TR34 itself is not held, so the method needs confirming, and the fibre data come from typical supplier values. (HC12)

## Loading docks and retaining walls
**17. How did you design the dock wall?**
The yard is 1.2 m lower than the floor in front of the docks. A heel was impossible because the pocket footings are only 0.25 m behind the wall, so it is a 300 mm toe-only L-wall with a 1.8 m base. Drained sliding failed without a key (1.46), so a 500 mm shear key was added (0.74 on clay; 0.55 on the gravel of the new ground model), with a rule that no trench may be dug in front of the key. (HC13, T06)

**18. How did you decide the apron depth?**
A simple kinematic swept-path model could not reliably prove that a 16.5 m articulated lorry could reverse onto the western docks within the original apron. The apron was deepened to 40 m on industry guidance. Vehicle Tracking then confirmed the forward paths from the A605 (one tight corner was fixed with an 8 m kerb radius); reverse docking is not yet verified. (T17, T17b)

## Drainage and civil infrastructure
**19. Outline the drainage strategy.**
The greenfield discharge rate is about 5 l/s. The car park is permeable paving with a liner; the HGV yard drains through F900 slot drains and a Class 1 full-retention interceptor, because it is a high-hazard surface; everything goes to a 760 m³ lined attenuation pond with a vortex control, then by gravity to the Nene floodplain with a flap valve. FEH rainfall, consents and a network model are outstanding. (T21, T06 Part 2)

**20. What would you do next if this were a real project?**
Commission the ground investigation and re-run T06 on measured parameters; build 3D analysis models (office slab as a shell) and have the whole calculation pack independently reviewed; run Vehicle Tracking; obtain supplier designs for the precast connections, cladding, sprinklers and docks; get the supplier's heat data to confirm the footing early-age check (T13b); and build a drainage network model with FEH rainfall. Until those are done, the scheme is a preliminary design only.
