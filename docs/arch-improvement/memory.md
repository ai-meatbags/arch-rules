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
