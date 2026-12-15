import type { Frame, NamedDef, Term } from "../types";
import { app } from "./app";
import { toTerm } from "./toTerm";

/** `<a, b> body` is `{ a -> { b -> body } }`; `"N" :: <p> law` is `"N" := <p> ::[{ N -> law }]` (00-aton.md, Law). */
export function defTerm(def: NamedDef, globals: Set<string>): Term {
  const args = def.kind === "define" ? def.formula.args : def.args;
  const scope: Frame[] = args.map((a) => new Map([[a, undefined]]));
  let body: Term;
  if (def.kind === "define") body = toTerm(def.formula.body, globals, scope);
  else {
    const frame: Frame = new Map([
      ["*", undefined],
      [def.name, undefined],
    ]);
    body = app({ t: "ref", name: "::" }, lit1(toTerm(def.law, globals, [...scope, frame])));
  }
  return args.reduceRight((b) => lit1(b), body);
}

function lit1(body: Term): Term {
  return { t: "lit", clauses: [{ pat: { p: "any" }, body }] };
}
