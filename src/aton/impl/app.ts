import type { Term } from "../types";

/** `F[a][b]`: one Arg at a time. */
export const app = (fn: Term, ...args: Term[]): Term => args.reduce((f, arg) => ({ t: "app", fn: f, arg }), fn);
