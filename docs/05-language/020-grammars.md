---
title: "Classification of Grammars"
description: "The four nested classes of Grammar, Unrestricted, Context-sensitive, Context-free and Regular, each with the automaton that recognizes it."
keywords: [language, grammars]
---

Unrestricted Grammar *(Volny Pravapis)*
: any `Grammar` that constrains its `Rules` in no way.

> `"Unrestricted" := Grammar`

*NOTE*: recognized by a Turing machine. Example: any `Language` a `Conclusion` can enumerate.

---

Context-sensitive Grammar *(Kantekstny Pravapis)*
: any `Grammar` whose every `Rule` has an `Object` no shorter than its `Subject`.

> `"Context-sensitive" :: <D> { r -> Context-sensitive ∈ Unrestricted[D] ; r ∈ Context-sensitive ⟹ |DOM[r[0]]| ≤ |DOM[r[1]]| }`

*NOTE*: recognized by a linear-bounded automaton. Example: `aⁿbⁿcⁿ`.

---

Context-free Grammar *(Bezkantekstny Pravapis)*
: any `Grammar` whose every `Rule` takes a single non-`Terminal` `Letter` as its `Subject`.

> `"Context-free" :: <D> { r -> Context-free ∈ Unrestricted[D] ; r ∈ Context-free ⟹ |DOM[r[0]]| == 1 }`

*NOTE*: a `Subject` is never a `Terminal`, since a `Rule` takes it.

*NOTE*: recognized by a pushdown automaton. Examples: balanced brackets, `aⁿbⁿ`.

---

Regular Grammar *(Regularny Pravapis\*)*
: any `Context-free Grammar` whose `Object` carries `Terminal` `Letters` and at most one non-`Terminal`, always at the same end.

> `"Regular" :: <D> { r -> Regular ∈ Context-free[D] ; r ∈ Regular ⟹ ((r[1][0],) ∈ Terminal[Regular] ∧ (|DOM[r[1]]| == 1 ∨ (|DOM[r[1]]| == 2 ∧ ![(r[1][1],) ∈ Terminal[Regular]]))) }`

*NOTE*: mirroring every `Object` to `(N, t)` gives the left-linear form and the same `Language`.

*NOTE*: recognized by a finite automaton. Example: `a*b*`.

*NOTE*: the four nest as `Languages` — `Regular ⊂ Context-free ⊂ Context-sensitive ⊂ Unrestricted`. The nesting is one-way: each step buys expressive power and gives up decidability. As `Grammars` they nest the same way: a `Rule`'s `Object` is never the `empty` `Word`, which is `Z`, so a `Context-free` `Rule` never shortens its `Subject`.
