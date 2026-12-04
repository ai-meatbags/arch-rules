# Catalog walking-skeleton experiment — Arch Loop cycle 1

Source: [all-rule review and S5 Scope Decision](../../research/rule-review-2026-12-05.md). Baseline 985dccc2b7e62f0fd264fff9349fe6a248265493; Arch Loop 2.0.0 @ a4a05a81014e5e9227e1fe0b33121b11fc54ce4f; Context/Review/Planning skills @ 7b3ea4107a5360e34f9ad8061a4ba4866ef7f1e0. Scope: read-only source experiment; no normative deletion, active catalog cutover or consumer changes. Context map and authorization in S5 decision. Independent S9 required for production adoption; current host has no independent reviewer dispatch.

## Slice 0 — real rule discovery and selection
- Boundary: actual Git source -> explicit module composition -> pure catalog resolver -> selected canonical body; source read is real, not a fake receipt. AP-011/015/020/025/073/074/075/076.
- [x] Red controls: assert failure on missing/duplicate rule identity, reserved ID reuse, invalid stage/priority, module assignment collision, missing selected body, unknown applicability treated as selected/excluded without evidence, and production-only AP-046 classified mandatory for MVP.
- [x] Implement only a disposable read-only experiment in docs/research/experiments/catalog-skeleton.mjs. Pure functions receive source and module classification; entry point passes source as a parameter. No global state, network/service, schema framework, generated catalog or dependency.
- [x] Green: real 65 active/3 reserved inventory and text body spans; two target modules (Modularity/Contracts) and complete metadata coverage; AP-020 mandatory in mvp; AP-046 above mvp threshold, mandatory at prod; explicit omitted modules vs unknown, unknown prevents false readiness; compare actual source character counts of full original vs metadata + selected bodies. Evidence is deterministic on pinned source. No token/agent-recall claim.
- [x] S7 review plan before experiment: validate scope and actual oracle, no live policy mutation or unapproved semantics. Full migration requires subsequent cycle S5 after owner decisions and real consumer check.
- [x] S9 evidence: report execution results, source provenance and limitations (independent architecture/product reviewer NOT_RUN; no independent gate PASS).
- [x] Ledger and durable lesson if evidenced. Stop after experiment and owner review packet.


## S7 / S8 / S9 experiment receipt

S7 author plan review: scope and actual source oracle checked before execution. No independent plan review performed. Probe executed in JavaScript against pinned GitHub source (same pure functions saved in experiment). All negative controls exercised expected failures. Results:
```json
{
  "checks": [
    "complete inventory",
    "body parity",
    "explicit coverage",
    "AP-020 mandatory MVP",
    "AP-046 future threshold MVP",
    "AP-046 mandatory production",
    "unknown applicability not silently excluded",
    "actual body lookup",
    "duplicate ownership",
    "reserved reuse",
    "missing rule body",
    "duplicate rule body",
    "invalid stage",
    "missing selected body",
    "unjustified exclusion",
    "invalid query stage"
  ],
  "active": 65,
  "reserved": 3,
  "selected": 19,
  "excluded": 46,
  "fullChars": 99636,
  "indexChars": 8145,
  "selectedBodyChars": 27968,
  "unknownExample": 8
}
```

Interpretation: controlled two-module scenario, explicit exclusions are scenario assumptions; no claim of production recall or semantic correctness. Character counts are source measurements, not tokens or network performance. Native Node CLI wrapper is supplied for reproduction; its execution on a local checkout and independent S9 are NOT_RUN. No active migration, no normative deletion or SemVer bump yet. Remaining P1/P2 findings remain open; S9 acceptance unavailable, no PASS claim.
