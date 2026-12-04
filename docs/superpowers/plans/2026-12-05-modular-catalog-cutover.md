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
- [ ] Update three Arch Rules Skills and Projects Home gitlinks/source pointer. Keep historical receipts. Explicitly pin exact source revision, preserve old pinned historical monolith only when explicitly selected; current catalog index is navigation only. No automatic aliasing.
- [ ] S7 plan review: coverage preservation and scope; S8 run actual checks; S9 independent verification if available, otherwise honest NOT_RUN with gaps. Record ledger and memory. 

## Constraints
No normative retirement, stack preference change, stage/priority adjustment, or modification to Arch Loop orchestrator. Current external/local project links not exhaustively inspected; maintain discoverability of all AP IDs/old anchors and exact historical source.


Author S7 review: scope/identity gates checked. Baseline absent 8 required paths. Pure implementation executed on actual pinned source before commit: 24/24 checks, including exact 68-body and metadata parity, archive fixture, negative controls and generated view determinism. Native wrapper and independent S9 pending. No real AP archived. Consumer sync pending.
