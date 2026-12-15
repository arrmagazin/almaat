# Almaat gotchas

timestamp: 2026-12-11

## Notation

| Id | Trigger | Rule | Why | Hits | LastHit |
| --- | --- | --- | --- | --- | --- |
| A30 | Changing when `IS` responds (narrowing it for decidability) or any primitive the equalities rest on | before writing it, test reflexivity on an `A` with a `divergent` response: `A[x] IS A[x]`, `A == A` and `A === A` must still give `U` | my first narrowing made `IS` diverge whenever an `Arg` diverged, so `A == A` failed for such an `A`; the fix gives `U` as soon as the `Args` become the same text, and `Z` only once both are reached | 0 | 2026-12-15 |
