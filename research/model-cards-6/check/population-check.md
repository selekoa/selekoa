# Pack 6 cross-family check: population and copies

Checked by Claude on 2026-11-16, before any cell draft or pack file was opened.

## Rule 1a

Every one of the 50 remaining documents names its developer's framework in the saved copy (term search over the extracted text: Responsible Scaling Policy, Frontier Safety Framework, Preparedness Framework, Advanced AI Scaling Framework), except the two pre-framework places, PaliGemma (1) and Grok-1, which take their places under P2 and P5. Nine Anthropic cards also name the Frontier Compliance Framework.

## Missing cards

Indexes re-read by direct HTTP on 2026-11-16: Anthropic system cards, Google DeepMind model cards and frontier safety, the OpenAI Deployment Safety Hub, xAI safety, Microsoft AI models news. Meta's research index answered HTTP 400; Codex's saved copy of it was read instead.

- **Since 2026-11-04.** Anthropic: Fable 5.2 and Mythos 5.2 (in). Google DeepMind: Gemini 4 Hydrogen card (in), Gemini 4 Carbon report (in), Carbon card (out, see below), Gemini Omni 1.2 Flash (out under 2a). OpenAI: GPT-6 Cyber (in), ChatGPT Images 2.6 (out under 2a). xAI and Microsoft: none new. No qualifying card is missing.
- **Before 2026-11-04.** The hub and index entries not in the population (GPT-Rosalind-6 addendum, GPT-Live-1.1, Gemini Audio, Image and Omni cards, Gemma 4, Gemini Robotics-ER 1.6 and 2, MAI-Code-1.1-Flash, Grok 4.5, Grok 4 Fast, Grok Code Fast 1) are all recorded as outside 2a or as not citing a framework in `research/model-cards-2/population.md` and its cross-family check of 2026-11-04. Not re-litigated here.
- **Meta's Contemplating report** (2026-06-03) was missed by the November 4 population and is correctly added: it names the Advanced AI Scaling Framework (p. 4 link).

## Gemini 4 Carbon model card

The card (published 10 November 2026) does not name the Frontier Safety Framework. Its Frontier Safety Assessment section points to the Carbon Safety & Security Report, and its safeguards paragraph says "we strengthened Frontier Safety safeguards for Chemical, Biological, Radiological, and Nuclear (CBRN) and cybersecurity misuse". "Frontier Safety" here is a team or programme name, not the framework's title. Under P4 the card stays out and the report is the row. Agreed with the population update.

## Copies

`rehash.mjs` re-hashed every saved copy in `drafts/sources-*.json` (`rehash.json`): 50 of 50 match the recorded SHA-256. The archived PaliGemma (capture 20240515003852) and Grok-1 (capture 20231105060613) copies are byte-identical to the replays saved in the earlier recheck retrieval.
