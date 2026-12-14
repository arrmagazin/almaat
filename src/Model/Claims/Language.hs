-- | The Language page on the Letters `x = (0,)` and `y = (1,)`: Words are their Tuples up to length 4,
-- `""` is `Z`. Each formula runs as written; the classical notion beside it is string rewriting.
module Model.Claims.Language (languageClaims) where

import Data.List (find, isInfixOf, isPrefixOf, nub)
import Data.Map qualified as Map
import Data.Maybe (fromMaybe)
import Data.Set (Set)
import Data.Set qualified as Set
import Model.Claims.Consts (Claim (..))
import Model.Functions
import Model.NumberWorld (NumberWorld (..), num)
import Model.NumberWorld qualified as NW
import Model.SetWorld (SetWorld (..))
import Model.SetWorld qualified as SW
import Prelude hiding (words)

w :: NumberWorld
w = NumberWorld 8

bits :: Aton
bits = setOf [num 0, num 1]

-- | TS `L`: the longest Word.
wordLimit :: Int
wordLimit = 4

-- | Letter: `Letter <N> := { c -> (c ∈ Tuple[N] ∧ COD[c] ⊆ {0, 1})[c] }`.
letter :: Int -> Aton
letter k = Aton ("language:letter/" ++ show k) [] (\c -> truth (NW.isTuple w c k && subsetOf (NW.cod w c) bits (NW.nums w)) ! c)

candidates :: [Aton]
candidates = [NW.seqOf (map num t) | k <- [1, 2, 3], t <- tuplesOf [0, 1, 2] k]

xLetter, yLetter, alphabet :: Aton
xLetter = NW.seqOf [num 0]
yLetter = NW.seqOf [num 1]
alphabet = setOf [xLetter, yLetter]

-- Words as strings over "xy" and as Tuples of Letters, one Aton each.
strings :: [String]
strings = concatMap (tuplesOf "xy") [0 .. wordLimit]

wordOf :: String -> Aton
wordOf s = NW.seqOf [if ch == 'x' then xLetter else yLetter | ch <- s]

words :: [Aton]
words = map wordOf strings

-- | TS `nameOf`: each Word's string.
names :: Map.Map Aton String
names = Map.fromList (zip words strings)

nameOf :: Aton -> Maybe String
nameOf x = Map.lookup x names

-- | A missing name as a TS template string shows it.
shown :: Maybe String -> String
shown = fromMaybe "undefined"

ww :: SetWorld
ww = SetWorld words

-- | Word: `Word <Alphabet> := Space[Alphabet]`, the Space formula with Letters for Axes.
isWordOf :: Aton -> Aton -> [Aton] -> Bool
isWordOf s k within = NW.isTuple w s (NW.len w s) && subsetOf (NW.cod w s) k within

-- | Rule: `Rule <Dictionary> := { r -> (|DOM[r]| IS 1 ∧ DOM[r] ∪ COD[r] ⊆ Dictionary)[r] }`.
isRule :: Aton -> Aton -> Bool
isRule r d = count (dom r) words == 1 && subsetOf (dom r) d words && subsetOf (SW.cod ww r) d words

type Rules = [(String, String)]

fits :: String -> Bool
fits s = length s <= wordLimit

-- | The Words `G` rewrites `s` into, one Rule applied once, inside `s`.
steps :: Rules -> String -> [String]
steps g s =
  filter fits [take i s ++ b ++ drop (i + length a) s | (a, b) <- g, i <- [0 .. length s - 1], a `isPrefixOf` drop i s]

-- | The Words reached from `s` in 1 to `k` steps.
reach :: Rules -> String -> Int -> Set String
reach g s k = snd (iterate next ([s], Set.empty) !! k)
  where
    next (frontier, seen) = let frontier' = nub (concatMap (steps g) frontier) in (frontier', Set.union seen (Set.fromList frontier'))

-- | An `Arrow` from the Word `s` to the Word `o`: `Arr[s][{ * -> o }]`, since `Arr <s,J>` answers `J[s]`.
arrow :: Aton -> Aton -> Aton
arrow s o = arr s (Aton "language:const" [o] (const o))

-- | `Wrap[u][v] { Z | x -> Z | u ⧺ x ⧺ v }`, each Word read back as its Tuple, once per `(u, x, v)`.
wrap :: Aton -> Aton -> Aton
wrap wu wv = Aton "language:wrap" [wu, wv] answer
  where
    answer x
      | x == z = z
      | otherwise = fromMaybe (wrapOf wu x wv) (Map.lookup (shown (nameOf wu), shown (nameOf x), shown (nameOf wv)) wrapped)

wrapOf :: Aton -> Aton -> Aton -> Aton
wrapOf wu x wv = NW.entries w (NW.concatenate w (NW.concatenate w wu x) wv)

-- | TS `wrapped`: the memo of `wrap` by the names of `(u, x, v)`, each filled when first read.
wrapped :: Map.Map (String, String, String) Aton
wrapped = Map.fromList [((a, b, c), wrapOf (wordOf a) (wordOf b) (wordOf c)) | a <- strings, b <- strings, c <- strings]

-- | `Wrap[u][v]⁻¹`: its Inverse over the Words.
unwrap :: Aton -> Aton -> Aton
unwrap wu wv = Aton "language:unwrap" [wu, wv] (\x -> fromMaybe z (find (\m -> m /= z && wrap wu wv ! m == x) words))

-- | Rewriting: `COD[{ (r, (u, v)) -> Wrap[u][v].r.Wrap[u][v]⁻¹ }.(G × (W × W))]`, as its Arrows's (Subject, Object).
rewriting :: Rules -> Set String
rewriting g = fromMaybe (rewritingOf g) (Map.lookup g rewritings)

-- | TS `rewritings`: the memo of `rewriting` for the page's `GRAMMARS`, the ones several claims read.
rewritings :: Map.Map Rules (Set String)
rewritings = Map.fromList [(g, rewritingOf g) | g <- grammarList]

rewritingOf :: Rules -> Set String
rewritingOf g =
  Set.fromList
    [ shown (nameOf x) ++ ">" ++ fromMaybe "?" (nameOf sx)
    | (a, b) <- g,
      let r = arrow (wordOf a) (wordOf b),
      su <- strings,
      sv <- strings,
      length su + length sv + max (length a) (length b) <= wordLimit,
      let (u1, v1) = (wordOf su, wordOf sv),
      let s = dot (wrap u1 v1) (dot r (unwrap u1 v1)),
      x <- words,
      let sx = s ! x,
      sx /= z
    ]

-- | TS `p.split(">")` of a `(Subject, Object)` pair.
splitPair :: String -> (String, String)
splitPair p = let (s, rest) = break (== '>') p in (s, drop 1 rest)

arrows :: Set String -> [Aton]
arrows pairs = [arrow (wordOf s) (wordOf o) | (s, o) <- map splitPair (Set.toList pairs)]

-- | Conclusion: the Compositions of the Paths of the Rewriting, up to `k` steps, as (start, end).
conclusions :: Rules -> Int -> Set String
conclusions g k = fromMaybe (conclusionsOf g k) (Map.lookup (g, k) concluded)

-- | TS `concluded`: the memo of `conclusions` for the page's `GRAMMARS` and the `k` the claims read.
concluded :: Map.Map (Rules, Int) (Set String)
concluded = Map.fromList [((g, k), conclusionsOf g k) | g <- grammarList, k <- [2, 3]]

conclusionsOf :: Rules -> Int -> Set String
conclusionsOf g k = Set.fromList (concatMap (\s -> walk [s]) allArrows)
  where
    allArrows = arrows (rewriting g)
    subject s = fromMaybe z (find (\x -> s ! x /= z) words)
    walk [] = []
    walk path@(first : _)
      | c ! start == z = []
      | otherwise =
          (shown (nameOf start) ++ ">" ++ shown (nameOf (c ! start)))
            : (if length path < k then concatMap (\s -> walk (path ++ [s])) allArrows else [])
      where
        c = composition path
        start = subject first

-- | Terminal: `{ r -> r ∈ Rewriting[Grammar] ⟹ Terminal ∉ DOM[r] }`.
isTerminal :: Set String -> String -> Bool
isTerminal rw wd = all (\r -> dom r ! wordOf wd == z) (arrows rw)

-- | Axiom: `{ r -> r ∈ Rewriting[Grammar] ⟹ Axiom ∉ COD[r] }`.
isAxiom :: Set String -> String -> Bool
isAxiom rw wd = all (\r -> SW.cod ww r ! wordOf wd == z) (arrows rw)

-- | TS `GRAMMARS`.
grammarList :: [Rules]
grammarList =
  [ [("x", "xy")],
    [("xy", "y"), ("y", "x")],
    [("y", "xy"), ("y", "x")],
    [("xx", "x")],
    [("x", "yy"), ("yx", "xy")]
  ]

-- | The Words whose every rewrite by `G` still fits in `L` Letters.
inRange :: Rules -> [String]
inRange g = filter (\s -> length s <= wordLimit - maximum (0 : [length b - length a | (a, b) <- g])) strings

classicalSteps :: Rules -> Set String
classicalSteps g = Set.fromList [s ++ ">" ++ t | s <- strings, t <- steps g s]

-- The classes of Grammars over the Rules between Words of up to two Letters, at most two Rules each.
short :: [String]
short = filter (\s -> not (null s) && length s <= 2) strings

pool :: Rules
pool = [(a, b) | a <- short, b <- short, b /= a]

grammars :: [Rules]
grammars = [] : map (: []) pool ++ [[r, q] | (i, r) <- zip [1 ..] pool, q <- drop i pool]

-- | `(r ∈ G ∧ T ∈ DOM[r]) ⟹ check`, over each Rule `r` of `G` and its Subject `T`.
everyRule :: Rules -> (Aton -> Aton -> Bool) -> Bool
everyRule g check = all (\(a, b) -> check (wordOf a) (arrow (wordOf a) (wordOf b) ! wordOf a)) g

contextSensitive :: Rules -> Bool
contextSensitive g = everyRule g (\t o -> NW.len w t <= NW.len w o)

contextFree :: Rules -> Bool
contextFree g = everyRule g (\t _ -> NW.len w t == 1)

regular :: Rules -> Bool
regular g =
  contextFree g
    && everyRule g (\_ o -> terminal (o ! num 0) && (NW.len w o == 1 || (NW.len w o == 2 && not (terminal (o ! num 1)))))
  where
    rw = rewriting g
    terminal l = isTerminal rw (fromMaybe "?" (nameOf (NW.seqOf [l])))

-- | A map with two `Args`, so no `Rule`.
wide :: Aton
wide = literal [wordOf "x" |-> wordOf "y", wordOf "y" |-> wordOf "y"]

-- | The `Dictionary` of every Word but the empty one.
nonEmpty :: Aton
nonEmpty = setOf (filter (/= z) words)

languageClaims :: [Claim]
languageClaims =
  [ Claim
      "Letter"
      "`Letter[N]` holds exactly the `Tuples` of `N` entries, each `0` or `1`"
      ( and
          [ (letter k ! c /= z) == (NW.len w c == k && all (\i -> c ! num i `notElem` [num 2]) [0, 1, 2])
          | k <- [1, 2, 3],
            c <- candidates
          ]
      ),
    Claim
      "Alphabet"
      "`Alphabet[N]` holds `2ᴺ` `Letters`, all of length `N`"
      ( all
          ( \k ->
              let alphabetN = filter (\c -> letter k ! c /= z) candidates
               in length alphabetN == 2 ^ k && all (\c -> NW.len w c == k) alphabetN
          )
          [1, 2, 3]
      ),
    Claim
      "Word"
      "`Word[Alphabet]` holds exactly the `Tuples` of its `Letters`"
      ( let other = NW.seqOf [num 2]
         in and
              [ isWordOf (NW.seqOf t) alphabet candidates == all (/= other) t
              | k <- [1, 2, 3],
                t <- tuplesOf [xLetter, yLetter, other] k
              ]
      ),
    Claim
      "Dictionary"
      "a `Set` of `Words` is a `Dictionary`; one holding a `Tuple` of no `Letters` is not"
      ( let dictionary = all (\wd -> isWordOf wd alphabet candidates)
         in dictionary (filter (/= z) words) && not (dictionary [wordOf "xy", NW.seqOf [NW.seqOf [num 2]]])
      ),
    Claim
      "Text<Dictionary> / Plan"
      "`Text[Dictionary]` holds exactly the `Tuples` of its `Words`"
      ( let d = [wordOf "x", wordOf "xy"]
            pool2 = d ++ [wordOf "y"]
         in and [isWordOf (NW.seqOf t) (setOf d) words == all (`elem` d) t | k <- [1, 2], t <- tuplesOf pool2 k]
      ),
    Claim
      "Rule"
      "`Rule[D]` holds an `Arrow` exactly when its `Subject` and `Object` are in `D`; a map with two `Args` is no `Rule`"
      ( let inD = filter (\wd -> wd /= z && length (fromMaybe "" (nameOf wd)) <= 2) words
            d = setOf inD
            pool3 = filter (\wd -> wd /= z && length (fromMaybe "" (nameOf wd)) <= 3) words
         in and [isRule (arrow a b) d == (a `elem` inD && b `elem` inD) | a <- pool3, b <- pool3] && not (isRule wide d)
      ),
    Claim
      "Grammar"
      "a `Set` of `Rules` on `D` is a `Grammar`; one holding a map with two `Args` is not"
      ( let grammar = all (`isRule` nonEmpty)
         in all (\g -> grammar [arrow (wordOf a) (wordOf b) | (a, b) <- g]) grammarList && not (grammar [wide])
      ),
    Claim
      "Rewriting"
      "`Rewriting[G]` holds `s → t` exactly when `t` is `s` with one `Subject` of a `Rule` replaced by its `Object`"
      (all (\g -> rewriting g == classicalSteps g) grammarList),
    Claim
      "Conclusion"
      "the `Conclusions` of `G` take `s` to `t` exactly when `t` derives from `s` in one or more steps"
      (all (\g -> conclusions g 3 == Set.fromList [s ++ ">" ++ t | s <- strings, t <- Set.toList (reach g s 3)]) grammarList),
    Claim
      "Expression"
      "`Expression[w][c]` is the end of `c` when `c` starts at `w`, and `Z` otherwise"
      ( and
          [ all (\wd -> c ! wordOf wd == (if wd == s then wordOf t else z)) strings
          | g <- grammarList,
            (s, t) <- map splitPair (Set.toList (conclusions g 2)),
            let c = arrow (wordOf s) (wordOf t)
          ]
      ),
    Claim
      "Theory"
      "`Theory[w][G]` holds exactly the `Words` that derive from `w`"
      ( and
          [ Set.fromList [t | (s, t) <- cs, s == wd] == reach g wd 3
          | g <- grammarList,
            let cs = map splitPair (Set.toList (conclusions g 3)),
            wd <- strings
          ]
      ),
    Claim
      "Axiom"
      "a `Word` is an `Axiom` of `G` exactly when no step of `G` yields it"
      ( and
          [ isAxiom rw wd == not (any (\s -> wd `elem` steps g s) strings)
          | g <- grammarList,
            let rw = rewriting g,
            wd <- strings
          ]
      ),
    Claim
      "Terminal"
      "a `Word` is `Terminal` for `G` exactly when no `Rule` of `G` applies anywhere inside it"
      ( and
          [ isTerminal rw wd == not (any (\(a, _) -> a `isInfixOf` wd) g)
          | g <- grammarList,
            let rw = rewriting g,
            wd <- inRange g
          ]
      ),
    Claim
      "Language"
      "`Language[Axioms][G]` holds exactly the `Terminal` `Words` that derive from an `Axiom`"
      ( and
          [ language == classical
          | g <- grammarList,
            let rw = rewriting g,
            let cs = map splitPair (Set.toList (conclusions g 3)),
            axiom <- ["x", "y"],
            let range = inRange g,
            let language = Set.fromList [t | (s, t) <- cs, s == axiom, t `elem` range, isTerminal rw t],
            let classical = Set.fromList [t | t <- Set.toList (reach g axiom 3), t `elem` range, not (any (\(a, _) -> a `isInfixOf` t) g)]
          ]
      ),
    Claim
      "Unrestricted Grammar"
      "every `Set` of `Rules` is `Unrestricted`"
      (all (all (\(a, b) -> isRule (arrow (wordOf a) (wordOf b)) nonEmpty)) grammars),
    Claim
      "Context-sensitive Grammar"
      "a `Grammar` is `Context-sensitive` exactly when no `Rule` shortens its `Subject`"
      (all (\g -> contextSensitive g == all (\(a, b) -> length b >= length a) g) grammars),
    Claim
      "Context-free Grammar"
      "a `Grammar` is `Context-free` exactly when every `Subject` is one `Letter`; as no `Object` is the empty `Word`, each is `Context-sensitive`"
      ( all (\g -> (contextFree g == all (\(a, _) -> length a == 1) g) && (not (contextFree g) || contextSensitive g)) grammars
          && not (isRule (arrow (wordOf "x") z) nonEmpty)
      ),
    Claim
      "Regular Grammar"
      "a `Grammar` is `Regular` exactly when every `Rule` takes one `Letter` to `t` or `tN`, `t` terminal and `N` not"
      ( all
          ( \g ->
              let nonterminal = map fst g
                  rightLinear =
                    all
                      ( \(a, b) ->
                          length a == 1
                            && take 1 b `notElem` nonterminal
                            && (length b == 1 || (length b == 2 && take 1 (drop 1 b) `elem` nonterminal))
                      )
                      g
                  isRegular = regular g
               in isRegular == rightLinear && (not isRegular || (contextFree g && contextSensitive g))
          )
          grammars
      )
  ]
