-- | What the 01-math pages claim, each tied to its `Term` and checked on the model.
module Model.Claims (Claim (..), claims) where

import Model.Claims.Arithmetic (arithmeticClaims)
import Model.Claims.Aton (atonClaims)
import Model.Claims.Collections (collectionsClaims)
import Model.Claims.Composition (compositionClaims)
import Model.Claims.Consts (Claim (..))
import Model.Claims.Graphs (graphsClaims)
import Model.Claims.Language (languageClaims)
import Model.Claims.Numerals (numeralsClaims)
import Model.Claims.Probability (probabilityClaims)
import Model.Claims.Randomness (randomnessClaims)
import Model.Claims.Sequences (sequencesClaims)
import Model.Claims.Sets (setsClaims)
import Model.Claims.Spaces (spacesClaims)
import Model.Claims.Structures (structuresClaims)
import Model.Page (Term)

-- | Every claim, in the pages' order; the Aton page's Logitrons are read from the pages' `terms`.
claims :: [Term] -> [Claim]
claims ts =
  concat
    [ atonClaims ts,
      setsClaims,
      collectionsClaims,
      compositionClaims,
      numeralsClaims,
      sequencesClaims,
      arithmeticClaims,
      graphsClaims,
      spacesClaims,
      structuresClaims,
      languageClaims,
      probabilityClaims,
      randomnessClaims
    ]
