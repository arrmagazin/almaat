-- | `npm run check:model`: every claim holds on the model, and every 01-math page keeps the page shape.
module Main (main) where

import Control.Exception (SomeException, evaluate, try)
import Control.Monad (unless)
import Data.List (find, isPrefixOf)
import Model.Claims (Claim (..), claims)
import Model.Page
import Model.ParsePage (parsePage)
import Model.ReadPages (mathDir, markdownFiles, readUtf8)
import System.Exit (exitFailure)
import System.FilePath ((</>))
import System.IO (hSetEncoding, stdout, utf8)

-- | Terms with a formula that some claim checks: raise it as claims grow, never lower it.
floorChecked :: Int
floorChecked = 182

main :: IO ()
main = do
  hSetEncoding stdout utf8
  files <- markdownFiles mathDir
  markdowns <- mapM (\f -> (,) f <$> readUtf8 (mathDir </> f)) files
  aton <- either fail pure . parsePage =<< readUtf8 (mathDir </> "00-aton.md")
  let pages = [(f, p) | (f, md) <- markdowns, Right p <- [parsePage md]]
      cs = claims (concatMap (terms . snd) pages)
  results <- sequence (claimChecks pages cs ++ pageChecks markdowns aton)
  let failed = length (filter not results)
  putStrLn (show (length results - failed) ++ " pass, " ++ show failed ++ " fail")
  unless (failed == 0) exitFailure

claimChecks :: [(FilePath, Page)] -> [Claim] -> [IO Bool]
claimChecks pages cs =
  [check ("every claim holds on the model > " ++ term c ++ ": " ++ says c) (holds c) | c <- cs]
    ++ [ check ("every claim names a term of 01-math, not " ++ show unnamed) (null unnamed),
         check ("at least " ++ show floorChecked ++ " terms with a formula are checked, " ++ show (length checked)) (length checked >= floorChecked)
       ]
  where
    names = map termName (concatMap (terms . snd) pages)
    unnamed = [term c | c <- cs, term c `notElem` names]
    checked = [t | (_, p) <- pages, t <- terms p, not (null (formulas t)), termName t `elem` map term cs]

pageChecks :: [(FilePath, String)] -> Page -> [IO Bool]
pageChecks markdowns aton =
  [ check ("every 01-math page round-trips through its entities > " ++ f) (roundTrips md)
  | (f, md) <- markdowns
  ]
    ++ [ check
           "the entities of the Aton page > a term holds its gloss, definition and formula"
           ( fmap gloss (named "Puston") == Just " (short `Z`)"
               && fmap definition (named "Puston") == Just "`Aton` that *always* responds with itself."
               && fmap (map code . formulas) (named "Puston") == Just ["Z { * -> Z }"]
           ),
         check
           "the entities of the Aton page > a formula keeps its tail, a term its notes"
           ( fmap (map after . formulas) (named "Law") == Just [" — infix `D :: E<D>`", " — infix `D<p> :: E<D<p>>`"]
               && fmap (length . notes) (named "Nil") == Just 1
           ),
         check "a page built in code renders as markdown" (render demo == demoMarkdown && fmap render (parsePage (render demo)) == Right (render demo))
       ]
  where
    roundTrips md = case parsePage md of
      Right page -> render page == md && length (terms page) == length (filter (": " `isPrefixOf`) (lines md))
      Left _ -> False
    named n = find ((== n) . termName) (terms aton)
    demo =
      Page
        "Demo"
        "A demo page."
        ["math", "demo"]
        [ Heading 2 "Start",
          Defines (Term "Proston" " (short `U`)" "`Aton` that *always* responds with `Arg`." [Formulas [Right (Formula "U { * -> * }" "")], Note "the universal `Identity`."]),
          Rule
        ]
    demoMarkdown =
      "---\ntitle: \"Demo\"\ndescription: \"A demo page.\"\nkeywords: [math, demo]\n---\n## Start\n\nProston (short `U`)\n: `Aton` that *always* responds with `Arg`.\n\n> `U { * -> * }`\n\n*NOTE*: the universal `Identity`.\n\n---\n"

-- | Runs one check, a failure or an exception printed with its label.
check :: String -> Bool -> IO Bool
check label ok = do
  result <- try (evaluate ok)
  case result of
    Right True -> pure True
    Right False -> putStrLn ("(fail) " ++ label) >> pure False
    Left e -> putStrLn ("(fail) " ++ label ++ ": " ++ show (e :: SomeException)) >> pure False
