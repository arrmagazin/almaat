# Almaat gotchas

timestamp: 2026-12-11

## Notation

| Id | Trigger | Rule | Why | Hits | LastHit |
| --- | --- | --- | --- | --- | --- |
| A1 | Revising `09-azon-notation.md` (or any reference page that describes other pages) | first `git diff` the pages it describes (`00-azon.md`, `01-sets.md`), and grep each reserved name and each formula form over `docs/01-math`; the page follows the formulas as they stand, uncommitted edits too | the user's uncommitted `00-azon.md` had dropped `X1`–`X3`, added a literal without braces (`{ A -> B -> x -> … }`) and a glued symbol (`#P`): the committed grammar parsed none of them | 1 | 2026-12-11 |
| A2 | Writing a classical formula with *some* (`∃`, `{ f(x) : x ∈ S }`, a union over a family) in the Azon notation | take the image `COD<{ x -> f }.S>`, or a closure law whose free names mean *every* (`c ∈ C ∧ r ∈ G ⟹ r.c ∈ C`); keep `\|S ∩ E\| > 0` for a count only | in `08-language.md` the count form nested three sets deep; `Theory` became `COD<{ c -> Expression<Word, c> }.Conclusion<Grammar>>` and `Conclusion` the image of the `Paths`' `Compositions`; a closure law for `Path` lost its length, which 05-data-structures reads | 1 | 2026-12-11 |
| A3 | Changing what a term's formula is (a `Set` of `Compositions` vs a `Tuple`, a property vs a `Set`) | first `rg -n '<Term><' docs ../gumanitarium/docs` and list what each use does with it (`\|P\|`, `P[i]`, `label.P`, `x ∈ Term<…>`); the new form must keep every one | F8 made `Path` a closure of `Compositions`; 05-data-structures read its length and labels, so the next turn had to turn it back into a `Tuple` | 0 | 2026-12-11 |
| A4 | Writing the Azon grammar (or any syntax tree) as TypeScript | one class per node, every field a `readonly` constructor parameter (optional ones last, a list that is usually empty defaults to `[]`), and a `toString()` that prints the node in Azon notation; each fixed literal is its own type named after its meaning (`type CatchAllPattern = "*"`, `type Puston = "Z"`); the code lives in `src/azon-grammar.ts`, never in a `.md` block | the user turned my plain object types into classes, then asked for constructor parameters, and moved the block out of the docs, and asked for `RESERVED_WORDS` "each with own type"; `toString` restores the brackets a type drops, so a probe can compare it with the book's own formulas | 0 | 2026-12-11 |
