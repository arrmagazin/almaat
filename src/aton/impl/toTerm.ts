import { Parser } from "../Parser";
import type { Expr, Frame, Pat, Pattern, Term } from "../types";
import { app } from "./app";

/** Resolves the names of an expression: bound ones become `var`, the rest `ref`. `{i < N}` becomes `{ i -> (i < N)[i] }`. */
export function toTerm(e: Expr, globals: Set<string>, scope: Frame[] = []): Term {
  const go = (x: Expr) => toTerm(x, globals, scope);
  switch (e.kind) {
    case "name":
      return lookup(scope, e.name) ?? { t: "ref", name: e.name };
    case "star": {
      const star = lookup(scope, "*");
      if (!star) throw new Error("`*` outside a literal");
      return star;
    }
    case "apply":
      return app(go(e.fn), go(e.arg));
    case "tuple":
      return { t: "tuple", items: e.items.map(go) };
    case "set": {
      const [cond] = e.items;
      const name =
        cond?.kind === "infix" && Parser.RELATIONS.has(cond.op) && cond.left.kind === "name" && cond.left.name;
      if (e.items.length === 1 && name && !lookup(scope, name) && !globals.has(name)) {
        const pick: Expr = { kind: "apply", fn: cond, arg: { kind: "name", name } };
        return go({ kind: "match", match: { patterns: [{ kind: "name", name }], responses: [pick] } });
      }
      return { t: "set", items: e.items.map(go) };
    }
    case "size":
      return app({ t: "ref", name: "Cardinality" }, go(e.of));
    case "bind": {
      const body = toTerm(e.body, globals, [...scope, new Map([[e.name, undefined]])]);
      const lit: Term = { t: "lit", clauses: [{ pat: { p: "any" }, body }] };
      const op: Term = { t: "ref", name: e.op };
      return e.over ? app(op, go(e.over), lit) : app(op, lit);
    }
    case "infix":
      return Parser.ARG_LEFT.has(e.op)
        ? app({ t: "ref", name: e.op }, go(e.right), go(e.left))
        : app({ t: "ref", name: e.op }, go(e.left), go(e.right));
    case "prefix":
      return app({ t: "ref", name: "." }, { t: "ref", name: e.op }, go(e.operand));
    case "match":
      return {
        t: "lit",
        clauses: e.match.patterns.map((pattern, k) => {
          const frame: Frame = new Map([["*", undefined]]);
          const pat = toPat(pattern, frame, globals, scope);
          return { pat, body: toTerm(e.match.responses[k], globals, [...scope, frame]) };
        }),
      };
  }
}

/** A name pattern binds when the name is not bound yet and names no Aton; otherwise it matches that Aton. */
function toPat(pattern: Pattern, frame: Frame, globals: Set<string>, scope: Frame[]): Pat {
  switch (pattern.kind) {
    case "star":
      return { p: "any" };
    case "name":
      if (lookup(scope, pattern.name) || globals.has(pattern.name))
        return { p: "is", term: toTerm({ kind: "name", name: pattern.name }, globals, scope) };
      frame.set(pattern.name, undefined);
      return { p: "any" };
    case "tuple":
      for (const [i, name] of pattern.names.entries()) frame.set(name, i);
      return { p: "parts", n: pattern.names.length };
    case "expr":
      return { p: "is", term: toTerm(pattern.expr, globals, scope) };
  }
}

function lookup(scope: Frame[], name: string): Term | undefined {
  for (let up = 0; up < scope.length; up++) {
    const frame = scope[scope.length - 1 - up];
    if (frame.has(name)) return { t: "var", up, part: frame.get(name) };
  }
  return undefined;
}
