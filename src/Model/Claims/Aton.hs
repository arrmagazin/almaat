module Model.Claims.Aton (atonClaims) where

import Data.List (find, isInfixOf, nub)
import Model.Claims.Consts
import Model.Functions
import Model.Page (Term (..), notes)
import Model.ParsePage (splitOn)
import Model.SetWorld (SetWorld (..))

-- | Each binary connective of 02-predicates.md and its classical truth table, as `tableOf` writes it.
connectives :: [(String, String)]
connectives =
  [ ("Contradiction", "0000"),
    ("Joint Denial", "0001"),
    ("Converse Nonimplication", "0010"),
    ("NotFirst", "0011"),
    ("Nonimplication", "0100"),
    ("NotSecond", "0101"),
    ("Exclusive Disjunction", "0110"),
    ("Alternative Denial", "0111"),
    ("Conjunction", "1000"),
    ("Biconditional", "1001"),
    ("Second", "1010"),
    ("Implication", "1011"),
    ("First", "1100"),
    ("Converse Implication", "1101"),
    ("Disjunction", "1110"),
    ("Tautology", "1111")
  ]

-- | The claims of 00-aton.md and 02-predicates.md; the Logitrons are read from the page's `terms`.
atonClaims :: [Term] -> [Claim]
atonClaims ts =
  [ Claim "Puston" "`Z { * -> Z }`" (all (\x -> z ! x == z) atons),
    Claim "Proston" "`U { * -> * }`" (all (\x -> u ! x == x) atons),
    Claim "Proston" "`Proston` is not `Puston`" (u /= z),
    Claim "Sameness" "`IS a` answers `U` to `a` alone" (all (\(x, y) -> (is x ! y == u) == (x == y)) pairs),
    Claim
      "Intensional Equality"
      "it is `Sameness`: the probe `IS A` tells `A` from every other `Aton`"
      (all (\(a, b) -> intEq a b atons == (a == b)) pairs),
    Claim "Verum" "`⊤ { * -> U }`" (all (\x -> top ! x == u) atons),
    Claim "Composition" "`. { A -> B -> x -> A[B[x]] }`" (and [dot a b ! x == a ! (b ! x) | (a, b) <- pairs, x <- atons]),
    Claim "Composition" "`(A.B).C == A.(B.C)`" (all (\(a, b, c) -> extEq (dot (dot a b) c) (dot a (dot b c)) atons) triples),
    Claim
      "Composition"
      "each `Composition` is a new `Aton`, so `=` tells `(A.B).C` from `A.(B.C)`"
      (not (eq (dot (dot z u) top) (dot z (dot u top)) atons)),
    Claim
      "Identity"
      "`Proston` is the universal `Identity`: `U.A == A.U == A`"
      (all (\a -> extEq (dot u a) a atons && extEq (dot a u) a atons) atons),
    Claim "Nil" "`Puston` is the universal left `Nil`: `Z.A == Z`" (all (\a -> extEq (dot z a) z atons) atons),
    Claim "Nil" "`Puston` is no right `Nil`: `(⊤.Z)[x]` is `U`" (not (extEq (dot top z) z atons) && dot top z ! z == u),
    Claim
      "Aton"
      "`F <x,N,A,B> { - | x | * -> N | A[x] | B[*] }`: `-` matches nothing, `x` gives `A[x]`, the rest `B[*]`"
      ( let n = point "N"
         in and
              [ f ! y == (if y == x then a ! x else b ! y)
              | (x, a, b) <- triples,
                let f = literal [(Dash, Gives n), x |-> a ! x, (Star, Reads b)],
                y <- atons
              ]
      ),
    Claim
      "Definition"
      "`:= { N -> e -> N IS e }` holds when `N` and `e` are one `Aton`, and fails otherwise"
      ( let define = Aton ":=" [] (\n -> Aton ":=[]" [n] (\x -> is x ! n))
         in all (\(n, e) -> define ! n ! e == (if n == e then u else z)) pairs
      ),
    Claim
      "Extensional Equality"
      "`A == B` equals `⊤` exactly when `A` and `B` answer every `Arg` alike"
      (all (\(a, b) -> extEq (extEqAton a b) top atons == extEq a b atons) pairs),
    Claim
      "Extensional Equality"
      "for a `Set` it coincides with `Intensional Equality`"
      (all (\((a, _), (b, _)) -> extEq a b points == intEq a b (universe world)) setPairs),
    Claim
      "Equality"
      "`(A === B)[x]` applied to `(A == B)[x]` gives `U` exactly where both give `U`"
      (and [(eqAton a b ! x == u) == (intEqAton a b ! x == u && extEqAton a b ! x == u) | (a, b) <- pairs, x <- atons]),
    Claim "Equality" "it is `Sameness`" (all (\(a, b) -> eq a b atons == (a == b)) pairs),
    Claim
      "Law"
      "`D :: E` is `E[D] == ⊤`: the `Set` law read so holds for the literals, `U` and `Z`, not for `⊤`"
      (all (\d -> law d setLaw points == isSet d points) (subsetList ++ [u, z, top])),
    Claim
      "L-Identity"
      "`LId.A == A`: `Proston` is one for every `A`, `Indicator` for every `Predicate`"
      (all (\a -> extEq (dot u a) a atons) atons && all (\p -> extEq (dot hash p) p atons) (filter isPredicate atons)),
    Claim
      "R-Identity"
      "`A.RId == A`: `Proston` is one for every `A`, and a `Set` for itself"
      (all (\a -> extEq (dot a u) a atons) atons && all (\(t, _) -> extEq (dot t t) t points) subsets),
    Claim "Indicator" "`# { Z | * -> Z | U }`" (all (\x -> hash ! x == (if x == z then z else u)) atons),
    Claim "Invertor" "`! { Z | * -> U | Z }`" (all (\x -> notA ! x == (if x == z then u else z)) atons),
    Claim
      "Predicate"
      "`#Predicate == Predicate` holds for exactly the `Atons` that respond `U` or `Z`"
      (all (\p -> extEq (dot hash p) p atons == isPredicate p) atons),
    Claim
      "Logitron"
      "the sixteen named `Logitrons` give sixteen truth tables, and the `commutative` ones are those its note lists"
      (length (nub tables) == 16 && listed == commutative)
  ]
    ++ [ Claim n ("its `TT` gives the truth table " ++ table ++ " at (⊤, ⊤), (⊤, Z), (Z, ⊤), (Z, Z)") (tableOf (logitron n) == table)
       | (n, table) <- connectives
       ]
    ++ [ Claim
           "Tautology"
           "`Tautology <P, Q> == ⊤` for any `P` and `Q`"
           (and [logitron "Tautology" p q ! x == top ! x | (p, q) <- pairs, x <- atons]),
         Claim
           "Ternary Conditional"
           "`{ x -> { Z | U -> B | A }[#C[x]][x] }` responds as `A` where `C` holds, else as `B`"
           ( and
               [ literal [z |-> b, u |-> a] ! (hash ! (c ! x)) ! x == (if hash ! (c ! x) == u then a else b) ! x
               | (c, a, b) <- triples,
                 x <- atons
               ]
           ),
         Claim
           "Ternary Conditional"
           "for `Predicates` `A` and `B`, it is `(C ∧ A) ∨ (!C ∧ B)`"
           ( and
               [ disjunction (conjunction c a) (conjunction (dot notA c) b) ! x == (if hash ! (c ! x) == u then a else b) ! x
               | c <- atons,
                 a <- predicates,
                 b <- predicates,
                 x <- atons
               ]
           )
       ]
  where
    logitron = logitronOf ts
    conjunction = logitron "Conjunction"
    disjunction = logitron "Disjunction"
    predicates = filter isPredicate atons
    tables = map (tableOf . logitron . fst) connectives
    note = find ("**`commutative`**" `isInfixOf`) (maybe [] notes (find ((== "Logitron") . termName) ts))
    listed = codeSpans (maybe "" afterTable note)
    afterTable n = case splitOn "`TT[Z][U]`: " n of
      _ : rest : _ -> rest
      _ -> ""
    commutative = [n | ((n, _), t) <- zip connectives tables, t !! 1 == t !! 2]

-- | The text of each code span: `[^`]+` between two backticks.
codeSpans :: String -> [String]
codeSpans ('`' : r) | (c, '`' : r') <- break (== '`') r, not (null c) = c : codeSpans r'
codeSpans (_ : r) = codeSpans r
codeSpans [] = []
