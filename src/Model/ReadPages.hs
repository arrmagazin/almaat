module Model.ReadPages (mathDir, markdownFiles, readUtf8, readPages) where

import Data.List (isSuffixOf, sort)
import Model.Page (Page)
import Model.ParsePage (parsePage)
import System.Directory (doesDirectoryExist, listDirectory)
import System.FilePath ((</>))
import System.IO (IOMode (ReadMode), hGetContents', hSetEncoding, utf8, withFile)

-- | The folder of the 01-math pages, from the book's root.
mathDir :: FilePath
mathDir = "docs" </> "01-math"

-- | Every `.md` file under `dir`, by its path under it, sorted.
markdownFiles :: FilePath -> IO [FilePath]
markdownFiles dir = sort . filter (".md" `isSuffixOf`) <$> walk ""
  where
    walk rel = concat <$> (listDirectory (dir </> rel) >>= mapM (entry . (rel </>)))
    entry p = do
      folder <- doesDirectoryExist (dir </> p)
      if folder then walk p else pure [p]

readUtf8 :: FilePath -> IO String
readUtf8 p = withFile p ReadMode (\h -> hSetEncoding h utf8 >> hGetContents' h)

-- | Every 01-math page, by its path under `docs/01-math`, as entities.
readPages :: IO [(FilePath, Page)]
readPages = markdownFiles mathDir >>= mapM (\f -> readUtf8 (mathDir </> f) >>= either (failOn f) (pure . (,) f) . parsePage)
  where
    failOn f e = ioError (userError (f ++ ": " ++ e))
