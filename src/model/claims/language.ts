import { type Aton, arr, composition, count, DOM, literal, setOf, subsetOf, truth, tuplesOf, Z } from "../functions";
import { NumberWorld } from "../NumberWorld";
import { SetWorld } from "../SetWorld";
import type { Claim } from "./index";

// The Language page on the Letters `x = (0,)` and `y = (1,)`: Words are their Tuples up to length 4,
// `""` is `Z`. Each formula runs as written; the classical notion beside it is string rewriting.

const W = new NumberWorld(8);
const n = (k: number) => W.num(k);
const BITS = setOf(n(0), n(1));
const L = 4;

/** Letter: `Letter <N> := { c -> (c ∈ Tuple[N] ∧ COD[c] ⊆ {0, 1})[c] }`. */
const letter =
  (N: number): Aton =>
  (c) =>
    truth(W.isTuple(c, N) && subsetOf(W.cod(c), BITS, W.nums()))(c);
const candidates = [1, 2, 3].flatMap((k) => tuplesOf([0, 1, 2], k)).map((t) => W.seq(...t.map(n)));
const X = W.seq(n(0));
const Y = W.seq(n(1));
const ALPHABET = setOf(X, Y);

// Words as strings over "xy" and as Tuples of Letters, one Aton each.
const strings = Array.from({ length: L + 1 }, (_, k) => tuplesOf(["x", "y"], k).map((t) => t.join(""))).flat();
const wordOf = (s: string) => W.seq(...[...s].map((ch) => (ch === "x" ? X : Y)));
const words = strings.map(wordOf);
const nameOf = new Map(words.map((w, i) => [w, strings[i]]));
const ww = new SetWorld(words);
/** Word: `Word <Alphabet> := Space[Alphabet]`, the Space formula with Letters for Axes. */
const isWordOf = (S: Aton, K: Aton, within: readonly Aton[]) =>
  W.isTuple(S, W.length(S)) && subsetOf(W.cod(S), K, [...within]);
/** Rule: `Rule <Dictionary> := { r -> (|DOM[r]| IS 1 ∧ DOM[r] ∪ COD[r] ⊆ Dictionary)[r] }`. */
const isRule = (r: Aton, D: Aton) =>
  count(DOM(r), words) === 1 && subsetOf(DOM(r), D, words) && subsetOf(ww.COD(r), D, words);

type Rules = readonly (readonly [string, string])[];
const fits = (s: string) => s.length <= L;
/** The Words `G` rewrites `s` into, one Rule applied once, inside `s`. */
const steps = (G: Rules, s: string) =>
  G.flatMap(([a, b]) =>
    [...s].flatMap((_, i) => (s.startsWith(a, i) ? [s.slice(0, i) + b + s.slice(i + a.length)] : []))
  ).filter(fits);
/** The Words reached from `s` in 1 to `k` steps. */
const reach = (G: Rules, s: string, k: number) => {
  let frontier = [s];
  const seen = new Set<string>();
  for (let i = 0; i < k; i++) {
    frontier = [...new Set(frontier.flatMap((t) => steps(G, t)))];
    for (const t of frontier) seen.add(t);
  }
  return seen;
};

/** A `Strelka` from the Word `s` to the Word `o`: `Arr[s][{ * -> o }]`, since `Arr <s,J>` answers `J[s]`. */
const strelka = (s: Aton, o: Aton) => arr(s, () => o);
/** `Wrap[u][v] { Z | x -> Z | u ⧺ x ⧺ v }`, each Word read back as its Tuple, once per `(u, x, v)`. */
const wrapped = new Map<string, Aton>();
const wrap =
  (u: Aton, v: Aton): Aton =>
  (x) => {
    if (x === Z) return Z;
    const key = `${nameOf.get(u)}|${nameOf.get(x)}|${nameOf.get(v)}`;
    const hit = wrapped.get(key);
    if (hit) return hit;
    const w = W.entries(W.concat(W.concat(u, x), v));
    wrapped.set(key, w);
    return w;
  };
/** `Wrap[u][v]⁻¹`: its Inverse over the Words. */
const unwrap =
  (u: Aton, v: Aton): Aton =>
  (x) =>
    words.find((m) => m !== Z && wrap(u, v)(m) === x) ?? Z;
/** Rewriting: `COD[{ (r, (u, v)) -> Wrap[u][v].r.Wrap[u][v]⁻¹ }.(G × (W × W))]`, as its Strelkaw's (Subject, Object). */
const rewritings = new Map<Rules, Set<string>>();
const rewriting = (G: Rules) => rewritings.get(G) ?? rewritings.set(G, rewritingOf(G)).get(G) ?? new Set<string>();
const rewritingOf = (G: Rules) => {
  const pairs = new Set<string>();
  for (const [a, b] of G) {
    const r = strelka(wordOf(a), wordOf(b));
    for (const u of strings)
      for (const v of strings) {
        if (u.length + v.length + Math.max(a.length, b.length) > L) continue;
        const [U1, V1] = [wordOf(u), wordOf(v)];
        const s: Aton = (x) => wrap(U1, V1)(r(unwrap(U1, V1)(x)));
        for (const x of words) if (s(x) !== Z) pairs.add(`${nameOf.get(x)}>${nameOf.get(s(x)) ?? "?"}`);
      }
  }
  return pairs;
};
const strelkaw = (pairs: Set<string>) =>
  [...pairs].map((p) => p.split(">")).map(([s, o]) => strelka(wordOf(s), wordOf(o)));
/** Conclusion: the Compositions of the Paths of the Rewriting, up to `k` steps, as (start, end). */
const concluded = new Map<string, Set<string>>();
const conclusions = (G: Rules, k: number) => {
  const key = `${JSON.stringify(G)}|${k}`;
  const hit = concluded.get(key);
  if (hit) return hit;
  const ends = conclusionsOf(G, k);
  concluded.set(key, ends);
  return ends;
};
const conclusionsOf = (G: Rules, k: number) => {
  const all = strelkaw(rewriting(G));
  const subject = (s: Aton) => words.find((x) => s(x) !== Z) ?? Z;
  const ends = new Set<string>();
  const walk = (path: Aton[]) => {
    const C = composition(path);
    const start = subject(path[0]);
    if (C(start) === Z) return;
    ends.add(`${nameOf.get(start)}>${nameOf.get(C(start))}`);
    if (path.length < k) for (const s of all) walk([...path, s]);
  };
  for (const s of all) walk([s]);
  return ends;
};
/** Terminal: `{ r -> r ∈ Rewriting[Grammar] ⟹ Terminal ∉ DOM[r] }`. */
const isTerminal = (rw: Set<string>, w: string) => strelkaw(rw).every((r) => DOM(r)(wordOf(w)) === Z);
/** Axiom: `{ r -> r ∈ Rewriting[Grammar] ⟹ Axiom ∉ COD[r] }`. */
const isAxiom = (rw: Set<string>, w: string) => strelkaw(rw).every((r) => ww.COD(r)(wordOf(w)) === Z);

const GRAMMARS: Rules[] = [
  [["x", "xy"]],
  [
    ["xy", "y"],
    ["y", "x"],
  ],
  [
    ["y", "xy"],
    ["y", "x"],
  ],
  [["xx", "x"]],
  [
    ["x", "yy"],
    ["yx", "xy"],
  ],
];
/** The Words whose every rewrite by `G` still fits in `L` Letters. */
const inRange = (G: Rules) =>
  strings.filter((s) => s.length <= L - Math.max(0, ...G.map(([a, b]) => b.length - a.length)));
const sameSet = (p: Set<string>, q: Set<string>) => p.size === q.size && [...p].every((s) => q.has(s));
const classicalSteps = (G: Rules) => new Set(strings.flatMap((s) => steps(G, s).map((t) => `${s}>${t}`)));

// The classes of Grammars over the Rules between Words of up to two Letters, at most two Rules each.
const short = strings.filter((s) => s.length && s.length <= 2);
const pool = short.flatMap((a) => short.filter((b) => b !== a).map((b) => [a, b] as const));
const grammars: Rules[] = [
  [],
  ...pool.map((r) => [r]),
  ...pool.flatMap((r, i) => pool.slice(i + 1).map((q) => [r, q])),
];
/** `(r ∈ G ∧ T ∈ DOM[r]) ⟹ check`, over each Rule `r` of `G` and its Subject `T`. */
const everyRule = (G: Rules, check: (T: Aton, O: Aton) => boolean) =>
  G.every(([a, b]) => check(wordOf(a), strelka(wordOf(a), wordOf(b))(wordOf(a))));
const contextSensitive = (G: Rules) => everyRule(G, (T, O) => W.length(T) <= W.length(O));
const contextFree = (G: Rules) => everyRule(G, (T) => W.length(T) === 1);
const regular = (G: Rules) => {
  const rw = rewriting(G);
  const terminal = (letter: Aton) => isTerminal(rw, nameOf.get(W.seq(letter)) ?? "?");
  return (
    contextFree(G) &&
    everyRule(G, (_, O) => terminal(O(n(0))) && (W.length(O) === 1 || (W.length(O) === 2 && !terminal(O(n(1))))))
  );
};

export const LANGUAGE_CLAIMS: readonly Claim[] = [
  {
    term: "Letter",
    says: "`Letter[N]` holds exactly the `Tuples` of `N` entries, each `0` or `1`",
    holds: () =>
      [1, 2, 3].every((N) =>
        candidates.every(
          (c) => (letter(N)(c) !== Z) === (W.length(c) === N && [0, 1, 2].every((i) => ![n(2)].includes(c(n(i)))))
        )
      ),
  },
  {
    term: "Alphabet",
    says: "`Alphabet[N]` holds `2ᴺ` `Letters`, all of length `N`",
    holds: () =>
      [1, 2, 3].every((N) => {
        const alphabet = candidates.filter((c) => letter(N)(c) !== Z);
        return alphabet.length === 2 ** N && alphabet.every((c) => W.length(c) === N);
      }),
  },
  {
    term: "Word",
    says: "`Word[Alphabet]` holds exactly the `Tuples` of its `Letters`",
    holds: () => {
      const other = W.seq(n(2));
      return [1, 2, 3].every((k) =>
        tuplesOf([X, Y, other], k).every(
          (t) => isWordOf(W.seq(...t), ALPHABET, candidates) === t.every((l) => l !== other)
        )
      );
    },
  },
  {
    term: "Dictionary",
    says: "a `Set` of `Words` is a `Dictionary`; one holding a `Tuple` of no `Letters` is not",
    holds: () => {
      const dictionary = (members: readonly Aton[]) => members.every((w) => isWordOf(w, ALPHABET, candidates));
      return dictionary(words.filter((w) => w !== Z)) && !dictionary([wordOf("xy"), W.seq(W.seq(n(2)))]);
    },
  },
  {
    term: "Text<Dictionary> / Plan",
    says: "`Text[Dictionary]` holds exactly the `Tuples` of its `Words`",
    holds: () => {
      const D = [wordOf("x"), wordOf("xy")];
      const pool2 = [...D, wordOf("y")];
      return [1, 2].every((k) =>
        tuplesOf(pool2, k).every((t) => isWordOf(W.seq(...t), setOf(...D), words) === t.every((w) => D.includes(w)))
      );
    },
  },
  {
    term: "Rule",
    says: "`Rule[D]` holds a `Strelka` exactly when its `Subject` and `Object` are in `D`; a map with two `Args` is no `Rule`",
    holds: () => {
      const inD = words.filter((w) => w !== Z && (nameOf.get(w) ?? "").length <= 2);
      const D = setOf(...inD);
      const pool3 = words.filter((w) => w !== Z && (nameOf.get(w) ?? "").length <= 3);
      const wide = literal([wordOf("x"), () => wordOf("y")], [wordOf("y"), () => wordOf("y")]);
      return (
        pool3.every((u) => pool3.every((v) => isRule(strelka(u, v), D) === (inD.includes(u) && inD.includes(v)))) &&
        !isRule(wide, D)
      );
    },
  },
  {
    term: "Grammar",
    says: "a `Set` of `Rules` on `D` is a `Grammar`; one holding a map with two `Args` is not",
    holds: () => {
      const D = setOf(...words.filter((w) => w !== Z));
      const grammar = (members: readonly Aton[]) => members.every((r) => isRule(r, D));
      const wide = literal([wordOf("x"), () => wordOf("y")], [wordOf("y"), () => wordOf("y")]);
      return GRAMMARS.every((G) => grammar(G.map(([a, b]) => strelka(wordOf(a), wordOf(b))))) && !grammar([wide]);
    },
  },
  {
    term: "Rewriting",
    says: "`Rewriting[G]` holds `s → t` exactly when `t` is `s` with one `Subject` of a `Rule` replaced by its `Object`",
    holds: () => GRAMMARS.every((G) => sameSet(rewriting(G), classicalSteps(G))),
  },
  {
    term: "Conclusion",
    says: "the `Conclusions` of `G` take `s` to `t` exactly when `t` derives from `s` in one or more steps",
    holds: () =>
      GRAMMARS.every((G) =>
        sameSet(conclusions(G, 3), new Set(strings.flatMap((s) => [...reach(G, s, 3)].map((t) => `${s}>${t}`))))
      ),
  },
  {
    term: "Expression",
    says: "`Expression[w][c]` is the end of `c` when `c` starts at `w`, and `Z` otherwise",
    holds: () =>
      GRAMMARS.every((G) =>
        [...conclusions(G, 2)].every((p) => {
          const [s, t] = p.split(">");
          const c = strelka(wordOf(s), wordOf(t));
          return strings.every((w) => c(wordOf(w)) === (w === s ? wordOf(t) : Z));
        })
      ),
  },
  {
    term: "Theory",
    says: "`Theory[w][G]` holds exactly the `Words` that derive from `w`",
    holds: () =>
      GRAMMARS.every((G) => {
        const cs = [...conclusions(G, 3)].map((p) => p.split(">"));
        return strings.every((w) => sameSet(new Set(cs.filter(([s]) => s === w).map(([, t]) => t)), reach(G, w, 3)));
      }),
  },
  {
    term: "Axiom",
    says: "a `Word` is an `Axiom` of `G` exactly when no step of `G` yields it",
    holds: () =>
      GRAMMARS.every((G) => {
        const rw = rewriting(G);
        return strings.every((w) => isAxiom(rw, w) === !strings.some((s) => steps(G, s).includes(w)));
      }),
  },
  {
    term: "Terminal",
    says: "a `Word` is `Terminal` for `G` exactly when no `Rule` of `G` applies anywhere inside it",
    holds: () =>
      GRAMMARS.every((G) => {
        const rw = rewriting(G);
        return inRange(G).every((w) => isTerminal(rw, w) === !G.some(([a]) => w.includes(a)));
      }),
  },
  {
    term: "Language",
    says: "`Language[Axioms][G]` holds exactly the `Terminal` `Words` that derive from an `Axiom`",
    holds: () =>
      GRAMMARS.every((G) => {
        const rw = rewriting(G);
        const cs = [...conclusions(G, 3)].map((p) => p.split(">"));
        return ["x", "y"].every((axiom) => {
          const range = inRange(G);
          const language = new Set(
            cs.filter(([s, t]) => s === axiom && range.includes(t) && isTerminal(rw, t)).map(([, t]) => t)
          );
          const classical = new Set(
            [...reach(G, axiom, 3)].filter((t) => range.includes(t) && !G.some(([a]) => t.includes(a)))
          );
          return sameSet(language, classical);
        });
      }),
  },
  {
    term: "Unrestricted Grammar",
    says: "every `Set` of `Rules` is `Unrestricted`",
    holds: () => {
      const D = setOf(...words.filter((w) => w !== Z));
      return grammars.every((G) => G.every(([a, b]) => isRule(strelka(wordOf(a), wordOf(b)), D)));
    },
  },
  {
    term: "Context-sensitive Grammar",
    says: "a `Grammar` is `Context-sensitive` exactly when no `Rule` shortens its `Subject`",
    holds: () => grammars.every((G) => contextSensitive(G) === G.every(([a, b]) => b.length >= a.length)),
  },
  {
    term: "Context-free Grammar",
    says: "a `Grammar` is `Context-free` exactly when every `Subject` is one `Letter`; as no `Object` is the empty `Word`, each is `Context-sensitive`",
    holds: () =>
      grammars.every(
        (G) => contextFree(G) === G.every(([a]) => a.length === 1) && (!contextFree(G) || contextSensitive(G))
      ) && !isRule(strelka(wordOf("x"), Z), setOf(...words.filter((w) => w !== Z))),
  },
  {
    term: "Regular Grammar",
    says: "a `Grammar` is `Regular` exactly when every `Rule` takes one `Letter` to `t` or `tN`, `t` terminal and `N` not",
    holds: () =>
      grammars.every((G) => {
        const nonterminal = new Set(G.map(([a]) => a));
        const rightLinear = G.every(
          ([a, b]) =>
            a.length === 1 && !nonterminal.has(b[0]) && (b.length === 1 || (b.length === 2 && nonterminal.has(b[1])))
        );
        return regular(G) === rightLinear && (!regular(G) || (contextFree(G) && contextSensitive(G)));
      }),
  },
];
