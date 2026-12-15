# Almaat gotchas

timestamp: 2026-12-11

## Notation

| Id | Trigger | Rule | Why | Hits | LastHit |
| --- | --- | --- | --- | --- | --- |
| A30 | Changing when `IS` responds (narrowing it for decidability) or any primitive the equalities rest on | before writing it, test reflexivity on an `A` with a `divergent` response: `A[x] IS A[x]`, `A == A` and `A === A` must still give `U` | my first narrowing made `IS` diverge whenever an `Arg` diverged, so `A == A` failed for such an `A`; the fix gives `U` as soon as the `Args` become the same text, and `Z` only once both are reached | 1 | 2026-12-15 |
| A31 | Asked to infer, define or explain a form of the notation (`::`, `:=`) or a term from the pages | answer from the working tree only: the pages as they are now, `00-aton.md` first; never read `git log`, `git show` or a diff against HEAD for it, and never cite a past definition | the book is mid-refactor, so a past form is no evidence: asked what `::` means, I mined old commits for a deleted `Law` definition, and the user said "do not refer to old commits, only current state" | 1 | 2026-12-15 |
| A32 | Renaming a term whose gloss `*(…)*` names the old meaning (`Space *(Prastora)*` → `Signature`) | drop the gloss and say so in the report; never coin a new one | the glosses are the user's own words: my `*(Signatura)*` was deleted by hand right after the commit | 0 | 2026-12-15 |
| A33 | Asked to simplify a formula whose value is a `Set` of `Tuples` (`Signature`, `Word`) | offer first the short form with the length as a parameter, `<…, N> {i < N} ⇒ X`, as `Letter`, `Vector` and `EndoVolume` write it; name the callers that read it as "every length" | I gave `{ S -> (S ∈ Tuple[|DOM[S]|][K])[S] }` and ruled the short form out for `Word`; the user asked again "like `Letter`" and took `<K, N> {i < N} ⇒ K` with `Word` unchanged | 0 | 2026-12-15 |
| A34 | Asked whether a term should take a new name (`Lawful` → `Concept`) | before answering, `rg -n '^<New>\b'` over both books' `docs/` for a definition, and check which side the name means (a law is the intension; the `Atons` it passes are the extension); offer the standard math name of the defined object first | `Concept` was already the mind's term in `03-mind/05-knowledge.md`, and in Frege it names the law, not its `Set`; the user took `Class` (`{ x \| φ(x) }`) over `Extension` and a merge | 0 | 2026-12-16 |
