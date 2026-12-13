---
title: "Numerals"
description: "Numbers and their order, Naturals, Integers, Rationals and their arithmetic, ranges, sequences, slices, and matrices."
keywords: [math, numerals]
---

## Natural Numbers

Plus
: an `Injective` `Aton` whose `Codomain` lies inside its `Domain` and misses some `Arg`.

> `Plus :: Plus ∈ Injective, COD[Plus] ⊆ DOM[Plus], ![DOM[Plus] ⊆ COD[Plus]]`

*NOTE*: `{ S -> @[S] }` is one such `Aton`: `@[a] IS @[b]` only when `a IS b`, and `Proston` is in its `Domain` but is not a `Ton`.

*NOTE*: Dedekind's test of an infinite set: a one-to-one map of the set into itself that is not onto it.

---

Induction<A>
: the least `Set` that holds `Proston` and, with each of its `Elements`, that `Element` composed with `A`.

> `Induction <A> :: { x -> U ∈ Induction[A], x ∈ Induction[A] ⟹ A.x ∈ Induction[A] }`

*NOTE*: *least*: a `Sub` of every `Set` with both properties. Its `Elements` are `U`, `A`, `A.A`, `A.A.A`, and so on.

---

Numerals *(Liqby)*
: `Induction` of `Plus`.

> `Numerals := Induction[Plus]`

*NOTE*: no two `Elements` of `Numerals` are the same. Take an `Arg` `s` outside `COD[Plus]`: if two chains of `Plus` of different lengths gave `s` the same `Spond`, `Injective` would cancel the shorter one and leave `s` as a `Spond` of `Plus`. So the choice of `Plus` changes nothing below: every definition reads only these chains.

---

Number *(Lik)*
: `Element` of `Numerals`.

> `Number :: Number ∈ Numerals`

---

Power
: `Composition` of an `Aton` with itself as many times as a `Number` counts.

> `A^U = U, A^(Plus.n) = A.A^n`

*NOTE*: so `Plus^n IS n`: the `Number` `n` is `Plus` composed `n` times, `0` is `U` and `1` is `Plus`.

---

less than
: a `Number` that reaches another by `Composition` with a `Number` other than `Proston`.

> `a < b ⟺ b ∈ COD[{ c -> a.c }.(Numerals ∖ @[U])]`

*NOTE*: `a > b` is `b < a`; `a ≤ b` is `a < b ∨ a IS b`; `a ≥ b` is `b ≤ a`.

---

Total Order *(Powny Lad)*
: property of `Numbers` that for any `a, b` exactly one of `a < b`, `a IS b`, `a > b` holds.

> `{ (a, b) -> {a, b} ⊆ Numerals ⟹ (a < b ∨ a IS b ∨ b < a) } == ⊤`

---

Add (+)
: `Composition` of two `Numbers`, as `Powers` of `Plus`.

> `n + m := Plus^n.Plus^m`

---

Times (·)
: `Power` of a `Number` by another.

> `n · m := (Plus^n)^m`

## Integers

Integer *(Cely Lik)*
: `Set` of all `Tuples` `(r, s)` of `Numbers` that differ as `p` and `q` do: `p` taken back by `q`.

> `Integer <p,q> { (r, s) -> (p + s IS r + q)[(r, s)] }`

*NOTE*: every `Number` `n` is the `Integer` `Integer[n][0]`. `Total Order` extends to `Integers` by `Integer[p][q] < Integer[r][s] ⟺ p + s < r + q`.

---

Negation (−)
: the `Integer` that swaps the two sides of another.

> `−Integer <p,q> := Integer[q][p]`

*NOTE*: `Subtraction` is `Add` of a `Negation`: `a − b := a + (−b)`, defined for any two `Integers`.

---

Integer Arithmetic
: `Add` and `Times` carried to `Integers`, side by side.

> `Integer[p][q] + Integer[r][s] := Integer[p + r][q + s]`
>
> `Integer[p][q] · Integer[r][s] := Integer[p · r + q · s][p · s + q · r]`

*NOTE*: on `Integer[n][0]` both agree with `Add` and `Times` of `Numbers`.

## Rational Numbers

Ratio
: `Tuple` of two `Integers`, the second not `0`.

> `Ratio <p,q> := (p, q), ![q IS 0]` — short `p / q`

---

Proportion
: `Equivalence` of `Ratios` by cross-multiplication.

> `≃ <r,s> { (p, q) | * -> p · s IS r · q | Z }` — short `(p, q) ≃ (r, s)`

---

Rational
: `Set` of all `Proportion`-equivalent `Ratios`.

> `Rational <p,q> { (r, s) -> (p · s IS r · q)[(r, s)] }`

**DEF**: the `Set` of all `Rationals` *called* **`ℚ`**.

*NOTE*: every `Integer` `n` is the `Rational` `Rational[n][1]`. `Total Order` extends to `Rationals` by `p / q < r / s ⟺ p · s < r · q`, for `q` and `s` above `0`: a `Ratio` with a negative second is first read as `(−p) / (−q)`.

---

Rational Arithmetic
: `Add`, `Times` and their reversals carried to `Rationals`.

> `p / q + r / s := (p · s + r · q) / (q · s)`
>
> `(p / q) · (r / s) := (p · r) / (q · s)`
>
> `(p / q) / (r / s) := (p · s) / (q · r), ![r IS 0]`

*NOTE*: `Proportion`-equivalent `Ratios` give `Proportion`-equivalent results, so each formula is one on `Rationals`. `Negation` is `−(p / q) := (−p) / q`, and `Subtraction` follows as on `Integers`.

## Ranges

Interval *(Dlina)*
: `Set` of all `Numbers` less than `N`.

> `Interval <N> { n -> (n < N)[n] }`

---

Ray *(Promenj)*
: `Set` of all `Numbers` not less than `N`.

> `Ray <N> { n -> (n ≥ N)[n] }`

---

Range *(Adrezok)*
: `Set` of all `Numbers` strictly greater than `N` and at most `M`, with `N < M`.

> `Range <N, M> { n -> (N < n ≤ M)[n] }`

## Sequences

Tuple *(Radok)*
: `Aton` over `Interval`.

> `Tuple <N> :: DOM[Tuple] == Interval[N]`

---

Cardinality *(Mahutnasc\*)*
: the length `n` of an `Injective` `Tuple` whose `Codomain` is the `Set`.

> `|S| := n :: S ∈ COD[{ T -> COD[T] }.(Tuple[n] ∩ Injective)]`

*NOTE*: every `Injective` `Tuple` onto one `Set` has the same length, so `n` is unique. A `Set` that is the `Codomain` of none is infinite and has no `Cardinality` here.

---

Concatenation *(Zluqenne\*)*
: `Tuple` that runs through one `Tuple`, then through another.

> `⧺ <a,b> { i -> { U | Z -> a[i] | b[i − |DOM[a]|] }[i < |DOM[a]|] }` — short `a ⧺ b`

*NOTE*: `⧺` is associative, and `Puston`, the `Tuple` of length `0`, is its `Identity`.

---

Queue *(Qerga)*
: `Aton` over `Ray`.

> `Queue <N> :: DOM[Queue] == Ray[N]`

---

Scoring *(Padlik\*)*
: `Aton` into `Numerals`.

> `Scoring :: COD[Scoring] ⊆ Numerals`

---

Vector *(Vektar\*)*
: `Scoring` `Tuple`.

> `Vector <N> :: Vector ∈ Scoring, Vector ∈ Tuple[N]`

## Slice

Mask *(Maska)*
: `Injective` `Tuple` of length `n` into an `Interval` of length `m ≥ n`.

> `Mask <n, m> :: Mask ∈ Tuple[n], Mask ∈ Injective, Mask: Interval[n] ⇒ Interval[m], m ≥ n`

---

Slice *(Zrez)*
: `Composition` of a `Mask` with a `Tuple`.

> `Slice <M,T> := T.M`

## Matrices

Matrix (2D-array) *(Mantra)*
: a `Tuple` of `Tuples`.

> `Matrix <n> :: { i -> Matrix ∈ Tuple[n], i ∈ Interval[n] ⟹ Matrix[i] ∈ Tuple[|DOM[Matrix[i]]|] }`

---

Flat *(Sklejka)*
: a `Tuple` built from a `Matrix` by joining its rows end to end.

> `⊕ <M> := M[0] ⧺ M[1] ⧺ … ⧺ M[n − 1], M ∈ Matrix[n]`
