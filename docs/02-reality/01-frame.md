---
title: "Frame"
description: "Frame as a static Tuple of Attributes over a common Basis, and the Attribution, Entity, Form, Content, Keys, Schema, and Quality built on it."
keywords: [reality, frame, attribute, schema]
---
## Definitions

Attribute *(Ulastivost\*)*
: `Aton` *from* a (`Set` =: **`Basis`** *(Asnova\*)*) *into* a `Fragment` of (`Cluster` =: **`Palette`**).

> `Attribute<A, Basis, Palette> :: DOM<A> == Basis, COD<A> ∈ Palette`

---

Frame *(Kadr)*
: `Tuple` of `Attributes` with the same `Basis` and `Palette`.

> `Frame<M, n, Basis, Palette> :: DOM<M> == Interval<n>, i ∈ Interval<n> ⟹ Attribute<M[i], Basis, Palette>`

*NOTE*: as in a data frame, the `Attributes` are its columns and the `Basis` its index. It holds no `Time`: a changing picture is a [`Flow`](02-process.md#time-and-flow) of `Frames`.

---

Field
: [`Volume`](../01-math/05-spaces.md#space-point-volume) of the [`Space`](../01-math/05-spaces.md#space-point-volume) whose `Axes` are the `Codomains` of the `Attributes` of the `Frame`.

> `Field<M> := Volume<{ i -> COD<M[i]> }>`

---

Attribution
: `Aton` *from* `Basis` *into* the `Field` of the `Frame`.

> `Attribution<M> { E -> { i -> M[i][E] } }`

---

Entity *(Asobnik\*)*
: `Element` of the `Basis` of the `Frame`.

> `Entity<E, Basis> :: E ∈ Basis`

---

Form *(Forma\*)*
: `Subset` of the `Field` of the `Frame`: the `Attributions` an `Entity` may have.

> `Form<F, M> :: F ⊆ Field<M>`

---

Content *(Zmest)*
: `Set` of every `Entity` whose `Attribution` `Spond` falls within the `Form`.

> `Content<M, Form> { E -> (Attribution<M>[E] ∈ Form)[E] }`

*NOTE*: a `Form` *covers* its `Content`.

## Keys, Relations, Schema

KeyAttribute (primary key) *(Prykmeta Kliuchow\*)*
: `Injective` `Attribute` — its singleton `Mask` is a `KeyMask` of the `Frame`.

> `KeyAttribute<K, Basis, Palette> :: Attribute<K, Basis, Palette>, ({a, b} ⊆ Basis ∧ K[a] IS K[b]) ⟹ a IS b`

---

Reference (foreign key) *(Spasylka\*)*
: `Attribute` who are `KeyAttribute` of other `Frames`.

---

Schema *(Skema)*
: `Graph` of `References` between `Frames`.

> `Schema<T, R> := (T, R)`

*NOTE*: `T` is the `Set` of `Frames`, `R` the `Set` of `References` between them.

---

Quality<Frame>
: `Aton` *from* `Field` of `Frame`.

---

Sigma<n> *(Jadro<n>\*)*
: smallest `Form` containing an `(n − 1) / n` proportion of the `Basis`.

> `Sigma<n, M, Basis> := argmin F ∈ { Q -> (|Content<M, Q>| ≥ ((n − 1) / n) · |Basis|)[Q] }: |F|`

*NOTE*: `|X|` is the count of `Elements` in `X`; `argmin F ∈ S: e` selects the `Element` of `S` that minimizes `e`.
