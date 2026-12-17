---
title: "Sequences"
description: "Ranges of Numbers, the Tuples over them, their Slices, and Matrices."
keywords: [numbers, sequences]
---

## Ranges

Interval *(Dlina)*
: `Set` of all `Numbers` less than `N`.

```aton
"Interval" := <N> { i ➔ (i < N)[i] } // short {i < N}
```

---

Ray *(Promenj)*
: `Set` of all `Numbers` not less than `N`.

```aton
"Ray" := <N> { i ➔ (i ≥ N)[i] } // short {i ≥ N}
```

---

Range *(Adrezok)*
: `Set` of all `Numbers` strictly greater than `N` and at most `M`, with `N < M`.

```aton
"Range" := <N, M> { i ➔ (N < i ≤ M)[i] } // short {N < i ≤ M}
```

## Tuple and Queue

Tuple *(Radok)*
: any `Aton` over `Interval`.

```aton
"Tuple" :: <N, S> DOM[Tuple] == Interval[N] ; COD[Tuple] ⊆ S // short {i < N} ⇒ S
```

*REF*: (λ-calculus) Church pair `λf. f a b`: an index pattern picks the part, where λ passes a selector.

---

List
: any `Tuple` over a given `Set`, of any length.

```aton
"List" :: <S> List ∈ Tuple[|DOM[List]|][S]
```

*NOTE*: a `Tuple` is already indexed access, and `X` adds only homogeneity of the `Codomain`. As the `Domain` is an `Interval`, an index locates its `Element` without traversal: the carrier of sorting and searching.

*REF*: (computing) **`Array`**, a `List` over a `Set` `X`.

---

Vector
: `Scoring` `Tuple`.

```aton
"Vector" := <N> {i < N} ⇒ Numerals
```

---

Cardinality
: the `Number` of `Elements` of a finite `Set`: the length of a `Tuple` that lists each of them once.

```aton
"Cardinality" :: ∀N ∈ Numerals: ∀T ∈ Tuple[N][U] ∩ Injective: |COD[T]| IS N
```

*NOTE*: written `|S|`. An `Injective` `Tuple` lists each `Element` of its `Codomain` once, and every such `Tuple` of one `Set` has the same length, so the law gives one `Number`. It says nothing of an infinite `Set`: no `Tuple` lists one.

---

Queue *(Qerga)*
: any `Aton` over `Ray`.

```aton
"Queue" :: <N, S> DOM[Queue] == Ray[N] ; COD[Queue] ⊆ S // short {i ≥ N} ⇒ S
```

## Slice

Mask
: any `Predicate` over `{i < N}`: `Proston` at the places it picks, `Puston` at the rest.

```aton
"Mask" :: <N> Mask ∈ Predicate ; DOM[Mask] ⊆ Interval[N]
```

---

Rank
: any `Tuple` that lists a `Set` of `Numbers` in ascending order.

```aton
"Rank" :: <D> Rank: {i < |D|} ⇒ D ; ∀i, j ∈ Interval[|D|]: i < j ⟹ Rank[i] < Rank[j]
```

---

Slice *(Zrez)*
: `Tuple` of the entries of a `Tuple` at the places a `Mask` picks, in order.

```aton
"Slice" := <M,T> T.ι[Rank[DOM[M]]]
```

*NOTE*: the `Slice` closes the gaps: its places run from `0` up to the count of picked places, so it is a `Tuple` again.

---

Tuple Space
: `Set` of `Tuples` shared between participants and read by `Mask` rather than by `Key`.

```aton
"read" := <S, Mask, pattern, t ∈ S> (Slice[Mask][t] IS pattern)[t]
```

*NOTE*: the `Mask` leaves positions free, so one read matches a whole `Cluster` of `Tuples` — addressing by shape, not by identity. This lets participants coordinate without naming each other, the basis of distributed coordination.

---

Concatenation *(Zluqenne)*
: `Tuple` that runs through one `Tuple`, then through another.

```aton
"⧺" := <a,b> Interval[|DOM[a]|] ? a : { i ➔ b[i − |DOM[a]|] } // short a ⧺ b
```

*NOTE*: `⧺` is associative, and `Puston`, the `Tuple` of length `0`, is its `Identity`.

---

Suffix
: `Tuple` that runs through a `Tuple` from a given place to its end.

```aton
"Suffix" := <a, i> { k ➔ a[i + k] }
```

*NOTE*: `a.Interval[i] ⧺ Suffix[a][i]` is `a`; a place past the end gives `Puston`, the empty `Tuple`.

## Matrices

Matrix (2D-array) *(Mantra)*
: any `Tuple` of `Tuples`.

```aton
"Matrix" := <n> {i < n} ⇒ List[U]
```

---

Flat *(Sklejka)*
: a `Tuple` built from a `Matrix` by joining its rows end to end.

```aton
"⊕" := {
  | Z ➔ Z
  | m ➔ ⊕[m.Interval[|DOM[m]| − 1]] ⧺ m[|DOM[m]| − 1]
}
```

*NOTE*: the rows before the last are flattened first, so `⊕[M]` is `M[0] ⧺ M[1] ⧺ … ⧺ M[|DOM[M]| − 1]`; the empty `Matrix` `Puston` gives the empty `Tuple`.

## Currying

Currying
: `Aton` that turns an `Aton` over `Interval[2]` into one that responds to `x` with another `Aton` awaiting `y`.

```aton
"curry" := <A> {
  x ➔ {
    y ➔ A[(x, y)]
  }
}
```

*NOTE*: both forms give the same `Spond`: `curry[A][x][y] IS A[(x, y)]`. `Currying` unfolds any arity into a chain of single-`Arg` `Atons`.

*NOTE*: a family is curried already, so `A[C]` fixes its first parameter to `C`; an `Aton` over `Tuples` takes `curry[A]` first.
