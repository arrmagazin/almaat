module Model.Claims.Graphs (graphsClaims) where

import Data.List (find, nub)
import Model.Claims.Consts
import Model.Functions
import Model.GraphWorld (Edge (..), GraphWorld (edges, graphs), Mesh (vertex, within), degrees, graphWorld, inPaths, isConnected, isCycle, isFunctional, isTree, readMesh)
import Model.SetWorld qualified as SW

-- The Graph page on three points, every Graph of their 9 Arrows (2⁹ = 512), and on four points,
-- every Graph of at most 4 of their 16: enough for two apart 2-Cycles, or a Root edge beside a
-- 2-Cycle, which three points cannot hold. Each formula runs in GraphWorld; the classical notion
-- it names is computed beside it from the edges.

pd :: Aton
pd = point "d"

three, four :: GraphWorld
three = graphWorld points 9
four = graphWorld (points ++ [pd]) 4

-- | The vertices of a Graph, and whether every vertex is reached from `root`, both from its edges.
verticesOf :: [Edge] -> [Aton]
verticesOf g = nub (concatMap (\e -> [from e, to e]) g)

reachedFrom :: [Edge] -> Aton -> Bool
reachedFrom g root = all (`elem` grow [root]) (verticesOf g)
  where
    grow seen =
      let more = nub (seen ++ [to e | e <- g, from e `elem` seen])
       in if length more == length seen then seen else grow more

-- | Weakly connected: no split of the vertices that no edge crosses.
linked :: [Edge] -> Bool
linked g = null vs || all (reachedFrom (g ++ [e {from = to e, to = from e} | e <- g])) vs
  where
    vs = verticesOf g

inDegree :: [Edge] -> Aton -> Int
inDegree g v = length (filter ((== v) . to) g)

outDegree :: [Edge] -> Aton -> Int
outDegree g v = length (filter ((== v) . from) g)

classicalTree :: [Edge] -> Bool
classicalTree g = case roots of
  [root] -> all (\v -> v == root || inDegree g v == 1) (verticesOf g) && reachedFrom g root
  _ -> False
  where
    roots = filter ((== 0) . inDegree g) (verticesOf g)

noFanOut :: [Edge] -> Bool
noFanOut g = all ((<= 1) . outDegree g) (verticesOf g)

-- | The Vertex types: the counts `degrees` reads off the formulas, beside the edges' own, once per Graph.
rows :: [(Int, Int, Int, Int)]
rows =
  [ (i, o, inDegree g v, outDegree g v)
  | gw <- [three, four],
    g <- graphs gw,
    (v, i, o) <- degrees gw g
  ]

vertexType :: String -> String -> (Int -> Int -> Bool) -> Claim
vertexType t s test = Claim t s (all (\(i, o, ci, co) -> test i o == test ci co) rows)

-- | Paths: every Tuple of up to three of the Arrows of the three points.
paths :: [[Edge]]
paths = concatMap (tuplesOf (edges three)) [1, 2, 3]

chains :: [Edge] -> Bool
chains p = and (zipWith (\e f -> to e == from f) p (drop 1 p))

full :: Aton
full = setOf (arrows (edges three))

arrows :: [Edge] -> [Aton]
arrows = map arrow

bothWorlds :: (GraphWorld -> [Edge] -> Bool) -> Bool
bothWorlds check = all (\gw -> all (check gw) (graphs gw)) [three, four]

graphsClaims :: [Claim]
graphsClaims =
  [ Claim
      "Arrow"
      "`Arr[s][J]` answers its `Subject` `s` with `J[s]` and every other `Aton` with `Z`: at most one `valent` response"
      ( and
          [ a ! s == j ! s && all (\x -> x == s || a ! x == z) points && count a points <= 1
          | s <- points,
            j <- points ++ map fst maps,
            let a = arr s j
          ]
      ),
    Claim
      "Mesh"
      "a `Set` of `Arrows` passes the `Mesh` law; one holding a point or a map with two `Args` does not"
      ( let ws = points ++ arrows (edges three)
            mesh = all (\g -> count (dom g) ws <= 1)
            wide = [f | (f, graph) <- maps, length graph == 2]
            first = arrow (edges three !! 0)
         in all (mesh . arrows) (graphs three)
              && all (\f -> not (mesh [first, f])) wide
              && not (mesh [first, pa])
      ),
    Claim
      "Vertex"
      "`Vertex[G]` holds exactly the `Subjects` and `Objects` of the `Arrows` of `G`"
      ( all
          ( \g ->
              let mesh = readMesh three (arrows g)
                  vs = verticesOf g
               in all (\x -> vertex mesh x == (x `elem` vs)) (within mesh)
          )
          (graphs three)
      ),
    Claim
      "Graph"
      "a `Mesh` over points is a `Graph`; one whose `Arrow` takes another of its `Arrows` as `Subject` is not"
      ( let graph members =
              let mesh = readMesh three members
               in all (\v -> not (vertex mesh v) || v `notElem` members) (within mesh)
            s1 = arr pa pb
         in all (graph . arrows) (graphs three) && not (graph [s1, arr s1 pc])
      ),
    Claim
      "Path"
      "a `Tuple` of `Arrows` is in `Paths[G]` exactly when they are in `G` and each starts where the one before ends; `Path[G][A][B]` starts in `A` and ends in `B`"
      ( let es = edges three
            line = setOf [arrow (es !! 1), arrow (es !! 5)]
            inLine = all (\e -> e == es !! 1 || e == es !! 5)
         in all
              ( \p ->
                  inPaths three (arrows p) full == chains p
                    && inPaths three (arrows p) line == (chains p && inLine p)
              )
              paths
              && and
                [ ( subsetOf (dom (arrow (p !! 0))) a points
                      && subsetOf (SW.cod world (arrow (last p))) b points
                  )
                    == (from (p !! 0) `elem` am && to (last p) `elem` bm)
                | p <- paths,
                  length p < 3 && chains p,
                  (a, am) <- subsets,
                  (b, bm) <- subsets
                ]
      ),
    Claim
      "Cycle"
      "a `Path` is a `Cycle` exactly when it ends where it starts, and then its `Composition` is `Endogenous`; `(@[a],)` is a `Cycle`"
      ( all
          ( \p ->
              let isC = isCycle three (arrows p) full
                  c = composition (arrows p)
               in isC == (chains p && to (last p) == from (p !! 0))
                    && (not isC || extEq (dom c) (SW.cod world c) points)
          )
          paths
          && isCycle three [ton pa] (setOf [ton pa])
      ),
    Claim
      "Ingoing"
      "`Ingoing[G][v]` holds the `Arrows` that end at `v`: its size is the in-degree"
      (all (\(i, _, ci, _) -> i == ci) rows),
    Claim
      "Outgoing"
      "`Outgoing[G][v]` holds the `Arrows` that start at `v`: its size is the out-degree"
      (all (\(_, o, _, co) -> o == co) rows),
    vertexType "Root" "a `Root` is a `Vertex` of in-degree 0" (\i _ -> i == 0),
    vertexType "Leaf" "a `Leaf` is a `Vertex` of out-degree 0" (\_ o -> o == 0),
    vertexType "Relay" "a `Relay` is a `Vertex` of in- and out-degree 1" (\i o -> i == 1 && o == 1),
    vertexType "Fan-Out" "a `Fan-Out` is a `Vertex` of in-degree 1 and out-degree above 1" (\i o -> i == 1 && o > 1),
    vertexType "Fan-In" "a `Fan-In` is a `Vertex` of in-degree above 1 and out-degree 1" (\i o -> i > 1 && o == 1),
    Claim
      "Tree"
      "a `Graph` is a `Tree` exactly when it has one `Root` and every other `Vertex` is reached from it by one `Arrow` in"
      (bothWorlds (\gw g -> isTree gw g == classicalTree g)),
    Claim
      "Connected Graph"
      "a `Graph` is `Connected` exactly when no split of its `Vertex` leaves the parts unjoined"
      (bothWorlds (\gw g -> isConnected gw g == linked g)),
    Claim
      "Functional Graph"
      "a `Graph` is `Functional` exactly when no `Vertex` is a `Fan-Out`, and then it is the map that sends each `Subject` to its `Object`"
      ( bothWorlds (\gw g -> isFunctional gw g == noFanOut g)
          && all
            ( \(f, graph) ->
                let g = filter (\e -> any (\(x, y) -> from e == x && to e == y) graph) (edges three)
                 in isFunctional three g && all (\x -> f ! x == maybe z (\e -> arrow e ! x) (find ((== x) . from) g)) points
            )
            maps
      )
  ]
