# Almaat gotchas

timestamp: 2026-12-11

## Notation

| Id | Trigger | Rule | Why | Hits | LastHit |
| --- | --- | --- | --- | --- | --- |
| A30 | Changing when `IS` responds (narrowing it for decidability) or any primitive the equalities rest on | before writing it, test reflexivity on an `A` with a `divergent` response: `A[x] IS A[x]`, `A == A` and `A === A` must still give `U` | my first narrowing made `IS` diverge whenever an `Arg` diverged, so `A == A` failed for such an `A`; the fix gives `U` as soon as the `Args` become the same text, and `Z` only once both are reached | 1 | 2026-12-15 |
| A31 | Asked to infer, define or explain a form of the notation (`::`, `:=`) or a term from the pages | answer from the working tree only: the pages as they are now, `00-aton.md` first; never read `git log`, `git show` or a diff against HEAD for it, and never cite a past definition | the book is mid-refactor, so a past form is no evidence: asked what `::` means, I mined old commits for a deleted `Law` definition, and the user said "do not refer to old commits, only current state" | 0 | 2026-12-15 |
| A32 | Any edit to a `Logitron` line of `02-predicates.md` (a truth-table pattern such as `{ Z \| * -> … }`), mine or one the user made mid-task | evaluate all 16 tables `TT[#P][#Q]` and check they are 16 distinct ones, each matching its name | no gate reads the tables: the user's `:U` → `Z` rewrite kept the response order, so `Nonimplication` became `JointDenial` and `Biconditional` became `ExclusiveDisjunction` | 0 | 2026-12-15 |
