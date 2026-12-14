-- | The Graphs of 08-graphs.md over a few points: the Arrows between every two of them, and every
-- Graph of at most `most` of those. Each formula runs as written, its Sets read through
-- `SetWorld` and its Tuples through `NumberWorld`.
module Model.GraphWorld (Edge (..), GraphWorld (..), Mesh (..), graphWorld, pointWorld, numbers, readMesh, inPaths, isCycle, isTree, isConnected, isFunctional, degrees) where

import Data.Containers.ListUtils (nubOrd)
import Data.Map qualified as Map
import Data.Maybe (fromMaybe)
import Model.Functions
import Model.NumberWorld qualified as NW
import Model.SetWorld qualified as SW

-- | An `Arrow` between two points, with the `Aton` its formula gives.
data Edge = Edge {from :: Aton, to :: Aton, arrow :: Aton}
  deriving (Eq)

data GraphWorld = GraphWorld
  { points :: [Aton],
    edges :: [Edge],
    graphs :: [[Edge]],
    -- | Every split a Connected Graph's law tries: the Sets of the points.
    splits :: [Aton]
  }

graphWorld :: [Aton] -> Int -> GraphWorld
graphWorld ps most = GraphWorld ps es (choose es most) (map setOf (choose ps (length ps)))
  where
    es = [Edge a b (arr a b) | a <- ps, b <- ps]

-- | The Set world of the points, and the Number world of the Tuples.
pointWorld :: GraphWorld -> SW.SetWorld
pointWorld = SW.SetWorld . points

numbers :: NW.NumberWorld
numbers = NW.NumberWorld 8

-- | The Sets the page's formulas read off a Mesh, through a world of its own.
data Mesh = Mesh
  { within :: [Aton],
    meshWorld :: SW.SetWorld,
    -- | `DOM[a] ∪ COD[a]`: the `Subject` and the `Object`, a Set literal of the world.
    ends :: Aton,
    -- | `Vertex <G> := ⋃[COD[{ a -> DOM[a] ∪ COD[a] }.G]]`.
    vertex :: Aton -> Bool
  }

-- | The world holds every literal `ends` gives and every `∋[x]`, so `COD` finds them as `Elements`.
readMesh :: GraphWorld -> [Aton] -> Mesh
readMesh gw arrows = Mesh within' w ends' (\x -> joined ! x /= z)
  where
    within' = points gw ++ arrows
    -- An Arrow answers its `Subject` alone, a point, so its `COD` reads the same in `within`.
    bare = SW.SetWorld within'
    endsOf s = SW.set [x | x <- within', (if dom s ! x /= z then x else SW.cod bare s ! x) /= z]
    -- One literal per Arrow and one for `Z`, built once: `join` asks for them at every Aton of the world.
    known = Map.fromList [(s, endsOf s) | s <- z : arrows]
    ends' = Aton "ends" within' (\s -> fromMaybe (endsOf s) (Map.lookup s known))
    g = SW.set arrows
    built = filter (/= z) (g : map (ends' !) arrows) ++ map SW.holding within'
    w = SW.SetWorld (nubOrd (within' ++ built))
    joined = SW.join w (SW.cod w (dot ends' g))

-- | `Paths <G> := { p -> (p ∈ Tuple[|DOM[p]|] ∧ COD[p] ⊆ G ∧ ![p[|DOM[p]| − 1].….p[0] IS Z])[p] }`.
inPaths :: GraphWorld -> [Aton] -> Aton -> Bool
inPaths gw p g =
  length es == length p
    && subsetOf (NW.cod numbers t) g (points gw ++ map arrow (edges gw))
    && SW.normalWithin (points gw) (composition es) /= z
  where
    t = NW.seqOf p
    es = map (t !) (take (NW.len numbers t) NW.numerals)

-- | `Cycle <G> := { p -> (p ∈ Path[G][DOM[p[0]]][DOM[p[0]]])[p] }`; its start `DOM[p[0]] ⊆ DOM[p[0]]` always holds.
isCycle :: GraphWorld -> [Aton] -> Aton -> Bool
isCycle _ [] _ = False
isCycle gw p@(first : _) g = inPaths gw p g && subsetOf (SW.cod (pointWorld gw) (last p)) (dom first) (points gw)

-- | `Tree := { G -> (|Root[G]| IS 1 ∧ |G| IS |Vertex[G]| − 1 ∧ Cycle[G] IS Z)[G] }`.
isTree :: GraphWorld -> [Edge] -> Bool
isTree gw g =
  length (filter (== 0) ins) == 1
    && count (setOf arrows) arrows == length ins - 1
    && not (any (\p -> isCycle gw p (setOf arrows)) tuples)
  where
    arrows = map arrow g
    ins = [i | (_, i, _) <- degrees gw g]
    -- `Cycle[Tree] IS Z`: a Tuple with an Arrow outside the Tree is no Path of it, and every Cycle
    -- holds a Cycle that meets each point at most once.
    tuples = concatMap (tuplesOf arrows) [1 .. length (points gw)]

-- | `Connected := { G -> ({ S -> … ⟹ |G ∩ { a -> … }| > 0 } == ⊤)[G] }`: every split `S` of the `Vertex` into two non-empty parts has an `Arrow` across.
isConnected :: GraphWorld -> [Edge] -> Bool
isConnected gw g = all crossed (splits gw)
  where
    mesh = readMesh gw (map arrow g)
    ws = within mesh
    v = setOf (filter (vertex mesh) ws)
    crossed s =
      not (subsetOf s v ws && count s ws > 0 && count (diff v s) ws > 0)
        || any (\e -> let es = ends mesh ! arrow e in count (dot es s) ws > 0 && not (subsetOf es s ws)) g

-- | `Functional := { G -> ({ v -> |Outgoing[G][v]| ≤ 1 } == ⊤)[G] }`.
isFunctional :: GraphWorld -> [Edge] -> Bool
isFunctional gw g = all (\(_, _, o) -> o <= 1) (degrees gw g)

-- | `(v, |Ingoing[G][v]|, |Outgoing[G][v]|)` for every `Vertex` `v`, from
-- `Ingoing <G,v> := G ∩ { a -> (v ∈ COD[a])[a] }` and `Outgoing <G,v> := G ∩ { a -> (v ∈ DOM[a])[a] }`.
degrees :: GraphWorld -> [Edge] -> [(Aton, Int, Int)]
degrees gw g = [(v, size "Ingoing" (SW.cod (meshWorld mesh)) v, size "Outgoing" dom v) | v <- filter (vertex mesh) (within mesh)]
  where
    arrows = map arrow g
    mesh = readMesh gw arrows
    gs = setOf arrows
    size n end v = count (dot gs (Aton n (v : arrows) (\a -> elementOf (end a) ! v ! a))) (within mesh)

-- | Every choice of at most `most` of `xs`.
choose :: [a] -> Int -> [[a]]
choose xs most = foldl (\chosen x -> chosen ++ [s ++ [x] | s <- chosen, length s < most]) [[]] xs
