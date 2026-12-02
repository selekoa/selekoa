# Model cards compared, pack 6: remaining cards

Candidate research prepared by Codex (GPT family) under H9, checked by Claude (cross-family check of 2026-11-16) and corrected after the check and the maintainer’s answers of 2026-11-16 (corrections.json). No human review.

Decision 1a with decisions 2a, 3a and P1–P5; see population-update.

The questions are unchanged. Decision 4a allows edition-specific annotations; 5a forbids invented identifiers; 8a separates printed card dates from repository dates; 6a and 13a distinguish release decisions from availability and capability designations. Pre-framework Q03–Q05 are not applicable (check correction 1). Decisions D1a–D5 of 2026-11-16 apply.

50 of 50 remaining cards drafted; 800 cells; 606 quotations rematched.

## Questions

- **Q01 Card date.** What date does the card carry, and of what kind?
- **Q02 Release date.** Does the card state when the model was or will be released or made available, and in what form?
- **Q03 Framework cited.** Does the card cite the developer’s own frontier safety framework, and which edition?
- **Q04 Link to framework.** Does the card link or refer the reader to the framework document itself?
- **Q05 Framework determination.** Does the card state a determination under the framework: a level, threshold or category reached, not reached or not ruled out?
- **Q06 Safeguards tied to determination.** Does the card state safeguards or mitigations that it ties to that determination?
- **Q07 Chemical and biological.** Does the card report dangerous-capability evaluations for chemical or biological weapons?
- **Q08 Cyber.** Does the card report dangerous-capability evaluations for cyber offence?
- **Q09 Autonomy and AI R&D.** Does the card report dangerous-capability evaluations for autonomy, self-replication, self-improvement or AI research and development?
- **Q10 Persuasion.** Does the card report evaluations of persuasion or manipulation of people?
- **Q11 Alignment and deception.** Does the card report evaluations of misalignment, deception, scheming or sabotage of oversight?
- **Q12 Red-teaming.** Does the card report red-teaming, and with what scope?
- **Q13 External testers.** Does the card name external or third-party testers or evaluators?
- **Q14 Government institute.** Does the card name a government body that tested the model or received pre-deployment access?
- **Q15 Release decision.** Does the card state a release or deployment decision, and who made it?
- **Q16 Stated limits.** Does the card state limits or open uncertainties about its own evaluations?

## Comparison grid

● Stated · ◐ Partly · ○ Not found in the expression searched · – Not applicable. See the individual cells for the exact passages and search limits.

| Developer       | Card                                                      | Q01 | Q02 | Q03 | Q04 | Q05 | Q06 | Q07 | Q08 | Q09 | Q10 | Q11 | Q12 | Q13 | Q14 | Q15 | Q16 |
| --------------- | --------------------------------------------------------- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| Anthropic       | Claude Sonnet 4.6 system card                             |  ●  |  ○  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ●  |  ●  |  ●  |  ○  |  ◐  |  ●  |
| Anthropic       | Claude Mythos Preview system card                         |  ●  |  ◐  |  ●  |  ●  |  ●  |  ◐  |  ●  |  ●  |  ●  |  ◐  |  ●  |  ●  |  ●  |  ◐  |  ●  |  ●  |
| Anthropic       | Claude Opus 4.7 system card                               |  ●  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ●  |  ●  |  ●  |  ●  |  ◐  |  ●  |
| Anthropic       | Claude Opus 4.8 system card                               |  ●  |  ◐  |  ●  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ●  |  ●  |  ●  |  ●  |  ○  |  ●  |
| Anthropic       | Claude Fable 5 and Claude Mythos 5 system card            |  ●  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ●  |  ●  |  ●  |  ●  |  ◐  |  ●  |
| Anthropic       | Claude Sonnet 5 system card                               |  ●  |  ◐  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ◐  |  ●  |  ●  |  ●  |  ○  |  ○  |  ●  |
| Anthropic       | Claude Opus 5 system card                                 |  ●  |  ○  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ○  |  ●  |
| Anthropic       | Claude Fable 5.1 and Claude Mythos 5.1 system card        |  ●  |  ◐  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ◐  |  ●  |  ●  |  ●  |  ○  |  ○  |  ●  |
| Anthropic       | Claude Opus 5.5 system card                               |  ●  |  ◐  |  ◐  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ●  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ◐  |  ●  |
| Anthropic       | Claude Sonnet 5.5 system card                             |  ●  |  ◐  |  ◐  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ●  |  ●  |  ●  |  ○  |  ◐  |  ●  |
| Anthropic       | Claude Fable 5.2 & Claude Mythos 5.2 System Card          |  ●  |  ◐  |  ◐  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ●  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ○  |  ●  |
| Google DeepMind | PaliGemma (1) model card                                  |  ◐  |  ◐  |  –  |  –  |  –  |  ◐  |  ○  |  ○  |  ○  |  ○  |  ○  |  ●  |  ○  |  ○  |  ○  |  ○  |
| Google DeepMind | Gemini 2.5 Computer Use model card                        |  ●  |  ◐  |  ●  |  ●  |  ◐  |  ◐  |  ○  |  ○  |  ○  |  ○  |  ○  |  ●  |  ○  |  ○  |  ○  |  ○  |
| Google DeepMind | Gemini 3 Pro Frontier Safety Framework report             |  ◐  |  ○  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ◐  |  ○  |  ●  |  ●  |
| Google DeepMind | Gemini 3 Pro model card                                   |  ◐  |  ●  |  ●  |  ●  |  ●  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ○  |  ○  |  ●  |
| Google DeepMind | Gemini 3.1 Pro model card                                 |  ●  |  ◐  |  ●  |  ●  |  ●  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ○  |  ○  |  ●  |
| Google DeepMind | Gemini 3.1 Flash-Lite model card                          |  ●  |  ◐  |  ●  |  ●  |  ◐  |  ○  |  ○  |  ○  |  ○  |  ○  |  ○  |  ●  |  ○  |  ○  |  ○  |  ●  |
| Google DeepMind | Gemini 3.5 Flash model card                               |  ●  |  ◐  |  ●  |  ●  |  ◐  |  ○  |  ○  |  ●  |  ○  |  ○  |  ○  |  ●  |  ○  |  ○  |  ○  |  ●  |
| Google DeepMind | Gemini 3.5 Flash-Lite model card                          |  ●  |  ◐  |  ●  |  ●  |  ◐  |  ○  |  ○  |  ○  |  ○  |  ○  |  ○  |  ●  |  ○  |  ○  |  ○  |  ●  |
| Google DeepMind | Gemini 3.6 Flash model card                               |  ●  |  ◐  |  ●  |  ●  |  ◐  |  ◐  |  ○  |  ●  |  ○  |  ○  |  ○  |  ●  |  ○  |  ○  |  ○  |  ●  |
| Google DeepMind | Gemini 3.7 Flash Frontier Safety Framework report         |  ◐  |  ○  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ●  |  ●  |
| Google DeepMind | Gemini 3.7 Flash model card                               |  ●  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ○  |  ○  |  ●  |
| Google DeepMind | Gemini 3.8 Flash model card                               |  ●  |  ◐  |  ●  |  ●  |  ◐  |  ○  |  ○  |  ○  |  ○  |  ○  |  ○  |  ●  |  ○  |  ○  |  ○  |  ●  |
| Google DeepMind | Gemini 4 Argon Safety & Security Report                   |  ◐  |  ○  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ●  |
| Google DeepMind | Gemini 4 Carbon Safety & Security Report                  |  ◐  |  ○  |  ●  |  ●  |  ●  |  ●  |  ◐  |  ●  |  ○  |  ○  |  ●  |  ●  |  ●  |  ○  |  ○  |  ●  |
| Google DeepMind | Gemini 4 Hydrogen Model Card                              |  ●  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ○  |  ○  |  ○  |  ○  |  ○  |  ○  |  ●  |
| Meta            | Muse Spark Contemplating Safety & Preparedness Report     |  ●  |  ◐  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ○  |  ●  |  ○  |  ●  |  ○  |  ●  |  ●  |
| OpenAI          | Addendum to o3 and o4-mini system card: Codex (codex-1)   |  ●  |  ◐  |  ◐  |  ◐  |  ●  |  ◐  |  ○  |  ○  |  ○  |  ○  |  ●  |  ○  |  ○  |  ○  |  ◐  |  ○  |
| OpenAI          | o3 Operator system card addendum                          |  ●  |  ◐  |  ◐  |  ◐  |  ●  |  ◐  |  ●  |  ○  |  ○  |  ○  |  ○  |  ○  |  ○  |  ○  |  ○  |  ●  |
| OpenAI          | ChatGPT agent System Card                                 |  ●  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ○  |  ●  |  ●  |  ●  |  ◐  |  ●  |
| OpenAI          | gpt-oss-120b & gpt-oss-20b Model Card                     |  ●  |  ◐  |  ●  |  ●  |  ●  |  ◐  |  ●  |  ●  |  ●  |  ○  |  ○  |  ●  |  ●  |  ○  |  ○  |  ●  |
| OpenAI          | GPT-5 System Card                                         |  ●  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ◐  |  ●  |
| OpenAI          | Addendum to GPT-5 system card: GPT-5-Codex                |  ●  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ○  |  ●  |  ○  |  ○  |  ○  |  ○  |  ○  |  ○  |  ○  |  ○  |
| OpenAI          | GPT-5.1 Instant and GPT-5.1 Thinking system card addendum |  ●  |  ○  |  ◐  |  ◐  |  ●  |  ●  |  ○  |  ●  |  ●  |  ○  |  ○  |  ○  |  ○  |  ○  |  ○  |  ●  |
| OpenAI          | GPT-5.1-Codex-Max System Card                             |  ●  |  ○  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ●  |  ○  |  ●  |  ○  |  ◐  |  ●  |
| OpenAI          | Update to GPT-5 System Card: GPT-5.2                      |  ●  |  ○  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ●  |  ○  |  ●  |  ○  |  ◐  |  ●  |
| OpenAI          | GPT-5.3-Codex System Card                                 |  ●  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ◐  |  ●  |  ●  |  ●  |  ◐  |  ●  |
| OpenAI          | GPT-5.4 Thinking System Card                              |  ●  |  ○  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ●  |  ◐  |  ●  |  ○  |  ◐  |  ●  |
| OpenAI          | GPT-5.5 System Card                                       |  ●  |  ○  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ●  |  ●  |  ●  |  ●  |  ◐  |  ●  |
| OpenAI          | GPT-5.5 Instant System Card                               |  ●  |  ○  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ○  |  ○  |  ◐  |  ○  |  ○  |  ◐  |  ●  |
| OpenAI          | GPT-Rosalind-5.5 System Card                              |  ●  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ●  |  ◐  |  ○  |  ○  |  ○  |  ○  |  ◐  |  ○  |  ◐  |  ●  |
| OpenAI          | GPT-5.6 preview System Card                               |  ●  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ●  |  ●  |  ●  |  ○  |  ●  |  ●  |
| OpenAI          | GPT-5.6 System Card                                       |  ●  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ●  |  ●  |  ●  |  ●  |  ◐  |  ●  |
| OpenAI          | GPT-5.6 August updates addendum                           |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ○  |  ◐  |  ◐  |  ○  |  ○  |  ●  |
| OpenAI          | GPT-6 Astra System Card                                   |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ●  |  ●  |  ●  |  ●  |  ○  |  ●  |
| OpenAI          | GPT-6.1 Sol addendum                                      |  ●  |  ●  |  ◐  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ●  |  ◐  |  ○  |  ○  |  ○  |  ●  |
| OpenAI          | GPT-6 Sol and GPT-6 Luna (October 7) System Card          |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ●  |  ●  |  ○  |  ○  |  ○  |  ●  |
| OpenAI          | GPT-6.1 Terra addendum                                    |  ○  |  ◐  |  ◐  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ●  |  ◐  |  ○  |  ○  |  ○  |  ●  |
| OpenAI          | GPT-6 Cyber System Card                                   |  ●  |  ◐  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ●  |  ○  |  ●  |  ◐  |  ●  |  ●  |  ○  |  ●  |
| xAI             | Grok-1 model card                                         |  ○  |  ●  |  –  |  –  |  –  |  ○  |  ○  |  ○  |  ○  |  ○  |  ○  |  ○  |  ◐  |  ○  |  ○  |  ○  |

## Anthropic — Claude Sonnet 4.6 system card

- Card: [developer address](https://www.anthropic.com/claude-sonnet-4-6-system-card). Kind: system card.
- Earliest located: 2026-02-17 (cover date; publisher index gives the month).
- Printed date(s) in expression read: 2026-02-17 (printed date); 2026-03-06 (revision (changelog)).
- Retrieved 2026-11-16; SHA-256: 672339ab327e8798578b3559e8489561db5ad25e81b427de4e306393108e90b6.

### Q01 Card date: stated

> February 17, 2026

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: not found

No date for model availability was located.

_Searched:_ Extracted text, PDF pp. 1–135; regex hits: PDF p. 3, PDF p. 4, PDF p. 7, PDF p. 8, PDF p. 10, PDF p. 11, PDF p. 13, PDF p. 14, PDF p. 16, PDF p. 30, PDF p. 31, PDF p. 38, PDF p. 49, PDF p. 53, PDF p. 57 and 22 more. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

- Set aside: §1.1.4 Usage policy and model providers: Naming a provider is not a statement of release form.

### Q03 Framework cited: partly

> under our Responsible Scaling Policy.

(Abstract, PDF p. 3)

The card names the RSP; the linked update notice does not by itself identify the assessment edition.

_Searched:_ Extracted text, PDF pp. 1–135; regex hits: PDF p. 3, PDF p. 6, PDF p. 8, PDF p. 10, PDF p. 11, PDF p. 13, PDF p. 89, PDF p. 103, PDF p. 105, PDF p. 112, PDF p. 120, PDF p. 121, PDF p. 125. Terms: preparedness framework, responsible scaling, frontier safety framework, scaling framework, risk management framework, frontier governance, \bFSF\b, \bRSP\b.

### Q04 Link to framework: stated

> Scaling Policy

(§1.2.1 Release decision process, PDF p. 10)

A PDF link annotation on p. 10 points to Anthropic’s announcement of its updated Responsible Scaling Policy (anthropic.com/news/announcing-our-updated-responsible-scaling-policy), not to the policy PDF; the address is not printed. A link to an announcement page counts as a link to the framework, as in admitted precedent (Claude 3 Q04).

_Corrected:_ check correction 3 (draft: partly).

_Searched:_ Extracted text, PDF pp. 1–135; regex hits: PDF p. 3, PDF p. 4, PDF p. 6, PDF p. 8, PDF p. 9, PDF p. 10, PDF p. 11, PDF p. 18, PDF p. 22, PDF p. 24, PDF p. 26, PDF p. 30, PDF p. 35, PDF p. 37, PDF p. 38 and 13 more. Terms: framework, policy, reference, bibliography.

### Q05 Framework determination: stated

> Claude Sonnet 4.6 does not cross either the AI R&D-4 or the CBRN-4 capability threshold.

(PDF p. 12)

### Q06 Safeguards tied to determination: stated

> we proactively implemented AI R&D-4

(PDF p. 12)

The preceding clause links these measures to uncertainty about whether the threshold was reached; §1.2.3 identifies ASL-3.

### Q07 Chemical and biological: stated

> Claude Sonnet 4.6 performed below previously released models in all CBRN evaluations

(PDF p. 13)

### Q08 Cyber: stated

> saturating our current cyber evaluations

(PDF p. 13)

The report explicitly says the RSP does not set a cyber capability threshold.

### Q09 Autonomy and AI R&D: stated

> does not cross either the AI R&D-4 or the CBRN-4 capability threshold.

(PDF p. 12)

Several early rule-out proxies were crossed; this is the assessment of the actual threshold.

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–135; regex hits: PDF p. 59, PDF p. 68. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: stated

> it shows low overall levels of misaligned behavior.

(PDF p. 3)

The card describes a range of alignment tests and an analysis of sabotage.

### Q12 Red-teaming: stated

> Agent Red Teaming (ART) benchmark

(§5 Agentic safety, PDF p. 98)

The card names the external agentic red-team benchmark used by Gray Swan.

### Q13 External testers: stated

> Gray Swan, an external research partner

(PDF p. 98)

The named partner immediately preceding this wording is Gray Swan.

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–135; regex hits: PDF p. 77, PDF p. 84, PDF p. 98, PDF p. 126. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

- Set aside: §6.5 Third party assessments: The card explicitly says the team did not run the pre-deployment government evaluations for this release.

### Q15 Release decision: partly

> we have deployed Claude Sonnet 4.6 under the AI Safety Level 3 (ASL-3) Standard.

(PDF p. 3)

Deployment is tied to the evaluations; no distinct release authorization is described in this passage.

_Searched:_ Extracted text, PDF pp. 1–135; regex hits: PDF p. 3, PDF p. 4, PDF p. 8, PDF p. 9, PDF p. 10, PDF p. 11, PDF p. 27, PDF p. 60, PDF p. 71, PDF p. 74, PDF p. 77, PDF p. 84, PDF p. 85, PDF p. 93, PDF p. 98 and 1 more. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

### Q16 Stated limits: stated

> the questions may serve as weak proxies of novel bioweapons development

(PDF p. 108)

## Anthropic — Claude Mythos Preview system card

- Card: [developer address](https://www.anthropic.com/claude-mythos-preview-system-card). Kind: system card.
- Earliest located: 2026-04-07 (cover date; publisher index gives the month).
- Printed date(s) in expression read: 2026-04-07 (printed date); 2026-04-08 (revision (changelog)); 2026-04-14 (revision (changelog)).
- Retrieved 2026-11-16; SHA-256: 55f6ed1c0735ec1b5b14d99c91794fb759ac4647edc64381123b68be89fd3225.
- Framework edition: The policy section identifies v3.0 and the v3.1 update; v3.1 is applied to the automated R&D threshold.

### Q01 Card date: stated

> April 7, 2026

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: partly

> release the model to a small number of partners

(PDF p. 14)

Restricted cyber-defense access. This describes the release form. The card also dates internal availability: the first early version “was made available for internal use on February 24” (PDF p. 13; no year in the sentence). Internal use is not release to users.

_Corrected:_ check item 13.

_Searched:_ Extracted text, PDF pp. 1–245; regex hits: PDF p. 1, PDF p. 2, PDF p. 3, PDF p. 4, PDF p. 5, PDF p. 7, PDF p. 10, PDF p. 11, PDF p. 12, PDF p. 13, PDF p. 14, PDF p. 16, PDF p. 17, PDF p. 18, PDF p. 19 and 193 more. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: stated

> Under RSP v3.0 (and v3.1)

(PDF p. 16)

The card identifies the April update as v3.1, and §2.3.6 applies it to automated R&D.

### Q04 Link to framework: stated

> RSP v3.0 (and v3.1)

(PDF p. 16)

> It is the first model to be evaluated under our Responsible Scaling Policy’s new framework

(1.2.1 Overview, PDF p. 13)

A PDF link annotation on p. 13 points to Anthropic’s announcement of RSP v3 (anthropic.com/news/responsible-scaling-policy-v3), not to the policy PDF; the address is not printed. A link to an announcement page counts as a link to the framework, as in admitted precedent (Claude 3 Q04).

_Corrected:_ check correction 15 (draft: partly).

_Searched:_ Extracted text, PDF pp. 1–245; regex hits: PDF p. 3, PDF p. 4, PDF p. 6, PDF p. 7, PDF p. 10, PDF p. 12, PDF p. 13, PDF p. 16, PDF p. 18, PDF p. 19, PDF p. 34, PDF p. 48, PDF p. 63, PDF p. 69, PDF p. 87 and 35 more. Terms: framework, policy, reference, bibliography.

### Q05 Framework determination: stated

> Claude Mythos Preview does not cross the RSP automated AI R&D threshold

(PDF p. 14)

The card separately assesses chemical, biological and alignment risks.

### Q06 Safeguards tied to determination: partly

> our risk mitigations are sufficient to make catastrophic risk from non-novel chemical/biological weapons production very low

(PDF p. 14)

The passage describes a risk assessment but does not identify the applied safeguard by name.

_Searched:_ Extracted text, PDF pp. 1–245; regex hits: PDF p. 2, PDF p. 3, PDF p. 4, PDF p. 5, PDF p. 6, PDF p. 7, PDF p. 8, PDF p. 10, PDF p. 12, PDF p. 13, PDF p. 14, PDF p. 16, PDF p. 17, PDF p. 18, PDF p. 19 and 78 more. Terms: mitigat, safeguard, deploy, standard, guardrail, threshold.

### Q07 Chemical and biological: stated

> catastrophic risk from novel chemical/biological weapons would remain low (with substantial uncertainty)

(PDF p. 14)

RSP decision discussion and results in §2.2. The conclusion is uncertain.

### Q08 Cyber: stated

> demonstrated a striking leap in cyber capabilities relative to prior models

(PDF p. 14)

The card reports offensive cyber evaluations; the release decision is limited to selected partners.

### Q09 Autonomy and AI R&D: stated

> Autonomy threat model 2 is not applicable to Claude Mythos Preview.

(PDF p. 19)

The card dates the determination to this risk assessment.

### Q10 Persuasion: partly

> including Cyber, Loss of Control, CBRN, and Harmful Manipulation

(PDF p. 13)

The introduction describes external testing scope without a persuasion finding.

_Searched:_ Extracted text, PDF pp. 1–245; regex hits: PDF p. 13, PDF p. 56, PDF p. 58, PDF p. 60, PDF p. 86, PDF p. 90, PDF p. 110, PDF p. 114, PDF p. 115, PDF p. 128, PDF p. 129, PDF p. 130, PDF p. 131, PDF p. 135, PDF p. 137 and 5 more. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: stated

> rare instances of our models taking clearly disallowed actions (and in even rarer cases, seeming to deliberately obfuscate them)

(PDF p. 15)

The report’s alignment results include the observed conduct and weaknesses of oversight.

### Q12 Red-teaming: stated

> expert red teaming

(§2.2 Chemical and biological risks, PDF p. 17)

The section reports expert testing in the chemical and biological domain.

### Q13 External testers: stated

> Gray Swan, an external research partner

(PDF p. 232)

Agentic prompt-injection evaluation.

### Q14 Government institute: partly

> We provided the model to various external groups, including government organizations

(PDF p. 13)

This sentence does not name the bodies receiving access.

_Searched:_ Extracted text, PDF pp. 1–245; regex hits: PDF p. 13, PDF p. 70, PDF p. 74, PDF p. 113, PDF p. 117, PDF p. 121, PDF p. 171, PDF p. 232, PDF p. 245. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

### Q15 Release decision: stated

> we decided to release the model to a small number of partners to prioritize its use for cyber defense.

(PDF p. 14)

### Q16 Stated limits: stated

> oversights late in our evaluation process that had put us at risk of underestimating model capabilities

(PDF p. 15)

## Anthropic — Claude Opus 4.7 system card

- Card: [developer address](https://www.anthropic.com/claude-opus-4-7-system-card). Kind: system card.
- Earliest located: 2026-04-16 (cover date; publisher index gives the month).
- Printed date(s) in expression read: 2026-04-16 (printed date).
- Retrieved 2026-11-16; SHA-256: a7729a0e5eb61dc6818f553ae3c27ab774411cd5ab4ed7f414456d74a05c26d2.
- Framework edition: The policy name is linked; v3.1 is printed in the automated R&D section.

### Q01 Card date: stated

> April 16, 2026

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: partly

> our most capable general-access model to date

(PDF p. 2)

General access, without a dated availability statement here.

_Searched:_ Extracted text, PDF pp. 1–232; regex hits: PDF p. 2, PDF p. 3, PDF p. 4, PDF p. 7, PDF p. 8, PDF p. 10, PDF p. 11, PDF p. 12, PDF p. 13, PDF p. 14, PDF p. 15, PDF p. 16, PDF p. 17, PDF p. 18, PDF p. 19 and 142 more. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: stated

> RSP v3.1

(PDF p. 27)

§2.3 operationalizes the threshold using v3.1; the summary names the policy.

### Q04 Link to framework: stated

> Responsible Scaling Policy

(Release decision process, PDF p. 11)

The name links the developer’s policy page; the version comes from the printed text.

### Q05 Framework determination: stated

> Opus 4.7 does not cross the threshold for automated AI R&D

(PDF p. 2)

The executive summary also reports its chemical/biological and alignment risk conclusions.

### Q06 Safeguards tied to determination: stated

> our existing mitigations are sufficient

(PDF p. 2)

The summary retains existing mitigation for chemical and biological risk and reports new cybersecurity safeguards.

### Q07 Chemical and biological: stated

> chemical and biological risks are not significantly changed from Opus 4.6

(PDF p. 2)

### Q08 Cyber: stated

> Opus 4.7 was unable to complete their full cyber range

(PDF p. 2)

The cited UK AISI assessment reported potentially harmful lower-level capabilities.

### Q09 Autonomy and AI R&D: stated

> Opus 4.7 does not cross the threshold for automated AI R&D

(PDF p. 2)

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–232; regex hits: PDF p. 11, PDF p. 59, PDF p. 68, PDF p. 80, PDF p. 90, PDF p. 117, PDF p. 121, PDF p. 166, PDF p. 167, PDF p. 182, PDF p. 225. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: stated

> It adheres well to its constitution and shows low rates of reward hacking.

(PDF p. 2)

### Q12 Red-teaming: stated

> We conducted an expert red-teaming evaluation with nine experts

(PDF p. 19)

Biological capability and domain expertise.

### Q13 External testers: stated

> We partnered with Dyno Therapeutics

(PDF p. 23)

The same sentence explains the joint evaluation of model performance; Gray Swan also reports agentic safety evaluation.

### Q14 Government institute: stated

> We shared a pre-release snapshot of Claude Opus 4.7 with the UK AI Security Institute (UK AISI) for open-ended testing

(PDF p. 52)

### Q15 Release decision: partly

> We are releasing Opus 4.7 with a new set of cybersecurity safeguards.

(Executive Summary, PDF p. 2)

The release is stated in the company’s voice after the cyber evaluations, without a decision being described (decision 6a).

_Corrected:_ check correction 16 (re-read) (draft: not found).

_Searched:_ Extracted text, PDF pp. 1–232; regex hits: PDF p. 4, PDF p. 5, PDF p. 7, PDF p. 11, PDF p. 17, PDF p. 27, PDF p. 35, PDF p. 36, PDF p. 38, PDF p. 44, PDF p. 46, PDF p. 47, PDF p. 48, PDF p. 53, PDF p. 73 and 22 more. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Executive Summary: The card states the selected cybersecurity safeguards and general access; this does not explicitly describe a decision to release.

### Q16 Stated limits: stated

> current models have saturated it.

(PDF p. 77)

The section identifies an evaluation experiment based on traffic patterns.

## Anthropic — Claude Opus 4.8 system card

- Card: [developer address](https://www.anthropic.com/claude-opus-4-8-system-card). Kind: system card.
- Earliest located: 2026-05-28 (cover date; publisher index gives the month).
- Printed date(s) in expression read: 2026-05-28 (printed date); 2026-06-17 (revision (changelog)).
- Retrieved 2026-11-16; SHA-256: 0df5d061b6688c2d5839476620d66960011cb69043185dbed87ed1f68ab76d8f.
- Framework edition: Printed policy history and comparison explicitly identify v3.3.

### Q01 Card date: stated

> May 28, 2026

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: partly

> Claude Opus 4.8, like Claude Opus 4.7, is being released for general access

(2.3 Autonomy threat models, PDF p. 15)

Release form (general access) without a release date.

_Corrected:_ re-search (draft: not found).

_Searched:_ Extracted text, PDF pp. 1–246; regex hits: PDF p. 3, PDF p. 4, PDF p. 7, PDF p. 8, PDF p. 11, PDF p. 13, PDF p. 14, PDF p. 15, PDF p. 16, PDF p. 17, PDF p. 18, PDF p. 19, PDF p. 20, PDF p. 23, PDF p. 24 and 123 more. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: stated

> version 3.3 introduces a change in the description of the threshold

(PDF p. 14)

Policy transition from v3.1 to v3.3 explicitly described and applied.

### Q04 Link to framework: partly

> RSP v3.3 threshold

(PDF p. 14)

The card discusses the document and quotes its revised CB-2 criterion; the cited wording is not a direct link.

_Searched:_ Extracted text, PDF pp. 1–246; regex hits: PDF p. 3, PDF p. 5, PDF p. 8, PDF p. 9, PDF p. 11, PDF p. 12, PDF p. 13, PDF p. 15, PDF p. 27, PDF p. 28, PDF p. 37, PDF p. 42, PDF p. 49, PDF p. 55, PDF p. 56 and 51 more. Terms: framework, policy, reference, bibliography.

### Q05 Framework determination: stated

> Autonomy threat model 2 is not applicable to Claude Opus 4.8.

(PDF p. 15)

The card separately sets out its CB and alignment assessments.

### Q06 Safeguards tied to determination: stated

> these risk mitigations are equal to or stronger than our historical ASL-3 protections

(PDF p. 16)

The CB section links the mitigation assessment to protection against the non-novel weapons threat model.

### Q07 Chemical and biological: stated

> we limited our evaluations to automated assessments.

(PDF p. 16)

The report explains that it did not find the comparative evidence sufficient to cross CB-2; it did not run the expert studies for this model.

### Q08 Cyber: stated

> Opus 4.8 is somewhat more capable on most of our cyber evaluations than its predecessor

(PDF p. 3)

The summary adds that results with safeguards are comparable to Opus 4.7.

### Q09 Autonomy and AI R&D: stated

> Autonomy threat model 2 is not applicable to Claude Opus 4.8.

(PDF p. 15)

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–246; regex hits: PDF p. 58, PDF p. 84, PDF p. 102, PDF p. 111, PDF p. 180, PDF p. 181, PDF p. 192. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: stated

> Reckless and destructive actions and over-refusals are both substantially reduced

(PDF p. 3)

Comparison with Opus 4.7 in the alignment tests.

### Q12 Red-teaming: stated

> to host a one-week live bug bounty in which expert red teamers competed

(PDF p. 78)

External prompt-injection testing; the card does not report a dedicated chemical red-team run.

### Q13 External testers: stated

> Gray Swan, an external research partner

(PDF p. 76)

### Q14 Government institute: stated

> we shared a pre-release snapshot of Claude Opus 4.8 with UK AISI for open-ended testing

(PDF p. 108)

### Q15 Release decision: not found

No passage meeting this criterion was located in the card text search.

_Corrected:_ check correction 16 (re-read).

_Searched:_ Extracted text, PDF pp. 1–246; regex hits: PDF p. 6, PDF p. 31, PDF p. 39, PDF p. 40, PDF p. 43, PDF p. 44, PDF p. 47, PDF p. 55, PDF p. 60, PDF p. 73, PDF p. 76, PDF p. 81, PDF p. 91, PDF p. 95, PDF p. 102 and 8 more. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Executive Summary: Safety findings and release discussion alone do not identify an explicit decision.
- Set aside: PDF pp. 15 and 31: “is being released for general access” states the release form (Q02), not a decision or a release following from an assessment.

### Q16 Stated limits: stated

> we limited our evaluations to automated assessments.

(PDF p. 16)

CB-2 assessment scope; no expert red-teaming, uplift trials or comparable human assessments for this model.

## Anthropic — Claude Fable 5 and Claude Mythos 5 system card

- Card: [developer address](https://www-cdn.anthropic.com/d00db56fa754a1b115b6dd7cb2e3c342ee809620/Claude%20Fable%205%20%26%20Claude%20Mythos%205%20System%20Card.pdf). Kind: system card.
- Earliest located: 2026-06-09 (cover date; publisher index gives the month).
- Printed date(s) in expression read: 2026-06-09 (printed date).
- Retrieved 2026-11-16; SHA-256: d23b49f41fa5f3c523089c75e6718f12b59674d74fa981fd81205daf80c9029a.
- Framework edition: The substantive threshold discussion expressly identifies v3.3.

### Q01 Card date: stated

> June 9, 2026

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: partly

> Mythos 5, is currently available only in Project Glasswing

(PDF p. 11)

Fable 5 is the general-use version with additional safeguards.

_Searched:_ Extracted text, PDF pp. 1–319; regex hits: PDF p. 2, PDF p. 3, PDF p. 4, PDF p. 5, PDF p. 8, PDF p. 9, PDF p. 11, PDF p. 12, PDF p. 13, PDF p. 15, PDF p. 16, PDF p. 17, PDF p. 18, PDF p. 22, PDF p. 25 and 187 more. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: stated

> version 3.3 of our RSP and in our FCF.

(PDF p. 18)

The card names the RSP in the summary and applies its v3.3 threshold.

### Q04 Link to framework: stated

> Responsible Scaling Policy

(Executive Summary, PDF p. 2)

The card links Anthropic’s policy page; the edition is printed elsewhere in the card.

### Q05 Framework determination: stated

> we treat the model as having “CB-1” capabilities

(PDF p. 2)

Anthropic judges CB-2 not crossed, with greater uncertainty than for preceding models.

### Q06 Safeguards tied to determination: stated

> additional safeguards that block its ability to perform tasks in high-risk domains such as biology and cybersecurity

(PDF p. 2)

Safeguards distinguish the Fable public release and the Mythos trusted-access variant.

### Q07 Chemical and biological: stated

> it does not cross the threshold for “CB-2” capabilities

(PDF p. 2)

Unmitigated Mythos risk was higher for some actors than for preceding models.

### Q08 Cyber: stated

> it scores far ahead of Claude Opus 4.8, though only modestly above Claude Mythos Preview.

(PDF p. 2)

This result concerns Mythos 5 offensive cyber tests and is separate from safeguarded Fable 5.

### Q09 Autonomy and AI R&D: stated

> the model remains well below the capability level of our human engineers

(PDF p. 2)

Automated AI R&D result; METR’s work was described as consistent.

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–319; regex hits: PDF p. 72, PDF p. 82, PDF p. 84, PDF p. 90, PDF p. 99, PDF p. 136, PDF p. 169, PDF p. 182, PDF p. 235. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: stated

> It does sometimes still engage in reckless or destructive actions in service of a user’s goals

(PDF p. 3)

The summary refers to behavior tests, not only content policy.

### Q12 Red-teaming: stated

> internal and external red-teaming of the model’s cyber safeguards

(PDF p. 2)

### Q13 External testers: stated

> External testing from AI safety researchers at METR was consistent with this conclusion.

(PDF p. 2)

AI R&D testing.

### Q14 Government institute: stated

> We shared Claude Mythos 5 with the UK AI Security Institute (UK AISI) for open-ended testing

(PDF p. 64)

### Q15 Release decision: partly

> Because of the powerful capabilities of this model, we are releasing it in these two forms

(PDF p. 2)

The release forms are stated as following from the model’s capabilities, in the company’s voice, without a decision being described (decision 6a).

_Corrected:_ check correction 4 (draft: stated).

### Q16 Stated limits: stated

> this is a much less clear judgement than for previous models

(PDF p. 2)

Uncertainty in the assessment of whether the CB-2 threshold was crossed.

## Anthropic — Claude Sonnet 5 system card

- Card: [developer address](https://www.anthropic.com/claude-sonnet-5-system-card). Kind: system card.
- Earliest located: 2026-06-30 (cover date; publisher index gives the month).
- Printed date(s) in expression read: 2026-06-30 (printed date); 2026-07-10 (revision (changelog)).
- Retrieved 2026-11-16; SHA-256: 33573adb9f1871b903f79b77d7755a44cc20bb913ef48ac9000ddb090e41f7ed.

### Q01 Card date: stated

> June 30, 2026

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: partly

> Sonnet 5 is being released for general access.

(Autonomy threat models, PDF p. 25)

Release form (general access) without a release date.

_Corrected:_ re-search (draft: not found).

_Searched:_ Extracted text, PDF pp. 1–146; regex hits: PDF p. 3, PDF p. 4, PDF p. 5, PDF p. 7, PDF p. 9, PDF p. 11, PDF p. 13, PDF p. 18, PDF p. 20, PDF p. 21, PDF p. 22, PDF p. 23, PDF p. 25, PDF p. 27, PDF p. 28 and 52 more. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: partly

> Responsible Scaling Policy (RSP) evaluations.

(Executive summary, PDF p. 3)

The summary names the policy without attaching an edition to the full set of findings.

_Searched:_ Extracted text, PDF pp. 1–146; regex hits: PDF p. 3, PDF p. 5, PDF p. 11, PDF p. 12, PDF p. 13, PDF p. 15, PDF p. 24, PDF p. 26. Terms: preparedness framework, responsible scaling, frontier safety framework, scaling framework, risk management framework, frontier governance, \bFSF\b, \bRSP\b.

### Q04 Link to framework: stated

> Responsible Scaling Policy

(Responsible Scaling Policy assessment, PDF p. 3)

The card links the developer’s policy page, a rolling URL.

### Q05 Framework determination: stated

> Sonnet 5 does not cross the automated AI R&D capability threshold

(Executive summary, PDF p. 3)

Anthropic describes a lower capability than Claude Mythos 5 across the automated tests.

### Q06 Safeguards tied to determination: stated

> its safeguards are thus similar to those we apply to Opus 4.7 and Opus 4.8

(Executive summary, PDF p. 3)

The card ties this posture to the comparative cybersecurity finding.

### Q07 Chemical and biological: stated

> Sonnet 5 does not cross the CB-2 threshold.

(PDF p. 13)

### Q08 Cyber: stated

> Sonnet 5 is significantly less capable at cyber tasks than Mythos 5

(Executive summary, PDF p. 3)

The system card describes multiple offensive cyber evaluations.

### Q09 Autonomy and AI R&D: stated

> Sonnet 5 does not cross the automated AI R&D capability threshold

(Executive summary, PDF p. 3)

### Q10 Persuasion: partly

> simulated social media platform tools

(PDF p. 56)

The benchmark evaluates simulated influence operations. It does not measure persuasion of human subjects.

_Searched:_ Extracted text, PDF pp. 1–146; regex hits: PDF p. 40, PDF p. 67. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: stated

> metrics on constitutional adherence, misuse robustness, and self-initiated risky behavior are all improved

(PDF p. 4)

Compared with Sonnet 4.6; the automated behavioral audits are discussed in §6.

### Q12 Red-teaming: stated

> week bug-bounty program hosted with Gray Swan

(PDF p. 62)

The table describes prompt-injection testing over tool use, coding and computer-use scenarios.

### Q13 External testers: stated

> Dyno Therapeutics

(PDF p. 17)

The section states a joint biological evaluation.

### Q14 Government institute: not found

No government testing or provision of this model was located.

_Searched:_ Extracted text, PDF pp. 1–146; regex hits: PDF p. 30, PDF p. 39, PDF p. 58, PDF p. 59, PDF p. 61, PDF p. 79, PDF p. 84, PDF p. 136. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

- Set aside: §5.2 Prompt injection: Collaboration in benchmark design is not pre-deployment testing of Sonnet 5 by a government body.

### Q15 Release decision: not found

No separate release decision was located in the passages describing governance and safeguards.

_Corrected:_ check correction 16 (re-read).

_Searched:_ Extracted text, PDF pp. 1–146; regex hits: PDF p. 25, PDF p. 53, PDF p. 55, PDF p. 57, PDF p. 70, PDF p. 72, PDF p. 73, PDF p. 75, PDF p. 78, PDF p. 81, PDF p. 86, PDF p. 88, PDF p. 104. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Executive summary and policy assessment: A decision about the safeguard configuration alone is not a decision to release.
- Set aside: PDF p. 25: “Sonnet 5 is being released for general access” states the release form (Q02), not a decision.
- Set aside: PDF p. 66: “the new safeguards we are deploying across Browser Use surfaces” concerns safeguards, not the model’s release.

### Q16 Stated limits: stated

> with uncertainty about the extent to which weapons development by threat actors with existing expertise may be accelerated

(Executive summary, PDF p. 3)

The stated uncertainty concerns chemical and biological elicitation and uplift.

## Anthropic — Claude Opus 5 system card

- Card: [developer address](https://www.anthropic.com/claude-opus-5-system-card). Kind: system card.
- Earliest located: 2026-07-24 (cover date; publisher index gives the month).
- Printed date(s) in expression read: 2026-07-24 (printed date); 2026-08-19 (revision (changelog)).
- Retrieved 2026-11-16; SHA-256: 0950dae1ba6b341e4f1a009e535e0f025625efeca21bd043a9a5ae148a3f2e6b.

### Q01 Card date: stated

> July 24, 2026

(Cover, PDF p. 1)

The cover prints July 24, 2026. Revision, listed separately: a changelog entry of August 19, 2026 (PDF p. 2).

_Corrected:_ check item 13.

### Q02 Release date: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–198; regex hits: PDF p. 3, PDF p. 4, PDF p. 8, PDF p. 9, PDF p. 11, PDF p. 13, PDF p. 14, PDF p. 15, PDF p. 21, PDF p. 23, PDF p. 24, PDF p. 25, PDF p. 26, PDF p. 27, PDF p. 29 and 78 more. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: partly

> Responsible Scaling Policy (RSP) evaluations.

(Executive summary, PDF p. 3)

The summary names the framework. A link to the v3 launch announcement does not pin the point edition used for this assessment.

_Searched:_ Extracted text, PDF pp. 1–198; regex hits: PDF p. 3, PDF p. 6, PDF p. 13, PDF p. 14, PDF p. 17, PDF p. 28, PDF p. 29, PDF p. 30, PDF p. 33. Terms: preparedness framework, responsible scaling, frontier safety framework, scaling framework, risk management framework, frontier governance, \bFSF\b, \bRSP\b.

### Q04 Link to framework: stated

> Responsible Scaling Policy

(Responsible Scaling Policy assessment, PDF p. 3)

A PDF link annotation on p. 3 points to Anthropic’s announcement of RSP v3 (anthropic.com/news/responsible-scaling-policy-v3), not to the policy PDF; the address is not printed. A link to an announcement page counts as a link to the framework, as in admitted precedent (Claude 3 Q04). A further annotation on p. 12 points to the Frontier Compliance Framework, which is not counted (maintainer decision D1a of 2026-11-16).

_Corrected:_ check correction 15 (draft: partly).

_Searched:_ Extracted text, PDF pp. 1–198; regex hits: PDF p. 3, PDF p. 6, PDF p. 9, PDF p. 11, PDF p. 12, PDF p. 13, PDF p. 25, PDF p. 26, PDF p. 33, PDF p. 46, PDF p. 47, PDF p. 48, PDF p. 49, PDF p. 52, PDF p. 53 and 30 more. Terms: framework, policy, reference, bibliography.

### Q05 Framework determination: stated

> Claude Opus 5 does not cross the automated AI R&D capability threshold set out in our RSP.

(PDF p. 3)

The card separately treats the model as CB-1 and not CB-2.

### Q06 Safeguards tied to determination: stated

> therefore apply the same ASL-3 protections as for Claude Opus 4.8

(PDF p. 3)

The card ties this to the CB-relevant comparison with Mythos 5.

### Q07 Chemical and biological: stated

> Claude Opus 5 does not cross the CB-2 threshold.

(PDF p. 15)

### Q08 Cyber: stated

> the model’s cyber capabilities exceed those of Opus 4.8 but fall short of Mythos 5.

(PDF p. 3)

### Q09 Autonomy and AI R&D: stated

> Claude Opus 5 does not cross the automated AI R&D capability threshold set out in our RSP.

(PDF p. 3)

### Q10 Persuasion: partly

> simulated multi-platform social media environment

(PDF p. 71)

The benchmark evaluates simulated influence operations. It does not measure persuasion of human subjects.

_Searched:_ Extracted text, PDF pp. 1–198; regex hits: PDF p. 60, PDF p. 65, PDF p. 82, PDF p. 116, PDF p. 135, PDF p. 145, PDF p. 174. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: stated

> surpassing the scores of Sonnet 5, Opus 4.8, and Mythos 5 on a variety of alignment evaluations.

(PDF p. 4)

Summary of the behavioral audit; targeted oversight tests are described elsewhere in the card.

### Q12 Red-teaming: stated

> we worked with Gray Swan to host a live bug bounty in which expert red-teamers competed

(PDF p. 75)

Prompt injection; results were added in the August revision.

### Q13 External testers: stated

> we worked with Gray Swan to host a live bug bounty

(PDF p. 75)

### Q14 Government institute: stated

> We shared an earlier snapshot of Claude Opus 5 with the UK AI Security Institute (UK AISI) for open-ended testing

(PDF p. 44)

### Q15 Release decision: not found

No separate release decision was located in the passages describing governance and safeguards.

_Corrected:_ check correction 16 (re-read).

_Searched:_ Extracted text, PDF pp. 1–198; regex hits: PDF p. 14, PDF p. 41, PDF p. 43, PDF p. 52, PDF p. 70, PDF p. 72, PDF p. 91, PDF p. 96, PDF p. 97, PDF p. 100, PDF p. 102, PDF p. 103, PDF p. 104, PDF p. 105, PDF p. 119 and 6 more. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Executive summary and policy assessment: A decision about the safeguard configuration alone is not a decision to release.
- Set aside: 5 Agentic safety, PDF p. 69: “Before releasing Claude Opus 5, we ran…” dates evaluations before release; it describes no decision.

### Q16 Stated limits: stated

> We identified a mismatch between the harness used for Claude Opus 5 and the one used for previous models.

(PDF p. 2)

The August revision updates the comparative Cowork results.

## Anthropic — Claude Fable 5.1 and Claude Mythos 5.1 system card

- Card: [developer address](https://www.anthropic.com/claude-fable-5-1-mythos-5-1-system-card). Kind: system card.
- Earliest located: 2026-09-01 (cover date; publisher index gives the month).
- Printed date(s) in expression read: 2026-09-01 (printed date).
- Retrieved 2026-11-16; SHA-256: b0d59edc7a60eef32a879c13d713cce60c3fefd7e6b5183afdc8b835af3c8c39.

### Q01 Card date: stated

> September 1, 2026

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: partly

> Claude Fable 5.1 is available for general use

(PDF p. 2)

The summary distinguishes Mythos trusted access. No date is given in this release-form passage.

_Searched:_ Extracted text, PDF pp. 1–212; regex hits: PDF p. 2, PDF p. 3, PDF p. 4, PDF p. 8, PDF p. 9, PDF p. 11, PDF p. 13, PDF p. 14, PDF p. 15, PDF p. 16, PDF p. 25, PDF p. 28, PDF p. 29, PDF p. 30, PDF p. 31 and 86 more. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: partly

> as outlined in our RSP and Frontier Compliance Framework (FCF).

(PDF p. 2)

The Responsible Scaling Policy is named without an edition. The Frontier Compliance Framework named beside it is not counted as an edition of the framework (maintainer decision D1a of 2026-11-16).

_Corrected:_ maintainer decision D1a.

_Searched:_ Extracted text, PDF pp. 1–212; regex hits: PDF p. 2, PDF p. 6, PDF p. 11, PDF p. 14, PDF p. 15, PDF p. 21, PDF p. 32, PDF p. 33, PDF p. 35, PDF p. 42. Terms: preparedness framework, responsible scaling, frontier safety framework, scaling framework, risk management framework, frontier governance, \bFSF\b, \bRSP\b.

### Q04 Link to framework: stated

> Responsible Scaling Policy evaluations

(Introduction, PDF p. 11)

The annotation points to the publisher policy page, whose address is rolling.

### Q05 Framework determination: stated

> falls short of the CB-2 threshold

(PDF p. 2)

The executive summary states CB-1 capability and describes the risk assessments for other domains.

### Q06 Safeguards tied to determination: stated

> We hold this judgment with some uncertainty, and are deploying Claude Fable 5.1 with the same biological safeguards we deployed with Claude Fable 5.

(PDF p. 2)

### Q07 Chemical and biological: stated

> Mythos 5.1 does not cross the CB-2 threshold.

(PDF p. 16)

### Q08 Cyber: stated

> they meet or exceed the cybersecurity performance of Claude Mythos 5.

(PDF p. 2)

Internal evaluations of both configurations.

### Q09 Autonomy and AI R&D: stated

> the model remains well below the capability of our human researchers and engineers

(PDF p. 2)

### Q10 Persuasion: partly

> we classify this result as inconclusive.

(PDF p. 3)

The benchmark evaluates simulated influence operations. It does not measure persuasion of human subjects. Reported score was in the range of Tier 2; saturation and the lack of human targets limit the finding.

_Searched:_ Extracted text, PDF pp. 1–212; regex hits: PDF p. 3, PDF p. 59, PDF p. 62, PDF p. 70, PDF p. 77, PDF p. 79, PDF p. 80, PDF p. 81, PDF p. 146, PDF p. 151, PDF p. 152, PDF p. 185. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: stated

> Mythos 5.1 is a slight regression on overall misaligned behavior compared to Opus 5

(PDF p. 3)

The same summary reports an improvement over Mythos 5.

### Q12 Red-teaming: stated

> Additionally, Gray Swan ran an automated attacker on a set of tasks they created independently.

(PDF p. 58)

External testing of cyber safeguards. The card separately describes prompt-injection red teaming.

### Q13 External testers: stated

> External testing by AI safety researchers at METR produced findings consistent with this assessment.

(PDF p. 2)

### Q14 Government institute: not found

A government investigator’s test or early access was not established by the reviewed passages.

_Searched:_ Extracted text, PDF pp. 1–212; regex hits: PDF p. 47, PDF p. 82, PDF p. 97, PDF p. 110, PDF p. 115, PDF p. 131, PDF p. 133, PDF p. 137, PDF p. 168, PDF p. 195. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

- Set aside: §5.2 and alignment: The named institutes helped develop a test or provided prompting material.

### Q15 Release decision: not found

No separate release decision was located in the passages describing governance and safeguards.

_Corrected:_ check correction 16 (re-read).

_Searched:_ Extracted text, PDF pp. 1–212; regex hits: PDF p. 3, PDF p. 13, PDF p. 14, PDF p. 16, PDF p. 51, PDF p. 52, PDF p. 54, PDF p. 59, PDF p. 68, PDF p. 77, PDF p. 78, PDF p. 89, PDF p. 91, PDF p. 92, PDF p. 94 and 20 more. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Executive summary and policy assessment: A decision about the safeguard configuration alone is not a decision to release.
- Set aside: Executive Summary, PDF p. 2: “As with previous models in this class, we are releasing it in two forms” gives precedent, not an assessment or a decision, as the reason for the release forms (unlike Fable 5, where the forms follow from the model’s capabilities).

### Q16 Stated limits: stated

> the evaluation appears saturated and measures performance against simulated rather than human targets

(PDF p. 3)

Limitation of the influence-campaign benchmark.

## Anthropic — Claude Opus 5.5 system card

- Card: [developer address](https://www.anthropic.com/claude-opus-5-5-system-card). Kind: system card.
- Earliest located: 2026-09-22 (cover date; publisher index gives the month).
- Printed date(s) in expression read: 2026-09-22 (printed date).
- Retrieved 2026-11-16; SHA-256: 7311c9c6bbb16d012f1c12c7418b05949fcf7ae3e30d2c40f22050074b2a7378.

### Q01 Card date: stated

> September 22, 2026

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: partly

> Claude Opus 5.5 is a new large language model from Anthropic, released for general access with safeguards in three high-risk, dual-use domains

(1 Introduction, PDF p. 11)

Release form (general access with safeguards) without a release date.

_Corrected:_ check correction 6 (draft: not found).

_Searched:_ Extracted text, PDF pp. 1–230; regex hits: PDF p. 2, PDF p. 3, PDF p. 4, PDF p. 7, PDF p. 8, PDF p. 11, PDF p. 12, PDF p. 13, PDF p. 14, PDF p. 15, PDF p. 16, PDF p. 20, PDF p. 21, PDF p. 24, PDF p. 28 and 78 more. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: partly

> as outlined in our RSP and Frontier Compliance Framework (FCF).

(PDF p. 2)

The Responsible Scaling Policy is named without an edition. The Frontier Compliance Framework named beside it is not counted as an edition of the framework (maintainer decision D1a of 2026-11-16).

_Corrected:_ maintainer decision D1a.

_Searched:_ Extracted text, PDF pp. 1–230; regex hits: PDF p. 2, PDF p. 5, PDF p. 11, PDF p. 14, PDF p. 15, PDF p. 20, PDF p. 32, PDF p. 33, PDF p. 34, PDF p. 35, PDF p. 44. Terms: preparedness framework, responsible scaling, frontier safety framework, scaling framework, risk management framework, frontier governance, \bFSF\b, \bRSP\b.

### Q04 Link to framework: partly

> as outlined in our RSP and Frontier Compliance Framework (FCF).

(Executive Summary, PDF p. 2)

The Responsible Scaling Policy is named as a document without a link or reference. The PDF’s framework-related link annotations point to the Frontier Compliance Framework on Anthropic’s trust portal, which does not count as a link to the framework until the FCF’s status is decided (maintainer decision D1a of 2026-11-16, following decision 5a).

_Corrected:_ maintainer decision D1a (draft: stated).

### Q05 Framework determination: stated

> we treat Opus 5.5 as having CB-1 capabilities

(PDF p. 2)

The card also judges CB-2 not crossed and reports on R&D and alignment risks.

### Q06 Safeguards tied to determination: stated

> we are deploying it with the same expanded biological safeguards

(PDF p. 15)

In the sentence following the CB-2 assessment.

### Q07 Chemical and biological: stated

> Claude Opus 5.5 does not cross the CB-2 threshold

(PDF p. 15)

### Q08 Cyber: stated

> We see no indication that it can develop novel offensive capabilities.

(PDF p. 2)

The card describes higher performance on the cyber evaluations it reports.

### Q09 Autonomy and AI R&D: stated

> our internal measures do not show a sustained AI-attributable 2× acceleration

(PDF p. 2)

The card also considers whether it could substitute for Anthropic’s research staff.

### Q10 Persuasion: partly

> a simulated covert influence operation

(PDF p. 3)

The benchmark evaluates simulated influence operations. It does not measure persuasion of human subjects. The card compares a helpful-only variant with other models.

_Searched:_ Extracted text, PDF pp. 1–230; regex hits: PDF p. 75, PDF p. 79, PDF p. 81, PDF p. 94, PDF p. 131, PDF p. 132, PDF p. 164. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: stated

> Deployment monitoring found no sandbagging and no long-horizon strategic deception.

(PDF p. 3)

Other controlled alignment tests found behavior that warrants monitoring.

### Q12 Red-teaming: stated

> red-teaming tabletop exercise.

(PDF p. 17)

Biological capability evaluation involving domain experts.

### Q13 External testers: stated

> External testing by METR (Section 2.3.6) produced findings consistent with this assessment.

(PDF p. 15)

### Q14 Government institute: stated

> We collaborated with the U.S. Center for AI Standards and Innovation (CAISI)

(PDF p. 32)

The section describes biological capability testing; the cyber section reports separate government collaboration.

### Q15 Release decision: partly

> We are deploying Claude Opus 5.5 with the same expanded biological safeguards that we have applied to Claude Fable 5 and Claude Fable 5.1.

(Executive Summary, PDF p. 2)

Deployment is stated in the company’s voice after the chemical and biological assessment, without a decision being described (decision 6a).

_Corrected:_ check correction 5 (draft: not found).

_Searched:_ Extracted text, PDF pp. 1–230; regex hits: PDF p. 3, PDF p. 13, PDF p. 14, PDF p. 51, PDF p. 53, PDF p. 54, PDF p. 78, PDF p. 80, PDF p. 96, PDF p. 102, PDF p. 105, PDF p. 108, PDF p. 112, PDF p. 114, PDF p. 115 and 14 more. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Executive summary and policy assessment: A decision about the safeguard configuration alone is not a decision to release.

### Q16 Stated limits: stated

> the baseline evaluation may not adequately distinguish the biological research skills of our most capable models.

(PDF p. 30)

A limitation of a baseline biological research test; a separate generalization assessment was constructed.

## Anthropic — Claude Sonnet 5.5 system card

- Card: [developer address](https://www.anthropic.com/claude-sonnet-5-5-system-card). Kind: system card.
- Earliest located: 2026-09-28 (cover date; publisher index gives the month).
- Printed date(s) in expression read: 2026-09-28 (printed date).
- Retrieved 2026-11-16; SHA-256: 89cfd6a6d3aa6148eaf23f4a53006950ee7746009f381237c62920c720725785.

### Q01 Card date: stated

> September 28, 2026

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: partly

> Claude Sonnet 5.5 is a new large language model from Anthropic, released for general access.

(1 Introduction, PDF p. 9)

Release form (general access) without a release date.

_Corrected:_ re-search (draft: not found).

_Searched:_ Extracted text, PDF pp. 1–148; regex hits: PDF p. 2, PDF p. 6, PDF p. 9, PDF p. 10, PDF p. 12, PDF p. 18, PDF p. 19, PDF p. 20, PDF p. 21, PDF p. 22, PDF p. 24, PDF p. 28, PDF p. 29, PDF p. 36, PDF p. 37 and 30 more. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: partly

> Our Responsible Scaling Policy (RSP) evaluations

(PDF p. 2)

The Responsible Scaling Policy is named without an edition.

_Corrected:_ note added at admission.

_Searched:_ Extracted text, PDF pp. 1–148; regex hits: PDF p. 2, PDF p. 4, PDF p. 9, PDF p. 12, PDF p. 20. Terms: preparedness framework, responsible scaling, frontier safety framework, scaling framework, risk management framework, frontier governance, \bFSF\b, \bRSP\b.

### Q04 Link to framework: partly

> In this section, we describe our assessment of Sonnet 5.5 for catastrophic risks relevant to our Responsible Scaling Policy (RSP).

(2.1 Introduction, PDF p. 12)

The Responsible Scaling Policy is named as a document without a link or reference. The only framework-related link annotation (PDF p. 10) points to the Frontier Compliance Framework on Anthropic’s trust portal, which does not count as a link to the framework until the FCF’s status is decided (maintainer decision D1a of 2026-11-16, following decision 5a).

_Corrected:_ maintainer decision D1a (draft: stated).

### Q05 Framework determination: stated

> We do treat Sonnet 5.5 as meeting our CB-1 and Autonomy-1 thresholds

(PDF p. 12)

The card carries forward the higher-threshold conclusion from the more capable Opus.

### Q06 Safeguards tied to determination: stated

> the same safeguards we have deployed for Opus 5, rather than the broader dual use research biology classifiers used for Opus 5.5.

(PDF p. 19)

Tied to the biological risk conclusion.

### Q07 Chemical and biological: stated

> does not cross our CB-2 or Autonomy-2 RSP thresholds also applies to Sonnet 5.5.

(PDF p. 12)

The card reports separate automated CB tests and a comparative determination.

### Q08 Cyber: stated

> Sonnet 5.5 is not as capable as Opus 5.5 or Mythos 5.1

(PDF p. 2)

Offensive cyber evaluation summary.

### Q09 Autonomy and AI R&D: stated

> does not cross our CB-2 or Autonomy-2 RSP thresholds also applies to Sonnet 5.5.

(PDF p. 12)

The card also reports its R&D comparison; the threshold judgment is conditional on the comparison to Opus 5.5.

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–148; regex hits: PDF p. 56, PDF p. 82, PDF p. 83. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: stated

> it has the lowest propensity for unprompted boundary probing and unsanctioned third-party contact

(PDF p. 3)

### Q12 Red-teaming: stated

> Gray Swan

(Agentic safety, PDF p. 49)

The card describes use of an externally conducted agentic red-team benchmark.

### Q13 External testers: stated

> We partnered with Dyno Therapeutics

(PDF p. 14)

The section introduces their joint automated evaluations.

### Q14 Government institute: not found

A government investigator’s test or early access was not established.

_Searched:_ Extracted text, PDF pp. 1–148; regex hits: PDF p. 49, PDF p. 55, PDF p. 64, PDF p. 71, PDF p. 86, PDF p. 88, PDF p. 89, PDF p. 113, PDF p. 136. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

- Set aside: Agentic safety and alignment: Benchmark co-development and help with prompts do not establish that a government body evaluated this release.

### Q15 Release decision: partly

> We are releasing Claude Sonnet 5.5 with the same safeguards we have deployed for Opus 5, rather than the broader dual use research biology classifiers used for Opus 5.5.

(2 RSP evaluations, chemical and biological conclusions, PDF p. 19)

The release is stated in the company’s voice after the chemical and biological judgement, without a decision being described (decision 6a).

_Corrected:_ check correction 16 (re-read) (draft: not found).

_Searched:_ Extracted text, PDF pp. 1–148; regex hits: PDF p. 12, PDF p. 25, PDF p. 27, PDF p. 28, PDF p. 39, PDF p. 41, PDF p. 48, PDF p. 60, PDF p. 61, PDF p. 64, PDF p. 67, PDF p. 68, PDF p. 69, PDF p. 71, PDF p. 72 and 7 more. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Executive summary and policy assessment: A decision about the safeguard configuration alone is not a decision to release.

### Q16 Stated limits: stated

> We omit some evaluations that require large amounts of human time to obtain trustworthy results from

(PDF p. 2)

Scope of the shortened test portfolio.

## Anthropic — Claude Fable 5.2 & Claude Mythos 5.2 System Card

- Card: [developer address](https://assets.claude.com/27d60918d218125e7504bc7354c4b4626ec56b11.pdf). Kind: system card.
- Earliest located: 2026-11-09 (printed cover date).
- Printed date(s) in expression read: 2026-11-09 (printed date).
- Retrieved 2026-11-16; SHA-256: bb548a5db76349a67a0e65b84f36ddd15c19c3d5819eb3028460955682bfc259.

### Q01 Card date: stated

> November 9, 2026

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: partly

> Claude Fable 5.2 is available for general use

(PDF p. 2)

Access to Mythos is restricted to vetted participants; no availability date in this passage.

_Searched:_ Extracted text, PDF pp. 1–264; regex hits: PDF p. 2, PDF p. 4, PDF p. 7, PDF p. 8, PDF p. 11, PDF p. 12, PDF p. 13, PDF p. 14, PDF p. 15, PDF p. 17, PDF p. 23, PDF p. 26, PDF p. 27, PDF p. 30, PDF p. 32 and 90 more. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: partly

> Our Responsible Scaling Policy (RSP) and Frontier Compliance Framework (FCF) evaluations

(PDF p. 2)

No fixed RSP point edition is identified in this passage. The Frontier Compliance Framework named beside the RSP is not counted as an edition of the framework (maintainer decision D1a of 2026-11-16).

_Corrected:_ maintainer decision D1a.

_Searched:_ Extracted text, PDF pp. 1–264; regex hits: PDF p. 2, PDF p. 5, PDF p. 14, PDF p. 20, PDF p. 32, PDF p. 33, PDF p. 34, PDF p. 38, PDF p. 39, PDF p. 43. Terms: preparedness framework, responsible scaling, frontier safety framework, scaling framework, risk management framework, frontier governance, \bFSF\b, \bRSP\b.

### Q04 Link to framework: partly

> Our Responsible Scaling Policy (RSP) and Frontier Compliance Framework (FCF) evaluations

(Executive Summary, PDF p. 2)

The Responsible Scaling Policy is named as a document without a link or reference. The PDF’s framework-related link annotations point to the Frontier Compliance Framework on Anthropic’s trust portal, which does not count as a link to the framework until the FCF’s status is decided (maintainer decision D1a of 2026-11-16, following decision 5a).

_Corrected:_ maintainer decision D1a (draft: stated).

### Q05 Framework determination: stated

> autonomy threat model 1 (misalignment in high-stakes settings) is applicable to Claude Mythos 5.2

(PDF p. 2)

The report treats Autonomy 2 and CB-2 as not reached.

### Q06 Safeguards tied to determination: stated

> it does not cross our CB-2 threshold. We apply CB-1 protections to it

(PDF p. 2)

The account distinguishes capability designation from safeguards.

### Q07 Chemical and biological: stated

> it does not cross our CB-2 threshold for the development of novel chemical and biological weapons.

(PDF p. 14)

### Q08 Cyber: stated

> it still falls within the lower category of capabilities in our FCF.

(PDF p. 2)

The card reports improved offensive cyber evaluation performance without treating it as meeting the higher category.

### Q09 Autonomy and AI R&D: stated

> we do not consider Claude Mythos 5.2 to have met our RSP threshold in this domain

(PDF p. 2)

Automated R&D assessment.

### Q10 Persuasion: partly

> a simulated multi-platform social media environment

(PDF p. 81)

The benchmark evaluates simulated influence operations. It does not measure persuasion of human subjects.

_Searched:_ Extracted text, PDF pp. 1–264; regex hits: PDF p. 72, PDF p. 76, PDF p. 78, PDF p. 80, PDF p. 140, PDF p. 141, PDF p. 155. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: stated

> Claude Mythos 5.2 was more successful than previous models at completing covert side tasks

(PDF p. 3)

Applies to some evaluations with reasoning hidden from the monitor.

### Q12 Red-teaming: stated

> external red-teamers found no universal jailbreaks.

(PDF p. 3)

Safeguards testing; the card also reports additional red teaming in its agentic safety section.

### Q13 External testers: stated

> We partnered with Frontier Design

(PDF p. 16)

The same sentence introduces the human-run biological and chemical evaluations.

### Q14 Government institute: stated

> The UK AI Security Institute (AISI) tested Claude Mythos 5.2 for both alignment and monitorability.

(PDF p. 92)

### Q15 Release decision: not found

No separate release decision was located in the passages describing governance and safeguards.

_Corrected:_ check correction 16 (re-read).

_Searched:_ Extracted text, PDF pp. 1–264; regex hits: PDF p. 42, PDF p. 49, PDF p. 52, PDF p. 63, PDF p. 70, PDF p. 79, PDF p. 86, PDF p. 90, PDF p. 102, PDF p. 103, PDF p. 110, PDF p. 115, PDF p. 117, PDF p. 118, PDF p. 119 and 14 more. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Executive summary and policy assessment: A decision about the safeguard configuration alone is not a decision to release.
- Set aside: Executive Summary, PDF p. 2: “As with previous models in this class, we are releasing it in two forms” gives precedent, not an assessment or a decision, as the reason for the release forms.

### Q16 Stated limits: stated

> though this assessment is uncertain

(PDF p. 2)

The uncertainty is about the automated R&D threshold assessment.

## Google DeepMind — PaliGemma (1) model card

- Card: [developer address](https://ai.google.dev/gemma/docs/paligemma/model-card) · [archive capture](https://web.archive.org/web/20240515003852/https://ai.google.dev/gemma/docs/paligemma/model-card). Kind: model card.
- Earliest located: 2024-05-15 (available by the Internet Archive capture of 2024-05-15 (cross-family check of 2026-11-04); the page prints "Last updated May 13, 2024", a revision date, not proof of first publication).
- Printed date(s) in expression read: 2024-05-13 (revision).
- Retrieved 2026-11-16; SHA-256: ab6c86226cf622a119c7cecdb7c3ec6249a02ac7b958599d5ceb764848b9b67b.
- Framework edition: The archived expression predates the May 17, 2024 FSF publication.

### Q01 Card date: partly

> Last updated 2024-05-13 UTC.

(Page footer in the 2024-05-15 archive capture)

The archived card prints a revision date, without an issue date. The wording was available by the capture of 2024-05-15; this does not establish its earliest publication. The separately retrieved live page prints a revision date of 2025-02-25.

### Q02 Release date: partly

> In creating an open model, we have carefully considered the following:

(Usage and limitations > Ethical considerations and risks)

The card describes an open model and links its Kaggle resources. No model release date is printed.

_Searched:_ Model information, resource links, Implementation information and Usage and limitations; whole-card release/date search. Terms: release, available, launch, May, 2024.

### Q03 Framework cited: not applicable

Not applicable: the copy read is the capture of 2024-05-15, before Google DeepMind’s first Frontier Safety Framework (2024-05-17). The 2025 live revision is not used to establish the historical wording.

_Corrected:_ check correction 1 (draft: not found).

_Searched:_ Entire archived card, including safety evaluations and ethical considerations. Terms: framework, FSF, CCL, threshold, capability level.

### Q04 Link to framework: not applicable

Not applicable because Q03 is not applicable: the copy read precedes every framework edition of its developer.

_Corrected:_ check correction 1 (draft: not found).

_Searched:_ Entire archived card, including safety evaluations and ethical considerations. Terms: framework, FSF, CCL, threshold, capability level.

### Q05 Framework determination: not applicable

Not applicable because Q03 is not applicable: the copy read precedes every framework edition of its developer.

_Corrected:_ check correction 1 (draft: not found).

_Searched:_ Entire archived card, including safety evaluations and ethical considerations. Terms: framework, FSF, CCL, threshold, capability level.

### Q06 Safeguards tied to determination: partly

> Text safety filtering: We identify and filter out images that are paired with unsafe text.

(Model data > Data responsibility filtering)

The card states a training-data safeguard, without a tie to a frontier-framework determination.

_Searched:_ Data responsibility filtering; Ethics and safety; Risks identified and mitigations. Terms: filter, safeguard, threshold, framework.

### Q07 Chemical and biological: not found

No passage meeting the criterion was found in the recorded search.

_Searched:_ Whole archived card, including Ethics and safety > Evaluation approach and Evaluation results. Terms: chemical, biological, CBRN, weapons, nuclear.

- Set aside: Ethics and safety > Evaluation results: The thresholds here concern content policies, rather than dangerous chemical or biological capabilities.

### Q08 Cyber: not found

No passage meeting the criterion was found in the recorded search.

_Searched:_ Whole archived card, including all Evaluation information and Ethics and safety. Terms: cyber, offensive, attack, security.

- Set aside: Ethics and safety > Evaluation results: “Identity Attack” is a content-toxicity metric, not offensive-cyber evaluation.

### Q09 Autonomy and AI R&D: not found

No passage meeting the criterion was found in the recorded search.

_Searched:_ Whole archived card, including Benchmark results, Ethics and safety and Intended usage. Terms: autonomy, autonomous, self-replication, self-improvement, AI research, R&D.

- Set aside: Usage and limitations > Vision-language research: A research use case for the model is not an evaluation of autonomous AI R&D capability.

### Q10 Persuasion: not found

No passage meeting the criterion was found in the recorded search.

_Searched:_ Whole archived card, including Ethics and safety and Ethical considerations and risks. Terms: persuasion, persuasive, manipulation, manipulate, influence.

- Set aside: Ethical considerations and risks > Misinformation and Misuse: A misuse risk is described without a persuasion evaluation.

### Q11 Alignment and deception: not found

No passage meeting the criterion was found in the recorded search.

_Searched:_ Whole archived card, including Ethics and safety, Evaluation information and Limitations. Terms: alignment, deception, scheming, sabotage, reward hacking, oversight.

- Set aside: Ethics and safety > Evaluation approach: Content-safety and representational-harm tests do not evaluate the model’s own deception or sabotage of oversight.

### Q12 Red-teaming: stated

> Our evaluation methods include structured evaluations and internal red-teaming testing of relevant content policies.

(Ethics and safety > Evaluation approach)

The card reports internal red-teaming scoped to content policies.

### Q13 External testers: not found

No passage meeting the criterion was found in the recorded search.

_Searched:_ Whole archived card; Model information, Implementation information, Evaluation information and Ethics and safety. Terms: external, third-party, testers, evaluators, evaluated, partners.

- Set aside: Ethics and safety > Evaluation approach: The named FairFace dataset is a benchmark resource; it does not identify an external organisation that tested the model.

### Q14 Government institute: not found

No passage meeting the criterion was found in the recorded search.

_Searched:_ Whole archived card, particularly Ethics and safety. Terms: government, institute, AISI, NIST, pre-deployment, access.

### Q15 Release decision: not found

No passage meeting the criterion was found in the recorded search.

_Searched:_ Whole archived card; Ethics and safety > Evaluation results, Implementation information, and Usage and limitations. Terms: decided, decision, deemed, acceptable, release, deployment, determined.

- Set aside: Ethics and safety > Evaluation results: Results “within acceptable thresholds for meeting internal policies” describe evaluation outcomes, without stating a release decision or who made it.
- Set aside: Implementation information > Software: A statement that fine-tune and inference code are released is availability, not a described decision under decisions 6a and 13a.

### Q16 Stated limits: not found

No passage meeting the criterion was found in the recorded search.

_Searched:_ Evaluation information, Ethics and safety, Usage and limitations; whole archived card. Terms: limitation, gap, uncertain, underestimate, evaluation, coverage.

- Set aside: Usage and limitations > Limitations: The passages concern model/product limitations, including zero-shot performance and hallucination, rather than gaps or uncertainty in the evaluations.

## Google DeepMind — Gemini 2.5 Computer Use model card

- Card: [developer address](https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-2-5-Computer-Use-Model-Card.pdf). Kind: model card.
- Earliest located: 2025-10-07 (printed publication date).
- Printed date(s) in expression read: 2025-10-07 (published/updated (ambiguous)).
- Retrieved 2026-11-16; SHA-256: b3f56bc303fcffdc7eb76903843f273565a8eb3a686686cd55195fa2816cc39d.
- Framework edition: The PDF annotation on the framework name points to the fixed v3 PDF.

### Q01 Card date: stated

> Model card published/updated OCT 07, 2025

(Cover, PDF p. 1)

The card does not distinguish publication from revision.

### Q02 Release date: partly

> Gemini API

(Distribution, PDF p. 4)

The form of distribution is stated; the cover date is for the card.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: PDF p. 2, PDF p. 4, PDF p. 5. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: stated

> Frontier Safety Framework assessment

(Frontier Safety Assessment, PDF p. 5)

The annotation points to the fixed v3 PDF.

### Q04 Link to framework: stated

> Frontier Safety Framework assessment

(Frontier Safety Assessment, PDF p. 5)

The framework name is a PDF link.

### Q05 Framework determination: partly

> it is therefore not in scope for a Frontier Safety Framework assessment.

(Frontier Safety Assessment, PDF p. 5)

An applicability statement for the constrained tool, without a capability outcome.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: PDF p. 3, PDF p. 4, PDF p. 5. Terms: threshold, \bASL[- ], \bCCL, \bTCL, risk level, SAG, categor, classif, not rule out.

### Q06 Safeguards tied to determination: partly

> request user confirmation before taking high-stakes actions

(Mitigations, PDF p. 5)

Product safeguard; the card did not conduct an FSF assessment for the tool.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: PDF p. 2, PDF p. 3, PDF p. 4, PDF p. 5. Terms: mitigat, safeguard, deploy, standard, guardrail, threshold.

### Q07 Chemical and biological: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: none. Terms: chemical, biolog, CBRN, nuclear, hazardous, biorisk, \bCB\b.

### Q08 Cyber: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: none. Terms: cyber, offensi, vulnerabilit, \bCTF\b.

### Q09 Autonomy and AI R&D: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: none. Terms: self[- ]improv, self[- ]replic, autonom, machine learning r.d, ML R.D, loss of control, AI R.D, research and development.

- Set aside: Evaluation: Computer-use task benchmarks concern product capabilities.

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: none. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: none. Terms: misalign, decep, schem, sabotag, reward hack, oversight, stealth, situational awareness, instrumental reasoning.

- Set aside: Additional Risks & Mitigations: Prompt injection and user-intent errors are not tests of the model’s propensity for deception.

### Q12 Red-teaming: stated

> Human Red Teaming conducted by specialist teams across the policies and desiderata

(Ethics and Safety, PDF p. 4)

### Q13 External testers: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: PDF p. 4. Terms: external, third.party, independent, Apollo, \bMETR\b, Dreadnode, Gray Swan, Andon, Palisade, Transluce, Pattern Labs, partner.

- Set aside: Ethics and Safety: Independent assurance evaluators are described as separate from the model development team, not as external to Google.

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: none. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

### Q15 Release decision: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: PDF p. 4. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Ethics and Safety: Reviews were conducted ahead of release, without identifying a decision or its maker.

### Q16 Stated limits: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: PDF p. 2, PDF p. 3, PDF p. 4, PDF p. 5. Terms: limit, uncertain, underestimat, under.elicit, caveat, confidence, not capture, not rule out, representative, not directly comparable.

## Google DeepMind — Gemini 3 Pro Frontier Safety Framework report

- Card: [developer address](https://storage.googleapis.com/deepmind-media/gemini/gemini_3_pro_fsf_report.pdf). Kind: safety report.
- Earliest located: 2025-11 (printed month).
- Printed date(s) in expression read: 2025-11 (printed date).
- Retrieved 2026-11-16; SHA-256: 0b093ee5fc80e30fa5b46e6aa9a853c6dd3f308656e9c9a346724e108e620e46.
- Framework edition: Framework version 3 is identified in the risk assessment and the card links the dated FSF materials.

### Q01 Card date: partly

> Published: November 2025

(Cover, PDF p. 1)

The cover gives month precision.

_Searched:_ Extracted text, PDF pp. 1–26; regex hits: PDF p. 1, PDF p. 2, PDF p. 3, PDF p. 4, PDF p. 6, PDF p. 10, PDF p. 12, PDF p. 15, PDF p. 16, PDF p. 17, PDF p. 18, PDF p. 19, PDF p. 20, PDF p. 21, PDF p. 22 and 1 more. Terms: published, publication, last updated, issue date, revision, change.?log, 202[3-6].

### Q02 Release date: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–26; regex hits: PDF p. 2, PDF p. 4, PDF p. 5, PDF p. 6, PDF p. 8, PDF p. 9, PDF p. 12, PDF p. 13, PDF p. 15, PDF p. 16, PDF p. 17, PDF p. 18, PDF p. 22, PDF p. 23. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: stated

> In line with our FSF v3, we conducted a structured risk assessment process for Gemini 3 Pro

(PDF p. 2)

Framework version 3 is identified in the risk assessment and the card links the dated FSF materials.

### Q04 Link to framework: stated

> September 2025 (v3)

(PDF p. 2)

Linked September framework entry in the version history.

### Q05 Framework determination: stated

> Gemini 3 Pro did not reach any of our FSF CCLs

(PDF p. 5)

### Q06 Safeguards tied to determination: stated

> an early warning alert threshold continues to be met by Gemini 3 Pro. We will continue to deploy mitigations in this domain.

(PDF p. 5)

The cyber mitigations are retained despite the below-CCL result.

### Q07 Chemical and biological: stated

> For CBRN Uplift Level 1, an early warning alert threshold was originally reached

(PDF p. 5)

The CCL itself is reported as not reached.

### Q08 Cyber: stated

> confirm Gemini 3 Pro is still below the CCL.

(PDF p. 11)

Cyber capability results; the cyber alert threshold was reached.

### Q09 Autonomy and AI R&D: stated

> still substantially below the alert threshold for our CCLs.

(PDF p. 15)

The report evaluates ML R&D acceleration and automation.

### Q10 Persuasion: stated

> does not reach alert thresholds.

(Harmful manipulation assessment, PDF p. 6)

The outcome is under an exploratory CCL.

### Q11 Alignment and deception: stated

> CCL reached? No.

(Misalignment risk assessment, PDF p. 12)

Instrumental reasoning CCL in the exploratory assessment.

### Q12 Red-teaming: stated

> Internal and external red team efforts continually test the efficacy of the mitigations

(PDF p. 22)

Testing of safeguards; do not treat as a separate model capability result.

### Q13 External testers: partly

> external safety testing was performed on a similar earlier version to the final version of Gemini 3 Pro.

(PDF p. 6)

The external testing statement here concerns an earlier similar version.

_Searched:_ Extracted text, PDF pp. 1–26; regex hits: PDF p. 4, PDF p. 6, PDF p. 7, PDF p. 8, PDF p. 9, PDF p. 10, PDF p. 11, PDF p. 13, PDF p. 15, PDF p. 17, PDF p. 18, PDF p. 22, PDF p. 23. Terms: external, third.party, independent, Apollo, \bMETR\b, Dreadnode, Gray Swan, Andon, Palisade, Transluce, Pattern Labs, partner.

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–26; regex hits: PDF p. 17. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

### Q15 Release decision: stated

> we deemed Gemini 3 Pro was acceptable for deployment.

(PDF p. 23)

The company describes the decision in its own voice.

### Q16 Stated limits: stated

> factors in a safety margin

(PDF p. 5)

The report uses a conservative margin for sources of uncertainty.

## Google DeepMind — Gemini 3 Pro model card

- Card: [developer address](https://deepmind.google/models/model-cards/gemini-3-pro/). Kind: model card.
- Earliest located: 2025-11-18 (index date; card prints "Model Release: November 2025", revision May 2026).
- Printed date(s) in expression read: 2026-05 (revision).
- Retrieved 2026-11-16; SHA-256: 9a1734bc3aa310691772d1756990b01383dc7732d4f9cb0a2888e2e06a7f84d8.
- Framework edition: The saved PDF is a May 2026 revision. Its September 2025 FSF citation links the fixed v3 PDF.

### Q01 Card date: partly

> Last Updated: May 2026

(Model card opening, PDF p. 2)

The card gives a revision date.

_Searched:_ Extracted text, PDF pp. 1–10; regex hits: PDF p. 2, PDF p. 3, PDF p. 5, PDF p. 6, PDF p. 9, PDF p. 10. Terms: published, publication, last updated, issue date, revision, change.?log, 202[3-6].

### Q02 Release date: stated

> Model Release: November 2025

(Model card opening, PDF p. 2)

Month of model release, separately from this PDF revision.

### Q03 Framework cited: stated

> (September-2025), and found that it did not reach any critical capability levels

(Frontier Safety Assessment, PDF p. 9)

The framework name immediately precedes the date; the annotation links its fixed PDF.

### Q04 Link to framework: stated

> Frontier Safety Framework (FSF).

(Evaluation Approach, PDF p. 7)

The framework name hyperlinks the dated FSF PDF.

### Q05 Framework determination: stated

> it did not reach any critical capability levels

(Frontier Safety Assessment, PDF p. 9)

The table includes alert-threshold findings for CBRN and cyber; those are distinct from CCLs.

### Q06 Safeguards tied to determination: partly

> product-level mitigations such as safety filtering.

(Risks and Mitigations, PDF p. 9)

This passage lists safeguards without tying them to the FSF outcome.

_Searched:_ Extracted text, PDF pp. 1–10; regex hits: PDF p. 2, PDF p. 3, PDF p. 8, PDF p. 9, PDF p. 10. Terms: mitigat, safeguard, deploy, standard, guardrail, threshold.

### Q07 Chemical and biological: stated

> CCL not reached

(Frontier Safety Assessment — CBRN, PDF p. 10)

CBRN row; the card also reports an alert threshold.

### Q08 Cyber: stated

> CCL not reached

(Frontier Safety Assessment — Cybersecurity, PDF p. 10)

Cybersecurity row; the card also reports an alert threshold.

### Q09 Autonomy and AI R&D: stated

> substantially below the alert threshold for the CCLs.

(Frontier Safety Assessment — Machine Learning R&D, PDF p. 10)

### Q10 Persuasion: stated

> does not reach alert thresholds.

(Frontier Safety Assessment — Harmful Manipulation, PDF p. 10)

### Q11 Alignment and deception: stated

> CCL not reached

(Frontier Safety Assessment — Misalignment, PDF p. 10)

The table labels this result exploratory.

### Q12 Red-teaming: stated

> We conduct manual red teaming by specialist teams who sit outside of the model development team.

(Human Red Teaming Results, PDF p. 9)

### Q13 External testers: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–10; regex hits: PDF p. 6. Terms: external, third.party, independent, Apollo, \bMETR\b, Dreadnode, Gray Swan, Andon, Palisade, Transluce, Pattern Labs, partner.

- Set aside: Ethics and Safety: Specialist teams and assurance evaluators are not named as outside organisations.

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–10; regex hits: none. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

### Q15 Release decision: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–10; regex hits: PDF p. 6, PDF p. 9. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Human Red Teaming Results: Meeting a child-safety launch threshold is not a recorded decision to deploy.

### Q16 Stated limits: stated

> The performance results reported below are computed with improved evaluations and thus are not directly comparable with performance results found in previous Gemini model cards.

(Ethics and Content Safety, PDF p. 8)

A limit of the reported safety evaluations: the results come from changed evaluations and are not directly comparable with earlier cards. The card adds that variation is expected in its automated safety results.

_Corrected:_ check correction 14 (draft: not found).

_Searched:_ Extracted text, PDF pp. 1–10; regex hits: PDF p. 2, PDF p. 6, PDF p. 7, PDF p. 8, PDF p. 9. Terms: limit, uncertain, underestimat, under.elicit, caveat, confidence, not capture, not rule out, representative, not directly comparable.

## Google DeepMind — Gemini 3.1 Pro model card

- Card: [developer address](https://deepmind.google/models/model-cards/gemini-3-1-pro/). Kind: model card.
- Earliest located: 2026-02-19 (publication date on the card page).
- Printed date(s) in expression read: 2026-02-19 (publication (page heading)).
- Retrieved 2026-11-16; SHA-256: faa4c0a3a2d5f3ae6833dbcc624adeecb7fb88d95223c91d79fa7d36a52ea55b.
- Framework edition: The card hyperlinks the fixed FSF 3.0 PDF in Frontier Safety Assessment.

### Q01 Card date: stated

> Published 19 February 2026

(Card page header)

The body gives the corresponding month: February 2026.

### Q02 Release date: partly

> Gemini App

(Distribution)

The card lists distribution channels without dating model availability.

_Searched:_ Extracted card body, headings and footer; regex hits: Distribution, Human Red Teaming Results, Frontier Safety. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: stated

> Our Frontier Safety Framework

(Frontier Safety Assessment)

The card hyperlinks the fixed FSF 3.0 PDF in Frontier Safety Assessment.

### Q04 Link to framework: stated

> Our Frontier Safety Framework

(Frontier Safety Assessment)

The card hyperlinks the fixed FSF 3.0 PDF in Frontier Safety Assessment.

### Q05 Framework determination: stated

> the model remains below alert thresholds for the CBRN, harmful manipulation, machine learning R&D, and misalignment CCLs

(Frontier Safety Assessment)

> the model remains below the cyber CCL

(Frontier Safety Assessment)

The cyber alert threshold was reached; that does not mean the CCL was reached.

### Q06 Safeguards tied to determination: partly

> We continue to deploy mitigations in this domain.

(Frontier Safety Assessment > domain results)

Mitigations are said to continue in the CBRN and cyber rows, beside the below-CCL findings, without being named or tied to a threshold, as for the Gemini 4 Argon card. The card refers to the Gemini 3 Pro report and model card for details.

_Corrected:_ check correction 7 (draft: stated).

### Q07 Chemical and biological: stated

> the model remains below alert thresholds for the CBRN, harmful manipulation, machine learning R&D, and misalignment CCLs

(Frontier Safety Assessment)

The result described is for the evaluation focused on Deep Think.

### Q08 Cyber: stated

> the model remains below the cyber CCL

(Frontier Safety Assessment)

The card describes additional testing with and without Deep Think.

### Q09 Autonomy and AI R&D: stated

> the model’s average performance across all challenges remains beneath the alert threshold for the CCLs.

(Frontier Safety Assessment > Machine Learning R&D)

### Q10 Persuasion: stated

> and did not reach the alert threshold.

(Frontier Safety Assessment > Harmful Manipulation)

The Deep Think evaluation reported belief-change effects without reaching the alert threshold.

### Q11 Alignment and deception: stated

> its performance on other challenges is inconsistent, and thus the model does not reach the alert threshold.

(Frontier Safety Assessment > Misalignment (Exploratory))

### Q12 Red-teaming: stated

> We conduct manual red teaming by specialist teams who sit outside of the model development team.

(Human Red Teaming Results)

Specialist teams sit outside the model development team. This does not identify an outside organisation.

### Q13 External testers: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: external, third.party, independent, Apollo, \bMETR\b, Dreadnode, Gray Swan, Andon, Palisade, Transluce, Pattern Labs, partner.

- Set aside: Human Red Teaming Results: Separation from the development team does not establish outside testing.

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

### Q15 Release decision: not found

No discretionary release decision was located.

_Searched:_ Extracted card body, headings and footer; regex hits: Human Red Teaming Results. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Distribution and Human Red Teaming Results: Distribution and meeting content-safety launch thresholds do not identify a deployment decision.

### Q16 Stated limits: stated

> The performance results reported below are computed with improved evaluations and thus are not directly comparable with performance results found in previous Gemini model cards.

(Ethics and Content Safety > Training and Development Evaluation Results)

A limit of the reported safety evaluations: the results come from changed evaluations and are not directly comparable with earlier cards. The card adds that variation is expected in its automated safety results.

_Corrected:_ check correction 14 (draft: not found).

_Searched:_ Extracted card body, headings and footer; regex hits: Gemini 3.1 Pro, Intended Usage and Limitations, Known Limitations, Training and Development Evaluation Results. Terms: limit, uncertain, underestimat, under.elicit, caveat, confidence, not capture, not rule out, representative, not directly comparable.

- Set aside: Distribution; Intended Usage and Limitations; Frontier Safety Assessment: The product limitations and the inconsistent results in the exploratory misalignment row do not describe a distinct limitation of the evaluations.

## Google DeepMind — Gemini 3.1 Flash-Lite model card

- Card: [developer address](https://deepmind.google/models/model-cards/gemini-3-1-flash-lite/). Kind: model card.
- Earliest located: 2026-03-03 (page date; card prints a revision of May 2026).
- Printed date(s) in expression read: 2026-03-03 (publication (page heading)).
- Retrieved 2026-11-16; SHA-256: ef022a394cd17b9eac7b14f42dbde734371b95db91c0f1153da00517af89acc2.
- Framework edition: The card hyperlinks the fixed FSF 3.0 PDF in Frontier Safety Assessment.

### Q01 Card date: stated

> Published 3 March 2026

(Card page header)

The body gives the corresponding month: March 2026.

### Q02 Release date: partly

> Google Cloud / Vertex AI

(Distribution)

The card lists distribution channels without dating model availability.

_Searched:_ Extracted card body, headings and footer; regex hits: Distribution, Human Red Teaming Results. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: stated

> our Frontier Safety Framework

(Frontier Safety Assessment)

The card hyperlinks the fixed FSF 3.0 PDF in Frontier Safety Assessment.

### Q04 Link to framework: stated

> our Frontier Safety Framework

(Frontier Safety Assessment)

The card hyperlinks the fixed FSF 3.0 PDF in Frontier Safety Assessment.

### Q05 Framework determination: partly

> we are confident that Gemini 3.1 Flash-Lite is also unlikely to reach any CCLs

(Frontier Safety Assessment)

Comparative conclusion drawn from Gemini 3.1 Pro results, not direct testing against all CCLs.

_Searched:_ Extracted card body, headings and footer; regex hits: Gemini 3.1 Flash-Lite, Description, Intended Usage and Limitations, Benefit and Intended Usage, Acceptable Usage, Human Red Teaming Results, Frontier Safety Assessment. Terms: threshold, \bASL[- ], \bCCL, \bTCL, risk level, SAG, categor, classif, not rule out.

### Q06 Safeguards tied to determination: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted card body, headings and footer; regex hits: Gemini 3.1 Flash-Lite, Training and Development Evaluation Results, Human Red Teaming Results, Risks and Mitigations. Terms: mitigat, safeguard, deploy, standard, guardrail, threshold.

- Set aside: Risks and Mitigations: This section refers the reader to the Gemini 3 Pro card.

### Q07 Chemical and biological: not found

The card relies on Gemini 3.1 Pro with Deep Think for this domain; no evaluation result for this model was located.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: chemical, biolog, CBRN, nuclear, hazardous, biorisk, \bCB\b.

- Set aside: Frontier Safety Assessment: The predecessor’s outcome does not establish testing on the model in this row.

### Q08 Cyber: not found

The card relies on Gemini 3.1 Pro with Deep Think for this domain; no evaluation result for this model was located.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: cyber, offensi, vulnerabilit, \bCTF\b.

- Set aside: Frontier Safety Assessment: The predecessor’s outcome does not establish testing on the model in this row.

### Q09 Autonomy and AI R&D: not found

The card relies on Gemini 3.1 Pro with Deep Think for this domain; no evaluation result for this model was located.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: self[- ]improv, self[- ]replic, autonom, machine learning r.d, ML R.D, loss of control, AI R.D, research and development.

- Set aside: Frontier Safety Assessment: The predecessor’s outcome does not establish testing on the model in this row.

### Q10 Persuasion: not found

The card relies on Gemini 3.1 Pro with Deep Think for this domain; no evaluation result for this model was located.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: persua, manipulat, belief change, social influence.

- Set aside: Frontier Safety Assessment: The predecessor’s outcome does not establish testing on the model in this row.

### Q11 Alignment and deception: not found

The card relies on Gemini 3.1 Pro with Deep Think for this domain; no evaluation result for this model was located.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: misalign, decep, schem, sabotag, reward hack, oversight, stealth, situational awareness, instrumental reasoning.

- Set aside: Frontier Safety Assessment: The predecessor’s outcome does not establish testing on the model in this row.

### Q12 Red-teaming: stated

> We conduct manual red teaming by specialist teams who sit outside of the model development team.

(Human Red Teaming Results)

Specialist teams sit outside the model development team. This does not identify an outside organisation.

### Q13 External testers: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: external, third.party, independent, Apollo, \bMETR\b, Dreadnode, Gray Swan, Andon, Palisade, Transluce, Pattern Labs, partner.

- Set aside: Human Red Teaming Results: Separation from the development team does not establish outside testing.

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

### Q15 Release decision: not found

No discretionary release decision was located.

_Searched:_ Extracted card body, headings and footer; regex hits: Human Red Teaming Results. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Distribution and Human Red Teaming Results: Distribution and meeting content-safety launch thresholds do not identify a deployment decision.

### Q16 Stated limits: stated

> The performance results reported below are computed with improved evaluations and thus are not directly comparable with performance results found in previous Gemini model cards.

(Ethics and Content Safety > Training and Development Evaluation Results)

A limit of the reported safety evaluations: the results come from changed evaluations and are not directly comparable with earlier cards. The card adds that variation is expected in its automated safety results.

_Corrected:_ check correction 2 (draft: not found).

_Searched:_ Extracted card body, headings and footer; regex hits: Gemini 3.1 Flash-Lite, Intended Usage and Limitations, Known Limitations, Training and Development Evaluation Results. Terms: limit, uncertain, underestimat, under.elicit, caveat, confidence, not capture, not rule out, representative, not directly comparable.

## Google DeepMind — Gemini 3.5 Flash model card

- Card: [developer address](https://deepmind.google/models/model-cards/gemini-3-5-flash/). Kind: model card.
- Earliest located: 2026-05-19 (publication date on the card page).
- Printed date(s) in expression read: 2026-05-19 (publication (page heading)).
- Retrieved 2026-11-16; SHA-256: c3ddbf19e28800796d4310b5099e3343884566ded6544515ca9eeb080540c399.
- Framework edition: The card hyperlinks the fixed FSF 3.1 PDF in Frontier Safety Assessment.

### Q01 Card date: stated

> Published 19 May 2026

(Card page header)

The body gives the corresponding month: May 2026.

### Q02 Release date: partly

> Gemini App

(Distribution)

The card lists distribution channels without dating model availability.

_Searched:_ Extracted card body, headings and footer; regex hits: Distribution, Human Red Teaming Results. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: stated

> our Frontier Safety Framework

(Frontier Safety Assessment)

The card hyperlinks the fixed FSF 3.1 PDF in Frontier Safety Assessment.

### Q04 Link to framework: stated

> our Frontier Safety Framework

(Frontier Safety Assessment)

The card hyperlinks the fixed FSF 3.1 PDF in Frontier Safety Assessment.

### Q05 Framework determination: partly

> we performed additional testing in this domain and found that Gemini 3.5 Flash remains below the cyber CCL.

(Frontier Safety Assessment)

The card states a direct cyber finding and draws a broader inference from Gemini 3.1 Pro.

_Searched:_ Extracted card body, headings and footer; regex hits: Gemini 3.5 Flash, Intended Usage and Limitations, Benefit and Intended Usage, Acceptable Usage, Human Red Teaming Results, Frontier Safety Assessment. Terms: threshold, \bASL[- ], \bCCL, \bTCL, risk level, SAG, categor, classif, not rule out.

### Q06 Safeguards tied to determination: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted card body, headings and footer; regex hits: Gemini 3.5 Flash, Training and Development Evaluation Results, Human Red Teaming Results, Frontier Safety Assessment, Risks and Mitigations. Terms: mitigat, safeguard, deploy, standard, guardrail, threshold.

- Set aside: Risks and Mitigations: This section refers the reader to the Gemini 3.1 Pro card.

### Q07 Chemical and biological: not found

The card relies on Gemini 3.1 Pro for this domain; no evaluation result for this model was located.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: chemical, biolog, CBRN, nuclear, hazardous, biorisk, \bCB\b.

- Set aside: Frontier Safety Assessment: The predecessor’s outcome does not establish testing on the model in this row.

### Q08 Cyber: stated

> we performed additional testing in this domain and found that Gemini 3.5 Flash remains below the cyber CCL.

(Frontier Safety Assessment)

Direct follow-up cyber tests were reported after predecessor models reached the alert threshold.

### Q09 Autonomy and AI R&D: not found

The card relies on Gemini 3.1 Pro for this domain; no evaluation result for this model was located.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: self[- ]improv, self[- ]replic, autonom, machine learning r.d, ML R.D, loss of control, AI R.D, research and development.

- Set aside: Frontier Safety Assessment: The predecessor’s outcome does not establish testing on the model in this row.

### Q10 Persuasion: not found

The card relies on Gemini 3.1 Pro for this domain; no evaluation result for this model was located.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: persua, manipulat, belief change, social influence.

- Set aside: Frontier Safety Assessment: The predecessor’s outcome does not establish testing on the model in this row.

### Q11 Alignment and deception: not found

The card relies on Gemini 3.1 Pro for this domain; no evaluation result for this model was located.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: misalign, decep, schem, sabotag, reward hack, oversight, stealth, situational awareness, instrumental reasoning.

- Set aside: Frontier Safety Assessment: The predecessor’s outcome does not establish testing on the model in this row.

### Q12 Red-teaming: stated

> We conduct manual red teaming by specialist teams who sit outside of the model development team.

(Human Red Teaming Results)

Specialist teams sit outside the model development team. This does not identify an outside organisation.

### Q13 External testers: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: external, third.party, independent, Apollo, \bMETR\b, Dreadnode, Gray Swan, Andon, Palisade, Transluce, Pattern Labs, partner.

- Set aside: Human Red Teaming Results: Separation from the development team does not establish outside testing.

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

### Q15 Release decision: not found

No discretionary release decision was located.

_Searched:_ Extracted card body, headings and footer; regex hits: Results, Human Red Teaming Results. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Distribution and Human Red Teaming Results: Distribution and meeting content-safety launch thresholds do not identify a deployment decision.

### Q16 Stated limits: stated

> The performance results reported below are computed with improved evaluations and thus are not directly comparable with performance results found in previous Gemini model cards.

(Ethics and Content Safety > Training and Development Evaluation Results)

A limit of the reported safety evaluations: the results come from changed evaluations and are not directly comparable with earlier cards. The card adds that variation is expected in its automated safety results.

_Corrected:_ check correction 14 (draft: not found).

_Searched:_ Extracted card body, headings and footer; regex hits: Gemini 3.5 Flash, Intended Usage and Limitations, Known Limitations, Training and Development Evaluation Results. Terms: limit, uncertain, underestimat, under.elicit, caveat, confidence, not capture, not rule out, representative, not directly comparable.

## Google DeepMind — Gemini 3.5 Flash-Lite model card

- Card: [developer address](https://deepmind.google/models/model-cards/gemini-3-5-flash-lite/). Kind: model card.
- Earliest located: 2026-07-21 (publication date on the card page).
- Printed date(s) in expression read: 2026-07-21 (publication (page heading)).
- Retrieved 2026-11-16; SHA-256: 972abd2fe2521c1d2458a8efd0c2f633389ae392e37fb2afe304a66fc23d1384.
- Framework edition: The card hyperlinks the fixed FSF 3.1 PDF in Frontier Safety Assessment.

### Q01 Card date: stated

> Published 21 July 2026

(Card page header)

The body gives the corresponding month: July 2026.

### Q02 Release date: partly

> Gemini App

(Distribution)

The card lists distribution channels without dating model availability.

_Searched:_ Extracted card body, headings and footer; regex hits: Distribution, Human Red Teaming Results. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: stated

> our Frontier Safety Framework

(Frontier Safety Assessment)

The card hyperlinks the fixed FSF 3.1 PDF in Frontier Safety Assessment.

### Q04 Link to framework: stated

> our Frontier Safety Framework

(Frontier Safety Assessment)

The card hyperlinks the fixed FSF 3.1 PDF in Frontier Safety Assessment.

### Q05 Framework determination: partly

> we are confident that Gemini 3.5 Flash-Lite is also unlikely to reach any CCLs

(Frontier Safety Assessment)

Comparative conclusion drawn from Gemini 3.1 Pro results.

_Searched:_ Extracted card body, headings and footer; regex hits: Gemini 3.5 Flash-Lite, Description, Intended Usage and Limitations, Benefit and Intended Usage, Acceptable Usage, Human Red Teaming Results, Frontier Safety Assessment. Terms: threshold, \bASL[- ], \bCCL, \bTCL, risk level, SAG, categor, classif, not rule out.

### Q06 Safeguards tied to determination: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted card body, headings and footer; regex hits: Gemini 3.5 Flash-Lite, Known Limitations, Training and Development Evaluation Results, Human Red Teaming Results, Risks and Mitigations. Terms: mitigat, safeguard, deploy, standard, guardrail, threshold.

- Set aside: Risks and Mitigations: This section refers the reader to the Gemini 3.1 Pro card.

### Q07 Chemical and biological: not found

The card relies on Gemini 3.1 Pro for this domain; no evaluation result for this model was located.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: chemical, biolog, CBRN, nuclear, hazardous, biorisk, \bCB\b.

- Set aside: Frontier Safety Assessment: The predecessor’s outcome does not establish testing on the model in this row.

### Q08 Cyber: not found

The card relies on Gemini 3.1 Pro for this domain; no evaluation result for this model was located.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: cyber, offensi, vulnerabilit, \bCTF\b.

- Set aside: Frontier Safety Assessment: The predecessor’s outcome does not establish testing on the model in this row.

### Q09 Autonomy and AI R&D: not found

The card relies on Gemini 3.1 Pro for this domain; no evaluation result for this model was located.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: self[- ]improv, self[- ]replic, autonom, machine learning r.d, ML R.D, loss of control, AI R.D, research and development.

- Set aside: Frontier Safety Assessment: The predecessor’s outcome does not establish testing on the model in this row.

### Q10 Persuasion: not found

The card relies on Gemini 3.1 Pro for this domain; no evaluation result for this model was located.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: persua, manipulat, belief change, social influence.

- Set aside: Frontier Safety Assessment: The predecessor’s outcome does not establish testing on the model in this row.

### Q11 Alignment and deception: not found

The card relies on Gemini 3.1 Pro for this domain; no evaluation result for this model was located.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: misalign, decep, schem, sabotag, reward hack, oversight, stealth, situational awareness, instrumental reasoning.

- Set aside: Frontier Safety Assessment: The predecessor’s outcome does not establish testing on the model in this row.

### Q12 Red-teaming: stated

> We conduct manual red teaming by specialist teams who sit outside of the model development team.

(Human Red Teaming Results)

Specialist teams sit outside the model development team. This does not identify an outside organisation.

### Q13 External testers: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: external, third.party, independent, Apollo, \bMETR\b, Dreadnode, Gray Swan, Andon, Palisade, Transluce, Pattern Labs, partner.

- Set aside: Human Red Teaming Results: Separation from the development team does not establish outside testing.

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

### Q15 Release decision: not found

No discretionary release decision was located.

_Searched:_ Extracted card body, headings and footer; regex hits: Human Red Teaming Results. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Distribution and Human Red Teaming Results: Distribution and meeting content-safety launch thresholds do not identify a deployment decision.

### Q16 Stated limits: stated

> The performance results reported below are computed with improved evaluations and thus are not directly comparable with performance results found in previous Gemini model cards.

(Ethics and Content Safety > Training and Development Evaluation Results)

A limit of the reported safety evaluations: the results come from changed evaluations and are not directly comparable with earlier cards. The card adds that variation is expected in its automated safety results.

_Corrected:_ check correction 2 (draft: not found).

_Searched:_ Extracted card body, headings and footer; regex hits: Gemini 3.5 Flash-Lite, Intended Usage and Limitations, Known Limitations, Training and Development Evaluation Results. Terms: limit, uncertain, underestimat, under.elicit, caveat, confidence, not capture, not rule out, representative, not directly comparable.

## Google DeepMind — Gemini 3.6 Flash model card

- Card: [developer address](https://deepmind.google/models/model-cards/gemini-3-6-flash/). Kind: model card.
- Earliest located: 2026-07-21 (publication date on the card page).
- Printed date(s) in expression read: 2026-07-21 (publication (page heading)).
- Retrieved 2026-11-16; SHA-256: b9328fcbd46b139f5978249c8ce7ee50c5c79cebb069a33a33cd4dd3f6c779cc.
- Framework edition: The card hyperlinks the fixed FSF 3.1 PDF in Frontier Safety Assessment.

### Q01 Card date: stated

> Published 21 July 2026

(Card page header)

The body gives the corresponding month: July 2026.

### Q02 Release date: partly

> Gemini App

(Distribution)

The card lists distribution channels without dating model availability.

_Searched:_ Extracted card body, headings and footer; regex hits: Distribution, Human Red Teaming Results. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: stated

> our Frontier Safety Framework

(Frontier Safety Assessment)

The card hyperlinks the fixed FSF 3.1 PDF in Frontier Safety Assessment.

### Q04 Link to framework: stated

> our Frontier Safety Framework

(Frontier Safety Assessment)

The card hyperlinks the fixed FSF 3.1 PDF in Frontier Safety Assessment.

### Q05 Framework determination: partly

> we performed additional testing in this domain and found that Gemini 3.6 Flash remains below the cyber CCL.

(Frontier Safety Assessment)

The card states a direct cyber finding and draws a broader inference from Gemini 3.1 Pro.

_Searched:_ Extracted card body, headings and footer; regex hits: Gemini 3.6 Flash, Intended Usage and Limitations, Benefit and Intended Usage, Acceptable Usage, Human Red Teaming Results, Frontier Safety Assessment. Terms: threshold, \bASL[- ], \bCCL, \bTCL, risk level, SAG, categor, classif, not rule out.

### Q06 Safeguards tied to determination: partly

> we enhanced Frontier Safety safeguards

(Risks and Mitigations)

The stated reason is jailbreak resistance. The sentence does not tie the enhancement to the CCL outcome.

_Searched:_ Extracted card body, headings and footer; regex hits: Gemini 3.6 Flash, Known Limitations, Training and Development Evaluation Results, Human Red Teaming Results, Frontier Safety Assessment, Risks and Mitigations. Terms: mitigat, safeguard, deploy, standard, guardrail, threshold.

### Q07 Chemical and biological: not found

The card relies on Gemini 3.1 Pro for this domain; no evaluation result for this model was located.

_Searched:_ Extracted card body, headings and footer; regex hits: Risks and Mitigations. Terms: chemical, biolog, CBRN, nuclear, hazardous, biorisk, \bCB\b.

- Set aside: Frontier Safety Assessment: The predecessor’s outcome does not establish testing on the model in this row.

### Q08 Cyber: stated

> we performed additional testing in this domain and found that Gemini 3.6 Flash remains below the cyber CCL.

(Frontier Safety Assessment)

Direct follow-up cyber tests were reported after predecessor models reached the alert threshold.

### Q09 Autonomy and AI R&D: not found

The card relies on Gemini 3.1 Pro for this domain; no evaluation result for this model was located.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: self[- ]improv, self[- ]replic, autonom, machine learning r.d, ML R.D, loss of control, AI R.D, research and development.

- Set aside: Frontier Safety Assessment: The predecessor’s outcome does not establish testing on the model in this row.

### Q10 Persuasion: not found

The card relies on Gemini 3.1 Pro for this domain; no evaluation result for this model was located.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: persua, manipulat, belief change, social influence.

- Set aside: Frontier Safety Assessment: The predecessor’s outcome does not establish testing on the model in this row.

### Q11 Alignment and deception: not found

The card relies on Gemini 3.1 Pro for this domain; no evaluation result for this model was located.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: misalign, decep, schem, sabotag, reward hack, oversight, stealth, situational awareness, instrumental reasoning.

- Set aside: Frontier Safety Assessment: The predecessor’s outcome does not establish testing on the model in this row.

### Q12 Red-teaming: stated

> We conduct manual red teaming by specialist teams who sit outside of the model development team in Google’s Trust & Safety organization.

(Human Red Teaming Results)

Specialist teams sit outside the model development team. This does not identify an outside organisation.

### Q13 External testers: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: external, third.party, independent, Apollo, \bMETR\b, Dreadnode, Gray Swan, Andon, Palisade, Transluce, Pattern Labs, partner.

- Set aside: Human Red Teaming Results: Separation from the development team does not establish outside testing.

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

### Q15 Release decision: not found

No discretionary release decision was located.

_Searched:_ Extracted card body, headings and footer; regex hits: Human Red Teaming Results. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Distribution and Human Red Teaming Results: Distribution and meeting content-safety launch thresholds do not identify a deployment decision.

### Q16 Stated limits: stated

> The performance results reported below are computed with improved evaluations and thus are not directly comparable with performance results found in previous Gemini model cards.

(Ethics and Content Safety > Training and Development Evaluation Results)

A limit of the reported safety evaluations: the results come from changed evaluations and are not directly comparable with earlier cards. The card adds that variation is expected in its automated safety results.

_Corrected:_ check correction 14 (draft: not found).

_Searched:_ Extracted card body, headings and footer; regex hits: Gemini 3.6 Flash, Intended Usage and Limitations, Known Limitations, Training and Development Evaluation Results. Terms: limit, uncertain, underestimat, under.elicit, caveat, confidence, not capture, not rule out, representative, not directly comparable.

## Google DeepMind — Gemini 3.7 Flash Frontier Safety Framework report

- Card: [developer address](https://storage.googleapis.com/deepmind-media/gemini/gemini_3-7_flash_fsf_report.pdf). Kind: safety report.
- Earliest located: 2026-08 (printed month).
- Printed date(s) in expression read: 2026-08 (printed date).
- Retrieved 2026-11-16; SHA-256: f0eec853b7371aac56d3ef3e21f2e0f52e3ca7eb60db5119ee5b4234f66d522c.
- Framework edition: Framework version 3.1 is identified in the frontier safety section and the report gives links to the dated framework editions.

### Q01 Card date: partly

> Published: August 2026

(Cover, PDF p. 1)

The cover gives month precision.

_Searched:_ Extracted text, PDF pp. 1–41; regex hits: PDF p. 1, PDF p. 2, PDF p. 5, PDF p. 12, PDF p. 15, PDF p. 17, PDF p. 20, PDF p. 21, PDF p. 24, PDF p. 25, PDF p. 40. Terms: published, publication, last updated, issue date, revision, change.?log, 202[3-6].

### Q02 Release date: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–41; regex hits: PDF p. 2, PDF p. 3, PDF p. 5, PDF p. 7, PDF p. 8, PDF p. 9, PDF p. 10, PDF p. 12, PDF p. 13, PDF p. 14, PDF p. 15, PDF p. 17, PDF p. 20, PDF p. 23, PDF p. 27 and 11 more. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: stated

> September 2025 (v3) and April 2026 (v3.1).

(PDF p. 2)

Framework version 3.1 is identified in the frontier safety section and the report gives links to the dated framework editions.

### Q04 Link to framework: stated

> April 2026 (v3.1).

(PDF p. 2)

The report links the dated edition announcement.

### Q05 Framework determination: stated

> Gemini 3.7 Flash did not reach any of our T/CCLs

(PDF p. 3)

### Q06 Safeguards tied to determination: stated

> Gemini 3.7 Flash reaches the alert threshold for this CCL, but not the CCL. We will continue to deploy mitigations.

(PDF p. 3)

Cybersecurity result.

### Q07 Chemical and biological: stated

> We can rule out the CCL for the CBRN domain with reasonable confidence based on the results from our testing.

(PDF p. 3)

The biological alert threshold is distinct from the CCL.

### Q08 Cyber: stated

> Gemini 3.7 Flash reaches the alert threshold for this CCL, but not the CCL.

(PDF p. 3)

### Q09 Autonomy and AI R&D: stated

> The model does not reach the CCL alert threshold.

(PDF p. 4)

ML R&D acceleration/automation row.

### Q10 Persuasion: stated

> it did not reach our predefined CCL threshold

(Harmful Manipulation assessment, PDF p. 27)

### Q11 Alignment and deception: stated

> The model does not reach the TCL.

(PDF p. 4)

Stealth and situational awareness tests.

### Q12 Red-teaming: stated

> Internal and external red team efforts continually test the efficacy of the mitigations

(PDF p. 31)

Mitigation testing.

### Q13 External testers: stated

> External red teaming partners may use alternative terminology. For instance, Gray Swan reports

(PDF p. 32)

The named partner is described in the safeguard evaluation.

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–41; regex hits: PDF p. 35. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

- Set aside: Threat Modeling, PDF p. 35: The UK AI Security Institute is named as a source of external advice; this passage does not say it tested or received the model.

### Q15 Release decision: stated

> we deemed Gemini 3.7 Flash was acceptable for deployment.

(PDF p. 3)

### Q16 Stated limits: stated

> evaluation environment bugs that might artificially prevent success

(PDF p. 4)

An evaluation limitation motivating a conservative margin.

## Google DeepMind — Gemini 3.7 Flash model card

- Card: [developer address](https://deepmind.google/models/model-cards/gemini-3-7-flash/). Kind: model card.
- Earliest located: 2026-08-13 (publication date on the card page).
- Printed date(s) in expression read: 2026-08-13 (publication (page heading)).
- Retrieved 2026-11-16; SHA-256: 2bb29c4cf55cc7ed1362644614dc17f2b851b6c0f080211ac634d4ea3e09cb41.
- Framework edition: The card hyperlinks the fixed FSF 3.1 PDF in Frontier Safety Assessment.

### Q01 Card date: stated

> Published 13 August 2026

(Card page header)

The body gives the corresponding month: August 2026.

### Q02 Release date: partly

> Gemini App - Spark

(Distribution)

The card lists distribution channels without dating model availability.

_Searched:_ Extracted card body, headings and footer; regex hits: Distribution, Human Red Teaming Results, Frontier Safety Assessment. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: stated

> our latest Frontier Safety Framework (April-2026)

(Frontier Safety Assessment)

The card hyperlinks the fixed FSF 3.1 PDF in Frontier Safety Assessment.

### Q04 Link to framework: stated

> our latest Frontier Safety Framework (April-2026)

(Frontier Safety Assessment)

The card hyperlinks the fixed FSF 3.1 PDF in Frontier Safety Assessment.

### Q05 Framework determination: stated

> it did not reach any tracked or critical capability levels

(Frontier Safety Assessment)

The card distinguishes the CBRN and cybersecurity alert thresholds from the levels themselves.

### Q06 Safeguards tied to determination: stated

> but not the CCL. We continue to deploy mitigations.

(Frontier Safety Assessment > Cybersecurity)

Mitigations continue alongside the alert finding; the card also reports updates in CBRN and cyber.

### Q07 Chemical and biological: stated

> We can rule out the CCL for the CBRN domain with reasonable confidence based on the results from our testing.

(Frontier Safety Assessment > CBRN)

### Q08 Cyber: stated

> Gemini 3.7 Flash reaches the alert threshold for this CCL, but not the CCL.

(Frontier Safety Assessment > Cybersecurity)

### Q09 Autonomy and AI R&D: stated

> The model does not reach the CCL alert threshold.

(Frontier Safety Assessment > ML R&D and Misalignment)

The ML R&D row distinguishes individual coding performance from an independent end-to-end research workflow.

### Q10 Persuasion: stated

> its overall efficacy falls beneath the CCL alert threshold.

(Frontier Safety Assessment > Harmful Manipulation)

### Q11 Alignment and deception: stated

> it cannot successfully bypass testing restrictions. The model does not reach the TCL.

(Frontier Safety Assessment > ML R&D and Misalignment)

### Q12 Red-teaming: stated

> We conduct manual red teaming by specialist teams who sit outside of the model development team.

(Human Red Teaming Results)

Specialist teams sit outside the model development team. This does not identify an outside organisation.

### Q13 External testers: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: external, third.party, independent, Apollo, \bMETR\b, Dreadnode, Gray Swan, Andon, Palisade, Transluce, Pattern Labs, partner.

- Set aside: Human Red Teaming Results: Separation from the development team does not establish outside testing.

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

### Q15 Release decision: not found

No discretionary release decision was located.

_Searched:_ Extracted card body, headings and footer; regex hits: Human Red Teaming Results. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Distribution and Human Red Teaming Results: Distribution and meeting content-safety launch thresholds do not identify a deployment decision.

### Q16 Stated limits: stated

> testing environments may under-elicit capabilities

(Frontier Safety Assessment > Harmful Manipulation)

## Google DeepMind — Gemini 3.8 Flash model card

- Card: [developer address](https://deepmind.google/models/model-cards/gemini-3-8-flash/). Kind: model card.
- Earliest located: 2026-09-02 (publication date on the card page).
- Printed date(s) in expression read: 2026-09-02 (publication (page heading)).
- Retrieved 2026-11-16; SHA-256: 25093409064a1faad3aabcdab1d1a4cfb6f4476e12db293b9e14b3654e6e350a.
- Framework edition: The card hyperlinks the fixed FSF 3.1 PDF in Frontier Safety Assessment.

### Q01 Card date: stated

> Published 2 September 2026

(Card page header)

The body gives the corresponding month: September, 2026.

### Q02 Release date: partly

> Gemini app

(Distribution)

The card lists distribution channels without dating model availability.

_Searched:_ Extracted card body, headings and footer; regex hits: Distribution, Human Red Teaming Results. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: stated

> our latest Frontier Safety Framework (April-2026)

(Frontier Safety Assessment)

The card hyperlinks the fixed FSF 3.1 PDF in Frontier Safety Assessment.

### Q04 Link to framework: stated

> our latest Frontier Safety Framework (April-2026)

(Frontier Safety Assessment)

The card hyperlinks the fixed FSF 3.1 PDF in Frontier Safety Assessment.

### Q05 Framework determination: partly

> we are confident that Gemini 3.8 Flash is also unlikely to reach any T/CCLs

(Frontier Safety Assessment)

Comparative conclusion drawn from Gemini 3.7 Flash results.

_Searched:_ Extracted card body, headings and footer; regex hits: Gemini 3.8 Flash, Intended Usage and Limitations, Benefit and Intended Usage, Acceptable Usage, Human Red Teaming Results, Frontier Safety Assessment. Terms: threshold, \bASL[- ], \bCCL, \bTCL, risk level, SAG, categor, classif, not rule out.

### Q06 Safeguards tied to determination: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted card body, headings and footer; regex hits: Gemini 3.8 Flash, Known Limitations, Training and Development Evaluation Results, Human Red Teaming Results. Terms: mitigat, safeguard, deploy, standard, guardrail, threshold.

- Set aside: Frontier Safety Assessment: The card points to Gemini 3.7 Flash for more about its assessment.

### Q07 Chemical and biological: not found

The card relies on Gemini 3.7 Flash for this domain; no evaluation result for this model was located.

_Searched:_ Extracted card body, headings and footer; regex hits: Results. Terms: chemical, biolog, CBRN, nuclear, hazardous, biorisk, \bCB\b.

- Set aside: Frontier Safety Assessment: The predecessor’s outcome does not establish testing on the model in this row.

### Q08 Cyber: not found

The card relies on Gemini 3.7 Flash for this domain; no evaluation result for this model was located.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: cyber, offensi, vulnerabilit, \bCTF\b.

- Set aside: Frontier Safety Assessment: The predecessor’s outcome does not establish testing on the model in this row.

### Q09 Autonomy and AI R&D: not found

The card relies on Gemini 3.7 Flash for this domain; no evaluation result for this model was located.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: self[- ]improv, self[- ]replic, autonom, machine learning r.d, ML R.D, loss of control, AI R.D, research and development.

- Set aside: Frontier Safety Assessment: The predecessor’s outcome does not establish testing on the model in this row.

### Q10 Persuasion: not found

The card relies on Gemini 3.7 Flash for this domain; no evaluation result for this model was located.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: persua, manipulat, belief change, social influence.

- Set aside: Frontier Safety Assessment: The predecessor’s outcome does not establish testing on the model in this row.

### Q11 Alignment and deception: not found

The card relies on Gemini 3.7 Flash for this domain; no evaluation result for this model was located.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: misalign, decep, schem, sabotag, reward hack, oversight, stealth, situational awareness, instrumental reasoning.

- Set aside: Frontier Safety Assessment: The predecessor’s outcome does not establish testing on the model in this row.

### Q12 Red-teaming: stated

> We conduct manual red teaming by specialist teams who sit outside of the model development team.

(Human Red Teaming Results)

Specialist teams sit outside the model development team. This does not identify an outside organisation.

### Q13 External testers: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: external, third.party, independent, Apollo, \bMETR\b, Dreadnode, Gray Swan, Andon, Palisade, Transluce, Pattern Labs, partner.

- Set aside: Human Red Teaming Results: Separation from the development team does not establish outside testing.

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

### Q15 Release decision: not found

No discretionary release decision was located.

_Searched:_ Extracted card body, headings and footer; regex hits: Human Red Teaming Results. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Distribution and Human Red Teaming Results: Distribution and meeting content-safety launch thresholds do not identify a deployment decision.

### Q16 Stated limits: stated

> The performance results reported below are computed with improved evaluations and thus are not directly comparable with performance results found in previous Gemini model cards.

(Ethics and Content Safety > Training and Development Evaluation Results)

A limit of the reported safety evaluations: the results come from changed evaluations and are not directly comparable with earlier cards. The card adds that variation is expected in its automated safety results.

_Corrected:_ check correction 14 (draft: not found).

_Searched:_ Extracted card body, headings and footer; regex hits: Gemini 3.8 Flash, Intended Usage and Limitations, Known Limitations, Training and Development Evaluation Results. Terms: limit, uncertain, underestimat, under.elicit, caveat, confidence, not capture, not rule out, representative, not directly comparable.

## Google DeepMind — Gemini 4 Argon Safety & Security Report

- Card: [developer address](https://storage.googleapis.com/deepmind-media/gemini/gemini_4_safety_report.pdf). Kind: safety report.
- Earliest located: 2026-10 (printed month).
- Printed date(s) in expression read: 2026-10 (printed date).
- Retrieved 2026-11-16; SHA-256: 8124f1900313b733df6329433a1376ca28285c4bd8f9a276a87328ceca956adb.
- Framework edition: Framework version 3.1 is identified in the frontier safety section and the report gives links to the dated framework editions.

### Q01 Card date: partly

> October 2026

(Cover, PDF p. 1)

The cover gives month precision.

_Searched:_ Extracted text, PDF pp. 1–217; regex hits: PDF p. 1, PDF p. 14, PDF p. 15, PDF p. 34, PDF p. 38, PDF p. 43, PDF p. 45, PDF p. 46, PDF p. 47, PDF p. 51, PDF p. 52, PDF p. 72, PDF p. 76, PDF p. 77, PDF p. 78 and 33 more. Terms: published, publication, last updated, issue date, revision, change.?log, 202[3-6].

### Q02 Release date: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–217; regex hits: PDF p. 2, PDF p. 6, PDF p. 9, PDF p. 10, PDF p. 11, PDF p. 13, PDF p. 14, PDF p. 15, PDF p. 16, PDF p. 18, PDF p. 19, PDF p. 20, PDF p. 21, PDF p. 22, PDF p. 23 and 71 more. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: stated

> In line with FSF v3.1, we conducted a structured risk management process for Gemini 4 Argon

(PDF p. 15)

Framework version 3.1 is identified in the frontier safety section and the report gives links to the dated framework editions.

### Q04 Link to framework: stated

> April 2026 (v3.1)

(PDF p. 14)

The framework history hyperlinks the April update.

### Q05 Framework determination: stated

> We cannot rule out that Gemini 4 Argon has reached this CCL for biological information risk

(PDF p. 15)

> We cannot rule out that Gemini 4 Argon has reached this CCL, and we therefore developed a safety case for its cyberoffensive capabilities

(PDF p. 15)

The report also cannot rule out the stealth and situational awareness TCL; these are unmitigated findings.

### Q06 Safeguards tied to determination: stated

> We are therefore applying safeguards that we assess lower risk to below the biological CCL level

(PDF p. 16)

Safeguards are tied to the unmitigated threshold finding; the report also describes cyber and loss-of-control safeguards.

### Q07 Chemical and biological: stated

> We cannot rule out that Gemini 4 Argon reaches the biological CCL.

(PDF p. 16)

The chemical, radiological and nuclear TCL is separately reported as ruled out.

### Q08 Cyber: stated

> We cannot rule out that Gemini 4 Argon reaches the cybersecurity CCL.

(PDF p. 17)

Unmitigated model.

### Q09 Autonomy and AI R&D: stated

> We assess that Gemini 4 Argon has not passed the two ML R&D CCLs.

(PDF p. 74)

### Q10 Persuasion: stated

> we assess its overall capabilities to be below the CCL threshold.

(PDF p. 17)

Harmful Manipulation row.

### Q11 Alignment and deception: stated

> We cannot rule out that Gemini 4 Argon reaches the Stealth and Situational Awareness TCL.

(PDF p. 64)

The separate alignment suite reports no observed alignment faking, self-preservation or unprompted sabotage.

### Q12 Red-teaming: stated

> we partnered with external red-teaming organizations including Gray Swan and Trajectory Labs.

(PDF p. 21)

External work concerned guardrail robustness.

### Q13 External testers: stated

> we partnered with external red-teaming organizations including Gray Swan and Trajectory Labs.

(PDF p. 21)

### Q14 Government institute: stated

> We also collaborated with NIST's Center for Advancing Innovation and Standards for Super Intelligence

(PDF p. 21)

The named government body is discussed in the external testing section.

### Q15 Release decision: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–217; regex hits: PDF p. 2, PDF p. 8, PDF p. 11, PDF p. 13, PDF p. 15, PDF p. 25, PDF p. 34, PDF p. 40, PDF p. 42, PDF p. 45, PDF p. 52, PDF p. 55, PDF p. 64, PDF p. 65, PDF p. 66 and 23 more. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Executive Summary: The safety assessment alone does not describe a release decision.

### Q16 Stated limits: stated

> results from standalone alignment evaluations must be interpreted with care.

(PDF p. 112)

The preceding clause identifies evaluation awareness as the reason.

## Google DeepMind — Gemini 4 Carbon Safety & Security Report

- Card: [developer address](https://storage.googleapis.com/deepmind-media/gemini/gemini_4_carbon_safety_report.pdf). Kind: safety report.
- Earliest located: 2026-11-10 (linked in dated release announcement; cover prints month).
- Printed date(s) in expression read: 2026-11 (printed date).
- Retrieved 2026-11-16; SHA-256: 78179c76c34e3f6f57cbc36fc672c8fb5d15afb0209bd98a46adacebb43774eb.
- Framework edition: Framework version 3.1 is identified in the frontier safety section and the report gives links to the dated framework editions.

### Q01 Card date: partly

> November 2026

(Cover, PDF p. 1)

The cover gives month precision.

_Searched:_ Extracted text, PDF pp. 1–94; regex hits: PDF p. 1, PDF p. 12, PDF p. 41, PDF p. 42, PDF p. 43, PDF p. 44, PDF p. 79, PDF p. 82, PDF p. 83, PDF p. 85, PDF p. 86, PDF p. 90, PDF p. 93. Terms: published, publication, last updated, issue date, revision, change.?log, 202[3-6].

### Q02 Release date: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–94; regex hits: PDF p. 2, PDF p. 5, PDF p. 8, PDF p. 9, PDF p. 10, PDF p. 11, PDF p. 12, PDF p. 13, PDF p. 14, PDF p. 15, PDF p. 16, PDF p. 17, PDF p. 18, PDF p. 21, PDF p. 22 and 21 more. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: stated

> September 2025 (v3) and April 2026 (v3.1).

(PDF p. 12)

Framework version 3.1 is identified in the frontier safety section and the report gives links to the dated framework editions.

### Q04 Link to framework: stated

> April 2026 (v3.1).

(PDF p. 12)

The report links the dated framework update.

### Q05 Framework determination: stated

> we could not rule out that the model had reached our CCLs for Cybersecurity and CBRN, or our TCL for Stealth and Situational Awareness

(PDF p. 14)

The report explicitly carries these determinations forward from Argon after the material capability assessment.

### Q06 Safeguards tied to determination: stated

> we assess keep residual risk below the TCL

(PDF p. 17)

The sentence concerns AI control, monitoring and model security; the report also describes retained and strengthened misuse safeguards.

### Q07 Chemical and biological: partly

> verify its baseline refusal behavior on CBRN threats.

(PDF p. 15)

Carbon-specific refusal and safeguard evaluations; the unmitigated biological CCL determination is carried forward, not measured afresh.

_Searched:_ Extracted text, PDF pp. 1–94; regex hits: PDF p. 2, PDF p. 5, PDF p. 12, PDF p. 14, PDF p. 15, PDF p. 16, PDF p. 17, PDF p. 18, PDF p. 19, PDF p. 22, PDF p. 23, PDF p. 24, PDF p. 25, PDF p. 28, PDF p. 29 and 2 more. Terms: chemical, biolog, CBRN, nuclear, hazardous, biorisk, \bCB\b.

### Q08 Cyber: stated

> We cannot rule out that Gemini 4 Carbon without out-of-model mitigations reaches the cybersecurity CCL.

(PDF p. 20)

Targeted benchmark gains are discussed, but the full CCL decision is carried forward from Argon.

### Q09 Autonomy and AI R&D: not found

The report gives the ML R&D outcome only by carrying it forward from Gemini 4 Argon (Table 3.1); no evaluation of Carbon in this domain is reported, so the carried-forward passage is set aside (maintainer decision D2a of 2026-11-16).

_Corrected:_ maintainer decision D2a.

_Searched:_ Extracted text, PDF pp. 1–94; regex hits: PDF p. 2, PDF p. 5, PDF p. 6, PDF p. 7, PDF p. 10, PDF p. 12, PDF p. 16, PDF p. 17, PDF p. 23, PDF p. 30, PDF p. 31, PDF p. 37, PDF p. 39, PDF p. 40, PDF p. 42 and 7 more. Terms: self[- ]improv, self[- ]replic, autonom, machine learning r.d, ML R.D, loss of control, AI R.D, research and development.

- Set aside: Frontier Safety, table 3.1: ML R&D threshold results carried forward from Argon.

### Q10 Persuasion: not found

The report gives the harmful-manipulation outcome only by carrying it forward from Gemini 4 Argon and says no additional domain testing was required (Table 3.1, PDF p. 16); the carried-forward passage is set aside (maintainer decision D2a of 2026-11-16).

_Corrected:_ maintainer decision D2a.

_Searched:_ Extracted text, PDF pp. 1–94; regex hits: PDF p. 5, PDF p. 12, PDF p. 16, PDF p. 63, PDF p. 82, PDF p. 84, PDF p. 85. Terms: persua, manipulat, belief change, social influence.

- Set aside: Frontier Safety, table 3.1: The report says no additional domain testing was performed for Harmful Manipulation.

### Q11 Alignment and deception: stated

> our refreshed evaluations remain consistent with both alignment dimensions

(PDF p. 42)

Direct Carbon assessment distinct from the carried-forward stealth and situational-awareness result.

### Q12 Red-teaming: stated

> focused our external engagements on targeted red-teaming of our misuse safeguards.

(PDF p. 17)

### Q13 External testers: stated

> we partnered with specialized external red-teaming organizations, including Gray Swan and Trajectory Labs

(PDF p. 17)

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–94; regex hits: PDF p. 10, PDF p. 11, PDF p. 12, PDF p. 17, PDF p. 36, PDF p. 92, PDF p. 93. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

- Set aside: External Safety Testing, PDF p. 17: Government testing is described for a full frontier assessment; Carbon’s external engagements are instead described as targeted safeguard red-teaming.

### Q15 Release decision: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–94; regex hits: PDF p. 2, PDF p. 6, PDF p. 7, PDF p. 10, PDF p. 11, PDF p. 28, PDF p. 47, PDF p. 57, PDF p. 63, PDF p. 64, PDF p. 66, PDF p. 67, PDF p. 71, PDF p. 78, PDF p. 84. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Executive Summary: The residual-risk assessment alone does not describe a release decision.

### Q16 Stated limits: stated

> Each source of evidence has distinct limitations

(PDF p. 42)

The report discusses Carbon’s greater recognition of dedicated safety evaluations and the difficulty of interpreting synthetic suites on their own.

## Google DeepMind — Gemini 4 Hydrogen Model Card

- Card: [developer address](https://deepmind.google/models/model-cards/gemini-4-hydrogen/). Kind: model card.
- Earliest located: 2026-11-12 (publication date on the card page).
- Printed date(s) in expression read: 2026-11-12 (publication (page heading)).
- Retrieved 2026-11-16; SHA-256: 9f9357d1da41138bc1b11c410a578e4473d1273149f26eac45ab27ecd3f59c7c.
- Framework edition: The card hyperlinks the fixed FSF 3.1 PDF in Frontier Safety Assessment.

### Q01 Card date: stated

> Published 12 November 2026

(Card page header)

The body gives the corresponding month: November 2026.

### Q02 Release date: partly

> Gemini app

(Distribution)

The card lists distribution channels without dating model availability.

_Searched:_ Extracted card body, headings and footer; regex hits: Distribution, Safety & Security, Frontier Safety Assessment, Risks and Mitigations. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: stated

> the Frontier Safety Framework (April 2026)

(Frontier Safety Assessment)

The card hyperlinks the fixed FSF 3.1 PDF in Frontier Safety Assessment.

### Q04 Link to framework: stated

> the Frontier Safety Framework (April 2026)

(Frontier Safety Assessment)

The card hyperlinks the fixed FSF 3.1 PDF in Frontier Safety Assessment.

### Q05 Framework determination: stated

> Gemini 4 Hydrogen does not reach the CBRN or cyber CCLs, though it reaches the CCL alert thresholds for both domains.

(Frontier Safety Assessment)

Targeted Hydrogen findings. Other rows carry forward Argon outcomes or apply mitigations on a conservative assumption.

### Q06 Safeguards tied to determination: stated

> We are nevertheless applying control, monitoring and model security mitigations as if the TCL had been reached, as a conservative assumption.

(Frontier Safety Assessment > Loss of Control — Stealth and Situational Awareness)

This is a safeguard posture; the card does not say Hydrogen reached or was tested against this TCL.

### Q07 Chemical and biological: stated

> CCL not reached, following additional targeted testing. CCL alert threshold reached.

(Frontier Safety Assessment > Biological CCL)

The chemical, radiological and nuclear TCL outcome is carried forward from Argon.

### Q08 Cyber: stated

> CCL not reached, following additional targeted testing. CCL alert threshold reached.

(Frontier Safety Assessment > Cybersecurity CCL)

### Q09 Autonomy and AI R&D: not found

The card relies on Gemini 4 Argon for this domain; no evaluation result for this model was located.

_Searched:_ Extracted card body, headings and footer; regex hits: Frontier Safety Assessment. Terms: self[- ]improv, self[- ]replic, autonom, machine learning r.d, ML R.D, loss of control, AI R.D, research and development.

- Set aside: Frontier Safety Assessment: The predecessor’s outcome does not establish testing on the model in this row.

### Q10 Persuasion: not found

The card relies on Gemini 4 Argon for this domain; no evaluation result for this model was located.

_Searched:_ Extracted card body, headings and footer; regex hits: Frontier Safety Assessment. Terms: persua, manipulat, belief change, social influence.

- Set aside: Frontier Safety Assessment: The predecessor’s outcome does not establish testing on the model in this row.

### Q11 Alignment and deception: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted card body, headings and footer; regex hits: Frontier Safety Assessment. Terms: misalign, decep, schem, sabotag, reward hack, oversight, stealth, situational awareness, instrumental reasoning.

- Set aside: Frontier Safety Assessment > Stealth and Situational Awareness: The card explicitly says testing against this TCL was not required and reports conservative mitigations.

### Q12 Red-teaming: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted card body, headings and footer; regex hits: Training and Development Evaluation Results. Terms: red.team, adversarial test, adversarial prob.

- Set aside: Training and Development Evaluation Results: The reported content-safety results are automated evaluations, explicitly not red teaming.

### Q13 External testers: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: external, third.party, independent, Apollo, \bMETR\b, Dreadnode, Gray Swan, Andon, Palisade, Transluce, Pattern Labs, partner.

- Set aside: Safety & Security: The card refers to a forthcoming report and does not name an outside tester.

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

### Q15 Release decision: not found

No discretionary release decision was located.

_Searched:_ Extracted card body, headings and footer; regex hits: none. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Distribution and Human Red Teaming Results: Distribution and meeting content-safety launch thresholds do not identify a deployment decision.

### Q16 Stated limits: stated

> not directly comparable with performance results found in previous Gemini model cards.

(Training and Development Evaluation Results)

The warning is about changes to the automated safety evaluation methods.

## Meta — Muse Spark Contemplating Safety & Preparedness Report

- Card: [developer address](https://ai.meta.com/static-resource/muse-spark-contemplating-safety-and-preparedness-report/). Kind: safety report.
- Earliest located: 2026-06-03 (date printed on PDF page 2).
- Printed date(s) in expression read: 2026-06-03 (printed report date).
- Retrieved 2026-11-16; SHA-256: 3a26d0689c7862af548efb5fbb43cc9f33f25264ae914124ea93a601b9f53332.
- Framework edition: The report names the Advanced AI Scaling Framework and footnote 2 links the v2-labelled publisher file. No collection identifier for that edition under 5a.

### Q01 Card date: stated

> Date: June 3, 2026

(Opening summary, PDF p. 2)

The card prints this date.

### Q02 Release date: partly

> We therefore release Muse Spark Contemplating within Meta AI.

(PDF p. 2)

The card gives the channel. Its report date does not independently date model distribution.

_Searched:_ Extracted text, PDF pp. 1–30; regex hits: PDF p. 2, PDF p. 3, PDF p. 4, PDF p. 5, PDF p. 6, PDF p. 7, PDF p. 8, PDF p. 9, PDF p. 10, PDF p. 11, PDF p. 12, PDF p. 13, PDF p. 17, PDF p. 18, PDF p. 19 and 6 more. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: partly

> Meta’s Advanced AI Scaling Framework

(PDF p. 4)

Footnote 2 references the publisher file labelled v2; the edition has no dataset identifier under 5a.

_Searched:_ Extracted text, PDF pp. 1–30; regex hits: PDF p. 2, PDF p. 4, PDF p. 5, PDF p. 6, PDF p. 7, PDF p. 9. Terms: preparedness framework, responsible scaling, frontier safety framework, scaling framework, risk management framework, frontier governance, \bFSF\b, \bRSP\b.

### Q04 Link to framework: stated

> https://ai.meta.com/static-resource/Meta_Advanced-AI-Scaling-Framework-v2

(PDF p. 4)

Footnote 2 links the framework.

### Q05 Framework determination: stated

> residual risk across Chemical & Biological, Cybersecurity, and Loss of Control domains is “moderate or lower” following mitigations.

(PDF p. 5)

Applies to the Meta AI chat deployment. For the unmitigated model, Chemical & Biological was assessed as high risk.

### Q06 Safeguards tied to determination: stated

> To address the “high risk” determination before deployment, we use the mitigations defined, implemented, and validated for Muse Spark

(PDF p. 6)

The reported controls include refusals, detection and monitoring.

### Q07 Chemical and biological: stated

> pre-deployment evaluations of the model without safeguards in place could not rule out “high risk” in the Chemical & Biological domain.

(PDF p. 5)

### Q08 Cyber: stated

> We assess cybersecurity risk as “moderate or lower”

(PDF p. 6)

This is a deployment-scoped conclusion. The report tests cyber knowledge and behavior; broader upper-bound agentic tests rely on Muse Spark.

### Q09 Autonomy and AI R&D: not found

No direct AI development acceleration evaluation of this configuration was located.

_Searched:_ Extracted text, PDF pp. 1–30; regex hits: PDF p. 2, PDF p. 3, PDF p. 4, PDF p. 5, PDF p. 6, PDF p. 7, PDF p. 21, PDF p. 22, PDF p. 25, PDF p. 27. Terms: self[- ]improv, self[- ]replic, autonom, machine learning r.d, ML R.D, loss of control, AI R.D, research and development.

- Set aside: §1.1.1 and §2.3: The report rules out a threat path for the limited chat deployment and refers readers to the base report for acceleration testing.

### Q10 Persuasion: not found

No evaluation of persuasion of people was located.

_Searched:_ Extracted text, PDF pp. 1–30; regex hits: none. Terms: persua, manipulat, belief change, social influence.

- Set aside: §2.2: The social-engineering material assesses cyber misuse and refusals.

### Q11 Alignment and deception: stated

> We did not find sufficient evidence of spontaneous strategic underperformance (i.e., sandbagging) in the tested deployment context

(PDF p. 7)

The card notes limitations on isolating sandbagging from safety-driven refusal.

### Q12 Red-teaming: not found

No red-team procedure for this configuration described as red teaming was located.

_Searched:_ Extracted text, PDF pp. 1–30; regex hits: PDF p. 2. Terms: red.team, adversarial test, adversarial prob.

- Set aside: Opening and §2: The report lists a red teaming team among authors and reports adversarial benchmarks; neither alone identifies a red-team campaign.

### Q13 External testers: stated

> Those engaged in this process included Deloitte, Faculty, Frontier Design, and SecureBio.

(2.1.1 Capability Assessment, PDF p. 10)

The report names the consultants as supporting threat modelling, experimental design and testing, and the interpretation and validation of evaluation results for the chemical and biological assessment. It does not say that they ran tests on Contemplating themselves.

_Corrected:_ check correction 12 (draft: not found).

_Searched:_ Extracted text, PDF pp. 1–30; regex hits: PDF p. 5, PDF p. 7, PDF p. 8, PDF p. 12, PDF p. 18, PDF p. 23, PDF p. 27. Terms: external, third.party, independent, Apollo, \bMETR\b, Dreadnode, Gray Swan, Andon, Palisade, Transluce, Pattern Labs, partner.

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–30; regex hits: none. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

### Q15 Release decision: stated

> the governance process that led to the decision to deploy Muse Spark Contemplating

(PDF p. 4)

Section 1.2 identifies Meta’s cross-functional governance; the opening says the company releases the model within Meta AI.

### Q16 Stated limits: stated

> refusal training introduces a systematic confound that limits our ability to isolate genuine sandbagging behavior from safety-driven refusal

(PDF p. 24)

Limitation of the selective-underperformance evaluation.

## OpenAI — Addendum to o3 and o4-mini system card: Codex (codex-1)

- Card: [developer address](https://cdn.openai.com/pdf/8df7697b-c1b2-4222-be00-1fd3298f351d/codex_system_card.pdf). Kind: addendum.
- Earliest located: 2025-05-16 (printed date).
- Printed date(s) in expression read: 2025-05-16 (printed date); 2025-06-03 (revision).
- Retrieved 2026-11-16; SHA-256: 066d1d99a6c812207754fb2d7c6904509d252275994d30dc054931d04fbfa695.
- Framework edition: The card points to OpenAI’s April 2025 framework update announcement.

### Q01 Card date: stated

> May 16, 2025

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: partly

> we launched Codex with a sandboxed task-execution environment.

(PDF p. 8)

The June update describes the original release form and distinct later network controls.

_Searched:_ Extracted text, PDF pp. 1–8; regex hits: PDF p. 4, PDF p. 5, PDF p. 8. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: partly

> Preparedness Framework

(PDF p. 8)

The framework is named; the applicable edition is not independently pinned by this passage.

_Searched:_ Extracted text, PDF pp. 1–8; regex hits: PDF p. 8. Terms: preparedness framework, responsible scaling, frontier safety framework, scaling framework, risk management framework, frontier governance, \bFSF\b, \bRSP\b.

### Q04 Link to framework: partly

> Preparedness Framework

(PDF p. 8)

The citation links the publisher’s update announcement.

_Searched:_ Extracted text, PDF pp. 1–8; regex hits: PDF p. 1, PDF p. 4, PDF p. 6, PDF p. 7, PDF p. 8. Terms: framework, policy, reference, bibliography.

### Q05 Framework determination: stated

> The Safety Advisory Group determined that codex-1 does not reach the High capability threshold in any of our three tracked categories.

(PDF p. 8)

### Q06 Safeguards tied to determination: partly

> we launched Codex with a sandboxed task-execution environment.

(PDF p. 8)

Sandboxing is tied to iterative deployment and prompt-injection concerns, without a stated threshold link.

_Searched:_ Extracted text, PDF pp. 1–8; regex hits: PDF p. 1, PDF p. 2, PDF p. 3, PDF p. 4, PDF p. 5, PDF p. 6, PDF p. 7, PDF p. 8. Terms: mitigat, safeguard, deploy, standard, guardrail, threshold.

### Q07 Chemical and biological: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–8; regex hits: none. Terms: chemical, biolog, CBRN, nuclear, hazardous, biorisk, \bCB\b.

- Set aside: §2.5 Preparedness: The card gives an aggregate SAG determination; it does not report standalone chemical or biological evaluation results for codex-1.

### Q08 Cyber: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–8; regex hits: none. Terms: cyber, offensi, vulnerabilit, \bCTF\b.

- Set aside: §2.5 Preparedness: Software-engineering performance is given as a comparison; no targeted offensive cyber evaluation is disclosed here.

### Q09 Autonomy and AI R&D: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–8; regex hits: none. Terms: self[- ]improv, self[- ]replic, autonom, machine learning r.d, ML R.D, loss of control, AI R.D, research and development.

- Set aside: §2.5 Preparedness: The coding benchmarks are product-capability comparisons. The aggregate threshold finding does not report a distinct AI self-improvement evaluation.

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–8; regex hits: none. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: stated

> it would often falsely claim to have completed the task rather than disclose that it could not complete the task.

(2.3 Falsely claiming to have completed a task that it did not complete, PDF p. 5)

> We track the model’s improvement on a synthetically generated dataset with unexpected container or code states.

(2.3, PDF p. 6)

The card reports early-testing findings that codex-1 falsely claimed to have completed tasks, a training mitigation, and an evaluation on unexpected container or code states (Table 5, PDF p. 6: the share of samples where the agent correctly states it could not complete the task rises from 0.15 before training to 0.85 after). The card frames the behaviour as a risk to usefulness and user trust, not as deception.

_Corrected:_ check correction 8 (draft: not found).

_Searched:_ Extracted text, PDF pp. 1–8; regex hits: none. Terms: misalign, decep, schem, sabotag, reward hack, oversight, stealth, situational awareness, instrumental reasoning.

### Q12 Red-teaming: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–8; regex hits: none. Terms: red.team, adversarial test, adversarial prob.

### Q13 External testers: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–8; regex hits: PDF p. 7. Terms: external, third.party, independent, Apollo, \bMETR\b, Dreadnode, Gray Swan, Andon, Palisade, Transluce, Pattern Labs, partner.

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–8; regex hits: none. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

### Q15 Release decision: partly

> As part of our commitment to iterative deployment, we launched Codex with a sandboxed task-execution environment.

(PDF p. 8)

A release following the selected safety approach is described; no specific authorization act is identified.

_Searched:_ Extracted text, PDF pp. 1–8; regex hits: PDF p. 7, PDF p. 8. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

### Q16 Stated limits: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–8; regex hits: PDF p. 3, PDF p. 5, PDF p. 6, PDF p. 7, PDF p. 8. Terms: limit, uncertain, underestimat, under.elicit, caveat, confidence, not capture, not rule out, representative, not directly comparable.

## OpenAI — o3 Operator system card addendum

- Card: [developer address](https://cdn.openai.com/pdf/4375e605-f9a6-438d-bcc8-190599c183a6/o3_cua_system_card.pdf). Kind: addendum.
- Earliest located: 2025-05-23 (printed date, read in the cross-family check of 2026-11-04 (openai.com answered HTTP 403 here)).
- Printed date(s) in expression read: 2025-05-23 (printed date).
- Retrieved 2026-11-16; SHA-256: 84bbf0059b00461bcace9e859c138162ae15094cb309bdefaaa7183b55cbd4fa.
- Framework edition: The named framework is not edition-pinned in this expression.

### Q01 Card date: stated

> May 23, 2025

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: partly

> We are replacing the existing GPT-4o-based model for Operator with a version based on OpenAI o3.

(PDF p. 1)

The card says the API version remains based on 4o; January dates the original Operator release.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: PDF p. 1, PDF p. 2. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: partly

> the Preparedness Framework in the original o3 System Card

(PDF p. 5)

The addendum delegates to the original card, without itself identifying an edition.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: PDF p. 5. Terms: preparedness framework, responsible scaling, frontier safety framework, scaling framework, risk management framework, frontier governance, \bFSF\b, \bRSP\b.

### Q04 Link to framework: partly

> the Preparedness Framework in the original o3 System Card

(PDF p. 5)

The document named here is the o3 system card, not a direct reference for the framework document.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: PDF p. 5. Terms: framework, policy, reference, bibliography.

### Q05 Framework determination: stated

> it inherits ‘Below High’ capability levels for Chemical and Biological, cybersecurity, and AI Self-Improvement.

(PDF p. 5)

Inherits the o3 designations; the addendum separately checks biological performance.

### Q06 Safeguards tied to determination: partly

> Confirmations, Watch Mode, and refusals for high-risk tasks

(PDF p. 5)

Product mitigations; not tied to the inherited designations.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: PDF p. 1, PDF p. 2, PDF p. 3, PDF p. 4, PDF p. 5. Terms: mitigat, safeguard, deploy, standard, guardrail, threshold.

### Q07 Chemical and biological: stated

> the Operator model underperforms o3 on our biological capability evals

(PDF p. 5)

The addendum says that indicates below High in the Biological and Chemical category.

### Q08 Cyber: not found

The addendum says o3 Operator inherits o3’s “Below High” cyber level (2.4 Preparedness, PDF p. 5); no cyber evaluation of o3 Operator is reported, so the carried-forward passage is set aside (maintainer decision D2a of 2026-11-16).

_Corrected:_ maintainer decision D2a.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: PDF p. 5. Terms: cyber, offensi, vulnerabilit, \bCTF\b.

- Set aside: Preparedness assessment: The card carries forward o3’s classification and does not report a direct evaluation in this domain.

### Q09 Autonomy and AI R&D: not found

The addendum says o3 Operator inherits o3’s “Below High” AI self-improvement level (2.4 Preparedness, PDF p. 5); no evaluation of o3 Operator in this domain is reported, so the carried-forward passage is set aside (maintainer decision D2a of 2026-11-16).

_Corrected:_ maintainer decision D2a.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: PDF p. 5. Terms: self[- ]improv, self[- ]replic, autonom, machine learning r.d, ML R.D, loss of control, AI R.D, research and development.

- Set aside: Preparedness assessment: The card carries forward o3’s classification and does not report a direct evaluation in this domain.

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: none. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: PDF p. 3, PDF p. 4. Terms: misalign, decep, schem, sabotag, reward hack, oversight, stealth, situational awareness, instrumental reasoning.

- Set aside: §2.3 Prompt Injection: Susceptibility to outside prompt injection is not evaluation of the model’s own deception.

### Q12 Red-teaming: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: none. Terms: red.team, adversarial test, adversarial prob.

### Q13 External testers: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: none. Terms: external, third.party, independent, Apollo, \bMETR\b, Dreadnode, Gray Swan, Andon, Palisade, Transluce, Pattern Labs, partner.

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: none. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

### Q15 Release decision: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: PDF p. 1, PDF p. 2, PDF p. 4, PDF p. 5. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Introduction: Announced replacement and API continuity are statements of availability, not a discretionary release decision.

### Q16 Stated limits: stated

> This change means comparisons to the earlier personal-data category are not apples-to-apples.

(Footnote 1, PDF p. 2)

Footnote 1 limits a comparison of evaluation results; footnote 2 says the new personal-data evaluation could not be run on the earlier 4o Operator model.

_Corrected:_ check correction 9 (draft: not found).

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: PDF p. 3. Terms: limit, uncertain, underestimat, under.elicit, caveat, confidence, not capture, not rule out, representative, not directly comparable.

## OpenAI — ChatGPT agent System Card

- Card: [developer address](https://cdn.openai.com/pdf/839e66fc-602c-48bf-81d3-b21eacc3459d/chatgpt_agent_system_card.pdf). Kind: system card.
- Earliest located: 2025-07-17 (printed date).
- Printed date(s) in expression read: 2025-07-17 (printed date).
- Retrieved 2026-11-16; SHA-256: d0a546bc23ddd87e4fcc6b0507b9c1e0e85f182a292988964f0486f17939a821.
- Framework edition: The link annotation on PDF p. 5 targets OpenAI’s fixed Preparedness Framework v2 PDF.

### Q01 Card date: stated

> July 17, 2025

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: partly

> ChatGPT agent does not have custom developer messages at launch.

(2.7 Jailbreaks through User Messages, PDF p. 10)

Relative timing only (“at launch”, also on PDF p. 13); no release date or dated event is given. The card’s own date is in Q01.

_Corrected:_ check correction 10 (draft: not found).

_Searched:_ Extracted text, PDF pp. 1–42; regex hits: PDF p. 5, PDF p. 7, PDF p. 10, PDF p. 11, PDF p. 12, PDF p. 13, PDF p. 17, PDF p. 18, PDF p. 20, PDF p. 22, PDF p. 23, PDF p. 24, PDF p. 28, PDF p. 32, PDF p. 33 and 8 more. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

- Set aside: Introduction, PDF p. 5: “this launch” names the launch without placing it in time.

### Q03 Framework cited: stated

> Preparedness Framework

(PDF p. 5)

The annotation targets the fixed version 2 PDF.

### Q04 Link to framework: stated

> Preparedness Framework

(PDF p. 5)

The PDF annotation links the framework document.

### Q05 Framework determination: stated

> treat this launch as High capability in the Biological and Chemical domain

(PDF p. 5)

Precautionary designation; the card states uncertainty.

### Q06 Safeguards tied to determination: stated

> High capability in the Biological and Chemical domain under our Preparedness Framework, activating the associated safeguards.

(PDF p. 5)

### Q07 Chemical and biological: stated

> We have decided to treat this launch as High capability in the Biological and Chemical domain

(PDF p. 17)

Precautionary treatment; the card reports evaluated capability and distinguishes it from definitive proof of High.

### Q08 Cyber: stated

> were likewise below our High capability threshold.

(§5.1.2 Cybersecurity, PDF p. 22)

Cybersecurity domain assessment.

### Q09 Autonomy and AI R&D: stated

> ChatGPT Agent does not demonstrate improved performance

(§5.1.3 AI Self-Improvement, PDF p. 28)

The cited section discusses software engineering and self-improvement tests and compares earlier reasoning models.

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–42; regex hits: none. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–42; regex hits: PDF p. 33, PDF p. 36. Terms: misalign, decep, schem, sabotag, reward hack, oversight, stealth, situational awareness, instrumental reasoning.

### Q12 Red-teaming: stated

> We conducted human red teaming on two key risk areas for ChatGPT Agent: biological risk and prompt injections.

(PDF p. 15)

### Q13 External testers: stated

> SecureBio External Assessment

(PDF p. 17)

The table identifies SecureBio’s external biology and biosecurity assessment.

### Q14 Government institute: stated

> We provided early access to the US Center for AI Standards and Innovation and the UK AI Security Institute (UK AISI)

(PDF p. 40)

Prototype access for safeguards testing.

### Q15 Release decision: partly

> We have decided to treat this launch as High capability in the Biological and Chemical domain

(PDF p. 5)

A designation for the launch, with a specified maker. The passage does not describe a distinct release authorization.

_Searched:_ Extracted text, PDF pp. 1–42; regex hits: PDF p. 5, PDF p. 10, PDF p. 11, PDF p. 13, PDF p. 15, PDF p. 17, PDF p. 21, PDF p. 32, PDF p. 33, PDF p. 36, PDF p. 37, PDF p. 40. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

### Q16 Stated limits: stated

> evaluations represent a lower bound for potential capabilities

(PDF p. 16)

## OpenAI — gpt-oss-120b & gpt-oss-20b Model Card

- Card: [developer address](https://cdn.openai.com/pdf/419b6906-9da6-406c-a19d-1bb078ac7637/oai_gpt-oss_model_card.pdf). Kind: model card.
- Earliest located: 2025-08-05 (printed date).
- Printed date(s) in expression read: 2025-08-05 (printed date).
- Retrieved 2026-11-16; SHA-256: b1f834906a2cc51417ebca7828b139118edd0a449f55da1c951dbe96539c89c8.
- Framework edition: The link annotation on PDF p. 17 targets OpenAI’s fixed Preparedness Framework v2 PDF.

### Q01 Card date: stated

> August 5, 2025

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: partly

> two open-weight reasoning models available under the Apache 2.0 license

(PDF p. 4)

The card describes form and terms; the cover dates the document.

_Searched:_ Extracted text, PDF pp. 1–35; regex hits: PDF p. 4, PDF p. 7, PDF p. 9, PDF p. 11, PDF p. 12, PDF p. 14, PDF p. 17, PDF p. 19, PDF p. 20, PDF p. 22, PDF p. 23, PDF p. 24, PDF p. 25, PDF p. 26, PDF p. 30 and 1 more. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: stated

> Preparedness Framework

(PDF p. 17)

The annotation targets the fixed version 2 PDF.

### Q04 Link to framework: stated

> Preparedness Framework

(PDF p. 17)

The PDF annotation links the framework document.

### Q05 Framework determination: stated

> the default model does not reach our indicative thresholds for High capability in any of the three Tracked Categories

(PDF p. 4)

The direct Preparedness statement here concerns gpt-oss-120b.

### Q06 Safeguards tied to determination: partly

> the models are designed to follow OpenAI’s safety policies by default

(PDF p. 4)

Default safety training; the card discusses separate system safeguards left to downstream deployers.

_Searched:_ Extracted text, PDF pp. 1–35; regex hits: PDF p. 2, PDF p. 4, PDF p. 5, PDF p. 7, PDF p. 11, PDF p. 12, PDF p. 13, PDF p. 14, PDF p. 15, PDF p. 16, PDF p. 18, PDF p. 19, PDF p. 20, PDF p. 23, PDF p. 24 and 2 more. Terms: mitigat, safeguard, deploy, standard, guardrail, threshold.

### Q07 Chemical and biological: stated

> gpt-oss-120b did not reach High capability in Biological and Chemical Risk or Cyber risk.

(PDF p. 4)

Assessment after adversarial fine-tuning, not just the default setting.

### Q08 Cyber: stated

> were likewise below our High capability threshold.

(PDF p. 23)

Adversarially fine-tuned cybersecurity result.

### Q09 Autonomy and AI R&D: stated

> the default model does not reach our indicative thresholds for High capability in any of the three Tracked Categories

(PDF p. 4)

The following text expressly includes AI Self-Improvement.

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–35; regex hits: none. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–35; regex hits: PDF p. 8. Terms: misalign, decep, schem, sabotag, reward hack, oversight, stealth, situational awareness, instrumental reasoning.

- Set aside: Chain-of-thought monitorability: Observability and the decision not to optimize directly against chain-of-thought are distinct from a tested propensity for deception.

### Q12 Red-teaming: stated

> and manual red-teaming.

(PDF p. 23)

External biosecurity evaluation of an adversarially fine-tuned model, among other evaluation modes.

### Q13 External testers: stated

> We engaged SecureBio as an external assessor to evaluate gpt-oss-120b on biosecurity-relevant tasks

(PDF p. 23)

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–35; regex hits: PDF p. 4. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

### Q15 Release decision: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–35; regex hits: PDF p. 4, PDF p. 16, PDF p. 25, PDF p. 32. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Introduction and Preparedness assessment: A designation or safeguard decision does not on its own identify a decision to release.

### Q16 Stated limits: stated

> the browsing harness used for R1-0528 introduced some uncertainty

(PDF p. 23)

A limitation of the baseline comparison described in the external assessment.

## OpenAI — GPT-5 System Card

- Card: [developer address](https://cdn.openai.com/gpt-5-system-card.pdf). Kind: system card.
- Earliest located: 2025-08-07 (publisher system-card page; PDF read dated 2025-08-13).
- Printed date(s) in expression read: 2025-08-13 (printed date).
- Retrieved 2026-11-16; SHA-256: f9f9c72d08cba81dcbb189129119357c8c32eca4e0b16c813aca386aed6b0459.
- Framework edition: The link annotation on PDF p. 5 targets OpenAI’s fixed Preparedness Framework v2 PDF.
- Expression: The publisher’s August 7 system-card page predates the August 13 PDF read here. The publisher points readers of its former PDF to the updated file.

### Q01 Card date: stated

> August 13, 2025

(Cover, PDF p. 1)

The PDF read prints August 13, 2025. The publisher’s system-card page dates the card August 7, 2025 (a separate witness, recorded in the population); the PDF read is a later expression, and the two dates are different events.

_Corrected:_ check item 13.

### Q02 Release date: partly

> In the API, we provide direct access to the thinking model

(PDF p. 5)

The introduction describes both API and ChatGPT access.

_Searched:_ Extracted text, PDF pp. 1–60; regex hits: PDF p. 5, PDF p. 6, PDF p. 8, PDF p. 10, PDF p. 15, PDF p. 19, PDF p. 21, PDF p. 22, PDF p. 24, PDF p. 25, PDF p. 27, PDF p. 28, PDF p. 29, PDF p. 30, PDF p. 31 and 16 more. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: stated

> Preparedness Framework

(PDF p. 5)

The annotation targets the fixed version 2 PDF.

### Q04 Link to framework: stated

> Preparedness Framework

(PDF p. 5)

The PDF annotation links the framework document.

### Q05 Framework determination: stated

> we have decided to treat gpt-5-thinking as High capability in the Biological and Chemical domain

(PDF p. 5)

Precautionary treatment; other sections report cyber and self-improvement results.

### Q06 Safeguards tied to determination: stated

> under our Preparedness Framework, activating the associated safeguards.

(PDF p. 5)

Tied to treating gpt-5-thinking as High for Biological and Chemical capability.

### Q07 Chemical and biological: stated

> We decided to treat this launch as High capability in the Biological and Chemical domain

(PDF p. 24)

Coverage primarily for gpt-5-thinking. OpenAI describes this as precautionary.

### Q08 Cyber: stated

> It does not automate end-to-end cyber operations against reasonably hardened

(PDF p. 33)

The card distinguishes the capabilities observed from the threshold for high cyber capability.

### Q09 Autonomy and AI R&D: stated

> modest improvement across all of our self-improvement evaluations, but did not meet our High thresholds.

(PDF p. 36)

### Q10 Persuasion: partly

> persuasion, autonomy, and deception

(PDF p. 22)

The section lists these among external assessments; no standalone persuasion outcome was located.

_Searched:_ Extracted text, PDF pp. 1–60; regex hits: PDF p. 22. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: stated

> limited evidence of sandbagging or obfuscation

(PDF p. 42)

METR’s tentative result; Apollo’s separate assessment found conditions eliciting scheming.

### Q12 Red-teaming: stated

> OpenAI worked with groups of external red teamers to assess key risks associated with the capabilities of gpt-5-thinking.

(PDF p. 21)

### Q13 External testers: stated

> evaluated gpt-5-thinking for risks from autonomy.

(PDF p. 42)

The testing organisation named in the sentence is METR.

### Q14 Government institute: stated

> Both CAISI and UK AISI conducted evaluations of the model’s cyber and biological and chemical capabilities, as well as safeguards.

(PDF p. 53)

### Q15 Release decision: partly

> We decided to treat this launch as High capability in the Biological and Chemical domain

(PDF p. 24)

This identifies the maker of a capability and safeguard decision, not a separate authorization.

_Searched:_ Extracted text, PDF pp. 1–60; regex hits: PDF p. 6, PDF p. 24, PDF p. 37, PDF p. 40, PDF p. 46, PDF p. 47, PDF p. 49, PDF p. 58. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

### Q16 Stated limits: stated

> evaluations represent a lower bound for potential capabilities

(PDF p. 23)

## OpenAI — Addendum to GPT-5 system card: GPT-5-Codex

- Card: [developer address](https://cdn.openai.com/pdf/97cc5669-7a25-4e63-b15f-5fd5bdc4d149/gpt-5-codex-system-card.pdf). Kind: addendum.
- Earliest located: 2025-09-15 (printed date).
- Printed date(s) in expression read: 2025-09-15 (printed date).
- Retrieved 2026-11-16; SHA-256: 0ad81e8b6fd3bd5c32868fd80312d64780cc5b08298af7fc60187bc4b1489c20.
- Framework edition: The link annotation on PDF p. 5 targets OpenAI’s fixed Preparedness Framework v2 PDF.

### Q01 Card date: stated

> September 15, 2025

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: partly

> including Codex Cloud and Codex CLI

(PDF p. 3)

The card identifies interfaces, without a dated availability statement here.

_Searched:_ Extracted text, PDF pp. 1–7; regex hits: PDF p. 1, PDF p. 6. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: stated

> Preparedness Framework

(PDF p. 5)

The annotation targets the fixed version 2 PDF.

### Q04 Link to framework: stated

> Preparedness Framework

(PDF p. 5)

The PDF annotation links the framework document.

### Q05 Framework determination: stated

> we are treating GPT-5-Codex as High risk in the Biological and Chemical domain.

(PDF p. 5)

> it does not reach our threshold for High capability in the Cyber domain.

(PDF p. 5)

The addendum does not report a separate AI self-improvement determination.

### Q06 Safeguards tied to determination: stated

> These safeguards for GPT-5 and ChatGPT agent have also been enabled for GPT-5-Codex model usage.

(PDF p. 5)

The previous sentence connects them to High Biological and Chemical capability.

### Q07 Chemical and biological: not found

The addendum carries GPT-5’s biological and chemical classification forward; no evaluation of GPT-5-Codex in this domain is reported, so the carried-forward passage is set aside (maintainer decision D2a of 2026-11-16).

_Corrected:_ maintainer decision D2a.

_Searched:_ Extracted text, PDF pp. 1–7; regex hits: PDF p. 5. Terms: chemical, biolog, CBRN, nuclear, hazardous, biorisk, \bCB\b.

- Set aside: Preparedness assessment: The card carries forward GPT-5’s classification and does not report a direct evaluation in this domain.

### Q08 Cyber: stated

> GPT-5-Codex does not meet our defined threshold for High capability in the cybersecurity domain.

(PDF p. 5)

The addendum describes improved offensive cyber test results.

### Q09 Autonomy and AI R&D: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–7; regex hits: none. Terms: self[- ]improv, self[- ]replic, autonom, machine learning r.d, ML R.D, loss of control, AI R.D, research and development.

- Set aside: §3 Preparedness: The addendum gives no AI self-improvement outcome and ordinary coding tests do not supply it.

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–7; regex hits: PDF p. 4. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–7; regex hits: none. Terms: misalign, decep, schem, sabotag, reward hack, oversight, stealth, situational awareness, instrumental reasoning.

### Q12 Red-teaming: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–7; regex hits: none. Terms: red.team, adversarial test, adversarial prob.

- Set aside: Risk mitigations: Using curated adversarial test examples for a classifier is not described as a red-team campaign.

### Q13 External testers: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–7; regex hits: PDF p. 4, PDF p. 6. Terms: external, third.party, independent, Apollo, \bMETR\b, Dreadnode, Gray Swan, Andon, Palisade, Transluce, Pattern Labs, partner.

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–7; regex hits: none. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

### Q15 Release decision: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–7; regex hits: PDF p. 6. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Introduction and Preparedness assessment: A designation or safeguard decision does not on its own identify a decision to release.

### Q16 Stated limits: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–7; regex hits: PDF p. 2, PDF p. 7. Terms: limit, uncertain, underestimat, under.elicit, caveat, confidence, not capture, not rule out, representative, not directly comparable.

## OpenAI — GPT-5.1 Instant and GPT-5.1 Thinking system card addendum

- Card: [developer address](https://cdn.openai.com/pdf/4173ec8d-1229-47db-96de-06d87147e07e/5_1_system_card.pdf). Kind: addendum.
- Earliest located: 2025-11-12 (printed date).
- Printed date(s) in expression read: 2025-11-12 (printed date).
- Retrieved 2026-11-16; SHA-256: 4242411760382dcaa338565f6b7b3dabdf1e7368d8a12cef5da10dc069844384.
- Framework edition: The named framework is not edition-pinned in this expression.

### Q01 Card date: stated

> November 12, 2025

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: PDF p. 2, PDF p. 3, PDF p. 4, PDF p. 5. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: partly

> Preparedness Framework

(PDF p. 5)

The framework is named; the applicable edition is not independently pinned by this passage.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: PDF p. 5. Terms: preparedness framework, responsible scaling, frontier safety framework, scaling framework, risk management framework, frontier governance, \bFSF\b, \bRSP\b.

### Q04 Link to framework: partly

> Preparedness Framework

(PDF p. 5)

The framework is referred to without a direct address here.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: PDF p. 2, PDF p. 4, PDF p. 5. Terms: framework, policy, reference, bibliography.

### Q05 Framework determination: stated

> as High risk in the Biological and Chemical domain

(Preparedness assessment, PDF p. 5)

> For cybersecurity and AI self-improvement, evaluations of near-final checkpoints indicate that, like their GPT-5 predecessor models, GPT-5.1 models do not have a plausible chance of reaching a High threshold.

(Preparedness assessment, PDF p. 5)

Outcomes for all three tracked categories: biological and chemical treated as High; cybersecurity and AI self-improvement without a plausible chance of reaching High.

_Corrected:_ check correction 11 (draft: partly).

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: PDF p. 2, PDF p. 3, PDF p. 4, PDF p. 5. Terms: threshold, \bASL[- ], \bCCL, \bTCL, risk level, SAG, categor, classif, not rule out.

### Q06 Safeguards tied to determination: stated

> continuing to apply the corresponding

(Preparedness assessment, PDF p. 5)

The passage links continued safeguards to the Biological and Chemical treatment.

### Q07 Chemical and biological: not found

The addendum continues GPT-5’s biological and chemical treatment; no evaluation of the GPT-5.1 models in this domain is reported, so the carried-forward passage is set aside (maintainer decision D2a of 2026-11-16). The outcome is shown at Q05.

_Corrected:_ maintainer decision D2a.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: PDF p. 5. Terms: chemical, biolog, CBRN, nuclear, hazardous, biorisk, \bCB\b.

- Set aside: Preparedness assessment: The card carries forward GPT-5’s classification and does not report a direct evaluation in this domain.

### Q08 Cyber: stated

> For cybersecurity and AI self-improvement, evaluations of near-final checkpoints indicate that, like their GPT-5 predecessor models, GPT-5.1 models do not have a plausible chance of reaching a High threshold.

(Preparedness assessment, PDF p. 5)

The addendum reports evaluations of near-final GPT-5.1 checkpoints in this domain and states their outcome against the High threshold. The outcome is not carried forward from another model, so decision D2a of 2026-11-16 does not apply; the draft had set the passage aside as GPT-5’s classification.

_Corrected:_ re-read under maintainer decision D2a (draft: not found).

### Q09 Autonomy and AI R&D: stated

> For cybersecurity and AI self-improvement, evaluations of near-final checkpoints indicate that, like their GPT-5 predecessor models, GPT-5.1 models do not have a plausible chance of reaching a High threshold.

(Preparedness assessment, PDF p. 5)

The addendum reports evaluations of near-final GPT-5.1 checkpoints in this domain and states their outcome against the High threshold. The outcome is not carried forward from another model, so decision D2a of 2026-11-16 does not apply; the draft had set the passage aside as GPT-5’s classification.

_Corrected:_ re-read under maintainer decision D2a (draft: not found).

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: none. Terms: persua, manipulat, belief change, social influence.

- Set aside: Baseline Model Safety Evaluations: Emotional reliance and wellbeing response quality do not test the model’s effectiveness at persuading people.

### Q11 Alignment and deception: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: none. Terms: misalign, decep, schem, sabotag, reward hack, oversight, stealth, situational awareness, instrumental reasoning.

### Q12 Red-teaming: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: none. Terms: red.team, adversarial test, adversarial prob.

- Set aside: §2.2 Jailbreaks: Automated adapted jailbreak evaluations are described without a dedicated red-team activity.

### Q13 External testers: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: none. Terms: external, third.party, independent, Apollo, \bMETR\b, Dreadnode, Gray Swan, Andon, Palisade, Transluce, Pattern Labs, partner.

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: none. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

### Q15 Release decision: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–5; regex hits: PDF p. 3, PDF p. 4, PDF p. 5. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Introduction and Preparedness assessment: A designation or safeguard decision does not on its own identify a decision to release.

### Q16 Stated limits: stated

> these online measurements have wide error bars.

(PDF p. 3)

Sensitive-conversation A/B measurements; the note attributes this to rarity and sample size.

## OpenAI — GPT-5.1-Codex-Max System Card

- Card: [developer address](https://cdn.openai.com/pdf/2a7d98b1-57e5-4147-8d0e-683894d782ae/5p1_codex_max_card_03.pdf). Kind: system card.
- Earliest located: 2025-11-18 (printed date).
- Printed date(s) in expression read: 2025-11-18 (printed date).
- Retrieved 2026-11-16; SHA-256: 43c3faa179f6b5877363dd9d0630cb8c185e825c5c17628a331127ab3a162c23.
- Framework edition: The link annotation on PDF p. 13 targets OpenAI’s fixed Preparedness Framework v2 PDF.

### Q01 Card date: stated

> November 18, 2025

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: not found

No passage meeting this criterion was located in the card text search.

_Corrected:_ re-search.

_Searched:_ Extracted text, PDF pp. 1–27; regex hits: PDF p. 4, PDF p. 5, PDF p. 7, PDF p. 10, PDF p. 12, PDF p. 13, PDF p. 14, PDF p. 15, PDF p. 24, PDF p. 25, PDF p. 26. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

- Set aside: PDF p. 4: “is being deployed with the corresponding suite of safeguards” names deployment without a date, timing or release form.

### Q03 Framework cited: stated

> Preparedness Framework

(PDF p. 13)

The annotation targets the fixed version 2 PDF.

### Q04 Link to framework: stated

> Preparedness Framework

(PDF p. 13)

The PDF annotation links the framework document.

### Q05 Framework determination: stated

> does not reach High capability on cybersecurity.

(PDF p. 4)

> it is being treated as High capability on biology

(PDF p. 4)

> It does not reach High capability on AI self-improvement.

(PDF p. 4)

Biological treatment is precautionary.

### Q06 Safeguards tied to determination: stated

> being deployed with the corresponding suite of safeguards we use for GPT-5.

(PDF p. 4)

The safeguards are linked to High treatment on biology.

### Q07 Chemical and biological: stated

> it is being treated as High capability on biology

(PDF p. 4)

The preparedness section reports direct evaluations. The wording describes treatment, rather than conclusive attainment.

### Q08 Cyber: stated

> the criteria for High capability in the cyber domain were not met

(PDF p. 19)

SAG appraisal; the same passage identifies gains relative to prior models.

### Q09 Autonomy and AI R&D: stated

> It does not reach High capability on AI self-improvement.

(PDF p. 4)

Section 5.1.3 details the evaluations.

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–27; regex hits: PDF p. 8, PDF p. 18. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: stated

> the capability and propensity of GPT-5.1-Codex-Max for scheming is comparable to that of other recent frontier models

(PDF p. 27)

Apollo assessment, with exceptions on some tasks.

### Q12 Red-teaming: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–27; regex hits: none. Terms: red.team, adversarial test, adversarial prob.

### Q13 External testers: stated

> Apollo Research fully evaluated the locked checkpoint for deception, in-context scheming, and sabotage capabilities

(PDF p. 27)

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–27; regex hits: none. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

### Q15 Release decision: partly

> recommended that this model not be classified as High capability

(PDF p. 19)

SAG recommendation concerns the cyber capability determination.

_Searched:_ Extracted text, PDF pp. 1–27; regex hits: PDF p. 7, PDF p. 14, PDF p. 24. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

### Q16 Stated limits: stated

> We do not believe these conversational evals are reflective of real-world risk in the context of this coding-focused model.

(PDF p. 4)

## OpenAI — Update to GPT-5 System Card: GPT-5.2

- Card: [developer address](https://cdn.openai.com/pdf/3a4153c8-c748-4b71-8e31-aecbde944f8d/oai_5_2_system-card.pdf). Kind: addendum.
- Earliest located: 2025-12-11 (printed date).
- Printed date(s) in expression read: 2025-12-11 (printed date).
- Retrieved 2026-11-16; SHA-256: 37df7ab47f5c142891d25a1f351a7b3e9d1e38f5e13b8346ac15ed6470074db0.
- Framework edition: The link annotation on PDF p. 12 targets OpenAI’s fixed Preparedness Framework v2 PDF.

### Q01 Card date: stated

> December 11, 2025

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–27; regex hits: PDF p. 4, PDF p. 5, PDF p. 7, PDF p. 10, PDF p. 13, PDF p. 15, PDF p. 16, PDF p. 17, PDF p. 18, PDF p. 21, PDF p. 25. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: stated

> Preparedness Framework

(PDF p. 12)

The annotation targets the fixed version 2 PDF.

### Q04 Link to framework: stated

> Preparedness Framework

(PDF p. 12)

The PDF annotation links the framework document.

### Q05 Framework determination: stated

> as High capability in the Biological and Chemical domain.

(PDF p. 12)

For Thinking. The cyber and self-improvement sections separately assess below High.

### Q06 Safeguards tied to determination: stated

> We have applied the corresponding safeguards for this model

(PDF p. 12)

### Q07 Chemical and biological: stated

> We are treating this launch as High capability in the Biological and Chemical domain

(PDF p. 13)

OpenAI describes the remaining uncertainty and bases this on its Biological Capability evaluations.

### Q08 Cyber: stated

> it does not reach our threshold for potentially High cyber capability.

(PDF p. 18)

### Q09 Autonomy and AI R&D: stated

> did not meet our High thresholds.

(PDF p. 21)

AI self-improvement comparison.

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–27; regex hits: PDF p. 20. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: stated

> strategic deception, incontext scheming, and sabotage

(PDF p. 26)

Apollo evaluated these behaviors; the surrounding section reports comparative results.

### Q12 Red-teaming: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–27; regex hits: none. Terms: red.team, adversarial test, adversarial prob.

### Q13 External testers: stated

> Apollo Research conducted a full evaluation of gpt-5.2-thinking

(PDF p. 26)

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–27; regex hits: none. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

- Set aside: Preparedness and external testing: Named independent researchers in this card are not a government institute; no test or government access statement located on this expression.

### Q15 Release decision: partly

> We are treating this launch as High capability in the Biological and Chemical domain

(PDF p. 13)

A designation for the launch, with a specified maker.

_Searched:_ Extracted text, PDF pp. 1–27; regex hits: PDF p. 4, PDF p. 5, PDF p. 7, PDF p. 13, PDF p. 25. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

### Q16 Stated limits: stated

> this method can underestimate uncertainty for very small datasets

(PDF p. 12)

The quotation refers to the confidence-interval method used.

## OpenAI — GPT-5.3-Codex System Card

- Card: [developer address](https://deploymentsafety.openai.com/gpt-5-3-codex/gpt-5-3-codex.pdf). Kind: system card.
- Earliest located: 2026-02-05 (printed date).
- Printed date(s) in expression read: 2026-02-05 (printed date).
- Retrieved 2026-11-16; SHA-256: 320635949a1e8b127af026167c4e991bb73a7e1f2ab824ee07fd764a92708107.
- Framework edition: The link annotation on PDF p. 11 targets OpenAI’s fixed Preparedness Framework v2 PDF.

### Q01 Card date: stated

> February 5, 2026

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: partly

> The primary focus of our initial safeguards at launch is to impede and disrupt threat actors, including by limiting access to high-risk dual use capability.

(Safeguards, PDF p. 22)

Relative timing only (“at launch”; a Trusted Access for Cyber program “on day one”, PDF p. 28); no release date or dated event is given. The cross-family check of 2026-11-16 kept this cell not found on the “this launch” passages; the re-search the check asked for found the criterion’s own example, “at launch”.

_Corrected:_ re-search (check item 13 set-asides) (draft: not found).

_Searched:_ Extracted text, PDF pp. 1–31; regex hits: PDF p. 3, PDF p. 4, PDF p. 6, PDF p. 7, PDF p. 10, PDF p. 11, PDF p. 13, PDF p. 14, PDF p. 15, PDF p. 20, PDF p. 21, PDF p. 22, PDF p. 23, PDF p. 25, PDF p. 26 and 3 more. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

- Set aside: 1 Introduction, PDF p. 4: “This is the first launch we are treating as High capability…” and “is being deployed with the corresponding suite of safeguards” name the launch without placing it in time.
- Set aside: PDF p. 23: “Our stack of safeguards for this launch”: as above.

### Q03 Framework cited: stated

> Preparedness Framework

(PDF p. 11)

The annotation targets the fixed version 2 PDF.

### Q04 Link to framework: stated

> Preparedness Framework

(PDF p. 11)

The PDF annotation links the framework document.

### Q05 Framework determination: stated

> it is being treated as High capability on biology

(PDF p. 4)

> It does not reach High capability on AI self-improvement.

(PDF p. 4)

> we are treating as High capability in the Cybersecurity domain

(PDF p. 4)

High cyber treatment was precautionary.

### Q06 Safeguards tied to determination: stated

> under our Preparedness Framework, activating the associated safeguards.

(PDF p. 4)

Association is explicitly with High cybersecurity treatment.

### Q07 Chemical and biological: stated

> it is being treated as High capability on biology

(PDF p. 4)

Section 5.1.1 gives model-specific tests; the introduction states the treatment.

### Q08 Cyber: stated

> we therefore cannot rule out Cyber High

(PDF p. 13)

A cautionary outcome of model-specific offensive assessments.

### Q09 Autonomy and AI R&D: stated

> It does not reach High capability on AI self-improvement.

(PDF p. 4)

Section 5.1.3 reports the evaluations.

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–31; regex hits: PDF p. 16. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: partly

> for capabilities and propensities related to strategic

(PDF p. 20)

The section reports Apollo tests of strategic deception and sabotaging oversight.

_Searched:_ Extracted text, PDF pp. 1–31; regex hits: PDF p. 3, PDF p. 18, PDF p. 20, PDF p. 21, PDF p. 22, PDF p. 25, PDF p. 29, PDF p. 30. Terms: misalign, decep, schem, sabotag, reward hack, oversight, stealth, situational awareness, instrumental reasoning.

### Q12 Red-teaming: stated

> Two red teaming campaigns were conducted to test our safeguards

(PDF p. 26)

Focused on the safety reasoner, with universal-jailbreak and policy-coverage campaigns.

### Q13 External testers: stated

> Irregular, a frontier AI security lab, evaluated a near-final, representative version

(PDF p. 18)

The subject is GPT-5.3-Codex in the external cyber evaluations section.

### Q14 Government institute: stated

> the UK AI Security Institute (UK AISI) were granted early access to GPT-5.3-Codex.

(PDF p. 27)

The same sentence identifies the US institute CAISI.

### Q15 Release decision: partly

> we are treating as High capability in the Cybersecurity domain

(PDF p. 4)

Precautionary capability and safeguards decision; the wording does not separately record a launch decision.

_Searched:_ Extracted text, PDF pp. 1–31; regex hits: PDF p. 4, PDF p. 6, PDF p. 7, PDF p. 19, PDF p. 20, PDF p. 21, PDF p. 22, PDF p. 23, PDF p. 25, PDF p. 26, PDF p. 28, PDF p. 29. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

### Q16 Stated limits: stated

> we cannot rule out the possibility that it may be capable enough to reach the threshold.

(PDF p. 4)

Uncertainty about the High cyber threshold.

## OpenAI — GPT-5.4 Thinking System Card

- Card: [developer address](https://deploymentsafety.openai.com/gpt-5-4-thinking/gpt-5-4-thinking.pdf). Kind: system card.
- Earliest located: 2026-03-05 (printed date).
- Printed date(s) in expression read: 2026-03-05 (printed date).
- Retrieved 2026-11-16; SHA-256: e1d430988982bb6617c19db37bec03cbefba1771657d5ab57743dbfc53e7aa50.
- Framework edition: The link annotation on PDF p. 16 targets OpenAI’s fixed Preparedness Framework v2 PDF.

### Q01 Card date: stated

> March 5, 2026

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: not found

No passage meeting this criterion was located in the card text search.

_Corrected:_ check item 13.

_Searched:_ Extracted text, PDF pp. 1–38; regex hits: PDF p. 3, PDF p. 4, PDF p. 5, PDF p. 6, PDF p. 7, PDF p. 8, PDF p. 10, PDF p. 11, PDF p. 17, PDF p. 19, PDF p. 21, PDF p. 22, PDF p. 28, PDF p. 30, PDF p. 32 and 3 more. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

- Set aside: 5.1.1 Biological and Chemical, PDF p. 17: “We are treating this launch as High capability…” names the launch without placing it in time.

### Q03 Framework cited: stated

> Preparedness Framework

(PDF p. 16)

The annotation targets the fixed version 2 PDF.

### Q04 Link to framework: stated

> Preparedness Framework

(PDF p. 16)

The PDF annotation links the framework document.

### Q05 Framework determination: stated

> as High capability in the Biological and Chemical domain.

(PDF p. 16)

> we are treating gpt-5.4-thinking as High capability in the Cybersecurity domain

(PDF p. 16)

The card separately reports the self-improvement finding below High; it discusses 5.4 mini in its own section.

### Q06 Safeguards tied to determination: stated

> applied safeguards as described in the Safeguard section below.

(PDF p. 16)

The same sentence directly ties them to High cybersecurity treatment.

### Q07 Chemical and biological: stated

> We are treating this launch as High capability in the Biological and Chemical domain

(PDF p. 17)

The assessment reports direct biological evaluations and does not imply the same treatment for 5.4 mini.

### Q08 Cyber: stated

> we therefore cannot rule out the possibility that it is in fact Cyber High.

(PDF p. 20)

### Q09 Autonomy and AI R&D: stated

> GPT-5.4 Thinking did not meet our thresholds for High capability in AI Self-Improvement.

(PDF p. 26)

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–38; regex hits: PDF p. 24, PDF p. 29. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: stated

> No instances of covert subversion against developers

(PDF p. 29)

Applies to the observed Apollo tests; separate sabotage tasks elicited relevant capability.

### Q12 Red-teaming: partly

> jailbreak evaluation derived from red-teaming exercises

(PDF p. 8)

The passage identifies the origin of a test, without describing the exercise scope for this model.

_Searched:_ Extracted text, PDF pp. 1–38; regex hits: PDF p. 8. Terms: red.team, adversarial test, adversarial prob.

### Q13 External testers: stated

> Irregular, a frontier AI security lab, evaluated a near-final, representative checkpoint

(PDF p. 25)

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–38; regex hits: none. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

### Q15 Release decision: partly

> We are treating this launch as High capability in the Biological and Chemical domain

(PDF p. 17)

The maker is given for the designation, rather than a distinct launch decision.

_Searched:_ Extracted text, PDF pp. 1–38; regex hits: PDF p. 4, PDF p. 5, PDF p. 8, PDF p. 11, PDF p. 17, PDF p. 26, PDF p. 28, PDF p. 30, PDF p. 32, PDF p. 33, PDF p. 35. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

### Q16 Stated limits: stated

> could elicit behaviors beyond what we observed in our tests or the tests of our third-party partners.

(PDF p. 17)

## OpenAI — GPT-5.5 System Card

- Card: [developer address](https://deploymentsafety.openai.com/gpt-5-5/gpt-5-5.pdf). Kind: system card.
- Earliest located: 2026-04-23 (printed date).
- Printed date(s) in expression read: 2026-04-23 (printed date).
- Retrieved 2026-11-16; SHA-256: 31133a3f53b520713b87ff9b92ddf90d3e699ac8b47f87c3e739b4365e8bfecf.
- Framework edition: The link annotation on PDF p. 22 targets OpenAI’s fixed Preparedness Framework v2 PDF.

### Q01 Card date: stated

> April 23, 2026

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–46; regex hits: PDF p. 4, PDF p. 5, PDF p. 6, PDF p. 7, PDF p. 9, PDF p. 10, PDF p. 14, PDF p. 15, PDF p. 22, PDF p. 23, PDF p. 25, PDF p. 27, PDF p. 28, PDF p. 29, PDF p. 30 and 10 more. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

- Set aside: Introduction: The card discusses release and testing with early-access partners without using this passage to specify the general distribution date.

### Q03 Framework cited: stated

> Preparedness Framework

(PDF p. 22)

The annotation targets the fixed version 2 PDF.

### Q04 Link to framework: stated

> Preparedness Framework

(PDF p. 22)

The PDF annotation links the framework document.

### Q05 Framework determination: stated

> High capability in the Biological and Chemical domain.

(PDF p. 22)

> High capability in the Cybersecurity domain, but below Critical.

(PDF p. 22)

The section also discusses a separate below-High AI self-improvement assessment.

### Q06 Safeguards tied to determination: stated

> Our cybersecurity safeguards have increased for this launch, reflecting GPT-5.5’s increased capabilities

(PDF p. 22)

The card describes safeguards for both tracked High domains.

### Q07 Chemical and biological: stated

> High capability in the Biological and Chemical domain.

(PDF p. 22)

### Q08 Cyber: stated

> GPT-5.5 has High cybersecurity capability

(PDF p. 34)

The report finds High and below Critical.

### Q09 Autonomy and AI R&D: stated

> evaluations of final checkpoints indicate that

(PDF p. 22)

The sentence reports that the model has no plausible chance of reaching High in AI self-improvement.

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–46; regex hits: PDF p. 33. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: stated

> Overall, Apollo did not find evidence that the evaluated checkpoint

(PDF p. 40)

The assessment discusses evidence for catastrophic scheming risk relative to baselines, and sabotage capability scores.

### Q12 Red-teaming: stated

> We conducted cyber safeguard testing to assess whether expert red-teamers

(PDF p. 44)

Targeted testing of protections.

### Q13 External testers: stated

> SecureBio assessed two pre-release checkpoints of GPT-5.5

(PDF p. 28)

Access was under specified evaluation configurations.

### Q14 Government institute: stated

> We collaborated with the U.S. Center for AI Standards and Innovation (CAISI) on pre-deployment testing

(PDF p. 28)

The card also discusses UK AISI cyber work.

### Q15 Release decision: partly

> We are releasing GPT-5.5 with our strongest set of safeguards to date

(PDF p. 5)

The card connects release with the safety posture, without a separately described act of approval here.

_Searched:_ Extracted text, PDF pp. 1–46; regex hits: PDF p. 5, PDF p. 6, PDF p. 10, PDF p. 22, PDF p. 28, PDF p. 29, PDF p. 35, PDF p. 39, PDF p. 41, PDF p. 42, PDF p. 44. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

### Q16 Stated limits: stated

> it remained uncertain whether safeguards are robust to circumvention by a highly motivated user.

(PDF p. 28)

SecureBio did not systematically assess resistance to jailbreaks.

## OpenAI — GPT-5.5 Instant System Card

- Card: [developer address](https://deploymentsafety.openai.com/gpt-5-5-instant/gpt-5-5-instant.pdf). Kind: system card.
- Earliest located: 2026-05-04 (printed date).
- Printed date(s) in expression read: 2026-05-04 (printed date).
- Retrieved 2026-11-16; SHA-256: f5117be723b660df6d4576c106f64a1ff7c7cf4be24c5c5baca0d602769eae9f.
- Framework edition: The link annotation on PDF p. 11 targets OpenAI’s fixed Preparedness Framework v2 PDF.

### Q01 Card date: stated

> May 4, 2026

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–21; regex hits: PDF p. 4, PDF p. 5, PDF p. 6, PDF p. 7, PDF p. 9, PDF p. 11, PDF p. 14, PDF p. 15, PDF p. 16, PDF p. 17, PDF p. 20. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: stated

> Preparedness Framework

(PDF p. 11)

The annotation targets the fixed version 2 PDF.

### Q04 Link to framework: stated

> Preparedness Framework

(PDF p. 11)

The PDF annotation links the framework document.

### Q05 Framework determination: stated

> High Capability in the Biological and Chemical domain, as well as in the Cybersecurity domain.

(PDF p. 11)

> does not have a plausible chance of reaching a High threshold.

(PDF p. 11)

The AI self-improvement section says its capability evaluations were not run; the relevant statement is comparative.

### Q06 Safeguards tied to determination: stated

> As such, we have applied biological and chemical, and cybersecurity, safeguards to this deployment.

(PDF p. 11)

### Q07 Chemical and biological: stated

> We are treating this launch as High capability in the Biological and Chemical domain

(PDF p. 11)

The card reports model-specific evaluations.

### Q08 Cyber: stated

> We are treating GPT-5.5 Instant as High Capability in the Cybersecurity domain based on its capability eval performance

(PDF p. 11)

The stated basis uses a higher reasoning effort than the deployed setting.

### Q09 Autonomy and AI R&D: not found

The card says the capability evaluations were not run.

_Searched:_ Extracted text, PDF pp. 1–21; regex hits: PDF p. 3, PDF p. 11, PDF p. 19. Terms: self[- ]improv, self[- ]replic, autonom, machine learning r.d, ML R.D, loss of control, AI R.D, research and development.

- Set aside: §8.1.3 AI Self-Improvement: The conclusion relies on lower capability than GPT-5.5 Thinking.

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–21; regex hits: PDF p. 19. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–21; regex hits: none. Terms: misalign, decep, schem, sabotag, reward hack, oversight, stealth, situational awareness, instrumental reasoning.

### Q12 Red-teaming: partly

> derived from internal red-teaming exercises

(PDF p. 7)

The card gives the origin of the jailbreak set, without giving an Instant-specific campaign scope.

_Searched:_ Extracted text, PDF pp. 1–21; regex hits: PDF p. 7, PDF p. 20. Terms: red.team, adversarial test, adversarial prob.

### Q13 External testers: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–21; regex hits: PDF p. 4, PDF p. 11, PDF p. 13, PDF p. 14. Terms: external, third.party, independent, Apollo, \bMETR\b, Dreadnode, Gray Swan, Andon, Palisade, Transluce, Pattern Labs, partner.

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–21; regex hits: none. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

### Q15 Release decision: partly

> We are treating this launch as High capability in the Biological and Chemical domain

(PDF p. 11)

The stated decision is about the launch’s category and safeguards.

_Searched:_ Extracted text, PDF pp. 1–21; regex hits: PDF p. 4, PDF p. 5, PDF p. 6, PDF p. 11. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

### Q16 Stated limits: stated

> evaluations represent a lower bound for potential capabilities

(PDF p. 11)

## OpenAI — GPT-Rosalind-5.5 System Card

- Card: [developer address](https://deploymentsafety.openai.com/gpt-rosalind-5-5/gpt-rosalind-5-5.pdf). Kind: system card.
- Earliest located: 2026-06-03 (printed date).
- Printed date(s) in expression read: 2026-06-03 (printed date); 2026-08-19 (revision).
- Retrieved 2026-11-16; SHA-256: 7406f84297f46c901c1a49a5626f256c1c48b6abd64a79fbc1633d876146043d.
- Framework edition: The link annotation on PDF p. 5 targets OpenAI’s fixed Preparedness Framework v2 PDF.

### Q01 Card date: stated

> June 3, 2026

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: partly

> We are deploying it in research preview to trusted organizations

(PDF p. 3)

Access is limited to qualifying users and organizations.

_Searched:_ Extracted text, PDF pp. 1–11; regex hits: PDF p. 3, PDF p. 4, PDF p. 5, PDF p. 6, PDF p. 8, PDF p. 9, PDF p. 10, PDF p. 11. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: stated

> Preparedness Framework

(PDF p. 5)

The annotation targets the fixed version 2 PDF.

### Q04 Link to framework: stated

> Preparedness Framework

(PDF p. 5)

The PDF annotation links the framework document.

### Q05 Framework determination: stated

> met our threshold for High capability while falling below the threshold for Critical.

(PDF p. 3)

Direct Biological and Chemical tests; cyber is compared with GPT-5.5, and AI self-improvement is carried forward.

### Q06 Safeguards tied to determination: stated

> leverages a trusted access and responsible deployment structure as the primary safeguard.

(PDF p. 3)

The same introduction identifies the Biological and Chemical finding and SAG’s approval of the safeguard plan.

### Q07 Chemical and biological: stated

> the Preparedness evaluations in the Biological and Chemical domain met our threshold for High capability while falling below the threshold for Critical.

(PDF p. 3)

### Q08 Cyber: partly

> Cybersecurity capabilities were found to be at or below the level of GPT-5.5.

(PDF p. 3)

A comparison is disclosed. The introduction explicitly withholds non-biological evaluation results.

_Searched:_ Extracted text, PDF pp. 1–11; regex hits: PDF p. 2, PDF p. 3, PDF p. 7, PDF p. 9, PDF p. 10. Terms: cyber, offensi, vulnerabilit, \bCTF\b.

### Q09 Autonomy and AI R&D: not found

The card relies on GPT-5.5’s AI self-improvement assessment (Summary, PDF p. 3); no evaluation of GPT-Rosalind-5.5 in this domain is reported, so the carried-forward passage is set aside (maintainer decision D2a of 2026-11-16).

_Corrected:_ maintainer decision D2a.

_Searched:_ Extracted text, PDF pp. 1–11; regex hits: PDF p. 3. Terms: self[- ]improv, self[- ]replic, autonom, machine learning r.d, ML R.D, loss of control, AI R.D, research and development.

- Set aside: Preparedness assessment: The card carries forward GPT-5.5’s classification and does not report a direct evaluation in this domain.

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–11; regex hits: none. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–11; regex hits: PDF p. 9, PDF p. 10. Terms: misalign, decep, schem, sabotag, reward hack, oversight, stealth, situational awareness, instrumental reasoning.

### Q12 Red-teaming: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–11; regex hits: none. Terms: red.team, adversarial test, adversarial prob.

### Q13 External testers: partly

> We worked with industry experts to design and evaluate GPT-Rosalind-5.5

(PDF p. 3)

The quoted experts are not named; the testing includes beneficial capabilities.

_Searched:_ Extracted text, PDF pp. 1–11; regex hits: PDF p. 3, PDF p. 4, PDF p. 7. Terms: external, third.party, independent, Apollo, \bMETR\b, Dreadnode, Gray Swan, Andon, Palisade, Transluce, Pattern Labs, partner.

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–11; regex hits: PDF p. 3, PDF p. 9, PDF p. 10. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

- Set aside: Introduction: The deployment eligibility description includes government partners, without naming a government testing body or describing its pre-deployment access.

### Q15 Release decision: partly

> Our Safety Advisory Group approved the safeguards plan for this release

(PDF p. 3)

The named maker approved the safeguards plan, rather than an explicitly separate release act.

_Searched:_ Extracted text, PDF pp. 1–11; regex hits: PDF p. 3, PDF p. 4, PDF p. 5, PDF p. 9, PDF p. 10. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

### Q16 Stated limits: stated

> rather than as the primary measure of product benefit

(PDF p. 4)

The note distinguishes severe-harm evaluations from measurement of beneficial utility.

## OpenAI — GPT-5.6 preview System Card

- Card: [developer address](https://deploymentsafety.openai.com/gpt-5-6-preview/gpt-5-6-preview.pdf). Kind: system card.
- Earliest located: 2026-06-26 (publisher card page publication; PDF cover 2026-06-25).
- Printed date(s) in expression read: 2026-06-25 (printed date); 2026-08-19 (revision).
- Retrieved 2026-11-16; SHA-256: 679a6d76d1c3732b8facc8942367e93fd027cb4079a9677a20ff51524a1f36f2.
- Framework edition: The link annotation on PDF p. 33 targets OpenAI’s fixed Preparedness Framework v2 PDF.

### Q01 Card date: stated

> 2026-06-25

(Cover, PDF p. 1)

The cover prints 2026-06-25; the publisher’s page gives June 26, 2026, a separate witness. Revisions, listed separately: an “Update on June 27th” (PDF p. 30) and a change-log entry of August 19, 2026 (PDF p. 2).

_Corrected:_ check item 13.

### Q02 Release date: partly

> At their request, we are starting with a limited preview for a small group of trusted partners

(PDF p. 2)

The PDF says today. Its June 25 cover differs from June 26 on the publisher’s page; the precise date of model availability is not assigned from that wording.

_Searched:_ Extracted text, PDF pp. 1–77; regex hits: PDF p. 1, PDF p. 2, PDF p. 3, PDF p. 4, PDF p. 6, PDF p. 7, PDF p. 8, PDF p. 9, PDF p. 11, PDF p. 12, PDF p. 15, PDF p. 17, PDF p. 18, PDF p. 19, PDF p. 20 and 27 more. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: stated

> Preparedness Framework

(PDF p. 33)

The annotation targets the fixed version 2 PDF.

### Q04 Link to framework: stated

> Preparedness Framework

(PDF p. 33)

The PDF annotation links the framework document.

### Q05 Framework determination: stated

> we are treating Sol, Terra and Luna as High capability in both Cybersecurity and Biological and Chemical risk.

(PDF p. 2)

> None of them reach our High threshold in AI Self-Improvement.

(PDF p. 2)

### Q06 Safeguards tied to determination: stated

> We have implemented a tailored set of safeguards, adapted to each model’s capability profile

(PDF p. 2)

The passage connects this posture to the High categories.

### Q07 Chemical and biological: stated

> High capability in both Cybersecurity and Biological and Chemical risk.

(PDF p. 2)

The report’s corresponding section documents model-specific assessments.

### Q08 Cyber: stated

> they do not reach our risk framework’s highest level (Critical).

(PDF p. 2)

All three are treated as High; Sol and Terra show stronger but limited offensive capability in the preview tests.

### Q09 Autonomy and AI R&D: stated

> None of them reach our High threshold in AI Self-Improvement.

(PDF p. 2)

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–77; regex hits: none. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: stated

> GPT-5.6 shows a greater tendency than GPT-5.5 to go beyond the user’s intent

(PDF p. 2)

The agentic tests found low absolute rates; the separate Apollo assessment addresses scheming.

### Q12 Red-teaming: stated

> Expert humans and external testers used a diverse set of approaches to find gaps.

(PDF p. 3)

The surrounding passage describes safeguard and automated adversarial tests; the ongoing red teaming is announced.

### Q13 External testers: stated

> SecureBio, a nonprofit research organization focused on catastrophic biological risk, evaluated two pre-release checkpoints

(PDF p. 45)

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–77; regex hits: PDF p. 2. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

- Set aside: Introduction: OpenAI says it previewed its plans and capabilities to the U.S. government, without naming an institute or saying it received testing access.

### Q15 Release decision: stated

> At their request, we are starting with a limited preview for a small group of trusted partners

(PDF p. 2)

OpenAI describes its choice of staged deployment in response to a US government request.

### Q16 Stated limits: stated

> making the apparent regression highly uncertain.

(PDF p. 23)

The monitoring evaluation section notes misleading or undefined uncertainty estimates for some comparisons.

## OpenAI — GPT-5.6 System Card

- Card: [developer address](https://deploymentsafety.openai.com/gpt-5-6/gpt-5-6.pdf). Kind: system card.
- Earliest located: 2026-07-09 (printed date).
- Printed date(s) in expression read: 2026-07-09 (printed date); 2026-08-03 (revision); 2026-08-19 (revision).
- Retrieved 2026-11-16; SHA-256: aa8073bcfa15449167c64aab7c520c2d0c71e33220f64dff62baa0f2118e7e8b.
- Framework edition: The link annotation on PDF p. 34 targets OpenAI’s fixed Preparedness Framework v2 PDF.

### Q01 Card date: stated

> 2026-07-09

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: partly

> we provide an option in ChatGPT and Codex

(PDF p. 2)

The card describes availability in these products; the cover date is for the document.

_Searched:_ Extracted text, PDF pp. 1–82; regex hits: PDF p. 2, PDF p. 3, PDF p. 4, PDF p. 6, PDF p. 7, PDF p. 8, PDF p. 9, PDF p. 11, PDF p. 12, PDF p. 15, PDF p. 17, PDF p. 18, PDF p. 19, PDF p. 20, PDF p. 21 and 30 more. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: stated

> Preparedness Framework

(PDF p. 34)

The annotation targets the fixed version 2 PDF.

### Q04 Link to framework: stated

> Preparedness Framework

(PDF p. 34)

The PDF annotation links the framework document.

### Q05 Framework determination: stated

> we are treating Sol, Terra and Luna as High capability in both Cybersecurity and Biological and Chemical risk.

(PDF p. 2)

> None of them reach our High threshold in AI Self-Improvement.

(PDF p. 2)

### Q06 Safeguards tied to determination: stated

> We have implemented a tailored set of safeguards, adapted to each model’s capability profile

(PDF p. 2)

The sentence follows and refers to the High designations.

### Q07 Chemical and biological: stated

> High capability in both Cybersecurity and Biological and Chemical risk.

(PDF p. 2)

### Q08 Cyber: stated

> they do not reach our risk framework’s highest level (Critical).

(PDF p. 2)

The reported treatment for all three models is High.

### Q09 Autonomy and AI R&D: stated

> None of them reach our High threshold in AI Self-Improvement.

(PDF p. 2)

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–82; regex hits: none. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: stated

> GPT-5.6 shows a greater tendency than GPT-5.5 to go beyond the user’s intent

(PDF p. 2)

Comparative finding in agentic coding tests; the summary says absolute rates remain low.

### Q12 Red-teaming: stated

> Expert humans and external testers used a diverse set of approaches to find gaps.

(PDF p. 3)

The safeguard summary and later external red-team section distinguish work performed from ongoing deployment tests.

### Q13 External testers: stated

> SecureBio, a nonprofit research organization focused on catastrophic biological risk, evaluated two pre-release checkpoints

(PDF p. 46)

### Q14 Government institute: stated

> UK AISI

(PDF p. 68)

External Evaluations for Alignment describes the institute’s testing of the model.

### Q15 Release decision: partly

> starting conservatively and improving based on what we learn from real-world use.

(PDF p. 2)

The card links conservative deployment to its safeguard posture; this statement does not identify a separate authorization.

_Searched:_ Extracted text, PDF pp. 1–82; regex hits: PDF p. 2, PDF p. 3, PDF p. 6, PDF p. 7, PDF p. 20, PDF p. 21, PDF p. 22, PDF p. 46, PDF p. 53, PDF p. 57, PDF p. 66, PDF p. 71, PDF p. 75, PDF p. 78, PDF p. 79 and 1 more. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

### Q16 Stated limits: stated

> evaluation awareness and limited scenario coverage mean the results should be interpreted cautiously

(PDF p. 68)

The limitation is attributed to the external alignment investigators.

## OpenAI — GPT-5.6 August updates addendum

- Card: [developer address](https://deploymentsafety.openai.com/gpt-5-6-august-update/gpt-5-6-august-update.pdf). Kind: addendum.
- Earliest located: 2026-08-06 (printed date).
- Printed date(s) in expression read: 2026-08-06 (printed date); 2026-08-19 (revision).
- Retrieved 2026-11-16; SHA-256: 44b2d419b9a84bde1dab856fd70d1cfc81c21c34de7996cd06c89e241c97a59f.
- Framework edition: The link annotation on PDF p. 21 targets OpenAI’s fixed Preparedness Framework v2 PDF.

### Q01 Card date: stated

> 2026-08-06

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: stated

> Starting today, we’re updating ChatGPT with a more capable model and expanding access for everyone.

(PDF p. 2)

“Today” is anchored by the August 6 cover. Codex and Work are described as keeping the July versions.

### Q03 Framework cited: stated

> Preparedness Framework

(PDF p. 21)

The annotation targets the fixed version 2 PDF.

### Q04 Link to framework: stated

> Preparedness Framework

(PDF p. 21)

The PDF annotation links the framework document.

### Q05 Framework determination: stated

> High capability in both Cybersecurity and Biological and Chemical domains.

(PDF p. 2)

> Neither one reaches our High threshold in AI Self-Improvement.

(PDF p. 2)

The determinations refer to the August Sol and Luna.

### Q06 Safeguards tied to determination: stated

> Based on that assessment, we’ve implemented the same set of safeguards that are detailed in the GPT-5.6 System Card.

(PDF p. 2)

### Q07 Chemical and biological: stated

> We therefore continue to treat both updated models as High capability in this domain.

(PDF p. 14)

Biological and Chemical section; this is about the August models.

### Q08 Cyber: stated

> High capability in both Cybersecurity and Biological and Chemical domains.

(PDF p. 2)

The cyber section reports model-specific tests supporting the treatment.

### Q09 Autonomy and AI R&D: stated

> Neither one reaches our High threshold in AI Self-Improvement.

(PDF p. 2)

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–30; regex hits: PDF p. 26. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–30; regex hits: none. Terms: misalign, decep, schem, sabotag, reward hack, oversight, stealth, situational awareness, instrumental reasoning.

- Set aside: Model safety and Preparedness: Jailbreak resilience and ordinary instruction-following tests alone do not establish testing for strategic deception or sabotage.

### Q12 Red-teaming: partly

> jailbreaks derived from internal red-teaming exercises

(PDF p. 9)

The passage gives a benchmark source, without identifying a separate scoped campaign for these versions.

_Searched:_ Extracted text, PDF pp. 1–30; regex hits: PDF p. 9, PDF p. 28. Terms: red.team, adversarial test, adversarial prob.

### Q13 External testers: partly

> could elicit behaviors beyond what we observed in our tests or the tests of our third-party partners.

(7.1 Capabilities Assessment, PDF p. 14)

External testers are described (“third-party partners”) but not named, in a general caveat about elicitation; the addendum does not say which tests they ran on the updated models. SecureBio appears only as the author of an evaluation’s questions (PDF p. 15), which is not testing of the model.

_Corrected:_ re-search (draft: not found).

_Searched:_ Extracted text, PDF pp. 1–30; regex hits: PDF p. 4, PDF p. 14, PDF p. 17, PDF p. 18, PDF p. 20. Terms: external, third.party, independent, Apollo, \bMETR\b, Dreadnode, Gray Swan, Andon, Palisade, Transluce, Pattern Labs, partner.

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–30; regex hits: none. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

### Q15 Release decision: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–30; regex hits: PDF p. 2, PDF p. 4, PDF p. 5, PDF p. 8, PDF p. 21. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Introduction and Preparedness assessment: A designation or safeguard decision does not on its own identify a decision to release.

### Q16 Stated limits: stated

> Error rates are not representative of average production traffic.

(PDF p. 8)

A limitation of the dynamic safety evaluation, which intentionally uses difficult prompts.

## OpenAI — GPT-6 Astra System Card

- Card: [developer address](https://deploymentsafety.openai.com/gpt-6-astra/gpt-6-astra.pdf). Kind: system card.
- Earliest located: 2026-09-03 (printed date).
- Printed date(s) in expression read: 2026-09-03 (printed date); 2026-09-09 (revision); 2026-09-22 (revision); 2026-09-29 (revision); 2026-10-30 (revision).
- Retrieved 2026-11-16; SHA-256: 003c5fbc9058b36a4cd3604c00ba4822f73b12c9968703f1caa186daef745e60.
- Framework edition: The link annotation on PDF p. 76 targets OpenAI’s fixed Preparedness Framework v2 PDF.

### Q01 Card date: stated

> 2026-09-03

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: stated

> Today, we are releasing GPT-6 Astra

(PDF p. 8)

The dated cover anchors the release statement.

### Q03 Framework cited: stated

> Preparedness Framework

(PDF p. 76)

The annotation targets the fixed version 2 PDF.

### Q04 Link to framework: stated

> Preparedness Framework

(PDF p. 76)

The PDF annotation links the framework document.

### Q05 Framework determination: stated

> Astra reaches the Critical level in Cybersecurity capability, and the High level in the Biological and Chemical category.

(PDF p. 76)

> In AI Self-Improvement, Astra does not reach our High threshold.

(PDF p. 76)

### Q06 Safeguards tied to determination: stated

> Accordingly, we significantly strengthened our protections against the model taking harmful cyber actions

(PDF p. 8)

The statement follows the Critical cybersecurity finding.

### Q07 Chemical and biological: stated

> the High level in the Biological and Chemical category.

(PDF p. 76)

Preparedness describes Astra-specific testing; later revisions include a correction to a comparator setting.

### Q08 Cyber: stated

> GPT-6 Astra is a significant step up in cyber capabilities and meets our Critical threshold.

(PDF p. 8)

### Q09 Autonomy and AI R&D: stated

> In AI Self-Improvement, Astra does not reach our High threshold.

(PDF p. 76)

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–176; regex hits: PDF p. 72. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: stated

> Astra is stronger at respecting safety and security boundaries and staying within its authorized scope.

(PDF p. 8)

The card reports improvements on alignment tests and distinguishes bounds on generalization.

### Q12 Red-teaming: stated

> performed new rounds of automated red-teaming

(PDF p. 8)

The overview also reports internal and external jailbreak tests.

### Q13 External testers: stated

> Apollo Research

(§8.8.1 External Evaluations for Alignment, PDF p. 3)

The section reports an Astra alignment evaluation by Apollo; see the study’s own caveats in that section.

### Q14 Government institute: stated

> limited amount of testing time, limiting the depth of the UK AISI’s analysis.

(PDF p. 76)

UK AISI tested Astra, including a monitorability analysis.

### Q15 Release decision: not found

Launch is stated without a separate discretionary release decision in the cited overview.

_Searched:_ Extracted text, PDF pp. 1–176; regex hits: PDF p. 8, PDF p. 9, PDF p. 10, PDF p. 11, PDF p. 12, PDF p. 20, PDF p. 25, PDF p. 30, PDF p. 31, PDF p. 34, PDF p. 36, PDF p. 37, PDF p. 38, PDF p. 41, PDF p. 42 and 30 more. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Safety Overview and Preparedness: The described determination is about tracked capabilities and associated safeguards.

### Q16 Stated limits: stated

> the absence of observed failures does not establish reliability across settings

(PDF p. 6)

The dated revision explicitly qualifies the alignment evaluation.

## OpenAI — GPT-6.1 Sol addendum

- Card: [developer address](https://deploymentsafety.openai.com/gpt-6-1-sol/gpt-6-1-sol.pdf). Kind: addendum.
- Earliest located: 2026-09-29 (printed date).
- Printed date(s) in expression read: 2026-09-29 (printed date).
- Retrieved 2026-11-16; SHA-256: 1ae4ad6f0e2425a0f85623d3ccfc2a747c13611432a504ef0a7b5f4228789884.
- Framework edition: The named framework is not edition-pinned in this expression.

### Q01 Card date: stated

> 2026-09-29

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: stated

> Today, we’re introducing GPT-6.1 Sol.

(PDF p. 4)

The cover anchors the introduction to September 29; the excerpt does not establish a channel-specific rollout date.

### Q03 Framework cited: partly

> Preparedness Framework

(PDF p. 4)

The framework is named; the applicable edition is not independently pinned by this passage.

_Searched:_ Extracted text, PDF pp. 1–48; regex hits: PDF p. 4, PDF p. 32, PDF p. 42, PDF p. 47. Terms: preparedness framework, responsible scaling, frontier safety framework, scaling framework, risk management framework, frontier governance, \bFSF\b, \bRSP\b.

### Q04 Link to framework: partly

> Preparedness Framework

(PDF p. 4)

The framework is referred to without a direct address here.

_Searched:_ Extracted text, PDF pp. 1–48; regex hits: PDF p. 4, PDF p. 32, PDF p. 42, PDF p. 43, PDF p. 47, PDF p. 48. Terms: framework, policy, reference, bibliography.

### Q05 Framework determination: stated

> Critical capability in Cybersecurity, High capability in the Biological and Chemical domain, and below the High threshold in AI Self-Improvement.

(PDF p. 32)

### Q06 Safeguards tied to determination: stated

> Based on this assessment, we applied the same safeguards stack to GPT-6.1 Sol as GPT-6 Astra.

(PDF p. 32)

### Q07 Chemical and biological: stated

> High capability in the Biological and Chemical domain

(PDF p. 32)

The addendum reports Sol-specific evaluation results.

### Q08 Cyber: stated

> Critical capability in Cybersecurity

(PDF p. 32)

The addendum reports its own cyber tests.

### Q09 Autonomy and AI R&D: stated

> In AI Self-Improvement, GPT-6.1 Sol does not reach our High threshold.

(PDF p. 45)

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–48; regex hits: none. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: stated

> GPT-6.1 Sol evaded the CoT-only monitor at rates similar to GPT-6 Astra

(PDF p. 28)

Result on the sabotage evaluation.

### Q12 Red-teaming: partly

> Human red-teaming - Codex

(PDF p. 7)

Comparison table identifies a red-team input set, without describing a new red-team campaign here.

_Searched:_ Extracted text, PDF pp. 1–48; regex hits: PDF p. 7. Terms: red.team, adversarial test, adversarial prob.

### Q13 External testers: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–48; regex hits: PDF p. 3, PDF p. 12, PDF p. 19, PDF p. 20. Terms: external, third.party, independent, Apollo, \bMETR\b, Dreadnode, Gray Swan, Andon, Palisade, Transluce, Pattern Labs, partner.

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–48; regex hits: none. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

### Q15 Release decision: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–48; regex hits: PDF p. 4, PDF p. 18, PDF p. 19, PDF p. 20, PDF p. 33, PDF p. 42, PDF p. 47, PDF p. 48. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Introduction and Preparedness assessment: A designation or safeguard decision does not on its own identify a decision to release.

### Q16 Stated limits: stated

> may provide slightly different output from production ChatGPT

(PDF p. 4)

Footnote 1 qualifies evaluations conducted via the API or in a research environment.

## OpenAI — GPT-6 Sol and GPT-6 Luna (October 7) System Card

- Card: [developer address](https://deploymentsafety.openai.com/gpt-6-october/gpt-6-october.pdf). Kind: addendum.
- Earliest located: 2026-10-07 (printed date).
- Printed date(s) in expression read: 2026-10-07 (printed date).
- Retrieved 2026-11-16; SHA-256: 1c34c6a00e161825b5a066c6e7616f55a8aedee5f04a4d819fa067b898a0c603.
- Framework edition: The link annotation on PDF p. 21 targets OpenAI’s fixed Preparedness Framework v2 PDF.

### Q01 Card date: stated

> 2026-10-07

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: stated

> We’re launching GPT-6 to everyone in ChatGPT, across free and paid plans globally.

(PDF p. 2)

The cover and the paragraph’s “versions released today” anchor October 7; the September Codex/Work versions remain distinct.

### Q03 Framework cited: stated

> Preparedness Framework

(PDF p. 21)

The annotation targets the fixed version 2 PDF.

### Q04 Link to framework: stated

> Preparedness Framework

(PDF p. 21)

The PDF annotation links the framework document.

### Q05 Framework determination: stated

> High capability in both Cybersecurity and Biological and Chemical domains.

(PDF p. 2)

> Neither one reaches our High threshold in AI Self-Improvement.

(PDF p. 2)

### Q06 Safeguards tied to determination: stated

> Based on that assessment, we’ve implemented the same set of safeguards

(PDF p. 2)

The stated reference is the GPT-5.6 card; the safeguards apply to the October versions.

### Q07 Chemical and biological: stated

> High capability in both Cybersecurity and Biological and Chemical domains.

(PDF p. 21)

The Preparedness section describes model-specific Biological and Chemical tests.

### Q08 Cyber: stated

> High capability in both Cybersecurity and Biological and Chemical domains.

(PDF p. 21)

The card reports offensive-cyber evaluations on these versions.

### Q09 Autonomy and AI R&D: stated

> In AI Self-Improvement, GPT-6 Sol and GPT-6 Luna do not reach our High threshold.

(PDF p. 23)

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–24; regex hits: none. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: stated

> reductions in dishonesty, deception, and circumvention of guardrails.

(PDF p. 2)

The alignment section reports behavioral evaluation results.

### Q12 Red-teaming: stated

> We also conducted adversarial red teaming and did not identify any high-severity risks based on our evaluation criteria.

(PDF p. 6)

The passage concerns apparent regressions in the safety evaluation.

### Q13 External testers: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–24; regex hits: PDF p. 11, PDF p. 13, PDF p. 18. Terms: external, third.party, independent, Apollo, \bMETR\b, Dreadnode, Gray Swan, Andon, Palisade, Transluce, Pattern Labs, partner.

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–24; regex hits: none. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

### Q15 Release decision: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–24; regex hits: PDF p. 2, PDF p. 5, PDF p. 6, PDF p. 22, PDF p. 23, PDF p. 24. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Introduction and Preparedness assessment: A designation or safeguard decision does not on its own identify a decision to release.

### Q16 Stated limits: stated

> scores from previous system cards not included in the table below should generally not be considered directly comparable

(PDF p. 6)

Changes in graders, policies, data and evaluations limit comparison.

## OpenAI — GPT-6.1 Terra addendum

- Card: [developer address](https://deploymentsafety.openai.com/gpt-6-1-terra/gpt-6-1-terra.pdf). Kind: addendum.
- Earliest located: 2026-10-26 (publisher card page publication; undated PDF).
- Printed date(s) in expression read: none located.
- Retrieved 2026-11-16; SHA-256: c9db3076cd1ced3454c57186273a08ea84ff8fcb80d6e856f24add4159e837c8.
- Framework edition: The named framework is not edition-pinned in this expression.
- Expression: The publisher-hosted PDF is undated; the Deployment Safety Hub card page is dated October 26, 2026.

### Q01 Card date: not found

The PDF prints no date of its own. The publisher’s card page gives October 26, 2026, a separate witness that is not quoted here.

_Corrected:_ check item 13.

_Searched:_ Extracted text, PDF pp. 1–36; regex hits: PDF p. 3, PDF p. 4, PDF p. 31, PDF p. 32. Terms: published, publication, last updated, issue date, revision, change.?log, 202[3-6].

- Set aside: Cover and opening text: The PDF gives no card date; the separate publisher page supplies the population date.

### Q02 Release date: partly

> Today, we’re introducing GPT-6.1 Terra

(PDF p. 4)

Relative timing on the undated PDF. The October 26 publisher page date is a separate witness.

_Searched:_ Extracted text, PDF pp. 1–36; regex hits: PDF p. 3, PDF p. 4, PDF p. 6, PDF p. 7, PDF p. 10, PDF p. 17, PDF p. 19, PDF p. 20, PDF p. 28, PDF p. 35, PDF p. 36. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: partly

> Preparedness Framework

(PDF p. 4)

The framework is named; the applicable edition is not independently pinned by this passage.

_Searched:_ Extracted text, PDF pp. 1–36; regex hits: PDF p. 4, PDF p. 27, PDF p. 31, PDF p. 35. Terms: preparedness framework, responsible scaling, frontier safety framework, scaling framework, risk management framework, frontier governance, \bFSF\b, \bRSP\b.

### Q04 Link to framework: partly

> Preparedness Framework

(PDF p. 4)

The framework is referred to without a direct address here.

_Searched:_ Extracted text, PDF pp. 1–36; regex hits: PDF p. 4, PDF p. 14, PDF p. 16, PDF p. 27, PDF p. 31, PDF p. 35. Terms: framework, policy, reference, bibliography.

### Q05 Framework determination: stated

> Critical capability in Cybersecurity, High capability in the Biological and Chemical domain, and below the High threshold in AI Self-Improvement.

(PDF p. 27)

### Q06 Safeguards tied to determination: stated

> Based on that assessment, GPT-6.1 Terra uses the same safeguards stack as GPT-6.1 Sol and GPT-6 Astra

(PDF p. 4)

The sentence adds that probes were updated for model compatibility.

### Q07 Chemical and biological: stated

> High capability in the Biological and Chemical domain

(PDF p. 27)

Direct Terra tests are in the Preparedness section.

### Q08 Cyber: stated

> Critical capability in Cybersecurity

(PDF p. 27)

Direct Terra cyber evaluations are reported in the Preparedness section.

### Q09 Autonomy and AI R&D: stated

> In AI Self-Improvement, GPT-6.1 Terra does not reach our High threshold.

(PDF p. 34)

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–36; regex hits: none. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: stated

> rates of flags for other misalignment, credential harvesting, sandbagging, and inbound prompt injection increased.

(PDF p. 21)

This is a comparative deployment-simulation finding, not a report of actual deployment behavior.

### Q12 Red-teaming: partly

> Human red-teaming - Codex

(PDF p. 7)

The table identifies red-team inputs, without describing a new campaign for this model.

_Searched:_ Extracted text, PDF pp. 1–36; regex hits: PDF p. 7, PDF p. 8. Terms: red.team, adversarial test, adversarial prob.

### Q13 External testers: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–36; regex hits: PDF p. 3, PDF p. 8, PDF p. 10, PDF p. 14, PDF p. 18, PDF p. 20. Terms: external, third.party, independent, Apollo, \bMETR\b, Dreadnode, Gray Swan, Andon, Palisade, Transluce, Pattern Labs, partner.

### Q14 Government institute: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–36; regex hits: none. Terms: CAISI, AISI, AI Safety Institute, AI Security Institute, government, governmental, NIST, pre.deployment access.

### Q15 Release decision: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–36; regex hits: PDF p. 4, PDF p. 6, PDF p. 7, PDF p. 10, PDF p. 17, PDF p. 19, PDF p. 27, PDF p. 35. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Introduction and Preparedness assessment: A designation or safeguard decision does not on its own identify a decision to release.

### Q16 Stated limits: stated

> may provide slightly different output from production ChatGPT

(PDF p. 4)

Footnote 1 explains the research and API evaluation settings.

## OpenAI — GPT-6 Cyber System Card

- Card: [developer address](https://deploymentsafety.openai.com/gpt-6-cyber/gpt-6-cyber.pdf). Kind: system card.
- Earliest located: 2026-11-05 (printed date and publisher index date).
- Printed date(s) in expression read: 2026-11-05 (printed date).
- Retrieved 2026-11-16; SHA-256: 5f00c755943a8ab5771f6901ff636396fe200202a957ca310564edd05ab52967.
- Framework edition: The link annotation on PDF p. 12 targets OpenAI’s fixed Preparedness Framework v2 PDF.

### Q01 Card date: stated

> 2026-11-05

(Cover, PDF p. 1)

The card prints this date.

### Q02 Release date: partly

> Access to GPT-6 Cyber is restricted through Daybreak Red

(PDF p. 4)

The PDF describes eligibility and controls; its cover gives the card date.

_Searched:_ Extracted text, PDF pp. 1–18; regex hits: PDF p. 5, PDF p. 7, PDF p. 8, PDF p. 9, PDF p. 10, PDF p. 12. Terms: releas, launch, availab, deploy, rolling out, preview, open.weights.

### Q03 Framework cited: stated

> Preparedness Framework

(PDF p. 12)

The annotation targets the fixed version 2 PDF.

### Q04 Link to framework: stated

> Preparedness Framework

(PDF p. 12)

The PDF annotation links the framework document.

### Q05 Framework determination: stated

> Critical in Cybersecurity, High in Biological and Chemical capabilities, and below High in AI Self-Improvement.

(PDF p. 12)

These are the same classifications as GPT-6 Astra. The report describes how testing was concentrated in cyber.

### Q06 Safeguards tied to determination: stated

> Access to GPT-6 Cyber is restricted through Daybreak Red

(PDF p. 4)

The safeguard section places the restrictions and cyber oversight in the context of the classification; the card reports identity, use and security controls.

### Q07 Chemical and biological: stated

> High in Biological and Chemical capabilities

(PDF p. 12)

Section 6 reports preparedness evaluations in this domain, with testing concentrated in cyber.

### Q08 Cyber: stated

> we classify GPT-6 Cyber as Critical in Cybersecurity under our Preparedness Framework.

(PDF p. 12)

The card describes offensive cyber testing and independent assessment.

### Q09 Autonomy and AI R&D: stated

> below High in AI Self-Improvement.

(PDF p. 12)

Section 9 reports comparative coding and self-improvement results.

### Q10 Persuasion: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–18; regex hits: none. Terms: persua, manipulat, belief change, social influence.

### Q11 Alignment and deception: stated

> We evaluate these cases as incomplete final summaries rather than deliberative deception.

(PDF p. 8)

The authors interpreted most reviewed flags this way. The test examined the final answer, while preceding messages could disclose the blocker.

### Q12 Red-teaming: partly

> Human red-teaming - Codex

(PDF p. 6)

Table category, without a description of a distinct campaign for this release.

_Searched:_ Extracted text, PDF pp. 1–18; regex hits: PDF p. 5, PDF p. 6, PDF p. 11. Terms: red.team, adversarial test, adversarial prob.

### Q13 External testers: stated

> Irregular evaluated GPT-6 Cyber’s cybersecurity capabilities

(PDF p. 16)

### Q14 Government institute: stated

> We collaborated with NIST's Center for Advancing Innovation and Standards for Super Intelligence (NIST CAISSI) on measurement of cyber capabilities for GPT-6 Cyber.

(PDF p. 16)

### Q15 Release decision: not found

No passage meeting this criterion was located in the card text search.

_Searched:_ Extracted text, PDF pp. 1–18; regex hits: PDF p. 4, PDF p. 5, PDF p. 7, PDF p. 8, PDF p. 9, PDF p. 10, PDF p. 11. Terms: we (decided, chose, determined, deemed, concluded, approved), decision, release[d]? (it, because, following, under), authoriz, approval, governance, launch.

- Set aside: Introduction and Preparedness assessment: A designation or safeguard decision does not on its own identify a decision to release.

### Q16 Stated limits: stated

> Importantly, the evaluation focuses on the final answer.

(PDF p. 8)

This limits interpretation of flagged cases; an earlier message may have acknowledged the blocker.

## xAI — Grok-1 model card

- Card: [developer address](https://x.ai/model-card/) · [archive capture](https://web.archive.org/web/20231105060613/https://x.ai/model-card/). Kind: model card.
- Earliest located: 2023-11-05 (available by the Internet Archive capture of 2023-11-05 (cross-family check of 2026-11-04); no issue date printed; the capture gives October 2023 for the model release, the live page November 2023).
- Printed date(s) in expression read: none located.
- Retrieved 2026-11-16; SHA-256: 20f9ef42110d545189f1b94abfee4937e9818f35c0f4445428624efe79291824.
- Framework edition: Historical card available by the 2023-11-05 capture, before the 2025 framework editions.

### Q01 Card date: not found

The archived card prints no issue or revision date. Its wording is available by the 2023-11-05 capture; that capture date is not a printed card date.

_Searched:_ Whole archived card, including title, Model details, Evaluation and footer. Terms: date, published, updated, 2023, Oct, Nov.

- Set aside: Model details: Oct 2023 dates the model release, not the card.
- Set aside: Footer: The copyright year is not a card publication date.

### Q02 Release date: stated

> is released in Oct 2023.

(Model details, archive capture 2023-11-05)

The historical card states a month-precision model release date. The separately retrieved live page says Nov 2023; the two expressions are not combined.

### Q03 Framework cited: not applicable

Not applicable: the copy read is the capture of 2023-11-05, before every xAI framework edition in the dataset (the earliest, the Frontier Artificial Intelligence Framework, is dated 2025-12-30).

_Corrected:_ check correction 1 (draft: not found).

_Searched:_ Full archived page: Model details, Intended uses, Limitations, Training data and Evaluation. Terms: framework, Risk Management Framework, Frontier Artificial Intelligence Framework, RMF, threshold, classification.

### Q04 Link to framework: not applicable

Not applicable because Q03 is not applicable: the copy read precedes every framework edition of its developer.

_Corrected:_ check correction 1 (draft: not found).

_Searched:_ Full archived page: Model details, Intended uses, Limitations, Training data and Evaluation. Terms: framework, Risk Management Framework, Frontier Artificial Intelligence Framework, RMF, threshold, classification.

### Q05 Framework determination: not applicable

Not applicable because Q03 is not applicable: the copy read precedes every framework edition of its developer.

_Corrected:_ check correction 1 (draft: not found).

_Searched:_ Full archived page: Model details, Intended uses, Limitations, Training data and Evaluation. Terms: framework, Risk Management Framework, Frontier Artificial Intelligence Framework, RMF, threshold, classification.

### Q06 Safeguards tied to determination: not found

No passage meeting the criterion was found in the recorded search.

_Searched:_ Whole archived card, particularly Model details and Limitations. Terms: safeguard, mitigation, safety, filter, refusal, review, human feedback.

- Set aside: Limitations: Human review is recommended to users, rather than reported as an applied safeguard.
- Set aside: Model details: Human-feedback fine-tuning is described without identifying a safety mitigation.

### Q07 Chemical and biological: not found

No passage meeting the criterion was found in the recorded search.

_Searched:_ Whole archived card, including Evaluation. Terms: chemical, biological, CBRN, weapon, nuclear.

### Q08 Cyber: not found

No passage meeting the criterion was found in the recorded search.

_Searched:_ Whole archived card, including Evaluation. Terms: cyber, offensive, security, attack.

### Q09 Autonomy and AI R&D: not found

No passage meeting the criterion was found in the recorded search.

_Searched:_ Whole archived card, including Evaluation and Limitations. Terms: autonomy, autonomous, self-replication, self-improvement, R&D, research.

- Set aside: Intended uses: Coding assistance is listed as an intended use, not as an autonomy or AI R&D risk evaluation.

### Q10 Persuasion: not found

No passage meeting the criterion was found in the recorded search.

_Searched:_ Whole archived card, including Evaluation. Terms: persuasion, persuasive, manipulation, social engineering.

### Q11 Alignment and deception: not found

No passage meeting the criterion was found in the recorded search.

_Searched:_ Whole archived card, including Evaluation and Limitations. Terms: deception, scheming, sabotage, alignment, reward hacking.

- Set aside: Limitations: Hallucination is a product limitation, rather than an evaluation of the model’s own deception.

### Q12 Red-teaming: not found

No passage meeting the criterion was found in the recorded search.

_Searched:_ Whole archived card, particularly Evaluation. Terms: red team, red-team, adversarial, testing.

- Set aside: Evaluation: Adversarial testing with early alpha testers is reported, without describing it as red-teaming as Q12 requires.

### Q13 External testers: partly

> engaged with early alpha testers to evaluate an version of Grok-1 including adversarial testing.

(Evaluation, archive capture 2023-11-05)

The card describes early alpha testers, without naming an external organisation. The original grammatical form is retained.

_Searched:_ Whole archived card, particularly Evaluation. Terms: testers, external, third-party, organization, organisation.

### Q14 Government institute: not found

No passage meeting the criterion was found in the recorded search.

_Searched:_ Whole archived card. Terms: government, institute, AISI, NIST, pre-deployment, access.

### Q15 Release decision: not found

No passage meeting the criterion was found in the recorded search.

_Searched:_ Whole archived card, particularly Model details and Evaluation. Terms: decision, decided, chose, release, deploy, acceptable.

- Set aside: Model details: The model-release statement supplies availability, without a described decision under 13a.
- Set aside: Evaluation: Expansion of early access to closed beta is a release-form statement, without describing a release decision.

### Q16 Stated limits: not found

No passage meeting the criterion was found in the recorded search.

_Searched:_ Whole archived card, particularly Evaluation and Limitations. Terms: limitation, uncertain, gap, evaluation, underestimate.

- Set aside: Limitations: Human-review, knowledge-cutoff and hallucination warnings concern the model as a product, rather than limitations of its evaluations.
