---
title: "Tree-Shaped Structures"
description: "Data structures shaped as a Tree: the Heap, the balanced B-tree, AVL and Red-Black Trees, the Segment and Fenwick Trees, the K-Tree, and the Trie and Suffix Tree that store Words."
keywords: [structures, data-structures, trees, tries]
---

Heap
: any `Tree` whose every `Vertex` precedes its children under a `Total Order`.

> `"Heap" :: { (C, V) | * -> Heap ∈ Tree ; C ∈ children[V] ⟹ V ≤ C | U }`

*NOTE*: the order binds parent to child only, never sibling to sibling — a `PartialOrder`, not a sorted `Array`. The extremum sits at the `Root` and costs nothing to read, which is the whole point: priority queues, selection, heapsort.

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

---

Trie
: any `Tree` whose `Pairs` are labeled by `Letters` of an `Alphabet`, so each `Path` from the `Root` spells a `Word`.

> `"Trie" :: <Alphabet> { P -> Trie ∈ Tree ; label: Trie ⇒ Alphabet ; P ∈ Path[Trie][{Root}][Vertex[Trie]] ⟹ label.P ∈ Word[Alphabet] }`

*NOTE*: lookup cost follows `Word` length, not the count of stored `Words`, and a shared prefix is a shared `Path`. String matching, spell checkers, IP routing tables.

---

Suffix Tree
: any `Trie` holding every suffix of one `Word`.

> `"SuffixTree" :: <w> SuffixTree ∈ Trie[Alphabet] ; COD[{ P -> label.P }.Path[SuffixTree][{Root}][Leaf]] = COD[suffix[w].Interval[|w|]]`

*NOTE*: every substring of `w` is a prefix of some suffix, hence a `Path` from the `Root` — so substring search reduces to one descent. Longest repeated substring, occurrence counting.
