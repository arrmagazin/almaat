---
title: "Formal Language"
description: "How a Language is built from binary Letters up through Alphabet, Word and Dictionary, the Rules and Grammar that transform them, the Theory derivable from an Axiom, and the four nested classes of Grammar."
keywords: [math, language]
---
## Texts

Letter *(Bukva)*
: finite `Tuple` of `0` and `1`.

> `"Letter" := <N> {i < N} ⇒ {0, 1}`

---

Alphabet *(Bukvar)*
: finite `Set` of all `Letters` of same length.

> `"Alphabet" := <N> Set[Letter[N]]`

---

Word *(Slogva)*
: `Tuple` of `Letters` of given `Alphabet`.

> `"Word" := <Alphabet> ⋃[COD[Signature[Alphabet]]]`

*NOTE*: the `Union` of the `Signatures` of every length, with `Letters` in place of `Axes`.

---

Dictionary *(Slogvar)*
: `Set` of `Words` of the same `Alphabet`.

> `Dictionary[Alphabet] ⊆ Word[Alphabet]`

---

Text<Dictionary> / Plan
: `Tuple` of `Words` from the same `Dictionary`.

> `"Text" := <Dictionary> Word[Dictionary]`

*NOTE*: read as `Plan` where the `Text` is intended rather than observed.

## Rules and Grammar

Rule *(Pravilo)*
: `Pair` between `Words` from same `Dictionary`.

> `"Rule" := <Dictionary> { r -> (|DOM[Arrow[r]]| IS 1 ∧ DOM[Arrow[r]] ∪ COD[Arrow[r]] ⊆ Dictionary)[r] }`

---

Grammar *(Pravapis)*
: `Graph` of `Rules` on given `Dictionary`.

> `Grammar[Dictionary] ⊆ Rule[Dictionary]`

---

Rewriting *(Perapis\*)*
: `Graph` of every `Pair` that applies a `Rule` of the `Grammar` inside a longer `Word`, keeping the `Words` on both sides.

> `"Rewriting" := <G> COD[{ (r, (u, v)) | * -> Wrap[u][v].Arrow[r].Wrap[u][v]⁻¹ | Z }.(G ⨉ (W ⨉ W))]`

*NOTE*: `W` is `Word[Alphabet]` of the `Grammar`'s `Dictionary`, `Wrap[u][v]` is `{ Z | x -> Z | u ⧺ x ⧺ v }`, and `⧺` is `Concatenation`. `Wrap[u][v]⁻¹` strips `u` and `v`, the `Rule` rewrites what is left, and `Wrap[u][v]` puts them back; `Wrap[u][v]` keeps `Z` as `Z`, so a `Word` the `Rule` does not take gets no response. With `u` and `v` empty, the `Rule` applies to the whole `Word`.

---

Conclusion *(Vyvod)*
: `Composition` of some `Path` in the `Rewriting` of a given `Grammar`.

> `"Conclusion" := <Grammar> COD[{ p -> p[|DOM[p]| − 1].….p[0] }.Paths[Rewriting[Grammar]]]`

## Theories

Expression *(Vyraz)*
: `Word` produced by a `Conclusion` from a given input `Word`.

> `"Expression" := <Word, Conclusion> Conclusion[Word]`

---

Theory *(Vyznanne)*
: `Dictionary` of all `Expressions` derived from the `Word` within the `Grammar`.

> `"Theory" := <Word, Grammar> COD[{ c -> Expression[Word][c] }.Conclusion[Grammar]]`

---

Axiom *(Padvalina\*)*
: any `Word` that no `Rewriting` of the given `Grammar` yields.

> `"Axiom" :: <Grammar> { r -> r ∈ Rewriting[Grammar] ⟹ Axiom ∉ COD[r] }`

---

Terminal *(Nazva)*
: any `Word` that no `Rule` of the given `Grammar` applies to, anywhere inside it.

> `"Terminal" :: <Grammar> { r -> r ∈ Rewriting[Grammar] ⟹ Terminal ∉ DOM[r] }`

---

Language *(Mova)*
: `Dictionary` of all `Terminals` expressed from given `Axioms` within given `Grammar`.

> `"Language" := <Axioms, Grammar> Terminal[Grammar] ∩ ⋃[COD[{ a -> Theory[a][Grammar] }.Axioms]]`

## Classification of Grammars

Unrestricted Grammar *(Volny Pravapis)*
: any `Grammar` that constrains its `Rules` in no way.

> `"Unrestricted" :: <D> Unrestricted ⊆ Rule[D]`

---

Context-sensitive Grammar *(Kantekstny Pravapis)*
: any `Grammar` whose every `Rule` has an `Object` no shorter than its `Subject`.

> `"Context-sensitive" :: <D> { (r, T) | * -> Context-sensitive ∈ Unrestricted[D] ; (r ∈ Context-sensitive ∧ T ∈ DOM[Arrow[r]]) ⟹ |DOM[T]| ≤ |DOM[Arrow[r][T]]| | U }`

---

Context-free Grammar *(Bezkantekstny Pravapis)*
: any `Grammar` whose every `Rule` takes a single non-`Terminal` `Letter` as its `Subject`.

> `"Context-free" :: <D> { (r, T) | * -> Context-free ∈ Unrestricted[D] ; (r ∈ Context-free ∧ T ∈ DOM[Arrow[r]]) ⟹ |DOM[T]| IS 1 | U }`

*NOTE*: a `Subject` is never a `Terminal`, since a `Rule` takes it.

---

Regular Grammar *(Regularny Pravapis\*)*
: any `Context-free Grammar` whose `Object` carries `Terminal` `Letters` and at most one non-`Terminal`, always at the same end.

> `"Regular" :: <D> { (r, T) | * -> Regular ∈ Context-free[D] ; (r ∈ Regular ∧ T ∈ DOM[Arrow[r]]) ⟹ ((Arrow[r][T][0],) ∈ Terminal[Regular] ∧ (|DOM[Arrow[r][T]]| IS 1 ∨ (|DOM[Arrow[r][T]]| IS 2 ∧ ![(Arrow[r][T][1],) ∈ Terminal[Regular]]))) | U }`

*NOTE*: mirroring every `Object` to `(N, t)` gives the left-linear form and the same `Language`.

| Grammar | Recognized by | Example `Language` |
| --- | --- | --- |
| **Unrestricted** | a Turing machine | any `Language` a `Conclusion` can enumerate |
| **Context-sensitive** | a linear-bounded automaton | `aⁿbⁿcⁿ` |
| **Context-free** | a pushdown automaton | balanced brackets, `aⁿbⁿ` |
| **Regular** | a finite automaton | `a*b*` |

*NOTE*: the four nest as `Languages` — `Regular ⊂ Context-free ⊂ Context-sensitive ⊂ Unrestricted`. The nesting is one-way: each step buys expressive power and gives up decidability. As `Grammars` they nest the same way: a `Rule`'s `Object` is never the `empty` `Word`, which is `Z`, so a `Context-free` `Rule` never shortens its `Subject`.
