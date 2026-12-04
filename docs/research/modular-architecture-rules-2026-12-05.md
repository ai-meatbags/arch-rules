# Исследование: модульная библиотека архитектурных правил

Дата: 2026-12-05. Статус: proposal / research; действующие правила и потребители не изменены. Исходный baseline: [arch-rules.md @ 28ba56fb2eaed9dedd8a5f0719d05c4d5e75e5b5](https://github.com/ai-meatbags/arch-rules/blob/28ba56fb2eaed9dedd8a5f0719d05c4d5e75e5b5/arch-rules.md). Статический inventory: 68 ID (65 active, 3 reserved), 1320 строк, 36 critical, 26 baseline, 3 guideline; mvp 40, prod 22, scale 3. 

## Цель

Обеспечить выборочную загрузку архитектурного знания по задаче, lifecycle и фазе работы; сохранить стабильную идентичность требований, независимое владение тематическими модулями, переносимость публичного стандарта и воспроизводимость ревью. Один authored source для каждого AP; никаких копий по стадиям.

## Первичные источники и переносимые идеи

- [OWASP ASVS 5.0](https://asvs.owasp.org/): тематические главы и уровни требований; ссылки с версией стандарта. В Arch Rules сохранить стабильные AP-ID независимо от перемещения между темами (сильнее гарантии ASVS).
- [NIST OSCAL Profile Resolution](https://pages.nist.gov/OSCAL/learn/concepts/processing/profile-resolution/): catalogue/profile separation, импорт и selection контролей; применить простые профили по lifecycle и surfaces, без OSCAL runtime.
- [OPA Dynamic Policy Composition](https://www.openpolicyagent.org/docs/dynamic-policy-composition) и [Bundles](https://www.openpolicyagent.org/docs/management-bundles): модульные политики, router/entrypoint, revision, namespace ownership. Применить статическую явную композицию каталога, без Rego/server.
- [AWS Well-Architected custom lens format](https://docs.aws.amazon.com/wellarchitected/latest/userguide/lenses-format-specification.html): pillars/questions/best practices/unique ID, schema version; разделить версию схемы и версию семантики стандарта.
- [arc42](https://arc42.org/overview/): тематические разделы с целями; использовать классификацию для навигации, сохранять отличие каталога требований от документации конкретной системы.
- [Agent Skills specification](https://agentskills.io/specification): progressive disclosure; короткий discovery metadata, точечная загрузка подробных источников.
- Martin Fowler, [Refactoring Module Dependencies](https://martinfowler.com/articles/refactoring-dependencies.html): локализация изменения и отделение configuration/use. [Governing data products using fitness functions](https://martinfowler.com/articles/fitness-functions-data-products.html), guest article: проверяемые архитектурные свойства, автоматизация релевантных проверок. Применить к проектным тестам; markdown остаётся нормативным контрактом.
- [SemVer 2.0.0](https://semver.org/spec/v2.0.0.html): объявленный публичный контракт, compatible/incompatible changes; отдельное версионирование Arch Rules и потребителей.

## Предлагаемая классификация — проверено полное покрытие 65/65 active ID, без дублей

| Module | AP IDs | Count |
| --- | --- | ---: |
| modularity | AP-010, AP-011, AP-014, AP-015, AP-018, AP-019, AP-020, AP-021, AP-025, AP-072, AP-073, AP-074 | 12 |
| contracts | AP-012, AP-022, AP-026, AP-032, AP-046, AP-048, AP-050 | 7 |
| data | AP-013, AP-033, AP-034, AP-049, AP-060, AP-061, AP-062, AP-077 | 8 |
| reliability | AP-023, AP-035, AP-047, AP-059 | 4 |
| security | AP-016, AP-017, AP-037, AP-039, AP-040, AP-041, AP-042, AP-043, AP-044, AP-045 | 10 |
| operations | AP-024, AP-027, AP-038, AP-058 | 4 |
| frontend | AP-051, AP-052, AP-053, AP-054, AP-055 | 5 |
| design-system | AP-064, AP-068, AP-069, AP-070 | 4 |
| verification | AP-028, AP-056, AP-057, AP-075, AP-076 | 5 |
| stack | AP-029, AP-063, AP-065, AP-066, AP-067, AP-071 | 6 |

Reserved: AP-030, AP-031, AP-036. Сохранять их в явном tombstone/registry, не использовать повторно. AP-064 имеет owner design-system и facet stack/shadcn; AP-027 owner operations и facet config/security; AP-077 owner data и facet performance/cost; AP-075 owner verification и facet architecture/planning. Facets не создают копий текста.

## Целевая структура (proposal)

```text
arch-rules/
  README.md              # human entry / navigation
  VERSION                # one source of standard version
  CHANGELOG.md
  catalog.json           # declarative composition root: module paths
  schema/
    rule.schema.json
  rules/
    modularity/
      AP-010.md
      AP-020.md
      ...
    contracts/
    data/
    reliability/
    security/
    operations/
    frontend/
    design-system/
    verification/
    stack/
  profiles/
    lifecycle.json       # mvp/prod/scale thresholds, no duplicated AP bodies
  reserved.json
  scripts/
    validate.mjs
    select.mjs           # local CLI, optional for remote reads
  tests/
    catalog.test.mjs
```

One rule = one canonical Markdown document with machine-readable frontmatter (ID, title, priority, minStage, explicit applicability, facets, status, related IDs) and body (intent, rationale, requirements, verification criteria, sources). Prefer a simple declared format (JSON-compatible frontmatter or YAML with documented parser). Keep original content intact during migration; avoid new normative meaning introduced by classification. Module grouping is physical ownership; lifecycle and applicability are orthogonal selectors. Rule files never import composition root or workflow. Root declares module membership; deterministic validator/index generator derives a compact index from actual rule metadata. A committed generated index is justified for Git-only remote discovery; regenerate and verify byte-for-byte, no independent edits. Read root policy (precedence, definitions, lifecycle), index, selected full rules at same exact revision. A pure selector accepts catalog data + query and returns selected IDs + explicit reasons/exclusions; IO readers are injected at real boundaries, no fake abstractions. CLI composition chooses filesystem reader; remote agent reads index/path at exact SHA without requiring Node runtime. Start with one local CLI if useful, no network service or rule engine.

## Applicability / phase routing

Separate lifecycle stage (mandatory threshold), concern/module, surface/technology applicability, and task phase. The catalog owns general metadata and lifecycle semantics. Arch Rules Skills owns preflight, final context, plan and review routing; Arch Loop owns MUST transitions. Do not encode S2/S3/S6/S9 in rule bodies or require Arch Loop to import every AP. Preflight reads compact complete metadata, relevant critical rules, security/data guardrails; unknown applicability remains unresolved and triggers targeted reading. Finalize after intent/research and refresh on scope/stage change. Planning receives finalized context and loads only affected rule bodies and verification criteria; implementation uses selected requirements; review uses selected criteria and new impacted boundaries. Stage-gated production-only AP-046 remains inactive for internal development contracts; real external/security/data risks are protected regardless of stage. Ineligible prod/scale rules can be surfaced as advisory when transition relevant; never silently exclude due to token budget. Query result records version, commit SHA, selected/excluded IDs, reasons and unknowns; stable reference e.g. Arch Rules v1.0.0 / AP-020 @ SHA.

## Public version contract

Proposed first tracked version 1.0.0 if no previous version metadata/release confirmed. Contract: AP IDs, priority/stage semantics, applicability/requirements/evidence meaning, documented catalog/schema/selector interface. MAJOR incompatible semantic or interface changes (e.g. stricter mandatory rule for existing profile, stage change, removed selector, rule identity break). MINOR additive optional/new profile or advisory capability, compatible extensions. PATCH wording, corrections, sources, generated index fix with unchanged normative meaning. New mandatory rule affecting existing consumers is MAJOR. Independent package versions, immutable release snapshots with SHA; no forced compatibility wrappers, consumers pin exact source. Historical AP IDs and existing receipts remain meaningful. Stage/profile changes require explicit evidence and changelog. VERSION single canonical source; generated README/index metadata validated. No per-module SemVer until independent release lifecycle proven.

## Migration / Walking Skeleton

1. Inventory baseline and known consumers (Arch Rules Skills, Arch Loop, workspace, any explicit project pins; do not assume all consumers). Freeze 65 active + 3 reserved, exact normative bodies, metadata, old heading anchors/references.
2. Prototype two modules (modularity, contracts): full path root -> catalog -> selector -> rule body -> actual architecture context. Compare mvp/prod on AP-020 and AP-046; check UI-only exclusion and explicit unknown. Test duplicate ID, missing path, reserved reuse, stage widening, stale index, invalid dependency, missing required rule. Use native node:test or smallest supported existing tool.
3. Migrate all groups with exact AP body and priority/stage parity; preserve semantic text, audit cross-links; generated index parity. Keep ID stable. Prefer a single cutover updating known active consumers; retain old Git revision for historical pinned consumers. If public link compatibility is needed, demonstrate actual external dependency and decide scope before removal; no duplicate editable monolith.
4. Adapt arch-rules-context/implementation-review/slice-planning to consume catalog at fixed SHA and route full rule reads. Arch Loop remains thin. Verify a fresh context reads relevant AP text and handles missing/unknown cases. Update Projects Home canonical references and gitlinks as applicable.
5. Version and publish only with actual verified migration parity, schema/selector tests, and documented residual risk. No automatic GitHub Actions, new service, registry, database, full OPA/OSCAL adoption or per-rule executable code. Design-system behavior unchanged.

## Experiments / acceptance

- Migration parity: 65/65 active and 3/3 reserved, unchanged rule bodies/metadata except approved structural metadata, no duplicate ownership.
- Routing correctness: expected selected/excluded IDs and rationale for CLI-only mvp, prod API migration, UI change, data persistence, new subsystem, unknown applicability. Negative controls should fail for critical omission or wrong stage. Measure false exclusions/false blocking before context bytes.
- Context efficiency: compare actual bytes/tokens and relevant rule recall against full original monolith on same tasks; no invented improvement ratio.
- Independence: load a module/rule at fixed version without other rule implementations; add one rule by module contribution without editing workflow. Validate composition index, referenced IDs, one source per AP.
- Optional fitness functions: project-specific tests for AP-020 import boundary, AP-075 real walking skeleton and AP-076 behavior. No central checker that claims all AP pass from text.

Counterargument: 65 files cause retrieval overhead for Git-only agents, and schema generation costs maintenance. Simpler alternative is 10 section files with a compact generated locator; test both on same cold-agent scenarios. Recommended rule-level canonical files and one generated compact index; batch reads or derived section view only if actual retrieval cost warrants. No normative restructuring or implementation performed in this research checkpoint. Next action: bounded walking skeleton to prove rule extraction and routing before full migration.


## Identity invariant refinement
The [revised rule review](rule-review-2026-12-05.md#re-review-permanent-ap-identity-and-full-archival-retention--2026-12-05) supersedes any tombstone-only retirement proposal. Preserve full archived bodies and all AP identities; first migration is parity-only, then separate semantic archival slices. Stable rule path and generated old entry navigation; all 68 IDs resolve. Archive-aware acceptance and actual consumer migration are required.
