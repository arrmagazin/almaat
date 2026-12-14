import { type Aton, arr, composition, count, DOM, extEq, setOf, subsetOf, ton, tuplesOf, Z } from "../functions";
import { type Edge, GraphWorld } from "../GraphWorld";
import { a, b, c, maps, points, subsets, world } from "./consts";
import type { Claim } from "./index";

// The Graph page on three points, every Graph of their 9 Arrows (2⁹ = 512), and on four points,
// every Graph of at most 4 of their 16: enough for two apart 2-Cycles, or a Root edge beside a
// 2-Cycle, which three points cannot hold. Each formula runs in GraphWorld; the classical notion
// it names is computed beside it from the edges.

const d: Aton = () => d;
const three = new GraphWorld(points, 9);
const four = new GraphWorld([...points, d], 4);
const { edges, graphs } = three;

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
const noFanOut = (g: readonly Edge[]) => verticesOf(g).every((v) => g.filter((e) => e.from === v).length <= 1);

// The Vertex types: the counts `degrees` reads off the formulas, beside the edges' own, once per Graph.
let degreeRows: (readonly [number, number, number, number])[] | undefined;
const rows = () =>
  (degreeRows ??= [three, four].flatMap((G) =>
    G.graphs.flatMap((g) =>
      G.degrees(g).map(([v, i, o]) => [i, o, inDegree(g, v), g.filter((e) => e.from === v).length] as const)
    )
  ));
const vertexType = (term: string, says: string, test: (i: number, o: number) => boolean): Claim => ({
  term,
  says,
  holds: () => rows().every(([i, o, ci, co]) => test(i, o) === test(ci, co)),
});

// Paths: every Tuple of up to three of the Arrows of the three points.
const paths = [1, 2, 3].flatMap((len) => tuplesOf(edges, len));
const chains = (p: readonly Edge[]) => p.every((e, i) => i === 0 || p[i - 1].to === e.from);
const full = setOf(...edges.map((e) => e.arrow));
const arrows = (p: readonly Edge[]) => p.map((e) => e.arrow);
const bothWorlds = (check: (G: GraphWorld, g: readonly Edge[]) => boolean) =>
  [three, four].every((G) => G.graphs.every((g) => check(G, g)));

export const GRAPHS_CLAIMS: readonly Claim[] = [
  {
    term: "Arrow",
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
    says: "a `Set` of `Arrows` passes the `Mesh` law; one holding a point or a map with two `Args` does not",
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
    says: "`Vertex[G]` holds exactly the `Subjects` and `Objects` of the `Arrows` of `G`",
    holds: () =>
      graphs.every((g) => {
        const { within, vertex } = three.readMesh(arrows(g));
        const vs = verticesOf(g);
        return within.every((x) => vertex(x) === vs.includes(x));
      }),
  },
  {
    term: "Graph",
    says: "a `Mesh` over points is a `Graph`; one whose `Arrow` takes another of its `Arrows` as `Subject` is not",
    holds: () => {
      const graph = (members: readonly Aton[]) => {
        const { within, vertex } = three.readMesh(members);
        return within.every((v) => !vertex(v) || !members.includes(v));
      };
      const s1 = arr(a, b);
      return graphs.every((g) => graph(arrows(g))) && !graph([s1, arr(s1, c)]);
    },
  },
  {
    term: "Path",
    says: "a `Tuple` of `Arrows` is in `Paths[G]` exactly when they are in `G` and each starts where the one before ends; `Path[G][A][B]` starts in `A` and ends in `B`",
    holds: () => {
      const line = setOf(edges[1].arrow, edges[5].arrow);
      const inLine = (p: readonly Edge[]) => p.every((e) => e === edges[1] || e === edges[5]);
      return (
        paths.every(
          (p) =>
            three.inPaths(arrows(p), full) === chains(p) && three.inPaths(arrows(p), line) === (chains(p) && inLine(p))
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
        const cycle = three.isCycle(arrows(p), full);
        const C = composition(arrows(p));
        return (
          cycle === (chains(p) && p[p.length - 1].to === p[0].from) && (!cycle || extEq(DOM(C), world.COD(C), points))
        );
      }) && three.isCycle([ton(a)], setOf(ton(a))),
  },
  {
    term: "Ingoing",
    says: "`Ingoing[G][v]` holds the `Arrows` that end at `v`: its size is the in-degree",
    holds: () => rows().every(([i, , ci]) => i === ci),
  },
  {
    term: "Outgoing",
    says: "`Outgoing[G][v]` holds the `Arrows` that start at `v`: its size is the out-degree",
    holds: () => rows().every(([, o, , co]) => o === co),
  },
  vertexType("Root", "a `Root` is a `Vertex` of in-degree 0", (i) => i === 0),
  vertexType("Leaf", "a `Leaf` is a `Vertex` of out-degree 0", (_, o) => o === 0),
  vertexType("Relay", "a `Relay` is a `Vertex` of in- and out-degree 1", (i, o) => i === 1 && o === 1),
  vertexType("Fan-Out", "a `Fan-Out` is a `Vertex` of in-degree 1 and out-degree above 1", (i, o) => i === 1 && o > 1),
  vertexType("Fan-In", "a `Fan-In` is a `Vertex` of in-degree above 1 and out-degree 1", (i, o) => i > 1 && o === 1),
  {
    term: "Tree",
    says: "a `Graph` is a `Tree` exactly when it has one `Root` and every other `Vertex` is reached from it by one `Arrow` in",
    holds: () => bothWorlds((G, g) => G.isTree(g) === classicalTree(g)),
  },
  {
    term: "Connected Graph",
    says: "a `Graph` is `Connected` exactly when no split of its `Vertex` leaves the parts unjoined",
    holds: () => bothWorlds((G, g) => G.isConnected(g) === linked(g)),
  },
  {
    term: "Functional Graph",
    says: "a `Graph` is `Functional` exactly when no `Vertex` is a `Fan-Out`, and then it is the map that sends each `Subject` to its `Object`",
    holds: () =>
      bothWorlds((G, g) => G.isFunctional(g) === noFanOut(g)) &&
      maps.every(([f, graph]) => {
        const g = edges.filter((e) => graph.some(([x, y]) => e.from === x && e.to === y));
        return three.isFunctional(g) && points.every((x) => f(x) === (g.find((e) => e.from === x)?.arrow(x) ?? Z));
      }),
  },
];
