---
title: "Formal Language"
description: "How a Language is built from binary Letters up through Alphabet, Word and Dictionary, the Rules and Grammar that transform them, and the Theory derivable from an Axiom."
keywords: [language]
---

## Texts

Letter *(Bukva)*
: finite `Tuple` of `0` and `1`.

```aton
"Letter" := <N> {i < N} ⇒ {0, 1}
```

---

Alphabet *(Bukvar)*
: finite `Set` of all `Letters` of same length.

```aton
"Alphabet" := <N> Letter[N]
```

---

Word *(Slogva)*
: `Tuple` of `Letters` of given `Alphabet`.

```aton
"Word" := <A> List[A]
```

*NOTE*: a `List` over the `Alphabet`: the `Union` of its `Signatures` of every length, with `Letters` in place of `Axes`.

---

Dictionary *(Slogvar)*
: `Set` of `Words` of the same `Alphabet`.

```aton
"Dictionary" :: <A> Dictionary ⊆ Word[A]
```

---

Text<Dictionary> / Plan
: `Tuple` of `Words` from the same `Dictionary`.

```aton
"Text" := <Dictionary> Word[Dictionary]
```

*NOTE*: read as `Plan` where the `Text` is intended rather than observed.

## Rules and Grammar

Rule *(Pravilo)*
: `Pair` between `Words` from same `Dictionary`.

```aton
"Rule" := <D> D ⨉ D
```

---

Grammar *(Pravapis)*
: `Graph` of `Rules` on given `Dictionary`.

```aton
"Grammar" :: <D> Grammar ⊆ Rule[D]
```

---

Rewriting *(Perapis\*)*
: `Graph` of every `Pair` that applies a `Rule` of the `Grammar` inside a `Word`, keeping the `Letters` before and after it.

```aton
"Rewriting" := <G> COD[{
  | (r, w, i) ➔ (r[0] == Suffix[w][i].Interval[|DOM[r[0]]|])[(w, w.Interval[i] ⧺ r[1] ⧺ Suffix[w][i + |DOM[r[0]]|])]
  | * ➔ Z
}.Volume[(G, List[U], Numerals)]]
```

*NOTE*: where `w` holds `r[0]` from place `i` on, the `Pair` keeps the `Letters` of `w` before `i` (`w.Interval[i]`) and after `r[0]`, and puts `r[1]` between them with `⧺`, `Concatenation`. A side with no `Letters` is `Puston`, the empty `Tuple`, which `⧺` drops: it is computed, never listed, since no `Set` holds `Puston`.

---

Conclusion *(Vyvod)*
: `Pair` of the first `Subject` and the last `Object` of some `Path` in the `Rewriting` of a given `Grammar`.

```aton
"Conclusion" := <Grammar> COD[{ p ➔ (p[0][0], p[|DOM[p]| − 1][1]) }.Paths[Rewriting[Grammar]]]
```

## Theories

Expression *(Vyraz)*
: `Word` produced by a `Conclusion` from a given input `Word`.

```aton
"Expression" := <Word, Conclusion> (Conclusion[0] == Word)[Conclusion[1]]
```

---

Theory *(Vyznanne)*
: `Dictionary` of all `Expressions` derived from the `Word` within the `Grammar`.

```aton
"Theory" := <Word, Grammar> COD[Expression[Word].Conclusion[Grammar]]
```

---

Axiom *(Padvalina\*)*
: any `Word` that no `Rewriting` of the given `Grammar` yields.

```aton
"Axiom" :: <Grammar> ∀r ∈ Rewriting[Grammar]: ![r[1] == Axiom]
```

---

Terminal *(Nazva)*
: any `Word` that no `Rule` of the given `Grammar` applies to, anywhere inside it.

```aton
"Terminal" :: <Grammar> ∀r ∈ Rewriting[Grammar]: ![r[0] == Terminal]
```

---

Language *(Mova)*
: `Dictionary` of all `Terminals` expressed from given `Axioms` within given `Grammar`.

```aton
"Language" := <Axioms, Grammar> Terminal[Grammar] ∩ ⋃[COD[{ a ➔ Theory[a][Grammar] }.Axioms]]
```
