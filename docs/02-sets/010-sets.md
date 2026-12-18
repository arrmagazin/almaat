---
title: "Sets"
description: "Set and its Elements, OneOf and Contains, and the Sole Set."
keywords: [sets]
---

Set *(Sito)*
: any `Aton` whose `Sponds` are `straight` or `empty`.

```aton
"Set" :: Set == ::[Set] ; (Set ? ⊤ : ⊤) == ⊤ // a Set is its own Class, and halts at every Arg
```

*HINT*: `::[Set]` is the `Class` whose law is `Set` itself: it answers `x` where `Set` holds at `x`, and `Z` elsewhere. The law asks `Set` to be that `Class`: a `Set` answers each `Arg` with itself or with `Z`.

*NOTE*: Russell's `R { x ➔ (x ∉ x)[x] }` is no `Set`: `R[R]` needs `R[R]` first and never halts.

*NOTE*: every `Spond` of a `Set` is `constructive`, while a `Class` may have a `divergent` one where its law never halts, as Russell's does at `R`. A `Class` is a `Set` only when its law halts at every `Arg`. The law's second part states it: `Set ? ⊤ : ⊤` reads `Set[x]` and gives `U` on any answer, so it is `⊤` only where every `Spond` is reached.

*NOTE*: Tons can join as FiniteSet: `{a, b}` is `{ a ➔ a | b ➔ b | * ➔ Z }`.

*DEF*: a `valent` `Spond` of a `Set` *called* **`Element`** *(Druska)*.

*REF*: (set theory) set; (set theory) proper class: a `Class` that is no `Set`, as Russell's.

*REF*: (set theory) a proper class is too large to be a set. Here a `Class` fails to be a `Set` by a `divergent` `Spond`, not by size. Russell's fails both ways.

---

OneOf ("belongs to")
: an `Element` is *inside* a `Set`, not *outside*.

```aton
"∈" := <S> #S
```

*NOTE*: for a `valent` `x`, `x ∈ S` is `S[x] IS x`. The short form puts the `Arg` on the left: `x ∈ S` is `∈[S][x]`.

---

NotOneOf ("not belongs to")
: the negation of `belongs to`.

```aton
"∉" := <S> !.∈[S]
```

---

Contains
: the converse, said of the `Set` toward the `Element`.

```aton
"∋" := <x> { S ➔ (x ∈ S)[S] }
```

*NOTE*: `Z ∉ S`, since `S[Z]` is `Z` whether `straight` or `empty`. `S ∉ Z`, since `Puston` responds `empty` to all.

*NOTE*: `Proston` is a `Set` containing all `Atons` except `Puston`: `![x IS Z] ⟹ x ∈ U`.

*NOTE*: `Ton` is a `Set` containing exactly one `Element`.

*NOTE*: `Puston` is an empty `Set` containing no `Elements`.

---

Sole (Yota)
: the one `Element` of a `Set` that has exactly one.

```aton
"ι" := { @[a] ➔ a | * ➔ Z }
```

*NOTE*: the classical definite description `ιx: φ(x)`, *the* `x` such that `φ(x)`. It turns a `Class` that a law narrows to one `Aton` into that `Aton`, as `Slice` does with `Rank`.
