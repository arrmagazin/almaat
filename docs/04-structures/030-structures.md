---
title: "Structures"
description: "The Structure: a Set of Dependencies under a law — Subsignature, View, Dependency, KeyMask, Key, and the Operations of each arity."
keywords: [structures]
---

Subsignature *(Padshyr)*
: `Slice` of a `Signature`.

```aton
"Subsignature" := <S,M> Slice[M][S]
```

---

View *(Vid)*
: `Place` made of the `Slices` of every `Point` of a given (`Place` =: **`Origin`**) under one `Mask`.

```aton
"View" := <Origin,M> COD[Slice[M].Origin]
```

---

Dependency *(Zavisimost)*
: any `Aton` that responds to the `Slice` of each `Point` of the `Origin` under (one `Mask` =: **`SourceMask`**) with the `Slice` of the same `Point` under (another `Mask` =: **`TargetMask`**).

```aton
"Dependency" :: <Origin, SourceMask, TargetMask> ∀p ∈ Origin: Dependency[Slice[SourceMask][p]] == Slice[TargetMask][p]
```

*NOTE*: the `Origin` holds the `Dependency` only if the response is single-valued — `Points` sharing a `Slice` under `SourceMask` share it under `TargetMask` too.

*REF*: (relational databases) functional dependency X → Y.

---

KeyMask *(Zrez Kliuchow\*)*
: any `Mask` whose `Slice` responds *back* with its own `Point`, for *every* `Point` of the `Origin`.

```aton
"KeyMask" :: <Origin> Slice[KeyMask].Origin ∈ Injective
```

*NOTE*: the `Slice` determines the whole `Point`, so `Slice[KeyMask].Origin` is `Bijective` from the `Origin` onto its `View`: distinct `Points` never share a `Slice`.

---

Key *(Kluq)*
: `Slice` of a `Point` under a `KeyMask`.

```aton
"Key" := <M, Origin, p> (M: KeyMask[Origin] ; p: Origin)[Slice[M][p]]
```

*NOTE*: a `Key` identifies its `Point` — no two `Points` of the `Origin` carry the same `Key`, and the `View` under a `KeyMask` is the `Set` of all `Keys` of the `Origin`.

---

Operation *(Aperacya)*
: any `Dependency` *from* an `EndoVolume` of `S` *into* `S`.

```aton
"Operation" :: <S, n> Operation: EndoVolume[S][n] ⇒ S
```

---

Constant
: any `0-ary` `Operation`: it takes no operand.

```aton
"Constant" :: <S> Constant ∈ Operation[S][0]
```

*NOTE*: `unit { Z ➔ 1 | * ➔ Z }` and `zero { Z ➔ 0 | * ➔ Z }` are two.

---

Unary
: any `1-ary` `Operation`: it takes one operand.

```aton
"Unary" :: <S> Unary: S ⇒ S
```

*NOTE*: `inc { a ➔ (a ∈ S)[a + 1] }`, `neg { a ➔ (a ∈ S)[0 − a] }`, `inv { a ➔ (a ∈ S)[1 / a] }` and `compl { a ➔ ![a] }` are four.

*REF*: (universal algebra) pointed unary system: a `Structure` with `Constants` and one `Unary` `Operation`.

---

Binary
: any `2-ary` `Operation`: it takes two operands.

```aton
"Binary" :: <S> Binary: S ⨉ S ⇒ S
```

*NOTE*: `add { (a, b) ➔ ({a, b} ⊆ S)[a + b] | * ➔ Z }`, `mul { (a, b) ➔ ({a, b} ⊆ S)[a × b] | * ➔ Z }`, `∧` and `∨` are four.

---

n-ary
: any `Operation`, of any arity `n`: it takes a `Tuple` of `n` operands.

```aton
"n-ary" := Operation
```

*NOTE*: `Constant`, `Unary` and `Binary` are its cases `0`, `1` and `2`. The sum `{ t ➔ Σi ∈ DOM[t]: t[i] }` on `Numerals` is one for every `n`.

---

Structure *(Stroj)*
: any `Set` of `Dependencies` under a law `L`.

```aton
"Structure" :: <L> L[Structure]
```
