# Modular catalog cutover — cycle 3

Scope: owner approved structural migration and permanent identity. No rule content/priorities/stages change, no actual archives/profile policy changes. Source baseline 610476b8d88cb9ba14e347224fa400cbe916b98d; Arch Loop 2.0.0 a4a05a81014e5e9227e1fe0b33121b11fc54ce4f; Arch Rules Skills 7b3ea4107a5360e34f9ad8061a4ba4866ef7f1e0. Context: earlier inventory, research, two re-reviews, project memory and workspace policy. Source-owned public docs only; local runtime and external consumer inventory not available, use explicit known canonical consumers. Existing 68 identities and old links protected.

## S5 Scope Decision (renewed)
READY for structural parity and canonical consumers, per owner authorization. Pareto: exact rule identity, source fidelity, useful selective reads, actual canonical consumer contract. Challenge: does selection require a policy engine? No; agent evaluates applicability from complete metadata and bodies. Delete: no separate profile engine/schema dependency/network service/automatic CI/duplicate rule bodies; no speculative adapters. Simplify: catalog module directories + one rule file each + generated metadata/index; pure record validation and selection, filesystem only at CLI root. Accelerate: reuse tested source extraction and exact old headings, maintain old path as generated navigation. Automate: native zero-dependency Node verification, source parity, archive/reserved/unknown and stale index controls. Keep all rule semantics and status. Known external consumers may pin historical SHA; unresolved full public consumer census and independent S9 reported. No automatic deployments.

## Slice 0 (AP-075, AP-076)
- [x] Write failing controls before implementation: missing root/index contract, duplicate ID, reserved reuse, unknown ID, archived lookup/selection, stale index, no body parity.
- [x] Real entry: catalog.json -> module file -> validated metadata + exact body -> resolve/select; prove AP-020, AP-046 on real baseline, no artificial dependency.
- [x] Preserve old Markdown headings/anchors and common policy; scan all metadata, load full text for relevant and unresolved applicability. Stage threshold controls obligation; future rules can be relevant. Tags are discovery hints, never automatic exclusion. Unknown applicability blocks readiness.
- [x] Expand to 65 active + 3 reserved; exact full source-body parity, title/priority/stage, explicit module ownership and ID allocation. Include status and full archival text contract; no archives now.
- [x] Publish VERSION 1.0.0, CHANGELOG, README, generated index and navigation; validate one canonical body per ID. No separate rule-level version. Generated views must be reproducible.
- [x] Update three Arch Rules Skills and Projects Home gitlinks/source pointer. Keep historical receipts. Explicitly pin exact source revision, preserve old pinned historical monolith only when explicitly selected; current catalog index is navigation only. No automatic aliasing.
- [x] S7 plan review: coverage preservation and scope; S8 run actual checks; S9 independent verification if available, otherwise honest NOT_RUN with gaps. Record ledger and memory. 

## Constraints
No normative retirement, stack preference change, stage/priority adjustment, or modification to Arch Loop orchestrator. Current external/local project links not exhaustively inspected; maintain discoverability of all AP IDs/old anchors and exact historical source.


Author S7 review: scope/identity gates checked. Baseline absent 8 required paths. Pure implementation executed on actual pinned source before commit: 24/24 checks, including exact 68-body and metadata parity, archive fixture, negative controls and generated view determinism. Native wrapper and independent S9 pending. No real AP archived. Consumer sync pending.


## Final structural migration receipt

- Published first version 1.0.0 @ 46edf05353ba3d84618a5869bb9a9eebf6537d22, then found archive-lifecycle fixture regression (fixed active count). RED reproduced on AP-010 archival fixture; fixed in 1.0.1 @ 0e83ae4f891e87225ca4a12d70d038e79e690dc8 with version/changelog and previous-revision identity/archive parity guard.
- Readback: reconstructed original canonical bodies + published metadata, computed Git blob SHA-1 and compared to actual published tree for all 68/68 rule blobs. Exact original title/body/priority/stage, 65 active and 3 reserved; no actual archives. Generated index/navigation byte-exact. Executed published pure functions in JS tool environment: 28/28 checks on baseline parity; 26/26 on synthetic archival transition of real rule. Version/changelog consistent.
- Arch Rules Skills 1.0.0 @ 794a6cb3137383ceacbe16838928573181ad0542; Projects Home @ 760ef6754e127de95649017a724870322fa9e6b1 updated canonical pointer and two gitlinks. 7/7 source readback assertions across consumer contracts and pins. Arch Loop 2.0.0 unchanged. No full corpus of external consumer links audited; historical full-body readers need explicit old pin or catalog migration.
- Native Node CLI on actual checkout NOT_RUN (current host cannot resolve github.com; connector source access succeeds). No independent architecture/product review or cold-agent dispatch; S9 NOT_RUN, full independent acceptance unverified. No numeric token/recall claim. No automated CI or production deployment. No normative archive/profile changes.
