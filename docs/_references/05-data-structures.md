---
title: "Fundamental Data Structures"
description: "The data structures of computing as Atons already available from Set, Graph, and Numerals, each narrowed by one constraint."
keywords: [appendices, data-structures, array, tree, map]
---
The concrete data structures used in computing — each an `Aton` already available from [Aton](../01-aton/01-aton.md), [Sets](../02-sets/01-sets.md), [Numerals](../03-numbers/01-numerals.md), [Sequences](../03-numbers/02-sequences.md) and [Graphs](../04-structures/01-graphs.md), narrowed by a constraint.

Five carriers are defined upstream and are *not* redefined here: `Set`, `Graph`, `Path`, `Cycle` and `Tree`.

*NOTE*: the CS-sense FIFO is named `Fifo` here, because `Queue` is already taken — in the framework a `Queue` is an `Aton` over a `Ray`, an unbounded sequence, not a discipline of ends.

## Indexed

Array<X>
: any `Tuple` all of whose `Sponds` are `Elements` of a single `Set`.

> `"Array" :: <X> DOM[Array] ∈ COD[Interval] ; COD[Array] ⊆ X`

*NOTE*: a `Tuple` is already indexed access; `Array` adds only homogeneity of the `Codomain`. Because the `Domain` is an `Interval`, an index locates its `Element` without traversal — the carrier of sorting and searching.

---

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

## Keyed

Map<K,V>
: any `Aton` from a `Set` of `Keys` into a `Set` of `Values`.

> `"Map" :: <K, V> Map: K ⇒ V`

*NOTE*: `K` must carry a `KeyMask` — no two entries share a `Key`. An `Array` is the `Map` whose `K` is an `Interval`; a dictionary is the `Map` whose `K` is a `Set` of `Words`.

---

Hash Table
: `Map` reached by `Composition` with a `Scoring` `Aton` sending every `Key` into an `Interval`.

> `"HashTable" := <A: Array[COD[A]], hash> (COD[hash] ⊆ DOM[A])[A.hash]`

*NOTE*: for `|DOM[hash]| > |DOM[A]|` the hash cannot be `Injective`, so distinct `Keys` land in one cell; the cell holds a `Linked List` of them. Cost stays near-constant while occupancy stays below `|DOM[A]|` — the carrier of database indexes, caches and dictionaries.

---

Bloom Filter
: any `Array` of bits marked by `n` distinct hash `Atons`, tested by their conjunction.

> `"add" :: <B, hash, x> { (i, j) | * -> B[j] IS U ⟹ add[j] IS U ; i ∈ DOM[hash] ⟹ add[hash[i][x]] IS U | U }`
>
> `"test" := <B> { x -> |Interval[n] ∖ { i -> (B[hash[i][x]] IS U)[i] }| < 1 }`

*NOTE*: every stored `Element` tests positive, and so may some others — a negative answer is certain, a positive one is not. It trades exactness for a size independent of the `Elements` stored: spell checkers, router tables, deduplication.

## Tree-shaped

Trie
: any `Tree` whose `Pairs` are labeled by `Letters` of an `Alphabet`, so each `Path` from the `Root` spells a `Word`.

> `"Trie" :: <Alphabet> { P -> Trie ∈ Tree ; label: Trie ⇒ Alphabet ; P ∈ Path[Trie][{Root}][Vertex[Trie]] ⟹ label.P ∈ Word[Alphabet] }`

*NOTE*: lookup cost follows `Word` length, not the count of stored `Words`, and a shared prefix is a shared `Path`. String matching, spell checkers, IP routing tables.

---

Suffix Tree
: any `Trie` holding every suffix of one `Word`.

> `"SuffixTree" :: <w> SuffixTree ∈ Trie[Alphabet] ; COD[{ P -> label.P }.Path[SuffixTree][{Root}][Leaf]] = COD[suffix[w].Interval[|w|]]`

*NOTE*: every substring of `w` is a prefix of some suffix, hence a `Path` from the `Root` — so substring search reduces to one descent. Longest repeated substring, occurrence counting.

---

Heap
: any `Tree` whose every `Vertex` precedes its children under a `Total Order`.

> `"Heap" :: { (C, V) | * -> Heap ∈ Tree ; C ∈ children[V] ⟹ V ≤ C | U }`

*NOTE*: the order binds parent to child only, never sibling to sibling — a `POSet`, not a sorted `Array`. The extremum sits at the `Root` and costs nothing to read, which is the whole point: priority queues, selection, heapsort.

---

Balanced Tree<k>
: any `Tree` whose `Root`-to-`Leaf` `Paths` differ in length by at most `k`.

> `"BalancedTree" :: <k> { (P, P') | * -> BalancedTree ∈ Tree ; {P, P'} ⊆ Path[BalancedTree][{Root}][Leaf] ⟹ |DOM[P]| ≤ |DOM[P']| + k | U }`

*NOTE*: bounding `Path` length is what keeps descent logarithmic in the number of `Vertex`; an unbalanced `Tree` degenerates into a `Linked List`. The three structures below are three disciplines for maintaining that bound under insertion.

---

B-tree<m>
: any `Balanced 0 ∈ Tree` whose `Fan-Out` lies between `m/2` and `m`.

> `"BTree" :: <m> { V -> BTree ∈ BalancedTree[0] ; V ∈ Vertex[BTree] ∖ {Root} ⟹ m/2 ≤ |out[V]| ≤ m }`

*NOTE*: all `Leaves` sit at one depth, and a wide `Vertex` is sized to one disk block, so height falls logarithmically, base `m`, and each level costs a single read. The carrier of on-disk indexes and filesystems.

---

AVL Tree
: any `Balanced 1 ∈ Tree` with binary `Fan-Out`, measured on subtree height.

> `"AVL" :: { V -> AVL ∈ Tree ; V ∈ Vertex[AVL] ⟹ (|out[V]| ≤ 2 ∧ height[left[V]] ≤ height[right[V]] + 1 ∧ height[right[V]] ≤ height[left[V]] + 1) }`

*NOTE*: the tightest common bound, restored by rotation after each insertion — fast to search, costlier to write.

---

Red-Black Tree
: any binary `Tree` two-colored so that every `Root`-to-`Leaf` `Path` carries equally many black `Vertex`, and no red `Vertex` has a red parent.

> `"RB" :: { (P, P', V) | * -> RB ∈ Tree ; color: Vertex[RB] ⇒ {red, black} ; {P, P'} ⊆ Path[RB][{Root}][Leaf] ⟹ |black[P]| IS |black[P']| ; ![color[V] IS red ∧ color[parent[V]] IS red] | U }`

*NOTE*: the two rules bound the longest `Path` at twice the shortest — weaker balance than an `AVL Tree`, bought with fewer rotations per write. The usual choice for in-memory ordered `Maps`.

---

Segment Tree<S, op>
: any `Tree` whose `Vertex` are `Ranges` — the `Root` the whole `Range`, each `Vertex` the `Union` of its children's — carrying `op` folded over its own `Range`.

> `"SegmentTree" :: <S, op> { V -> SegmentTree ∈ Tree ; Root = Range[0][|DOM[S]|] ; V ∈ Vertex[SegmentTree] ⟹ (V IS ⋃[children[V]] ∧ value[V] IS op[S.V]) }`

*NOTE*: any `Range` decomposes into logarithmically many such `Vertex`, so a range query is a partial fold rather than a scan, and a point update repairs one `Path`. Range minimum, sum, and similar queries.

---

Fenwick Tree
: `Array` whose cell `i` holds the `Add`-fold of the `Range` ending at `i` whose length is the lowest set bit of `i`.

> `"Fenwick" := <S> { i -> Σj ∈ Range[i − lowbit[i]][i]: S[j] }`

*NOTE*: the `Tree` is implied by the binary digits of the index and stores no `Pairs` at all — descent is bit arithmetic on `i`. Half the space of a `Segment Tree`, at the cost of supporting only invertible `Operations`: prefix sums, running counts.

---

K-Tree<Signature>
: any `Tree` over a `Signature` in which each level splits its `Points` on one `Axis`, cycling through the `Axes`.

> `"KTree" :: <Signature> { d -> KTree ∈ Tree ; d ∈ DOM[Signature] ⟹ split[level[d]] IS Axis[d] ; d ∈ Numerals ⟹ split[level[d + |DOM[Signature]|]] IS split[level[d]] }`

*NOTE*: each `Vertex` owns a region of the `Signature`, so a search prunes whole subtrees whose region lies farther than the best candidate found. Nearest-neighbor and range search in image processing and computer graphics.

## Shared

Tuple Space
: `Set` of `Tuples` shared between participants and read by `Mask` rather than by `Key`.

> `"read" := <S,Mask,pattern> { t -> (t ∈ S ∧ Slice[Mask][t] IS pattern)[t] }`

*NOTE*: the `Mask` leaves positions free, so one read matches a whole `Cluster` of `Tuples` — addressing by shape, not by identity. This lets participants coordinate without naming each other, the basis of distributed coordination.
