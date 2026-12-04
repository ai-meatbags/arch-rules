# Changelog

## 1.1.1 — 2026-12-05

- Clarify six discovery hints so rules can be found when implementing or reviewing an existing technology, test, or entrypoint, as well as choosing it. Normative bodies and obligations unchanged.

## 1.1.0 — 2026-12-05

- Add descriptive `kind` and situation-based `appliesWhen` to every active AP. Existing module ownership, paths, priorities, stage thresholds, IDs and complete rule bodies unchanged. Generated index carries the new metadata; schema 1 extended compatibly. Clarify selector reporting and separate lifecycle from workflow phases. No new runtime or policy engine.

## 1.0.1 — 2026-12-05

- Correct validation fixtures to support actual future archive lifecycle and new IDs; add explicit previous-revision identity and archived-body parity check (`check --previous directory`). No normative rule changes.

## 1.0.0 — 2026-12-05

- First explicit version of the modular catalog. All 65 active and 3 reserved AP bodies, original titles, priority and lifecycle thresholds preserved exactly.
- Ten thematic modules, one canonical file per issued identity, explicit composition root, generated metadata and legacy-heading navigation; archive-aware lookup and selection.
- Public catalog contract and SemVer policy. Existing full-body readers must use the new catalog or explicitly pin their historical revision. No normative archive, stack-profile change or priority/stage change in this release.
