import { type Aton, curry, DOM, dot, extEq, IS, PLUS, tuple, U, Z } from "../functions";
import { fitted, graphOf, hasInverse, mapPairs, maps, points, world } from "./consts";
import type { Claim } from "./index";

export const COMPOSITION_CLAIMS: readonly Claim[] = [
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
    says: "`PartialApp <A,x> { y -> A[(x, y)] }` equals `curry[A][x]`: for a map's graph it is `IS[f[x]]`",
    holds: () =>
      maps.every(([f]) =>
        points.every((x) => {
          const partial = (y: Aton) => graphOf(f)(tuple(x, y));
          return extEq(partial, IS(f(x)), points) && extEq(partial, curry(graphOf(f))(x), points);
        })
      ),
  },
];
