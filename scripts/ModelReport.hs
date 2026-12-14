-- | Which 01-math terms with a formula the model checks: `npm run model:report`.
-- A term counts as checked when some claim in src/Model/Claims/ names it and holds.
module Main (main) where

import Control.Monad (forM_, unless)
import Data.List (intercalate)
import Model.Claims (Claim (..), claims)
import Model.Page (Term (..), formulas, terms)
import Model.ReadPages (readPages)
import System.IO (hSetEncoding, stdout, utf8)

main :: IO ()
main = do
  hSetEncoding stdout utf8
  pages <- readPages
  let cs = claims (concatMap (terms . snd) pages)
      rows = [(file, ts) | (file, page) <- pages, let ts = filter (not . null . formulas) (terms page), not (null ts)]
      status t = let named = filter ((== termName t) . term) cs in (termName t, not (null named), all holds named)
  forM_ rows $ \(file, ts) -> do
    let st = map status ts
        done = [n | (n, True, True) <- st]
        failing = [n | (n, True, False) <- st]
        open = [n | (n, False, _) <- st]
    putStrLn (file ++ ": " ++ show (length done) ++ "/" ++ show (length ts) ++ " checked")
    unless (null failing) (putStrLn ("  ❌ failing: " ++ intercalate ", " failing))
    unless (null open) (putStrLn ("  unchecked: " ++ intercalate ", " open))
  let total = sum (map (length . snd) rows)
      checked = length [() | (_, ts) <- rows, (_, True, True) <- map status ts]
  putStrLn ("\n" ++ show checked ++ "/" ++ show total ++ " terms with a formula checked")
