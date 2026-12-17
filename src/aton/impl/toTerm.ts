import { Parser } from "../Parser";
import type { Expr, Frame, Pat, Pattern, Term } from "../types";
import { app } from "./app";

/** Resolves the names of an expression: bound ones become `var`, the rest `ref`. `{i < N}` becomes `{ i ➔ (i < N)[i] }`, `A: T` becomes `A ∈ T`. */
export function toTerm(e: Expr, globals: Set<string>, scope: Frame[] = []): Term {
  const go = (x: Expr) => toTerm(x, globals, scope);
  switch (e.kind) {
    case "name":
      return lookup(scope, e.name) ?? { t: "ref", name: e.name };
    case "star":
      throw new Error("`*` in a response: name the Arg with a pattern, `{ x ➔ … }`");
    case "apply":
      return app(go(e.fn), go(e.arg));
    case "tuple":
      return { t: "tuple", items: e.items.map(go) };
    case "set": {
      const [cond] = e.items;
      const name =
        cond?.kind === "infix" && Parser.RELATIONS.has(cond.op) && cond.left.kind === "name" && cond.left.name;
      if (e.items.length === 1 && name && !lookup(scope, name)) {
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
    case "infix": {
      if (e.op === ":") return go({ ...e, op: "∈" });
      const op = go({ kind: "name", name: Parser.NAMED.get(e.op) ?? e.op });
      return Parser.ARG_LEFT.has(e.op) ? app(op, go(e.right), go(e.left)) : app(op, go(e.left), go(e.right));
    }
    case "prefix":
      return app({ t: "ref", name: "." }, { t: "ref", name: e.op }, go(e.operand));
    case "match": {
      const clauses = e.match.patterns.map((pattern, k) => {
        const frame: Frame = new Map();
        const pat = toPat(pattern, frame, globals, scope, e.match.patterns.length);
        return { pat, body: toTerm(e.match.responses[k], globals, [...scope, frame]) };
      });
      if (clauses[clauses.length - 1].pat.p !== "any")
        throw new Error("a Match ends with `*` or a new name, so every Arg gets a response");
      return { t: "lit", clauses };
    }
  }
}

/** A name pattern binds the Arg, unless it is an arg (it matches that Arg) or a defined name in a Match of several patterns (it matches that Aton). */
function toPat(pattern: Pattern, frame: Frame, globals: Set<string>, scope: Frame[], arms: number): Pat {
  switch (pattern.kind) {
    case "star":
      return { p: "any" };
    case "name": {
      const bound = lookup(scope, pattern.name);
      if (bound) return { p: "is", term: bound };
      if (arms > 1 && globals.has(pattern.name)) return { p: "is", term: { t: "ref", name: pattern.name } };
      frame.set(pattern.name, undefined);
      return { p: "any" };
    }
    case "tuple":
      for (const [i, name] of pattern.names.entries()) frame.set(name, i);
      return { p: "parts", n: pattern.names.length };
    case "ton":
      frame.set(pattern.name, undefined);
      return { p: "ton" };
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
