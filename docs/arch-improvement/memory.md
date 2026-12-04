# Arch Improvement Memory

## 2026-12-05 — Explicit applicability and normative ownership
- Context: refactoring the architecture rules catalog.
- Symptom: duplicated requirements and a full-body reading instruction made selection inconsistent; a naive concern filter could hide an applicable critical rule.
- Cause: conflation of thematic ownership, lifecycle threshold and actual applicability.
- Use next time: inspect complete metadata at a pinned revision; record explicit exclusions and unresolved applicability, then read the canonical bodies. Preserve AP-ID and unique obligations during merges. Treat unknown applicability as a blocker to acceptance; distinguish measured source size from actual agent recall. Avoid duplicate editable policy sources.
- Evidence: [rule review and Scope Decision](../research/rule-review-2026-12-05.md), [experiment plan and receipt](../superpowers/plans/2026-12-05-rule-catalog-walking-skeleton.md); 16/16 controlled source-level probes, independent verification not run.


## 2026-12-05 — Permanent AP identity
- Context: public rule catalog archival review.
- Symptom: merge candidates and tombstone-only retention risked losing unique obligations and cross-project references.
- Cause: conflation of semantic deactivation with identity deletion or successor aliasing.
- Use next time: preserve every issued ID and last-active full body, explicit status and successor relationships; compare coverage and actual consumers; archive only after approval and verified contract. Structural migration first, semantic changes separately.
- Evidence: [re-review](../research/rule-review-2026-12-05.md); AP-074 references AP-012, implementation-review skill names AP-010/012/021/028.


## 2026-12-05 — Lifecycle-independent catalog tests
- Context: first version of modular catalog.
- Symptom: validation fixture fixed active count at 65; simulated archival immediately failed.
- Cause: first-migration parity assertions conflated with ongoing catalog invariants.
- Use next time: keep immutable historic inventory parity separate from lifecycle tests; verify against previous revision for identity/archived body retention; run a transition fixture against actual records before claiming readiness.
- Evidence: 1.0.0 -> 1.0.1, 28/28 published pure checks and 26/26 archive-fixture checks; 68/68 Git blob hashes matched. Native CLI and independent S9 not run.


## 2026-12-05 — Semantic discovery and phase-specific use
- Applicability metadata should describe a real engineering situation, including maintaining an existing technology, not only selecting a new one. Technology preference and technology practice are distinct primary discovery kinds; canonical normative bodies remain authoritative.
- Group AP IDs by task decisions and expected evidence in consumer context/planning/review. Preserve a single applicability map and do not make lifecycle maturity or phase membership an exclusion predicate. Evaluate actual agent recall and decision quality before reducing the complete metadata scan.
