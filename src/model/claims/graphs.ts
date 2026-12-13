import { type Aton, DOM, diff, dot, extEq, literal, setOf, subsetOf, ton, Z } from "../functions";
import { NumberWorld } from "../NumberWorld";
import { SetWorld } from "../SetWorld";
import { a, b, c, maps, points, subsets, world } from "./consts";
import type { Claim } from "./index";

// The Graph page on the three points: the 9 Strelkaw between them, and every Graph of them, 2⁹ = 512.
// Each formula runs as written; the classical notion it names is computed beside it from the edges.

/** Strelka: `Arr <s,J> { s | * -> J[s] | Z }`. */
const arr = (s: Aton, J: Aton): Aton => literal([s, () => J(s)], ["*", () => Z]);
type Edge = { readonly from: Aton; readonly to: Aton; readonly arrow: Aton };
const edges: Edge[] = points.flatMap((from) => points.map((to) => ({ from, to, arrow: arr(from, to) })));
const graphs = Array.from({ length: 2 ** edges.length }, (_, mask) => edges.filter((_, i) => (mask >> i) & 1));
const count = (A: Aton, within: readonly Aton[]) => within.filter((x) => A(x) !== Z).length;

/** The Sets the page's formulas read off a Mesh, each through a world of its own (see SetWorld). */
const readMesh = (arrows: readonly Aton[]) => {
  const within = [...points, ...arrows];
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
  /** `⋃[COD[{ a -> COD[a] }.G]]`: the `Objects`. */
  const objects = image(lit("objects", (s) => w.COD(s)));
  return { within, w, ends, vertex, objects };
};

/** The vertices of a Graph, and whether every vertex is reached from `root`, both from its edges. */
const verticesOf = (g: readonly Edge[]) => [...new Set(g.flatMap((e) => [e.from, e.to]))];
const reachedFrom = (g: readonly Edge[], root: Aton) => {
  const seen = new Set([root]);
  for (let grew = true; grew; ) {
    grew = false;
    for (const e of g) if (seen.has(e.from) && !seen.has(e.to)) grew = Boolean(seen.add(e.to));
  }
  return verticesOf(g).every((v) => seen.has(v));
};
/** Weakly connected: no split of the vertices that no edge crosses. */
const linked = (g: readonly Edge[]) => {
  const vs = verticesOf(g);
  return !vs.length || vs.every((v) => reachedFrom([...g, ...g.map((e) => ({ ...e, from: e.to, to: e.from }))], v));
};
const inDegree = (g: readonly Edge[], v: Aton) => g.filter((e) => e.to === v).length;
const classicalTree = (g: readonly Edge[]) => {
  const roots = verticesOf(g).filter((v) => !inDegree(g, v));
  return (
    roots.length === 1 && verticesOf(g).every((v) => v === roots[0] || inDegree(g, v) === 1) && reachedFrom(g, roots[0])
  );
};

/** Tree: `|Vertex[Tree] ∖ ⋃[COD[{ a -> COD[a] }.Tree]]| IS 1, ({a, b} ⊆ Tree ∧ COD[a] ⊆ COD[b]) ⟹ a IS b, Cycle[Tree] IS Z`. */
const isTree = (g: readonly Edge[]) => {
  const { within, w, vertex, objects } = readMesh(g.map((e) => e.arrow));
  const roots = within.filter((x) => vertex(x) && !objects(x));
  return (
    roots.length === 1 &&
    g.every(({ arrow: p }) => g.every(({ arrow: q }) => !subsetOf(w.COD(p), w.COD(q), within) || p === q)) &&
    // `Cycle[Tree] IS Z`: on three points every Cycle holds one of at most three Strelkaw.
    paths.every((p) => !isCycle(arrows(p), setOf(...arrows(g))))
  );
};

/** Connected: every split `S` of the `Vertex` into two non-empty parts has a `Strelka` across. */
const isConnected = (g: readonly Edge[]) => {
  const { within, vertex, ends } = readMesh(g.map((e) => e.arrow));
  const V = setOf(...within.filter(vertex));
  return subsets.every(
    ([S]) =>
      !(subsetOf(S, V, within) && count(S, within) > 0 && count(diff(V, S), within) > 0) ||
      g.some(({ arrow }) => count(dot(ends(arrow), S), within) > 0 && !subsetOf(ends(arrow), S, within))
  );
};

/** Functional: `({a, b} ⊆ Functional ∧ DOM[a] ⊆ DOM[b]) ⟹ a IS b`. */
const isFunctional = (g: readonly Edge[]) =>
  g.every(({ arrow: p }) => g.every(({ arrow: q }) => !subsetOf(DOM(p), DOM(q), points) || p === q));

// Paths: every Tuple of up to three of the Strelkaw, read through `NumberWorld`.
const W = new NumberWorld(8);
const tuplesOf = (len: number): Edge[][] =>
  len ? tuplesOf(len - 1).flatMap((t) => edges.map((e) => [...t, e])) : [[]];
const paths = [1, 2, 3].flatMap(tuplesOf);
const composition = (p: readonly Aton[]) => p.reduce((acc, s) => dot(s, acc));
const chains = (p: readonly Edge[]) => p.every((e, i) => i === 0 || p[i - 1].to === e.from);
/** `Paths <G> := { p -> (p ∈ Tuple[|DOM[p]|] ∧ COD[p] ⊆ G ∧ ![p[|DOM[p]| − 1].….p[0] IS Z])[p] }`. */
const inPaths = (p: readonly Aton[], G: Aton) => {
  const T = W.seq(...p);
  const entries = W.nums(W.length(T)).map((i) => T(i));
  return (
    entries.length === p.length &&
    subsetOf(W.cod(T), G, [...points, ...edges.map((e) => e.arrow)]) &&
    world.normal(composition(entries), points) !== Z
  );
};
/** `Cycle <G> :: Cycle ∈ Paths[G], COD[Cycle[|DOM[Cycle]| − 1]] == DOM[Cycle[0]]`. */
const isCycle = (p: readonly Aton[], G: Aton) => inPaths(p, G) && extEq(world.COD(p[p.length - 1]), DOM(p[0]), points);
const full = setOf(...edges.map((e) => e.arrow));
const arrows = (p: readonly Edge[]) => p.map((e) => e.arrow);

export const GRAPHS_CLAIMS: readonly Claim[] = [
  {
    term: "Strelka",
    says: "`Arr[s][J]` answers its `Subject` `s` with `J[s]` and every other `Aton` with `Z`: at most one `valent` response",
    holds: () =>
      points.every((s) =>
        [...points, ...maps.map(([f]) => f)].every((J) => {
          const A = arr(s, J);
          return A(s) === J(s) && points.every((x) => x === s || A(x) === Z) && count(A, points) <= 1;
        })
      ),
  },
  {
    term: "Mesh",
    says: "a `Set` of `Strelkaw` passes the `Mesh` law; one holding a point or a map with two `Args` does not",
    holds: () => {
      const within = [...points, ...edges.map((e) => e.arrow)];
      const mesh = (members: readonly Aton[]) => members.every((g) => count(DOM(g), within) <= 1);
      const wide = maps.filter(([, graph]) => graph.length === 2).map(([f]) => f);
      return (
        graphs.every((g) => mesh(arrows(g))) &&
        wide.every((f) => !mesh([edges[0].arrow, f])) &&
        !mesh([edges[0].arrow, a])
      );
    },
  },
  {
    term: "Vertex",
    says: "`Vertex[G]` holds exactly the `Subjects` and `Objects` of the `Strelkaw` of `G`",
    holds: () =>
      graphs.every((g) => {
        const { within, vertex } = readMesh(arrows(g));
        const vs = verticesOf(g);
        return within.every((x) => vertex(x) === vs.includes(x));
      }),
  },
  {
    term: "Graph",
    says: "a `Mesh` over points is a `Graph`; one whose `Strelka` takes another of its `Strelkaw` as `Subject` is not",
    holds: () => {
      const graph = (members: readonly Aton[]) => {
        const { within, vertex } = readMesh(members);
        return within.every((v) => !vertex(v) || !members.includes(v));
      };
      const s1 = arr(a, b);
      return graphs.every((g) => graph(arrows(g))) && !graph([s1, arr(s1, c)]);
    },
  },
  {
    term: "Path",
    says: "a `Tuple` of `Strelkaw` is in `Paths[G]` exactly when they are in `G` and each starts where the one before ends; `Path[G][A][B]` starts in `A` and ends in `B`",
    holds: () => {
      const line = setOf(edges[1].arrow, edges[5].arrow);
      const inLine = (p: readonly Edge[]) => p.every((e) => e === edges[1] || e === edges[5]);
      return (
        paths.every(
          (p) => inPaths(arrows(p), full) === chains(p) && inPaths(arrows(p), line) === (chains(p) && inLine(p))
        ) &&
        paths
          .filter((p) => p.length < 3 && chains(p))
          .every((p) =>
            subsets.every(([A, am]) =>
              subsets.every(
                ([B, bm]) =>
                  (subsetOf(DOM(p[0].arrow), A, points) && subsetOf(world.COD(p[p.length - 1].arrow), B, points)) ===
                  (am.includes(p[0].from) && bm.includes(p[p.length - 1].to))
              )
            )
          )
      );
    },
  },
  {
    term: "Cycle",
    says: "a `Path` is a `Cycle` exactly when it ends where it starts, and then its `Composition` is `Endogenous`; `(@[a],)` is a `Cycle`",
    holds: () =>
      paths.every((p) => {
        const cycle = isCycle(arrows(p), full);
        const C = composition(arrows(p));
        return (
          cycle === (chains(p) && p[p.length - 1].to === p[0].from) && (!cycle || extEq(DOM(C), world.COD(C), points))
        );
      }) && isCycle([ton(a)], setOf(ton(a))),
  },
  {
    term: "Tree",
    says: "a `Graph` is a `Tree` exactly when it has one `Root` and every other `Vertex` is reached from it by one `Strelka` in",
    holds: () => graphs.every((g) => isTree(g) === classicalTree(g)),
  },
  {
    term: "Connected Graph",
    says: "a `Graph` is `Connected` exactly when no split of its `Vertex` leaves the parts unjoined",
    holds: () => graphs.every((g) => isConnected(g) === linked(g)),
  },
  {
    term: "Functional Graph",
    says: "a `Graph` is `Functional` exactly when no `Vertex` is a `Fan-Out`, and then it is the map that sends each `Subject` to its `Object`",
    holds: () =>
      graphs.every((g) => isFunctional(g) === points.every((v) => g.filter((e) => e.from === v).length <= 1)) &&
      maps.every(([f, graph]) => {
        const g = edges.filter((e) => graph.some(([x, y]) => e.from === x && e.to === y));
        return isFunctional(g) && points.every((x) => f(x) === (g.find((e) => e.from === x)?.arrow(x) ?? Z));
      }),
  },
];
