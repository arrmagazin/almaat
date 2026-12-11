# Almaat gotchas

timestamp: 2026-12-11

## Notation

| Id | Trigger | Rule | Why | Hits | LastHit |
| --- | --- | --- | --- | --- | --- |
| A1 | Revising `09-azon-notation.md` (or any reference page that describes other pages) | first `git diff` the pages it describes (`00-azon.md`, `01-sets.md`), and grep each reserved name and each formula form over `docs/01-math`; the page follows the formulas as they stand, uncommitted edits too | the user's uncommitted `00-azon.md` had dropped `X1`–`X3`, added a literal without braces (`{ A -> B -> x -> … }`) and a glued symbol (`#P`): the committed grammar parsed none of them | 1 | 2026-12-11 |
| A2 | Writing a classical formula with *some* (`∃`, `{ f(x) : x ∈ S }`, a union over a family) in the Azon notation | take the image `COD<{ x -> f }.S>`, or a closure law whose free names mean *every* (`c ∈ C ∧ r ∈ G ⟹ r.c ∈ C`); keep `\|S ∩ E\| > 0` for a count only | in `08-language.md` the count form nested three sets deep; `Theory` became `COD<{ c -> Expression<Word, c> }.Conclusion<Grammar>>` and `Conclusion` the image of the `Paths`' `Compositions`; a closure law for `Path` lost its length, which 05-data-structures reads | 1 | 2026-12-11 |
