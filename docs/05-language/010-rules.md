---
title: "Formal Language"
description: "How Rules on a Dictionary form a Grammar, whose Rewriting of Words yields Conclusions."
keywords: [language]
---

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
  | (r, w, i) ➔ (r[0] == Suffix[w][i].DOM[r[0]])[(w, w.Interval[i] ⧺ r[1] ⧺ Suffix[w][i + |DOM[r[0]]|])]
  | * ➔ Z
}.Volume[(G, List[U], Numerals)]]
```

*NOTE*: where `w` holds `r[0]` from place `i` on, the `Pair` keeps the `Letters` of `w` before `i` (`w.Interval[i]`) and after `r[0]`, and puts `r[1]` between them with `⧺`, `Concatenation`. A side with no `Letters` is `Puston`, the empty `Tuple`, which `⧺` drops. It is computed from the place `i`, never listed: a `Set` answers `Z` both to `Z` and to what it lacks, so no `List` holds the empty side, and the textbook `(u ⧺ l ⧺ v, u ⧺ r ⧺ v)` over `u, v ∈ List[U]` would miss a `Rule` at either end of `w`.

---

Conclusion *(Vyvod)*
: `Pair` of the first `Subject` and the last `Object` of some `Path` in the `Rewriting` of a given `Grammar`.

```aton
"Conclusion" := <Grammar> COD[{ p ➔ (p[0][0], p[|DOM[p]| − 1][1]) }.Paths[Rewriting[Grammar]]]
```
