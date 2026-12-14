-- | A runnable model of the 01-math formulas (00-aton.md onward): an Aton is a function from its
-- Arg to its Spond, named by the term that builds it. Sameness (`IS`) is the term's: two Atons
-- built alike are one Aton. A builder that reads more than Atons (a universe, a limit) puts it in
-- the term too. The checks run each law over every Aton of a finite universe, so a failure is a
-- counterexample and a pass is evidence, not proof.
module Model.Functions where

-- | An Aton: the term that names it, and what it responds to each Arg.
data Aton = Aton
  { name :: String,
    parts :: [Aton],
    respond :: Aton -> Aton
  }

instance Eq Aton where
  a == b = name a == name b && parts a == parts b

instance Ord Aton where
  compare a b = compare (name a, parts a) (name b, parts b)

instance Show Aton where
  show a = name a ++ concatMap (\p -> "[" ++ show p ++ "]") (parts a)

infixl 9 !

-- | `A ! x` is `A[x]`.
(!) :: Aton -> Aton -> Aton
(!) = respond

-- | An Aton that responds with itself, as `Z` does: one per name.
point :: String -> Aton
point n = let p = Aton n [] (const p) in p

-- | Puston: `Z { * -> Z }`.
z :: Aton
z = point "Z"

-- | Proston: `U { * -> * }`.
u :: Aton
u = Aton "U" [] id

-- | Verum: `⊤ { * -> U }`.
top :: Aton
top = Aton "⊤" [] (const u)

-- | Sameness: `IS <a> { a | * -> U | Z }`.
is :: Aton -> Aton
is a = Aton "IS" [a] (\b -> if b == a then u else z)

-- | Composition: `. { A -> B -> x -> A[B[x]] }`.
dot :: Aton -> Aton -> Aton
dot a b = Aton "." [a, b] (\x -> a ! (b ! x))

-- | Extensional Equality over `universe`: `== <A,B> { x -> A[x] IS B[x] }`.
extEq :: Aton -> Aton -> [Aton] -> Bool
extEq a b universe = all (\x -> a ! x == b ! x) universe

-- | Intensional Equality over `universe` and the probes `IS A`, `IS B`: `=== <A,B> { x -> x[A] IS x[B] }`.
intEq :: Aton -> Aton -> [Aton] -> Bool
intEq a b universe = all (\p -> p ! a == p ! b) (universe ++ [is a, is b])

-- | Equality: both.
eq :: Aton -> Aton -> [Aton] -> Bool
eq a b universe = intEq a b universe && extEq a b universe

-- | The named Atons, their Sameness probes, and every Composition of two of them.
universeOf :: [Aton] -> [Aton]
universeOf names = base ++ [dot a b | a <- base, b <- base]
  where
    base = names ++ map is names

-- Predicates and Sets (02-predicates.md, 03-sets.md). A truth is `U` or `Z`.

-- | Indicator: `# { Z | * -> Z | U }`.
hash :: Aton
hash = Aton "#" [] (\x -> if x == z then z else u)

-- | Invertor: `! { Z | * -> U | Z }`.
notA :: Aton
notA = Aton "!" [] (\x -> if x == z then u else z)

-- | Ton: `@ <p> { p | * -> p | Z }`.
ton :: Aton -> Aton
ton p = Aton "@" [p] (\x -> if x == p then p else z)

-- | A truth from a check: `U` or `Z`.
truth :: Bool -> Aton
truth holds = if holds then u else z

-- | A Set literal: `{a, b}` is `{ a | b | * -> a | b | Z }`.
setOf :: [Aton] -> Aton
setOf members = Aton "{}" members (\x -> if x `elem` members then x else z)

-- | The members of a Set literal.
membersOf :: Aton -> Maybe [Aton]
membersOf s = if name s == "{}" then Just (parts s) else Nothing

-- | The Set law over `universe`: `Set :: { x -> (@[x].Set)[x] IS Set[x] }`.
isSet :: Aton -> [Aton] -> Bool
isSet s universe = all (\x -> dot (ton x) s ! x == s ! x) universe

-- | Membership: `∈ <S> { x -> #[S[x]] }`, so `x ∈ S` is `elementOf s ! x`.
elementOf :: Aton -> Aton
elementOf s = Aton "∈" [s] (\x -> hash ! (s ! x))

-- | Non-membership: `∉ <S> := !S`.
notElementOf :: Aton -> Aton
notElementOf = dot notA

-- | Containment: `∋ <x> { S -> (x ∈ S)[S] }`.
containing :: Aton -> Aton
containing x = Aton "∋" [x] (\s -> elementOf s ! x ! s)

-- | Domain: `DOM <A> { x -> #A[x][x] }`.
dom :: Aton -> Aton
dom a = Aton "DOM" [a] (\x -> dot hash a ! x ! x)

-- | Diff: `∖ <A,B> := DOM[!B].A`.
diff :: Aton -> Aton -> Aton
diff a b = dot (dom (dot notA b)) a

-- | Sub: `⊆ <Hover> { Sub -> Hover.Sub == Sub }`, over `universe`.
subsetOf :: Aton -> Aton -> [Aton] -> Bool
subsetOf sub hover = extEq (dot hover sub) sub

-- | PowerSet: `2^ <S> { Q -> (Q ⊆ S)[Q] }`, over `universe`.
powerSet :: Aton -> [Aton] -> Aton
powerSet s universe = Aton "2^" (s : universe) (\q -> truth (subsetOf q s universe) ! q)

-- Literals, Tuples and Currying (00-aton.md, 01-composition.md, 06-sequences.md).

-- | A pattern: an Aton matches itself alone, `*` matches every Aton, `-` none.
data Pattern = Only Aton | Star | Dash

-- | A response: an Aton, or `B[*]`, an Aton applied to the Arg.
data Response = Gives Aton | Reads Aton

-- | A literal `{ p₁ | p₂ | … -> r₁ | r₂ | … }`: tried left to right. No match responds `Z`.
literal :: [(Pattern, Response)] -> Aton
literal binds = Aton "{->}" (concatMap term binds) answer
  where
    answer x = case [r | (p, r) <- binds, matches p x] of
      Gives r : _ -> r
      Reads r : _ -> r ! x
      [] -> z
    matches (Only a) x = a == x
    matches Star _ = True
    matches Dash _ = False
    term (p, r) = [pattern p, response r]
    pattern (Only a) = a
    pattern Star = point "*"
    pattern Dash = point "-"
    response (Gives a) = a
    response (Reads a) = Aton "[*]" [a] (respond a)

infix 1 |->

-- | The bind `a -> r` of a literal.
(|->) :: Aton -> Aton -> (Pattern, Response)
a |-> r = (Only a, Gives r)

-- | The bind `* -> r` of a literal.
star :: Aton -> (Pattern, Response)
star r = (Star, Gives r)

-- | Plus, `1`: one new Aton per Arg, so it is `Injective` and never responds `U`, the `0`.
plus :: Aton
plus = Aton "Plus" [] next
  where
    next x = let n = Aton "next" [x] (const n) in n

-- | The Tuple `(a, b)`: `{ 0 | 1 | * -> a | b | Z }`, where `0` is `U` and `1` is `Plus`.
tuple :: Aton -> Aton -> Aton
tuple first second = literal [u |-> first, plus |-> second, star z]

-- | Currying: `curry <A<(x,y)>> { x -> y -> A[(x, y)] }`.
currying :: Aton -> Aton
currying a = Aton "curry" [a] (\x -> Aton "curry[]" [a, x] (\y -> a ! tuple x y))

-- | Arrow: `Arr <s,J> { s | * -> J[s] | Z }`.
arr :: Aton -> Aton -> Aton
arr s j = literal [s |-> j ! s, star z]

-- | The Composition of a Tuple's entries, last first: `p[n − 1].….p[0]`.
composition :: [Aton] -> Aton
composition = foldl1 (flip dot)

-- Counting helpers for the finite universes.

-- | How many Atons of `within` `A` answers `valent`.
count :: Aton -> [Aton] -> Int
count a within = length (filter (\x -> a ! x /= z) within)

-- | Every list of `len` entries from `xs`.
tuplesOf :: [a] -> Int -> [[a]]
tuplesOf _ 0 = [[]]
tuplesOf xs len = [t ++ [x] | t <- tuplesOf xs (len - 1), x <- xs]
