---
title: "Formal Language"
description: "How a Language is built from binary Letters up through Alphabet, Word and Dictionary, the Rules and Grammar that transform them, the Theory derivable from an Axiom, and the Tries that store Words."
keywords: [language]
---
## Texts

Letter *(Bukva)*
: finite `Tuple` of `0` and `1`.

> `"Letter" := <N> {i < N} ⇒ {0, 1}`

---

Alphabet *(Bukvar)*
: finite `Set` of all `Letters` of same length.

> `"Alphabet" := <N> Letter[N]`

---

Word *(Slogva)*
: `Tuple` of `Letters` of given `Alphabet`.

> `"Word" := <A> List[A]`

*NOTE*: a `List` over the `Alphabet`: the `Union` of its `Signatures` of every length, with `Letters` in place of `Axes`.

---

Dictionary *(Slogvar)*
: `Set` of `Words` of the same `Alphabet`.

> `"Dictionary" :: <A> Dictionary ⊆ Word[A]`

---

Text<Dictionary> / Plan
: `Tuple` of `Words` from the same `Dictionary`.

> `"Text" := <Dictionary> Word[Dictionary]`

*NOTE*: read as `Plan` where the `Text` is intended rather than observed.

## Rules and Grammar

Rule *(Pravilo)*
: `Pair` between `Words` from same `Dictionary`.

> `"Rule" := <D> D ⨉ D`

---

Grammar *(Pravapis)*
: `Graph` of `Rules` on given `Dictionary`.

> `"Grammar" :: <D> Grammar ⊆ Rule[D]`

---

Rewriting *(Perapis\*)*
: `Graph` of every `Pair` that applies a `Rule` of the `Grammar` inside a `Word`, keeping the `Letters` before and after it.

> `"Rewriting" := <G> COD[{ (r, w, i) | * -> (r[0] == { k -> w[i + k] }.Interval[|DOM[r[0]]|])[(w, w.Interval[i] ⧺ r[1] ⧺ { k -> w[i + |DOM[r[0]]| + k] })] | Z }.Volume[(G, List[U], Numerals)]]`

*NOTE*: where `w` holds `r[0]` from place `i` on, the `Pair` keeps the `Letters` of `w` before `i` (`w.Interval[i]`) and after `r[0]`, and puts `r[1]` between them with `⧺`, `Concatenation`. A side with no `Letters` is `Puston`, the empty `Tuple`, which `⧺` drops: it is computed, never listed, since no `Set` holds `Puston`.

---

Conclusion *(Vyvod)*
: `Pair` of the first `Subject` and the last `Object` of some `Path` in the `Rewriting` of a given `Grammar`.

> `"Conclusion" := <Grammar> COD[{ p -> (p[0][0], p[|DOM[p]| − 1][1]) }.Paths[Rewriting[Grammar]]]`

## Theories

Expression *(Vyraz)*
: `Word` produced by a `Conclusion` from a given input `Word`.

> `"Expression" := <Word, Conclusion> (Conclusion[0] == Word)[Conclusion[1]]`

---

Theory *(Vyznanne)*
: `Dictionary` of all `Expressions` derived from the `Word` within the `Grammar`.

> `"Theory" := <Word, Grammar> COD[Expression[Word].Conclusion[Grammar]]`

---

Axiom *(Padvalina\*)*
: any `Word` that no `Rewriting` of the given `Grammar` yields.

> `"Axiom" :: <Grammar> { r -> r ∈ Rewriting[Grammar] ⟹ ![r[1] == Axiom] }`

---

Terminal *(Nazva)*
: any `Word` that no `Rule` of the given `Grammar` applies to, anywhere inside it.

> `"Terminal" :: <Grammar> { r -> r ∈ Rewriting[Grammar] ⟹ ![r[0] == Terminal] }`

---

Language *(Mova)*
: `Dictionary` of all `Terminals` expressed from given `Axioms` within given `Grammar`.

> `"Language" := <Axioms, Grammar> Terminal[Grammar] ∩ ⋃[COD[{ a -> Theory[a][Grammar] }.Axioms]]`

## Tries

A `Tree` labeled by `Letters` stores `Words`, a shared prefix in a shared `Path`.

Trie
: any `Tree` whose `Pairs` are labeled by `Letters` of an `Alphabet`, so each `Path` from the `Root` spells a `Word`.

> `"Trie" :: <Alphabet> { P -> Trie ∈ Tree ; label: Trie ⇒ Alphabet ; P ∈ Path[Trie][{Root}][Vertex[Trie]] ⟹ label.P ∈ Word[Alphabet] }`

*NOTE*: lookup cost follows `Word` length, not the count of stored `Words`, and a shared prefix is a shared `Path`. String matching, spell checkers, IP routing tables.

---

Suffix Tree
: any `Trie` holding every suffix of one `Word`.

> `"SuffixTree" :: <w> SuffixTree ∈ Trie[Alphabet] ; COD[{ P -> label.P }.Path[SuffixTree][{Root}][Leaf]] = COD[suffix[w].Interval[|w|]]`

*NOTE*: every substring of `w` is a prefix of some suffix, hence a `Path` from the `Root` — so substring search reduces to one descent. Longest repeated substring, occurrence counting.
