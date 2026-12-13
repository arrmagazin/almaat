import { PLUS, U, Z } from "../functions";
import { points, S } from "./consts";
import type { Claim } from "./index";

export const NUMERALS_CLAIMS: readonly Claim[] = [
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
];
