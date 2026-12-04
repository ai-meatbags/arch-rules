# Arch Improvement Ledger

## Cycle 1 — 2026-12-05 — semantic rule review and catalog scope probe

Context: baseline 985dccc2b7e62f0fd264fff9349fe6a248265493; Arch Loop 2.0.0 @ a4a05a81014e5e9227e1fe0b33121b11fc54ce4f. Context recovery: current repo, workspace AGENTS and related canonical skills, previous research and active source inspected; no production runtime required. No project-local memory at prior tree. Brain/portfolio broad checks not necessary to the public catalog experiment; actual local consumer inventory remains incomplete. See [review and scope](../research/rule-review-2026-12-05.md), [plan and receipt](../superpowers/plans/2026-12-05-rule-catalog-walking-skeleton.md).

Findings R-01–09 and dispositions are recorded in review. Implemented bounded experiment for R-02/07, all normative rules unchanged. Scope decision READY only for read-only probe, retirement/cutover excluded. Tests: 16/16 checks in JavaScript against actual pinned source, including negative controls; selected 19 of 65 in controlled scenario. Independent S9 and native Node CLI NOT_RUN. Remaining semantic policy decisions and downstream reference audit open. Final status: research/probe done, active migration pending; no full Arch Loop PASS. No irreversible deletions, new infrastructure or design-loop changes.

Lesson: rule metadata and body selection are separable; explicit unknowns must block acceptance rather than silently omit a critical requirement. Controlled selection alone cannot establish semantic recall.
