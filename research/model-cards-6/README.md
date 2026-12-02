# Model cards compared, pack 6

Candidate research prepared by Codex (GPT family) under H9, checked by Claude (cross-family check of 2026-11-16) and corrected after the check and the maintainer’s answers of 2026-11-16 (corrections.json). No human review.

The [population update](population-update.md) reconciles the November 4 population with the admitted collection and records the November search.

- [Pack](pack.md) ([JSON](pack.json)); [drafts](drafts/); [quotation verification](verification.json).
- [Codex notes](codex-notes.md) records retrieval and scope questions for the checker and maintainer.

50 of 50 remaining cards drafted; 0 pending in this checkout. The card cells refer to the expressions read.

From the worktree, run **node research/model-cards-6/build.mjs --complete** to rebuild and verify the complete pack. The ignored cache holds the saved bodies and extraction layers. Set **MODEL_CARDS_CACHE** if it lives elsewhere. To refresh text from the saved bodies, run **python research/model-cards-6/extract.py <cache-directory>** (PyMuPDF and lxml).

To regenerate the input drafts, run the Node scripts in this order: **population.mjs**, **archive-xai.mjs**, **google-reports.mjs**, **meta.mjs**, **anthropic-b.mjs**, **openai-e.mjs**. Run the build after editing the draft inputs. The shorter lettered scripts reproduce intermediate checkpoints.
