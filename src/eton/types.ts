// The types of the Eton model: the grammar of `docs/01-eton/000-notation.md`, one type per rule, and the core term.

/** `Eton ::= "Name" := Formula` | `"Name" :: <arg…> Expr ∵ Reason…`; a line with no head is refused. A law is
 * `guarded` when one of its args carries a law (`<n ∈ S>`), which leads its `law`. */
export type Def =
  | { kind: "define"; name: string; formula: Formula }
  | { kind: "law"; name: string; args: string[]; guarded: boolean; law: Expr; proof: Proof };

/** `∵ Reason…`: the laws that a Proof reuses, by name, then its steps; both are empty for a law with no Proof. */
export type Proof = { laws: string[]; steps: Step[] };

/** `Reason ::= Expr`: a step of a Proof, a law of its own, with its text as written. */
export type Step = { law: Expr; text: string };

/** `Formula ::= <arg…> Expr`: `<…>` is omitted when there are no args; `{ Match }` is one form of `Expr`. */
export type Formula = { args: string[]; body: Expr };

/** `Match ::= Pattern ➔ Expr | …`: one response per pattern, tried left to right. */
export type Match = { patterns: Pattern[]; responses: Expr[] };

export type Pattern =
  | { kind: "name"; name: string } // binds the Arg; an arg, or a defined name in a Match of several patterns, matches it
  | { kind: "expr"; expr: Expr } // matches the Arg identical to the Expr
  | { kind: "tuple"; names: string[] } // matches a Tuple and names its parts
  | { kind: "ton"; name: string } // `@[a]`: matches a Ton and names its Element
  | { kind: "star" }; // matches any Arg the patterns before it missed

export type Expr =
  | { kind: "name"; name: string } // an arg, a bound name or a named Eton (operators too: `!`, `⊤`)
  | { kind: "star" } // parsed only to become a Pattern: a response names its Arg
  | { kind: "apply"; fn: Expr; arg: Expr } // `A[x]`
  | { kind: "match"; match: Match } // `{ Match }`
  | { kind: "tuple"; items: Expr[] } // `(a, b)`
  | { kind: "set"; items: Expr[] } // `{a, b}`
  | { kind: "infix"; op: string; left: Expr; right: Expr } // `L op R` is `op[L][R]` (02-predicates.md)
  | { kind: "prefix"; op: string; operand: Expr } // `#P` is `#.P` (01-composition.md)
  | { kind: "size"; of: Expr } // `|S|`, the `Cardinality` of `S`
  | { kind: "bind"; op: string; name: string; over: Expr; body: Expr }; // `Σi ∈ S: body`; `∀a, b ∈ S` nests two

// The core term: the grammar with names resolved. A bound name is a `var` that counts the literals
// out to its binder (`up`), so α-equivalent Etons share one `key`.

export type Term =
  | { t: "ref"; name: string } // a named Eton, or a free name
  | { t: "var"; up: number; part?: number } // the Arg of the literal `up` levels out, or one of its parts
  | { t: "app"; fn: Term; arg: Term }
  | { t: "lit"; clauses: Clause[] }
  | { t: "tuple"; items: Term[] }
  | { t: "set"; items: Term[] };

export type Pat = { p: "any" } | { p: "is"; term: Term } | { p: "parts"; n: number } | { p: "ton" };
export type Clause = { pat: Pat; body: Term };

/** One literal's names: a bound name is the whole Arg; a tuple name is a part. */
export type Frame = Map<string, number | undefined>;

export type Defs = ReadonlyMap<string, Term>;

/** `IS`: `true` (`U`), `false` (`Z`) or `undefined` (not decided). */
export type Same = boolean | undefined;
