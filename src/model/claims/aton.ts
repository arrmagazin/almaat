import { type Aton, dot, eq, extEq, HASH, IS, intEq, isSet, literal, NOT, TOP, U, Z } from "../functions";
import { readPages } from "../readPages";
import {
  eqAton,
  extEqAton,
  intEqAton,
  isPredicate,
  law,
  logitronOf,
  pairs,
  points,
  S,
  setLaw,
  setPairs,
  subsets,
  tableOf,
  triples,
  world,
} from "./consts";
import type { Claim } from "./index";

/** Each binary connective of 02-predicates.md and its classical truth table, as `tableOf` writes it. */
const CONNECTIVES: Record<string, string> = {
  Contradiction: "0000",
  "Joint Denial": "0001",
  "Converse Nonimplication": "0010",
  NotFirst: "0011",
  Nonimplication: "0100",
  NotSecond: "0101",
  "Exclusive Disjunction": "0110",
  "Alternative Denial": "0111",
  Conjunction: "1000",
  Biconditional: "1001",
  Second: "1010",
  Implication: "1011",
  First: "1100",
  "Converse Implication": "1101",
  Disjunction: "1110",
  Tautology: "1111",
};

export const ATON_CLAIMS: readonly Claim[] = [
  { term: "Puston", says: "`Z { * -> Z }`", holds: () => S.every((x) => Z(x) === Z) },
  { term: "Proston", says: "`U { * -> * }`", holds: () => S.every((x) => U(x) === x) },
  { term: "Proston", says: "`Proston` is not `Puston`", holds: () => U !== Z },
  {
    term: "Sameness",
    says: "`IS a` answers `U` to `a` alone",
    holds: () => pairs.every(([x, y]) => (IS(x)(y) === U) === (x === y)),
  },
  {
    term: "Intensional Equality",
    says: "it is `Sameness`: the probe `IS A` tells `A` from every other `Aton`",
    holds: () => pairs.every(([A, B]) => intEq(A, B, S) === (A === B)),
  },
  { term: "Verum", says: "`⊤ { * -> U }`", holds: () => S.every((x) => TOP(x) === U) },
  {
    term: "Composition",
    says: "`. { A -> B -> x -> A[B[x]] }`",
    holds: () => pairs.every(([A, B]) => S.every((x) => dot(A, B)(x) === A(B(x)))),
  },
  {
    term: "Composition",
    says: "`(A.B).C == A.(B.C)`",
    holds: () => triples.every(([A, B, C]) => extEq(dot(dot(A, B), C), dot(A, dot(B, C)), S)),
  },
  {
    term: "Composition",
    says: "each `Composition` is a new `Aton`, so `=` tells `(A.B).C` from `A.(B.C)`",
    holds: () => !eq(dot(dot(Z, U), TOP), dot(Z, dot(U, TOP)), S),
  },
  {
    term: "Identity",
    says: "`Proston` is the universal `Identity`: `U.A == A.U == A`",
    holds: () => S.every((A) => extEq(dot(U, A), A, S) && extEq(dot(A, U), A, S)),
  },
  {
    term: "Nil",
    says: "`Puston` is the universal left `Nil`: `Z.A == Z`",
    holds: () => S.every((A) => extEq(dot(Z, A), Z, S)),
  },
  {
    term: "Nil",
    says: "`Puston` is no right `Nil`: `(⊤.Z)[x]` is `U`",
    holds: () => !extEq(dot(TOP, Z), Z, S) && dot(TOP, Z)(Z) === U,
  },
  {
    term: "Aton",
    says: "`F <x,N,A,B> { - | x | * -> N | A[x] | B[*] }`: `-` matches nothing, `x` gives `A[x]`, the rest `B[*]`",
    holds: () => {
      const N: Aton = () => N;
      return triples.every(([x, A, B]) => {
        const F = literal(["-", () => N], [x, () => A(x)], ["*", (y) => B(y)]);
        return S.every((y) => F(y) === (y === x ? A(x) : B(y)));
      });
    },
  },
  {
    term: "Definition",
    says: "`:= { N -> e -> N IS e }` holds when `N` and `e` are one `Aton`, and fails otherwise",
    holds: () =>
      pairs.every(([N, e]) => ((define) => define(N)(e))((n: Aton) => (x: Aton) => IS(x)(n)) === (N === e ? U : Z)),
  },
  {
    term: "Extensional Equality",
    says: "`A == B` equals `⊤` exactly when `A` and `B` answer every `Arg` alike",
    holds: () => pairs.every(([A, B]) => extEq(extEqAton(A, B), TOP, S) === extEq(A, B, S)),
  },
  {
    term: "Extensional Equality",
    says: "for a `Set` it coincides with `Intensional Equality`",
    holds: () => setPairs.every(([[A], [B]]) => extEq(A, B, points) === intEq(A, B, [...world.universe])),
  },
  {
    term: "Equality",
    says: "`(A === B)[x]` applied to `(A == B)[x]` gives `U` exactly where both give `U`",
    holds: () =>
      pairs.every(([A, B]) =>
        S.every((x) => (eqAton(A, B)(x) === U) === (intEqAton(A, B)(x) === U && extEqAton(A, B)(x) === U))
      ),
  },
  {
    term: "Equality",
    says: "it is `Sameness`",
    holds: () => pairs.every(([A, B]) => eq(A, B, S) === (A === B)),
  },
  {
    term: "Law",
    says: "`D :: E` is `E[D] == ⊤`: the `Set` law read so holds for the literals, `U` and `Z`, not for `⊤`",
    holds: () => [...subsets.map(([T]) => T), U, Z, TOP].every((D) => law(D, setLaw, points) === isSet(D, points)),
  },
  {
    term: "L-Identity",
    says: "`LId.A == A`: `Proston` is one for every `A`, `Indicator` for every `Predicate`",
    holds: () =>
      S.every((A) => extEq(dot(U, A), A, S)) && S.filter(isPredicate).every((P) => extEq(dot(HASH, P), P, S)),
  },
  {
    term: "R-Identity",
    says: "`A.RId == A`: `Proston` is one for every `A`, and a `Set` for itself",
    holds: () => S.every((A) => extEq(dot(A, U), A, S)) && subsets.every(([T]) => extEq(dot(T, T), T, points)),
  },
  {
    term: "Indicator",
    says: "`# { Z | * -> Z | U }`",
    holds: () => S.every((x) => HASH(x) === (x === Z ? Z : U)),
  },
  {
    term: "Invertor",
    says: "`! { Z | * -> U | Z }`",
    holds: () => S.every((x) => NOT(x) === (x === Z ? U : Z)),
  },
  {
    term: "Predicate",
    says: "`#Predicate == Predicate` holds for exactly the `Atons` that respond `U` or `Z`",
    holds: () => S.every((P) => extEq(dot(HASH, P), P, S) === isPredicate(P)),
  },
  {
    term: "Logitron",
    says: "the sixteen named `Logitrons` give sixteen truth tables, and the `commutative` ones are those its note lists",
    holds: () => {
      const tables = Object.keys(CONNECTIVES).map((name) => tableOf(logitronOf(name)));
      const note = readPages()
        .flatMap(([, page]) => page.terms)
        .find((t) => t.name === "Logitron")
        ?.notes.find((n) => n.includes("**`commutative`**"));
      const listed = [...(note?.split("`TT[Z][U]`: ")[1] ?? "").matchAll(/`([^`]+)`/g)].map((m) => m[1]);
      const commutative = Object.keys(CONNECTIVES).filter((_, i) => tables[i][1] === tables[i][2]);
      return new Set(tables).size === 16 && listed.join() === commutative.join();
    },
  },
  ...Object.entries(CONNECTIVES).map(([term, table]) => ({
    term,
    says: `its \`TT\` gives the truth table ${table} at (⊤, ⊤), (⊤, Z), (Z, ⊤), (Z, Z)`,
    holds: () => tableOf(logitronOf(term)) === table,
  })),
  {
    term: "Tautology",
    says: "`Tautology <P, Q> == ⊤` for any `P` and `Q`",
    holds: () => {
      const tautology = logitronOf("Tautology");
      return pairs.every(([P, Q]) => S.every((x) => tautology(P, Q)(x) === TOP(x)));
    },
  },
  {
    term: "Ternary Conditional",
    says: "`{ x -> { Z | U -> B | A }[#C[x]][x] }` responds as `A` where `C` holds, else as `B`",
    holds: () =>
      triples.every(([C, A, B]) =>
        S.every((x) => literal([Z, () => B], [U, () => A])(HASH(C(x)))(x) === (HASH(C(x)) === U ? A : B)(x))
      ),
  },
  {
    term: "Ternary Conditional",
    says: "for `Predicates` `A` and `B`, it is `(C ∧ A) ∨ (!C ∧ B)`",
    holds: () => {
      const [and, or] = [logitronOf("Conjunction"), logitronOf("Disjunction")];
      const predicates = S.filter(isPredicate);
      return S.every((C) =>
        predicates.every((A) =>
          predicates.every((B) =>
            S.every(
              (x) =>
                or(
                  and(C, A),
                  and((y) => NOT(C(y)), B)
                )(x) === (HASH(C(x)) === U ? A : B)(x)
            )
          )
        )
      );
    },
  },
];
