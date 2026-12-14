import {
  type Aton,
  arr,
  composition,
  count,
  DOM,
  diff,
  dot,
  elementOf,
  setOf,
  subsetOf,
  tuplesOf,
  Z,
} from "./functions";
import { NumberWorld } from "./NumberWorld";
import { SetWorld } from "./SetWorld";

/** An `Arrow` between two points, with the `Aton` its formula gives. */
export type Edge = { readonly from: Aton; readonly to: Aton; readonly arrow: Aton };

/**
 * The Graphs of 08-graphs.md over a few points: the Arrows between every two of them, and every
 * Graph of at most `most` of those. Each formula runs as written, its Sets read through `SetWorld`
 * and its Tuples through `NumberWorld`.
 */
export class GraphWorld {
  readonly edges: Edge[];
  readonly graphs: Edge[][];
  /** Every split a Connected Graph's law tries: the Sets of the points. */
  private readonly parts: Aton[];
  private readonly world: SetWorld;
  private readonly W = new NumberWorld(8);

  constructor(
    readonly points: readonly Aton[],
    most: number
  ) {
    this.edges = points.flatMap((from) => points.map((to) => ({ from, to, arrow: arr(from, to) })));
    this.graphs = choose(this.edges, most);
    this.parts = choose(points, points.length).map((members) => setOf(...members));
    this.world = new SetWorld([...points]);
  }

  /** The Sets the page's formulas read off a Mesh, through a world of its own. */
  readMesh(arrows: readonly Aton[]) {
    const within = [...this.points, ...arrows];
    const w = new SetWorld(within);
    const G = w.set(...arrows);
    const known = new Map<string, Map<Aton, Aton>>();
    /** `{ a -> f[a] }` whose responses are world literals, so `COD` can find them as `Elements`. */
    const lit =
      (name: string, f: (s: Aton) => Aton): Aton =>
      (s) => {
        const memo = known.get(name) ?? new Map<Aton, Aton>();
        known.set(name, memo);
        const hit = memo.get(s);
        if (hit) return hit;
        const S = w.set(...within.filter((x) => f(s)(x) !== Z));
        memo.set(s, S);
        return S;
      };
    /** `⋃[COD[F.G]]`, every literal and `∋[x]` built first, so the world holds them all. */
    const image = (F: Aton) => {
      for (const s of arrows) F(s);
      for (const x of within) w.holding(x);
      const joined = w.join(w.COD(dot(F, G)));
      return (x: Aton) => joined(x) !== Z;
    };
    /** `DOM[a] ∪ COD[a]`: the `Subject` and the `Object`. */
    const ends = lit("ends", (s) => (x) => (DOM(s)(x) !== Z ? x : w.COD(s)(x)));
    /** `Vertex <G> := ⋃[COD[{ a -> DOM[a] ∪ COD[a] }.G]]`. */
    const vertex = image(ends);
    return { within, w, ends, vertex };
  }

  /** `Paths <G> := { p -> (p ∈ Tuple[|DOM[p]|] ∧ COD[p] ⊆ G ∧ ![p[|DOM[p]| − 1].….p[0] IS Z])[p] }`. */
  inPaths(p: readonly Aton[], G: Aton): boolean {
    const T = this.W.seq(...p);
    const entries = this.W.nums(this.W.length(T)).map((i) => T(i));
    return (
      entries.length === p.length &&
      subsetOf(this.W.cod(T), G, [...this.points, ...this.edges.map((e) => e.arrow)]) &&
      this.world.normal(composition(entries), this.points) !== Z
    );
  }

  /** `Cycle <G> := { p -> (p ∈ Path[G][DOM[p[0]]][DOM[p[0]]])[p] }`; its start `DOM[p[0]] ⊆ DOM[p[0]]` always holds. */
  isCycle(p: readonly Aton[], G: Aton): boolean {
    return this.inPaths(p, G) && subsetOf(this.COD(p[p.length - 1]), DOM(p[0]), [...this.points]);
  }

  /** `COD` over the points. */
  COD(A: Aton): Aton {
    return this.world.COD(A);
  }

  /** `Tree := { G -> (|Root[G]| IS 1 ∧ |G| IS |Vertex[G]| − 1 ∧ Cycle[G] IS Z)[G] }`. */
  isTree(g: readonly Edge[]): boolean {
    const arrows = g.map((e) => e.arrow);
    const ins = this.degrees(g).map(([, i]) => i);
    // `Cycle[Tree] IS Z`: a Tuple with an Arrow outside the Tree is no Path of it, and every Cycle
    // holds a Cycle that meets each point at most once.
    const tuples = Array.from({ length: this.points.length }, (_, k) => tuplesOf(arrows, k + 1)).flat();
    return (
      ins.filter((i) => i === 0).length === 1 &&
      count(setOf(...arrows), arrows) === ins.length - 1 &&
      tuples.every((p) => !this.isCycle(p, setOf(...arrows)))
    );
  }

  /** `Connected := { G -> ({ S -> … ⟹ |G ∩ { a -> … }| > 0 } == ⊤)[G] }`: every split `S` of the `Vertex` into two non-empty parts has an `Arrow` across. */
  isConnected(g: readonly Edge[]): boolean {
    const { within, vertex, ends } = this.readMesh(g.map((e) => e.arrow));
    const V = setOf(...within.filter(vertex));
    return this.parts.every(
      (S) =>
        !(subsetOf(S, V, within) && count(S, within) > 0 && count(diff(V, S), within) > 0) ||
        g.some(({ arrow }) => count(dot(ends(arrow), S), within) > 0 && !subsetOf(ends(arrow), S, within))
    );
  }

  /** `Functional := { G -> ({ v -> |Outgoing[G][v]| ≤ 1 } == ⊤)[G] }`. */
  isFunctional(g: readonly Edge[]): boolean {
    return this.degrees(g).every(([, , o]) => o <= 1);
  }

  /**
   * `[v, |Ingoing[G][v]|, |Outgoing[G][v]|]` for every `Vertex` `v`, from
   * `Ingoing <G,v> := G ∩ { a -> (v ∈ COD[a])[a] }` and `Outgoing <G,v> := G ∩ { a -> (v ∈ DOM[a])[a] }`.
   */
  degrees(g: readonly Edge[]): (readonly [Aton, number, number])[] {
    const arrows = g.map((e) => e.arrow);
    const { within, w, vertex } = this.readMesh(arrows);
    const G = setOf(...arrows);
    const size = (end: (a: Aton) => Aton, v: Aton) =>
      count(
        dot(G, (a) => elementOf(end(a))(v)(a)),
        within
      );
    return within.filter(vertex).map((v) => [v, size((a) => w.COD(a), v), size(DOM, v)] as const);
  }
}

/** Every choice of at most `most` of `xs`. */
const choose = <T>(xs: readonly T[], most: number): T[][] => {
  const chosen: T[][] = [[]];
  for (const x of xs) for (const s of chosen.filter((s) => s.length < most)) chosen.push([...s, x]);
  return chosen;
};
