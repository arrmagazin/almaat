---
title: "Frame"
description: "Frame as a static Tuple of Attributes over a common Basis, and the Field, Attribution, Entity, Form, Content, Quality and Sigma built on it."
keywords: [reality, frame, attribute, form]
---

## Attribute and Frame

Attribute *(Ulastivost)*
: any `Eton` *from* a (`Set` =: **`Basis`** *(Baza)*) *into* a `Fragment` of (`Cluster` =: **`Palette`**).

```eton
"Attribute" :: <Basis, Palette> DOM[Attribute] == Basis ; COD[Attribute] ∈ Palette
```

*REF*: (relational model) column.

---

Frame *(Kadr)*
: any `Tuple` of `Attributes` with the same `Basis` and `Palette`.

```eton
"Frame" :: <n, Basis, Palette> Frame: {i < n} ⇒ Attribute[Basis][Palette]
```

*NOTE*: as in a data frame, the `Attributes` are its columns and the `Basis` its index. It holds no `Time`: a changing picture is a `Flow` of `Frames`.

*REF*: (relational model) table.

---

Field
: `Volume` of the `Signature` whose `Axes` are the `Codomains` of the `Attributes` of the `Frame`.

```eton
"Field" := <M> Volume[{ i ➔ COD[M[i]] }]
```

---

Attribution
: `Eton` *from* `Basis` *into* the `Field` of the `Frame`.

```eton
"Attribution" := <M> {
  E ➔ {
    i ➔ M[i][E]
  }
}
```

---

Entity *(Asobnik)*
: any `Element` of the `Basis` of the `Frame`.

```eton
"Entity" :: <Basis> Entity ∈ Basis
```

*REF*: (relational model) row.

## Form and Content

Form *(Forma)*
: any `Sub` of the `Field` of the `Frame`: the `Attributions` an `Entity` may have.

```eton
"Form" :: <M> Form ⊆ Field[M]
```

---

Content *(Zmest)*
: `Set` of every `Entity` whose `Attribution` `Spond` falls within the `Form`.

```eton
"Content" := <M, Form> { E ➔ (Attribution[M][E] ∈ Form)[E] }
```

*NOTE*: a `Form` *covers* its `Content`.

---

Quality
: any `Eton` *from* `Field` of `Frame`.

```eton
"Quality" :: <M> DOM[Quality] == Field[M]
```

---

Sigma<n> *(Jadro<n>\*)*
: smallest `Form` containing an `(n − 1) / n` proportion of the `Basis`.

```eton
"Sigma" := <n, M, Basis> argmin F ∈ { Q ➔ (|Content[M][Q]| ≥ ((n − 1) / n) × |Basis|)[Q] }: |F|
```

*NOTE*: `|X|` is the count of `Elements` in `X`; `argmin F ∈ S: e` selects the `Element` of `S` that minimizes `e`.
