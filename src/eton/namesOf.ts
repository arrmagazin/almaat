import type { Term } from "./types";

/** The named Etons a term calls, and its free names: every `ref` of it. */
export function namesOf(t: Term, names = new Set<string>()): Set<string> {
  if (t.t === "ref") names.add(t.name);
  else if (t.t === "app") namesOf(t.arg, namesOf(t.fn, names));
  else if (t.t === "tuple" || t.t === "set") for (const item of t.items) namesOf(item, names);
  else if (t.t === "lit")
    for (const { pat, body } of t.clauses) namesOf(body, pat.p === "is" ? namesOf(pat.term, names) : names);
  return names;
}
