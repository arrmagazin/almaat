import type { Pat, Term } from "../types";

/** The canonical text: equal exactly for α-equivalent terms. */
export function key(t: Term): string {
  switch (t.t) {
    case "ref":
      return t.name;
    case "var":
      return `^${t.up}${t.part === undefined ? "" : `.${t.part}`}`;
    case "app":
      return `${key(t.fn)}[${key(t.arg)}]`;
    case "tuple":
      return `(${t.items.map(key).join(", ")})`;
    case "set":
      return `{${t.items.map(key).join(", ")}}`;
    case "lit":
      return `{${t.clauses.map((c) => patKey(c.pat)).join(" | ")} -> ${t.clauses.map((c) => key(c.body)).join(" | ")}}`;
  }
}

function patKey(p: Pat): string {
  return p.p === "any" ? "_" : p.p === "parts" ? `(${p.n})` : p.p === "ton" ? "@" : key(p.term);
}
