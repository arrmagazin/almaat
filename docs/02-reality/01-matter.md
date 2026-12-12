---
title: "Matter"
description: "Matter as a static Tuple of Attributes over a common Basis, and the Attribution, Entity, Form, Content, Keys, Schema, and Quality built on it."
keywords: [reality, matter, attribute, schema]
---
## Definitions

Attribute *(Ulastivost\*)*
: `Aton` *from* a (`Set` =: **`Basis`** *(Asnova\*)*) *into* a `Fragment` of (`Cluster` =: **`Palette`**).

> `Attribute<A, Basis, Palette> :: DOM<A> == Basis, COD<A> ∈ Palette`

---

Matter *(Materia)*
: `Tuple` of `Attributes` with the same `Basis` and `Palette`.

> `Matter<M, n, Basis, Palette> :: DOM<M> == Interval<n>, i ∈ Interval<n> ⟹ Attribute<M[i], Basis, Palette>`

*NOTE*: static: it holds no `Time`. A `Matter` that changes is a [`Flow`](02-process.md#time-and-flow) of them.

---

Field
: `Volume` of `Space` made from `Codomains` of respective `Attributes` of the `Matter`.

> `Field<M> := Volume<{ i -> COD<M[i]> }>`

---

Attribution
: `Aton` *from* `Basis` *into* `Volume` of `Codomains` of the `Matter`.

> `Attribution<M> { E -> { i -> M[i][E] } }`

---

Entity *(Asobnik\*)*
: `Element` of the `Basis` of the `Matter`.

> `Entity<E, Basis> :: E ∈ Basis`

---

Form *(Forma\*)*
: `Subset` of the `Field` of the `Matter`: the `Attributions` an `Entity` may have.

> `Form<F, M> :: F ⊆ Field<M>`

---

Content *(Zmest)*
: `Set` of every `Entity` whose `Attribution` `Spond` falls within the `Form`.

> `Content<M, Form> { E -> (Attribution<M>[E] ∈ Form)[E] }`

*NOTE*: a `Form` *covers* its `Content`.

## Keys, Relations, Schema

KeyAttribute (primary key) *(Prykmeta Kliuchow\*)*
: `Injective` `Attribute` — its singleton `Mask` is a `KeyMask` of the `Matter`.

> `KeyAttribute<K, Basis, Palette> :: Attribute<K, Basis, Palette>, ({a, b} ⊆ Basis ∧ K[a] IS K[b]) ⟹ a IS b`

---

Reference (foreign key) *(Spasylka\*)*
: `Attribute` who are `KeyAttribute` of other `Matters`.

---

Schema *(Skema)*
: `Graph` of `References` between `Matters`.

> `Schema<T, R> := (T, R)`

*NOTE*: `T` is the `Set` of `Matters`, `R` the `Set` of `References` between them.

---

Quality<Matter>
: `Aton` *from* `Field` of `Matter`.

---

Sigma<n> *(Jadro<n>\*)*
: smallest `Form` containing an `(n − 1) / n` proportion of the `Basis`.

> `Sigma<n, M, Basis> := argmin F ∈ { Q -> (|Content<M, Q>| ≥ ((n − 1) / n) · |Basis|)[Q] }: |F|`

*NOTE*: `|X|` is the count of `Elements` in `X`; `argmin F ∈ S: e` selects the `Element` of `S` that minimizes `e`.
