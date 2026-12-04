# Arch Improvement Ledger

## Cycle 1 — 2026-12-05 — semantic rule review and catalog scope probe

Context: baseline 985dccc2b7e62f0fd264fff9349fe6a248265493; Arch Loop 2.0.0 @ a4a05a81014e5e9227e1fe0b33121b11fc54ce4f. Context recovery: current repo, workspace AGENTS and related canonical skills, previous research and active source inspected; no production runtime required. No project-local memory at prior tree. Brain/portfolio broad checks not necessary to the public catalog experiment; actual local consumer inventory remains incomplete. See [review and scope](../research/rule-review-2026-12-05.md), [plan and receipt](../superpowers/plans/2026-12-05-rule-catalog-walking-skeleton.md).

Findings R-01–09 and dispositions are recorded in review. Implemented bounded experiment for R-02/07, all normative rules unchanged. Scope decision READY only for read-only probe, retirement/cutover excluded. Tests: 16/16 checks in JavaScript against actual pinned source, including negative controls; selected 19 of 65 in controlled scenario. Independent S9 and native Node CLI NOT_RUN. Remaining semantic policy decisions and downstream reference audit open. Final status: research/probe done, active migration pending; no full Arch Loop PASS. No irreversible deletions, new infrastructure or design-loop changes.

Lesson: rule metadata and body selection are separable; explicit unknowns must block acceptance rather than silently omit a critical requirement. Controlled selection alone cannot establish semantic recall.


## Cycle 2 — 2026-12-05 — archival contract re-review

Owner confirmed permanent AP identity and full archival retention. Source: b4aff21ac0b0be2e2ec581df973bb20161c24041; canonical scope filter a4a05a81014e5e9227e1fe0b33121b11fc54ce4f. Compared the seven proposed merge candidates with their successor rules and actual direct references in AP-074 and Arch Rules Skills. Updated S5 decision to REVIEW_ONLY: AP-010 strong archival candidate; AP-014/018/028 conditional; AP-012/016/021 retain active. All 68 identities and original archived body retained; profiles are separate applicability. No normative changes, no version bump, no consumer migration. Prior probe lacks archive cases; future acceptance requires archived lookup/selection, byte parity, ID/anchor integrity and real consumer negative controls. Full audit of all consumers and independent S9 NOT_RUN. [Review](../research/rule-review-2026-12-05.md).


## Cycle 3 — 2026-12-05 — structural modular catalog migration

Scope: owner approved, S5 renewed in [plan](../superpowers/plans/2026-12-05-modular-catalog-cutover.md). S8 published modular catalog, explicit identity/status, 10 thematic modules, 68 preserved canonical AP records, generated index and old heading navigation, versioned source. R-02/R-07 structural remediation; semantic R-01/03/04/05/06/08 and archival approvals remain open. R-09 canonical references migrated; external consumer inventory incomplete. No rule semantics changed. Arch Loop remains thin.


## Final structural migration receipt

- Published first version 1.0.0 @ 46edf05353ba3d84618a5869bb9a9eebf6537d22, then found archive-lifecycle fixture regression (fixed active count). RED reproduced on AP-010 archival fixture; fixed in 1.0.1 @ 0e83ae4f891e87225ca4a12d70d038e79e690dc8 with version/changelog and previous-revision identity/archive parity guard.
- Readback: reconstructed original canonical bodies + published metadata, computed Git blob SHA-1 and compared to actual published tree for all 68/68 rule blobs. Exact original title/body/priority/stage, 65 active and 3 reserved; no actual archives. Generated index/navigation byte-exact. Executed published pure functions in JS tool environment: 28/28 checks on baseline parity; 26/26 on synthetic archival transition of real rule. Version/changelog consistent.
- Arch Rules Skills 1.0.0 @ 794a6cb3137383ceacbe16838928573181ad0542; Projects Home @ 760ef6754e127de95649017a724870322fa9e6b1 updated canonical pointer and two gitlinks. 7/7 source readback assertions across consumer contracts and pins. Arch Loop 2.0.0 unchanged. No full corpus of external consumer links audited; historical full-body readers need explicit old pin or catalog migration.
- Native Node CLI on actual checkout NOT_RUN (current host cannot resolve github.com; connector source access succeeds). No independent architecture/product review or cold-agent dispatch; S9 NOT_RUN, full independent acceptance unverified. No numeric token/recall claim. No automated CI or production deployment. No normative archive/profile changes.


## Cycle 4 — semantic classification review

[Review](../research/semantic-classification-review-2026-12-05.md). C01–C06: meaningful applicability, topic/kind separation, phase-specific decisions and evidence, selector semantic limits, cross-topic retrieval, outcome evidence. Scope REVIEW_ONLY, Pareto/Musk prioritizes C01/C03. Preserve 68 identities, current modules and rules; no new infrastructure or normative changes. Source-based review, independent acceptance remains unverified.


## Cycle 5 — semantic applicability


## S8/S9/S10 receipt — 2026-12-05

- Arch Rules 1.1.0 @ 29a7eb959bc183079316650f4da67a08e6fabc64 introduced descriptive kind + appliesWhen for all 65 active APs; 50 principles, 6 technology preferences, 4 technology practices, 5 verification practices. Three reserved records remain unchanged. Source provenance: 68/68 original Git blobs verified before migration and 68/68 published 1.1.0 blobs verified after migration, with original bodies, priorities, stages, paths and identity preserved. Existing pure catalog checks 29/29 on actual source data (including legacy parity); red before enrichment, green after. Generated index and navigation reproducible. No independent runtime acceptance.
- Semantic readback found existing-stack coding and entrypoint applicability wording could be too narrow. Patch 1.1.1 corrects AP-028/038/063/064/066/067 discovery sentences; no normative change. All 29 checks pass again. CLI remains a completeness/stage report; no new engine.
- Arch Loop 3.1.0 @ a5550d191dedaf6f9890eca7425f42b7e8e428eb: context derives actual decision/evidence views from the same pinned map; planning and review consume them. All 14 state rows unchanged. No new skill or artifact. Canonical bodies govern applicability and evidence; phase membership does not waive obligations. Workspace pins to be synced after this commit.
- Desk review based on actual repository README sources: vArc Runtime's read-only status and configured native startup: AP-032 separate read vs mutation, AP-020 composition, AP-027 startup validation, AP-042 where credentials used, AP-076 actual outcome; design contract, plan observable no-write/start check, review result. Ferma's D1/remote persistence: AP-033/077 transaction and round-trip budget, AP-034/035 concurrency/retry when relevant and stage/risk considered, AP-047 only when a post-write side effect is required, AP-013 when user data involved; derive observable atomicity/replay/I/O evidence. Library's UI and pinned Vanya UI: AP-051/052/053/054/068/069/070 when affected; AP-064 applies to component foundation and feature usage, AP-066 to frontend code, technology defaults retain prior force and local deviations require policy. Design coherent feature/state boundary; plan keyboard/empty/error and applicable motion evidence; review actual behavior. These are manual illustrative groups, not exhaustive task-specific context maps or executed agent experiments; no recall score.
- S9 independent agent/host execution NOT_RUN. Full metadata scan still required for conservative recall; optimization and comparative agent trials deferred. No normative AP archival, reclassification moves or new infrastructure. Scope C01/C02/C03/C05 addressed structurally; C04 documentation clarified; C06 evaluation remains open. All body/ID invariants preserved.
