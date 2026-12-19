# QA01 Project quality plan (DRAFT)

| | |
|---|---|
| Project | NLD-DC-001 Industrial Distribution Centre – portfolio design study |
| Client | Hypothetical (portfolio study). Real site east of Oundle used as a setting only; no connection with the landowner |
| Date | 1 December 2026 |
| Status | DRAFT – preliminary design, self-checked only, not independently verified, not for construction |

Portfolio project. Describes the controls actually used; it does not claim a certified quality system.

## 1. Principles
1. Status from evidence only: a status (Modelled > Detailed > Analysed > Coordinated > Internally checked > Independently verified > Approved) is reported only with a run log or a calculation.
2. Never fabricate calculations, results, certificates, approvals or site data.
3. Every document carries DRAFT; nothing is "for construction".
4. Times on every record are read from the clock.

## 2. Controls

| Control | How | Evidence |
|---|---|---|
| Model change control | A model update is kept only if it adds no errors or warnings; otherwise it is reverted | model records |
| Revision control | Design revisions D1 to D1w; model backed up before each revision | the project records |
| Calculation checking | Self-check, alternative calculation (A), software cross-check (C); independent (I) = none | M13 verification register |
| Model–calculation consistency | Matrix re-run after each revision | M13 consistency matrix (18/3/1) |
| Model health | Revit warnings 0/0 required; IFC validation | Run logs; M13 IFC validation |
| Coordination In-model checks every run; Navisworks on the IFC | Clash reports; M11 report |
| Decisions | Options with consequences; Aditya decides; recorded as [Decision ] | PM08 decision register |
| Assumptions | Marked [ASSUMED] / [TBC] / [CHECK] in every document | PM07 assumptions register |
| Publication | Private repo first (branch + PR, merged by Aditya), public subset after a personal-data scan | Git history |
| Licensed material | Standards cited by clause, never reproduced or uploaded | PM06 |

## 3. Non-conformances found and closed (examples)
Beam rebar silently rolled back by Revit (fixed with TransactionStatus checks); footing top mats through pocket voids (cut round pockets); zone H suction error (corrected); gatehouse grade mislabelled (own C40/50 type); footing level gap mis-stated 0.20 → 0.35 m (corrected in all documents); steel placeholder mass overstated in the first schedule run (restricted to true sections). Full list: M14 report §6.

## 4. Gaps
No independent checker, no GI, no regulator review: see QA12 and the external requirements register.
