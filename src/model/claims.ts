// What the 01-math pages claim, each tied to its `Term` and checked on the model. A check runs over
// a finite universe, so a failure is a counterexample and a pass is evidence, not proof.

import {
  type Aton,
  curry,
  DOM,
  diff,
  dot,
  elementOf,
  eq,
  extEq,
  HASH,
  IS,
  intEq,
  isSet,
  literal,
  NOT,
  notElementOf,
  PLUS,
  powerSet,
  subsetOf,
  TOP,
  ton,
  tuple,
  U,
  universeOf,
  Z,
} from "./functions";
import { readPages } from "./readPages";
import { SetWorld } from "./SetWorld";

export type Claim = {
  /** The `Term` the claim belongs to, by its name on the page. */
  readonly term: string;
  readonly says: string;
  readonly holds: () => boolean;
};

// The Aton page: Z, U, ⊤, their Sameness probes, and every Composition of two of them.
const S = universeOf([Z, U, TOP]);
const pairs = S.flatMap((A) => S.map((B) => [A, B] as const));
const few = S.slice(0, 12);
const triples = few.flatMap((A) => few.flatMap((B) => few.map((C) => [A, B, C] as const)));

// The Sets page: three points and their eight subsets.
const a: Aton = () => a;
const b: Aton = () => b;
const c: Aton = () => c;
const points = [a, b, c];
const world = new SetWorld(points);
const subsets = [[], [a], [b], [c], [a, b], [a, c], [b, c], [a, b, c]].map(
  (members) => [world.set(...members), members] as const
);
const setPairs = subsets.flatMap((A) => subsets.map((B) => [A, B] as const));
const has = (members: readonly Aton[], x: Aton) => members.includes(x);
const holds = (A: Aton, members: readonly Aton[]) => points.every((x) => (A(x) === x) === has(members, x));
const sub = (am: readonly Aton[], bm: readonly Aton[]) => am.every((x) => has(bm, x));

// The Composition page: every partial map from the three points into them, 4³ = 64.
const targets = [...points, undefined];
const maps = targets.flatMap((ta) =>
  targets.flatMap((tb) =>
    targets.map((tc) => {
      const graph = (
        [
          [a, ta],
          [b, tb],
          [c, tc],
        ] as const
      ).flatMap(([x, y]) => (y ? [[x, y] as const] : []));
      return [literal(...graph.map(([x, y]) => [x, () => y] as const), ["*", () => Z]), graph] as const;
    })
  )
);
const mapPairs = maps.flatMap((A) => maps.map((B) => [A, B] as const));
/** `Fitted <A,B> := COD[B] == DOM[A]`. */
const fitted = (A: Aton, B: Aton) => extEq(world.COD(B), DOM(A), points);
/** `A⁻¹ :: A⁻¹.A == DOM[A], A.A⁻¹ == COD[A]`: some map is an `Inverse` of `A`. */
const hasInverse = (A: Aton) =>
  maps.some(([G]) => extEq(dot(G, A), DOM(A), points) && extEq(dot(A, G), world.COD(A), points));
/** The graph of a map as a Predicate over Tuples: `{ (x, y) -> f[x] IS y }`. */
const graphOf =
  (f: Aton): Aton =>
  (t) =>
    IS(t(PLUS))(f(t(U)));

// The rest of the Sets page: Collections of up to three of the subsets, and the classical forms.
const subsetList = subsets.map(([T]) => T);
const membersOf = (T: Aton) => subsets.find(([s]) => s === T)?.[1] ?? [];
const collections = subsets.flatMap(([A], i) => [
  [A],
  ...subsets.slice(i + 1).flatMap(([B], j) => [[A, B], ...subsets.slice(i + j + 2).map(([C]) => [A, B, C])]),
]);
const sameMembers = (p: readonly Aton[], q: readonly Aton[]) => sub(p, q) && sub(q, p);
const domOf = (graph: readonly (readonly [Aton, Aton])[]) => graph.map(([x]) => x);
const codOf = (graph: readonly (readonly [Aton, Aton])[]) => graph.map(([, y]) => y);
/** `∨` as its `TT`: `{ Z | U -> U | ⊤ }`. */
const OR = literal([Z, () => U], [U, () => TOP]);
/** Presence: `APPEAR <a> { X -> (a ∈ DOM[X] ∨ a ∈ COD[X])[X] }`. */
const appear =
  (p: Aton): Aton =>
  (X) =>
    OR(elementOf(DOM(X))(p))(elementOf(world.COD(X))(p))(X);
/** Absence: `Absence <P> { x -> (x ∉ P)[x] }`. */
const absence =
  (P: Aton): Aton =>
  (x) =>
    notElementOf(P)(x)(x);
/** `non-intersecting`: two `Sets` of `K` that share an `Element` are one `Set`. */
const nonIntersecting = (K: readonly Aton[]) =>
  K.every((S1) =>
    K.every((S2) => points.every((x) => !(elementOf(S1)(x) === U && elementOf(S2)(x) === U) || S1 === S2))
  );
/** `saturated <S> :: ⋃[saturated] == S`. */
const saturated = (K: readonly Aton[], S: Aton) => extEq(world.join(world.set(...K)), S, points);
/** `Cluster <S> :: Cluster ∈ non-intersecting, Cluster ∈ saturated[S]`. */
const cluster = (K: readonly Aton[], S: Aton) => nonIntersecting(K) && saturated(K, S);
/** The classical partition: disjoint, covering `S`. */
const partition = (K: readonly Aton[], s: readonly Aton[]) =>
  K.every((A, i) => K.every((B, j) => i === j || !membersOf(A).some((x) => has(membersOf(B), x)))) &&
  sameMembers(
    K.flatMap((A) => membersOf(A)),
    s
  );
/** The `Fragments` of a map: one per `Spond`, holding the `Args` that get it. */
const fibers = (graph: readonly (readonly [Aton, Aton])[]) =>
  [...new Set(codOf(graph))].map((y) => world.set(...graph.filter(([, v]) => v === y).map(([x]) => x)));
/** `Taxon <A>`: a `Cluster` of `DOM[A]` whose `Fragments` are the classes of equal `Sponds`. */
const taxon = (K: readonly Aton[], A: Aton) =>
  cluster(K, DOM(A)) &&
  K.every((F1) =>
    K.every((F2) =>
      points.every((p) =>
        points.every((q) => !(elementOf(F1)(p) === U && elementOf(F2)(q) === U) || (A(p) === A(q)) === (F1 === F2))
      )
    )
  );

// The equalities and the Law as Atons, read off their formulas.
/** `== <A,B> { x -> A[x] IS B[x] }`. */
const extEqAton =
  (A: Aton, B: Aton): Aton =>
  (x) =>
    IS(B(x))(A(x));
/** `=== <A,B> { x -> x[A] IS x[B] }`. */
const intEqAton =
  (A: Aton, B: Aton): Aton =>
  (x) =>
    IS(x(B))(x(A));
/** `= <A,B> { x -> (A === B)[x][(A == B)[x]] }`. */
const eqAton =
  (A: Aton, B: Aton): Aton =>
  (x) =>
    intEqAton(A, B)(x)(extEqAton(A, B)(x));
/** `:: <D> { E<D> -> E[D] == ⊤ }`. */
const law = (D: Aton, E: Aton, universe: Aton[]) => extEq(E(D), TOP, universe);
/** The Set law as an Aton: `{ x -> (@[x].Set)[x] IS Set[x] }` for a given `Set`. */
const setLaw: Aton = (D) => (x) => IS(D(x))(dot(ton(x), D)(x));
const isPredicate = (P: Aton) => S.every((x) => P(x) === U || P(x) === Z);

// The Logitron table of 01-predicates.md, read from the page: each row's `TT` and its four cells.
const TRUTHS: Record<string, Aton> = { Z, U, "!": NOT, "⊤": TOP };
const ROW_RE = /`(\{.+?\})` \| (🟩|🔴) \| (🟩|🔴) \| (🟩|🔴) \| (🟩|🔴) \|$/u;
const ttOf = (code: string): Aton => {
  const [, patterns, responses] = /^\{ (.+) -> (.+) \}$/.exec(code) ?? [];
  const rs = responses.split(" \\| ");
  return literal(...patterns.split(" \\| ").map((p, i) => [p === "*" ? "*" : TRUTHS[p], () => TRUTHS[rs[i]]] as const));
};
const logitronRows = () =>
  readPages()
    .flatMap(([, page]) => page.terms.filter((term) => term.name === "Logitron"))
    .flatMap((term) => term.parts.flatMap((part) => String(part).split("\n")))
    .flatMap((line) => {
      const row = ROW_RE.exec(line);
      return row ? [row] : [];
    });

export const CLAIMS: readonly Claim[] = [
  { term: "Puston", says: "`Z { * -> Z }`", holds: () => S.every((x) => Z(x) === Z) },
  { term: "Proston", says: "`U { * -> * }`", holds: () => S.every((x) => U(x) === x) },
  { term: "Proston", says: "`Proston` is not `Puston`", holds: () => U !== Z },
  {
    term: "Sameness",
    says: "`IS a` answers `U` to `a` alone",
    holds: () => pairs.every(([x, y]) => (IS(x)(y) === U) === (x === y)),
  },
  {
    term: "Intensional Equality",
    says: "it is `Sameness`: the probe `IS A` tells `A` from every other `Aton`",
    holds: () => pairs.every(([A, B]) => intEq(A, B, S) === (A === B)),
  },
  { term: "Verum", says: "`⊤ { * -> U }`", holds: () => S.every((x) => TOP(x) === U) },
  {
    term: "Composition",
    says: "`. { A -> B -> x -> A[B[x]] }`",
    holds: () => pairs.every(([A, B]) => S.every((x) => dot(A, B)(x) === A(B(x)))),
  },
  {
    term: "Composition",
    says: "`(A.B).C == A.(B.C)`",
    holds: () => triples.every(([A, B, C]) => extEq(dot(dot(A, B), C), dot(A, dot(B, C)), S)),
  },
  {
    term: "Composition",
    says: "each `Composition` is a new `Aton`, so `=` tells `(A.B).C` from `A.(B.C)`",
    holds: () => !eq(dot(dot(Z, U), TOP), dot(Z, dot(U, TOP)), S),
  },
  {
    term: "Identity",
    says: "`Proston` is the universal `Identity`: `U.A == A.U == A`",
    holds: () => S.every((A) => extEq(dot(U, A), A, S) && extEq(dot(A, U), A, S)),
  },
  {
    term: "Nil",
    says: "`Puston` is the universal left `Nil`: `Z.A == Z`",
    holds: () => S.every((A) => extEq(dot(Z, A), Z, S)),
  },
  {
    term: "Nil",
    says: "`Puston` is no right `Nil`: `(⊤.Z)[x]` is `U`",
    holds: () => !extEq(dot(TOP, Z), Z, S) && dot(TOP, Z)(Z) === U,
  },
  {
    term: "Aton",
    says: "`F <x,N,A,B> { - | x | * -> N | A[x] | B[*] }`: `-` matches nothing, `x` gives `A[x]`, the rest `B[*]`",
    holds: () => {
      const N: Aton = () => N;
      return triples.every(([x, A, B]) => {
        const F = literal(["-", () => N], [x, () => A(x)], ["*", (y) => B(y)]);
        return S.every((y) => F(y) === (y === x ? A(x) : B(y)));
      });
    },
  },
  {
    term: "Definition",
    says: "`:= { N -> e -> N IS e }` holds when `N` and `e` are one `Aton`, and fails otherwise",
    holds: () =>
      pairs.every(([N, e]) => ((define) => define(N)(e))((n: Aton) => (x: Aton) => IS(x)(n)) === (N === e ? U : Z)),
  },
  {
    term: "Extensional Equality",
    says: "`A == B` equals `⊤` exactly when `A` and `B` answer every `Arg` alike",
    holds: () => pairs.every(([A, B]) => extEq(extEqAton(A, B), TOP, S) === extEq(A, B, S)),
  },
  {
    term: "Extensional Equality",
    says: "for a `Set` it coincides with `Intensional Equality`",
    holds: () => setPairs.every(([[A], [B]]) => extEq(A, B, points) === intEq(A, B, [...world.universe])),
  },
  {
    term: "Equality",
    says: "`(A === B)[x]` applied to `(A == B)[x]` gives `U` exactly where both give `U`",
    holds: () =>
      pairs.every(([A, B]) =>
        S.every((x) => (eqAton(A, B)(x) === U) === (intEqAton(A, B)(x) === U && extEqAton(A, B)(x) === U))
      ),
  },
  {
    term: "Equality",
    says: "it is `Sameness`",
    holds: () => pairs.every(([A, B]) => eq(A, B, S) === (A === B)),
  },
  {
    term: "Law",
    says: "`D :: E` is `E[D] == ⊤`: the `Set` law read so holds for the literals, `U` and `Z`, not for `⊤`",
    holds: () => [...subsets.map(([T]) => T), U, Z, TOP].every((D) => law(D, setLaw, points) === isSet(D, points)),
  },
  {
    term: "L-Identity",
    says: "`LId.A == A`: `Proston` is one for every `A`, `Indicator` for every `Predicate`",
    holds: () =>
      S.every((A) => extEq(dot(U, A), A, S)) && S.filter(isPredicate).every((P) => extEq(dot(HASH, P), P, S)),
  },
  {
    term: "R-Identity",
    says: "`A.RId == A`: `Proston` is one for every `A`, and a `Set` for itself",
    holds: () => S.every((A) => extEq(dot(A, U), A, S)) && subsets.every(([T]) => extEq(dot(T, T), T, points)),
  },
  {
    term: "Indicator",
    says: "`# { Z | * -> Z | U }`",
    holds: () => S.every((x) => HASH(x) === (x === Z ? Z : U)),
  },
  {
    term: "Invertor",
    says: "`! { Z | * -> U | Z }`",
    holds: () => S.every((x) => NOT(x) === (x === Z ? U : Z)),
  },
  {
    term: "Predicate",
    says: "`#Predicate == Predicate` holds for exactly the `Atons` that respond `U` or `Z`",
    holds: () => S.every((P) => extEq(dot(HASH, P), P, S) === isPredicate(P)),
  },
  {
    term: "Logitron",
    says: "each of the sixteen `TT` rows gives its table cells: `TT[#P[x]][#Q[x]]`",
    holds: () => {
      const rows = logitronRows();
      const cells = [
        [TOP, TOP],
        [TOP, Z],
        [Z, TOP],
        [Z, Z],
      ] as const;
      return (
        rows.length === 16 &&
        rows.every(([, code, ...marks]) =>
          cells.every(([P, Q], i) => ttOf(code)(HASH(P(a)))(HASH(Q(a))) === (marks[i] === "🟩" ? U : Z))
        )
      );
    },
  },
  {
    term: "Ton",
    says: "`@[p]` answers `p` to `p` alone",
    holds: () => pairs.every(([p, x]) => ton(p)(x) === (x === p ? p : Z)),
  },
  {
    term: "Set",
    says: "every literal, `U` and `Z` obey the `Set` law; `⊤` does not",
    holds: () =>
      subsets.every(([T]) => isSet(T, points)) && isSet(U, points) && isSet(Z, points) && !isSet(TOP, points),
  },
  {
    term: "belongs to",
    says: "`x ∈ S` is `U` for a member, `Z` otherwise",
    holds: () => subsets.every(([T, m]) => points.every((x) => elementOf(T)(x) === (has(m, x) ? U : Z))),
  },
  {
    term: "not belongs to",
    says: "`x ∉ S` is `Z` for a member, `U` otherwise",
    holds: () => subsets.every(([T, m]) => points.every((x) => notElementOf(T)(x) === (has(m, x) ? Z : U))),
  },
  {
    term: "contains",
    says: "`∋[x]` holds the `Sets` that hold `x`",
    holds: () => subsets.every(([T, m]) => points.every((x) => world.holding(x)(T) === (has(m, x) ? T : Z))),
  },
  {
    term: "Sub",
    says: "`⊆` is the classical subset",
    holds: () => setPairs.every(([[A, am], [B, bm]]) => subsetOf(A, B, points) === sub(am, bm)),
  },
  {
    term: "Diff",
    says: "`A ∖ B` holds the members of `A` outside `B`",
    holds: () =>
      setPairs.every(([[A, am], [B, bm]]) =>
        holds(
          diff(A, B),
          am.filter((x) => !has(bm, x))
        )
      ),
  },
  {
    term: "Domain",
    says: "a `Set` is its own `Domain`",
    holds: () => subsets.every(([T, m]) => holds(DOM(T), m)),
  },
  {
    term: "Codomain",
    says: "a `Set` is its own `Codomain`",
    holds: () => subsets.every(([T, m]) => holds(world.COD(T), m)),
  },
  {
    term: "Codomain",
    says: "it needs `Puston` to be the only empty `Aton`: read without it, `COD` answers every `Arg`",
    holds: () => extEq((y) => HASH(DOM(dot(ton(y), world.set(a))))(y), U, points),
  },
  {
    term: "Intersection",
    says: "`∩` and `⋂` are the classical intersection",
    holds: () =>
      setPairs.every(([[A, am], [B, bm]]) =>
        holds(
          world.intersect(A, B),
          am.filter((x) => has(bm, x))
        )
      ) && holds(world.meet(world.set(subsets[4][0], subsets[5][0], subsets[6][0])), []),
  },
  {
    term: "Union",
    says: "`∪` and `⋃` are the classical union",
    holds: () =>
      setPairs.every(([[A, am], [B, bm]]) => holds(world.union(A, B), [...am, ...bm])) &&
      holds(world.join(world.set(subsets[4][0], subsets[5][0], subsets[6][0])), points),
  },
  {
    term: "Endogenous",
    says: "any `Set` is `Endogenous`; a map is, exactly when its `Sponds` are its `Args`",
    holds: () =>
      subsetList.every((T) => extEq(DOM(T), world.COD(T), points)) &&
      maps.every(([A, g]) => extEq(DOM(A), world.COD(A), points) === sameMembers(domOf(g), codOf(g))),
  },
  {
    term: "Endemic",
    says: "`Atons` are `Endemic` exactly when they share `Domain` and `Codomain`",
    holds: () =>
      mapPairs.every(
        ([[A, ga], [B, gb]]) =>
          (extEq(DOM(A), DOM(B), points) && extEq(world.COD(A), world.COD(B), points)) ===
          (sameMembers(domOf(ga), domOf(gb)) && sameMembers(codOf(ga), codOf(gb)))
      ),
  },
  {
    term: "Injective",
    says: "the law holds exactly for the maps whose distinct `Args` get distinct `Sponds`",
    holds: () =>
      maps.every(
        ([A, g]) =>
          points.every((x) =>
            points.every((y) => !(subsetOf(world.set(x, y), DOM(A), points) && A(x) === A(y)) || x === y)
          ) ===
          (new Set(codOf(g)).size === g.length)
      ),
  },
  {
    term: "Surjective",
    says: "an `Aton` is `Surjective` onto a `Set` exactly when its `Sponds` are that `Set`, and always onto its `Codomain`",
    holds: () =>
      maps.every(
        ([A, g]) =>
          extEq(world.COD(A), world.COD(A), points) &&
          subsets.every(([T, m]) => extEq(world.COD(A), T, points) === sameMembers(codOf(g), m))
      ),
  },
  {
    term: "Presence",
    says: "`APPEAR[a]` holds the `Atons` whose `Domain` or `Codomain` holds `a`",
    holds: () =>
      maps.every(([A, g]) => points.every((p) => appear(p)(A) === (has(domOf(g), p) || has(codOf(g), p) ? A : Z))),
  },
  {
    term: "Universe",
    says: "`Proston` is in the `Presence` of every `Aton` but `Puston`, so a `Universe` that holds one holds `Proston`",
    holds: () => [...points, ...subsetList.slice(1)].every((p) => appear(p)(U) === U) && appear(Z)(U) === Z,
  },
  {
    term: "Complement",
    says: "`∁[P][S]` holds the `Elements` of `P` outside `S`",
    holds: () =>
      setPairs.every(([[P, pm], [T, tm]]) =>
        holds(
          diff(P, T),
          pm.filter((x) => !has(tm, x))
        )
      ),
  },
  {
    term: "Absence",
    says: "`Absence[P]` holds exactly the `Atons` outside `P`",
    holds: () =>
      subsets.every(([P, m]) =>
        holds(
          absence(P),
          points.filter((x) => !has(m, x))
        )
      ),
  },
  {
    term: "Collection",
    says: "a `Collection` literal is a `Set` holding exactly its `Sets`",
    holds: () =>
      collections.every((K) => {
        const C = world.set(...K);
        return (
          isSet(C, [...world.universe]) &&
          subsetList.filter((T) => T !== Z).every((T) => (C(T) === T) === K.includes(T))
        );
      }),
  },
  {
    term: "non-intersecting",
    says: "the law holds exactly for the `Collections` of pairwise disjoint `Sets`",
    holds: () =>
      collections.every(
        (K) =>
          nonIntersecting(K) ===
          K.every((A, i) => K.every((B, j) => i === j || !membersOf(A).some((x) => has(membersOf(B), x))))
      ),
  },
  {
    term: "saturated to S",
    says: "`⋃[K] == S` exactly when the `Sets` of `K` together hold the `Elements` of `S`",
    holds: () =>
      collections.every((K) =>
        subsets.every(
          ([T, m]) =>
            saturated(K, T) ===
            sameMembers(
              K.flatMap((A) => membersOf(A)),
              m
            )
        )
      ),
  },
  {
    term: "Set-Difference",
    says: "`SetDiff[K][S]` holds the `Elements` of `⋃[K]` outside `S`",
    holds: () =>
      collections.every((K) =>
        subsets.every(([T, m]) =>
          holds(
            diff(world.join(world.set(...K)), T),
            K.flatMap((A) => membersOf(A)).filter((x) => !has(m, x))
          )
        )
      ),
  },
  {
    term: "Cluster",
    says: "a `Cluster` is a partition; `{∁[P][S], S}` is one of `P` for every `S ⊆ P`",
    holds: () =>
      collections.every((K) => subsets.every(([T, m]) => cluster(K, T) === partition(K, m))) &&
      setPairs.every(([[P, pm], [T, tm]]) => {
        if (!sub(tm, pm)) return true;
        const rest = world.set(...pm.filter((x) => !has(tm, x)));
        return extEq(diff(P, T), rest, points) && cluster([rest, T], P);
      }),
  },
  {
    term: "Taxon",
    says: "the `Fragments` of equal `Sponds` form a `Taxon` of every map; one `Fragment` does only for a constant map",
    holds: () =>
      maps.every(
        ([A, g]) =>
          taxon(fibers(g), A) && (g.length === 0 || taxon([world.set(...domOf(g))], A) === new Set(codOf(g)).size <= 1)
      ),
  },
  {
    term: "PowerSet",
    says: "`2^S` holds exactly the `Subs` of `S`",
    holds: () => setPairs.every(([[T, tm], [Q, qm]]) => powerSet(T, points)(Q) === (sub(qm, tm) ? Q : Z)),
  },
  {
    term: "Plus",
    says: "`Plus ∈ Injective, COD[Plus] ⊆ DOM[Plus]`, and `U`, the `0`, is in its `Domain` but not its `Codomain`",
    holds: () => {
      const args = [...S, ...points];
      const next = args.map(PLUS);
      return (
        new Set(next).size === args.length && next.every((n) => PLUS(n) !== Z) && PLUS(U) !== Z && !next.includes(U)
      );
    },
  },
  {
    term: "Fitted",
    says: "when `COD[B] == DOM[A]`, `A.B` keeps every `Arg` of `B` and every `Spond` of `A`",
    holds: () =>
      mapPairs.every(
        ([[A], [B]]) =>
          !fitted(A, B) || (extEq(DOM(dot(A, B)), DOM(B), points) && extEq(world.COD(dot(A, B)), world.COD(A), points))
      ),
  },
  {
    term: "Bijective",
    says: "an `Aton` has an `Inverse` exactly when it is `Injective`",
    holds: () => maps.every(([A, graph]) => hasInverse(A) === (new Set(graph.map(([, y]) => y)).size === graph.length)),
  },
  {
    term: "Currying",
    says: "`curry[A][x][y] IS A[(x, y)]`, and the `Tuple` `(x, y)` gives `x` to `0` and `y` to `1`",
    holds: () =>
      maps.every(([f]) =>
        points.every((x) =>
          points.every((y) => {
            const pair = tuple(x, y);
            return (
              pair(U) === x &&
              pair(PLUS) === y &&
              curry(graphOf(f))(x)(y) === graphOf(f)(pair) &&
              graphOf(f)(pair) === (f(x) === y ? U : Z)
            );
          })
        )
      ),
  },
  {
    term: "Partial Application",
    says: "`PartialApp <A,x> := curry[A][x]` awaits `y`: for a map's graph it is `IS[f[x]]`",
    holds: () => maps.every(([f]) => points.every((x) => extEq(curry(graphOf(f))(x), IS(f(x)), points))),
  },
];
