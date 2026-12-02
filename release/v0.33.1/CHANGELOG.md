# Selekoa dataset v0.33.1 (2026-11-14)

Compared with v0.33.0. A changed record is one whose released JSON differs in any field.

| Record type | Added | Changed | Removed | In this release |
| --- | ---: | ---: | ---: | ---: |
| Entities | 0 | 0 | 0 | 2,353 |
| Claims | 0 | 25 | 0 | 7,170 |
| Evidence | 5 | 11 | 5 | 9,842 |
| Sources | 0 | 0 | 0 | 2,228 |
| Collections | 0 | 2 | 0 | 20 |

## Added

### Evidence (5)

`evidence-am-u12-buba-2021-ml-risk-models-consultation-question`, `mc-ev-cell-anthropic-claude-haiku-4-5-q02`, `mc-ev-cell-anthropic-claude-opus-4-1-q15`, `mc-ev-cell-anthropic-claude-opus-4-6-q02-3`, `mc-ev-cell-anthropic-claude-sonnet-4-5-q02`

## Changed

### Claims (25)

`am-u12-boe-2019-proudman-managing-machines`, `am-u12-buba-2021-ml-risk-models-consultation`, `am-u12-dnb-2019-ai-principles`, `am-u12-fsi-2021-insights-35`, `am-u12-pbc-2019-fintech-plan-contests`, `fl-cn-labelling-standards`, `mc-cell-anthropic-claude-haiku-4-5-q02`, `mc-cell-anthropic-claude-haiku-4-5-q10`, `mc-cell-anthropic-claude-haiku-4-5-q14`, `mc-cell-anthropic-claude-opus-4-1-q15`, `mc-cell-anthropic-claude-opus-4-6-q02`, `mc-cell-anthropic-claude-sonnet-4-5-q02`, `mc-cell-gdm-gemini-2-5-deep-think-q02`, `mc-cell-gdm-gemini-2-5-deep-think-q10`, `mc-cell-gdm-gemini-2-5-deep-think-q13`, `mc-cell-gdm-gemini-2-5-deep-think-q14`, `mc-cell-gdm-gemini-2-5-flash-lite-q01`, `mc-cell-meta-muse-wonder-and-muse-wonder-full-q09`, `mc-cell-meta-muse-wonder-and-muse-wonder-full-q10`, `mc-cell-meta-muse-wonder-and-muse-wonder-full-q14`, `mc-cell-openai-o3-mini-q02`, `mc-cell-openai-o3-mini-q11`, `mc-cell-openai-o3-mini-q14`, `mc-cell-openai-o3-mini-q15`, `pr-a-turing-1950-imitation-game`

### Evidence (11)

`evidence-fl-cn-labelling-issued-2`, `evidence-pr-a-turing-1950-imitation-game-1`, `mc-ev-cell-anthropic-claude-haiku-4-5-q10`, `mc-ev-cell-anthropic-claude-haiku-4-5-q14`, `mc-ev-cell-gdm-gemini-2-5-deep-think-q10`, `mc-ev-cell-gdm-gemini-2-5-deep-think-q11-1`, `mc-ev-cell-gdm-gemini-2-5-deep-think-q14`, `mc-ev-cell-meta-muse-wonder-and-muse-wonder-full-q09`, `mc-ev-cell-meta-muse-wonder-and-muse-wonder-full-q10`, `mc-ev-cell-meta-muse-wonder-and-muse-wonder-full-q14`, `mc-ev-cell-openai-o3-mini-q14`

### Collections (2)

`compare/model-cards`, `propositions/ai-and-money`

## Removed

### Evidence (5)

- `mc-ev-cell-anthropic-claude-haiku-4-5-q02-1`: Removed on 2026-11-14 (pattern of the blind audit of v0.33.0, maintainer answer 1): it quoted the card’s statement that the model has been deployed, which gives no release date, timing or form; Claude Haiku 4.5 Q02 is now a recorded absence resting on mc-ev-cell-anthropic-claude-haiku-4-5-q02.
- `mc-ev-cell-anthropic-claude-opus-4-1-q15-1`: Removed on 2026-11-14 (blind audit of v0.33.0, material error, maintainer answer 1): it quoted the addendum’s reference to the Claude 4 card’s safeguards decision, not a release decision for Claude Opus 4.1; Q15 is now a recorded absence resting on mc-ev-cell-anthropic-claude-opus-4-1-q15.
- `mc-ev-cell-anthropic-claude-opus-4-6-q02-1`: Removed on 2026-11-14 (pattern of the blind audit of v0.33.0, maintainer answer 1): it quoted the card’s statement that the model has been deployed, which gives no release date, timing or form; Claude Opus 4.6 Q02 stays partly, resting on mc-ev-cell-anthropic-claude-opus-4-6-q02-3, which names the model’s public API.
- `mc-ev-cell-anthropic-claude-opus-4-6-q02-2`: Removed on 2026-11-14 (pattern of the blind audit of v0.33.0, maintainer answer 1): it quoted a sentence timing a report against the launch, not the model’s release; Claude Opus 4.6 Q02 stays partly, resting on mc-ev-cell-anthropic-claude-opus-4-6-q02-3, which names the model’s public API.
- `mc-ev-cell-anthropic-claude-sonnet-4-5-q02-1`: Removed on 2026-11-14 (blind audit of v0.33.0, material error, maintainer answer 1): it quoted the card’s statement that the model has been deployed, which gives no release date, timing or form; Claude Sonnet 4.5 Q02 is now a recorded absence resting on mc-ev-cell-anthropic-claude-sonnet-4-5-q02.
