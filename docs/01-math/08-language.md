---
title: "Formal Language"
description: "How a Language is built from binary Code up through Alphabet, Word and Dictionary, the Rules and Grammar that transform them, the Theory derivable from an Axiom, and the four nested classes of Grammar."
keywords: [math, language]
---
## Codes and Words

Code *(Kod)*
: finite `Tuple` of `0` and `1`.

> `Code<N> := { c -> (Tuple<c, N> ∧ COD<c> ⊆ {0, 1})[c] }`

---

Alphabet *(Bukvar)*
: finite `Set` of same-length `Code`s.

> `Alphabet<N> ⊆ Code<N>`

---

Word *(Slogva)*
: `Tuple` of `Codes` of given `Alphabet`.

> `Word<Alphabet> := { w -> (Tuple<w, |DOM<w>|> ∧ COD<w> ⊆ Alphabet)[w] }`

---

Dictionary *(Slogvar)*
: `Set` of `Words` of the same `Alphabet`.

> `Dictionary<Alphabet> ⊆ Word<Alphabet>`

---

Text<Dictionary> / Plan
: `Tuple` of `Words` from the same `Dictionary`.

> `Text<Dictionary> := Word<Dictionary>`

*NOTE*: read as `Plan` where the `Text` is intended rather than observed.

## Rules and Grammar

Rule *(Pravilo)*
: `Strelka` between `Words` from same `Dictionary`.

> `Rule<Dictionary> := { r -> (|DOM<r>| IS 1 ∧ DOM<r> ∪ COD<r> ⊆ Dictionary)[r] }`

---

Grammar *(Pravapis)*
: `Graph` of `Rules` on given `Dictionary`.

> `Grammar<Dictionary> ⊆ Rule<Dictionary>`

---

Conclusion *(Vyvod)*
: `Composition` of some `Path` in given `Grammar`.

> `Conclusion<Grammar> :: Grammar ⊆ Conclusion<Grammar>, (c ∈ Conclusion<Grammar> ∧ r ∈ Grammar) ⟹ r.c ∈ Conclusion<Grammar>`

*NOTE*: the least such `Set`: every `Conclusion` composes a finite `Path`.

## Theories

Expression *(Vyraz)*
: `Word` produced by a `Conclusion` from a given input `Word`.

> `Expression<Word, Conclusion> := Conclusion[Word]`

---

Theory *(Vyznanne)*
: `Dictionary` of all `Expressions` derived from the `Word` within the `Grammar`.

> `Theory<Word, Grammar> := COD<{ c -> Expression<Word, c> }.Conclusion<Grammar>>`

---

Axiom *(Padvalina\*)*
: `Word` that cannot be expressed in given `Grammar`.

> `Axiom<A, Grammar> :: r ∈ Grammar ⟹ A ∉ COD<r>`

---

Terminal *(Nazva)*
: `Word` that nothing can be derived from in given `Grammar`.

> `Terminal<T, Grammar> :: r ∈ Grammar ⟹ T ∉ DOM<r>`

---

Language *(Mova)*
: `Dictionary` of all `Terminals` expressed from given `Axioms` within given `Grammar`.

> `Language<Axioms, Grammar> := { t -> (Terminal<t, Grammar>)[t] } ∩ ⋃<COD<{ a -> Theory<a, Grammar> }.Axioms>>`

## Classification of Grammars

Unrestricted Grammar *(Volny Pravapis\*)*
: `Grammar` that constrains its `Rules` in no way.

> `Unrestricted<G,D> :: G ⊆ Rule<D>`

---

Context-sensitive Grammar *(Kantekstny Pravapis\*)*
: `Grammar` whose every `Rule` has an `Object` no shorter than its `Subject`.

> `Context-sensitive<G,D> :: Unrestricted<G,D>, (r ∈ G ∧ T ∈ DOM<r>) ⟹ |DOM<T>| ≤ |DOM<r[T]>|`

---

Context-free Grammar *(Bezkantekstny Pravapis\*)*
: `Grammar` whose every `Rule` takes a single non-`Terminal` `Code` as its `Subject`.

> `Context-free<G,D> :: Unrestricted<G,D>, (r ∈ G ∧ T ∈ DOM<r>) ⟹ |DOM<T>| IS 1`

*NOTE*: a `Subject` is never a `Terminal`, since a `Rule` takes it.

---

Regular Grammar *(Regularny Pravapis\*)*
: `Context-free Grammar` whose `Object` carries `Terminal` `Codes` and at most one non-`Terminal`, always at the same end.

> `Regular<G,D> :: Context-free<G,D>, (r ∈ G ∧ T ∈ DOM<r>) ⟹ (Terminal<r[T][0], G> ∧ (|DOM<r[T]>| IS 1 ∨ (|DOM<r[T]>| IS 2 ∧ ![Terminal<r[T][1], G>])))`

*NOTE*: mirroring every `Object` to `(N, t)` gives the left-linear form and the same `Language`.

| Grammar | Recognized by | Example `Language` |
| --- | --- | --- |
| **Unrestricted** | a Turing machine | any `Language` a `Conclusion` can enumerate |
| **Context-sensitive** | a linear-bounded automaton | `aⁿbⁿcⁿ` |
| **Context-free** | a pushdown automaton | balanced brackets, `aⁿbⁿ` |
| **Regular** | a finite automaton | `a*b*` |

*NOTE*: the four nest as `Languages` — `Regular ⊂ Context-free ⊂ Context-sensitive ⊂ Unrestricted`. The nesting is one-way: each step buys expressive power and gives up decidability. As `Grammars` the middle pair cross, since a `Context-free Grammar` may respond with the `empty` `Word` and a `Context-sensitive` one may not.
