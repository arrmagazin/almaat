---
title: "Subset and Difference"
description: "The Sub of a Set, the SubOf relation between two Sets, and the Diff of two Sets."
keywords: [sets, subset, difference]
---

Sub *(Qastka)*
: any `Set` that has the reference (`Set` =: **`Hover`**) as its `LeftIdentity`.

```aton
"Sub" :: <Hover> Hover.Sub == Sub
```

*NOTE*: passing through `Hover` changes nothing `Sub` lets out. The same is `Sub ∖ Hover IS Z`: nothing of `Sub` is left outside `Hover`.

---

SubOf ("is a sub of")
: a `Set` is a `Sub` of another `Set`.

```aton
"⊆" := <Hover, S> Sub[Hover][S] IS S
```

*NOTE*: the short form puts the `Arg` on the left: `S ⊆ Hover` is `⊆[Hover][S]`.

*NOTE*: Reflexive: `S ⊆ S`. Transitive: `(A ⊆ B ∧ B ⊆ C) ⟹ A ⊆ C`. Min/Max: `Z ⊆ S`, `S ⊆ U`.

---

Diff
: `Sub` of all `Elements` from `A` that are not in `B`.

```aton
"∖" := <A,B> DOM[!B].A
```
