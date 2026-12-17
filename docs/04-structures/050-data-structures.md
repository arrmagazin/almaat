---
title: "Data Structures"
description: "The data structures of computing as Atons narrowed by one constraint: indexed and keyed."
keywords: [structures, data-structures]
---

The concrete data structures of computing, each an `Aton` already available from the earlier parts and narrowed by one constraint. Their carriers `Set`, `Graph`, `Path`, `Cycle` and `Tree` are not redefined here, an `Array` is a `List`, and a `Map` is a `Function Space`.

## Indexed

Linked List<X>
: any `Path` whose `Vertex` are `Elements` of a `Set`.

> `"LinkedList" :: <X> { V -> LinkedList ∈ Paths[COD[LinkedList]] ; Vertex[COD[LinkedList]] ⊆ X ; V ∈ Vertex[COD[LinkedList]] ⟹ |out[V]| ≤ 1 }`

*NOTE*: the same order as an `Array`, reached differently — the `Domain` is not an `Interval`, so an `Element` is found by walking `Pairs`. Length is not fixed in advance, which is what makes it the carrier of `Stack` and `Fifo`.

---

Stack
: any `Linked List` admitting insertion and removal at the same end.

> `"Stack" :: <X> { x -> Stack ∈ LinkedList[X] ; x ∈ X ⟹ Root[push[Stack][x]] IS x ; pop[Stack] IS Root[Stack] }`

*NOTE*: last in, first out. The single end makes the structure its own undo history — expression evaluation, backtracking, call frames.

---

Fifo
: any `Linked List` admitting insertion at one end and removal at the other.

> `"Fifo" :: <X> { x -> Fifo ∈ LinkedList[X] ; x ∈ X ⟹ Leaf[push[Fifo][x]] IS x ; pop[Fifo] IS Root[Fifo] }`

*NOTE*: first in, first out — arrival order is preserved, so the structure is fair. Task scheduling, event processing, waiting lists.

*NOTE*: named `Fifo`, not `Queue`: a `Queue` is an `Aton` over a `Ray`, an unbounded sequence, not a discipline of ends.

## Keyed

Hash Table
: `Map` reached by `Composition` with a `Scoring` `Aton` sending every `Key` into an `Interval`.

> `"HashTable" := <A, hash> (A ∈ List[LinkedList[DOM[hash]]] ; COD[hash] ⊆ DOM[A])[A.hash]`

*NOTE*: for `|DOM[hash]| > |DOM[A]|` the hash cannot be `Injective`, so distinct `Keys` land in one cell; the cell holds a `Linked List` of them. Cost stays near-constant while occupancy stays below `|DOM[A]|` — the carrier of database indexes, caches and dictionaries.

---

Bloom Filter
: any `Array` of bits marked by `n` distinct hash `Atons`, tested by their conjunction.

> `"add" :: <B, hash, x> { (i, j) | * -> B[j] IS U ⟹ add[j] IS U ; i ∈ DOM[hash] ⟹ add[hash[i][x]] IS U | U }`
>
> `"test" := <B> { x -> |Interval[n] ∖ { i -> (B[hash[i][x]] IS U)[i] }| < 1 }`

*NOTE*: every stored `Element` tests positive, and so may some others — a negative answer is certain, a positive one is not. It trades exactness for a size independent of the `Elements` stored: spell checkers, router tables, deduplication.
