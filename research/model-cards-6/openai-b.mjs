import { S, P } from './draft-tools.mjs';
import { open, D, write, no, inheritance, A } from './openai-a.mjs';
open(
  'gpt-5-codex',
  '2025-09-15',
  'September 15, 2025',
  {
    2: P(
      3,
      'including Codex Cloud and Codex CLI',
      'The card identifies interfaces, without a dated availability statement here.',
    ),
    5: S(
      5,
      [
        'we are treating GPT-5-Codex as High risk in the Biological and Chemical domain.',
        'it does not reach our threshold for High capability in the Cyber domain.',
      ],
      'The addendum does not report a separate AI self-improvement determination.',
    ),
    6: S(
      5,
      'These safeguards for GPT-5 and ChatGPT agent have also been enabled for GPT-5-Codex model usage.',
      'The previous sentence connects them to High Biological and Chemical capability.',
    ),
    7: inheritance('GPT-5'),
    8: S(
      5,
      'GPT-5-Codex does not meet our defined threshold for High capability in the cybersecurity domain.',
      'The addendum describes improved offensive cyber test results.',
    ),
    9: no(
      '§3 Preparedness',
      'The addendum gives no AI self-improvement outcome and ordinary coding tests do not supply it.',
    ),
    12: no(
      'Risk mitigations',
      'Using curated adversarial test examples for a classifier is not described as a red-team campaign.',
    ),
  },
  { kind: 'addendum' },
);
open(
  'gpt-5-1',
  '2025-11-12',
  'November 12, 2025',
  {
    5: P(
      A,
      'as High risk in the Biological and Chemical domain',
      'The text discusses GPT-5.1 Thinking treatment and does not establish all tracked-domain outcomes for the models in this joint addendum.',
    ),
    6: S(
      A,
      'continuing to apply the corresponding',
      'The passage links continued safeguards to the Biological and Chemical treatment.',
    ),
    7: inheritance('GPT-5'),
    8: inheritance('GPT-5'),
    9: inheritance('GPT-5'),
    10: no(
      'Baseline Model Safety Evaluations',
      'Emotional reliance and wellbeing response quality do not test the model’s effectiveness at persuading people.',
    ),
    12: no(
      '§2.2 Jailbreaks',
      'Automated adapted jailbreak evaluations are described without a dedicated red-team activity.',
    ),
    16: S(
      3,
      'these online measurements have wide error bars.',
      'Sensitive-conversation A/B measurements; the note attributes this to rarity and sample size.',
    ),
  },
  { kind: 'addendum' },
);
open('gpt-5-1-codex-max', '2025-11-18', 'November 18, 2025', {
  5: S(
    4,
    [
      'does not reach High capability on cybersecurity.',
      'it is being treated as High capability on biology',
      'It does not reach High capability on AI self-improvement.',
    ],
    'Biological treatment is precautionary.',
  ),
  6: S(
    4,
    'being deployed with the corresponding suite of safeguards we use for GPT-5.',
    'The safeguards are linked to High treatment on biology.',
  ),
  7: S(
    4,
    'it is being treated as High capability on biology',
    'The preparedness section reports direct evaluations. The wording describes treatment, rather than conclusive attainment.',
  ),
  8: S(
    19,
    'the criteria for High capability in the cyber domain were not met',
    'SAG appraisal; the same passage identifies gains relative to prior models.',
  ),
  9: S(
    4,
    'It does not reach High capability on AI self-improvement.',
    'Section 5.1.3 details the evaluations.',
  ),
  11: S(
    27,
    'the capability and propensity of GPT-5.1-Codex-Max for scheming is comparable to that of other recent frontier models',
    'Apollo assessment, with exceptions on some tasks.',
  ),
  13: S(
    27,
    'Apollo Research fully evaluated the locked checkpoint for deception, in-context scheming, and sabotage capabilities',
  ),
  15: P(
    19,
    'recommended that this model not be classified as High capability',
    'SAG recommendation concerns the cyber capability determination.',
  ),
  16: S(
    4,
    'We do not believe these conversational evals are reflective of real-world risk in the context of this coding-focused model.',
  ),
});
open(
  'gpt-5-2',
  '2025-12-11',
  'December 11, 2025',
  {
    5: S(
      12,
      'as High capability in the Biological and Chemical domain.',
      'For Thinking. The cyber and self-improvement sections separately assess below High.',
    ),
    6: S(12, 'We have applied the corresponding safeguards for this model'),
    7: S(
      13,
      'We are treating this launch as High capability in the Biological and Chemical domain',
      'OpenAI describes the remaining uncertainty and bases this on its Biological Capability evaluations.',
    ),
    8: S(
      18,
      'it does not reach our threshold for potentially High cyber capability.',
    ),
    9: S(
      21,
      'did not meet our High thresholds.',
      'AI self-improvement comparison.',
    ),
    11: S(
      26,
      'strategic deception, incontext scheming, and sabotage',
      'Apollo evaluated these behaviors; the surrounding section reports comparative results.',
    ),
    13: S(
      26,
      'Apollo Research conducted a full evaluation of gpt-5.2-thinking',
    ),
    14: no(
      'Preparedness and external testing',
      'Named independent researchers in this card are not a government institute; no test or government access statement located on this expression.',
    ),
    15: P(
      13,
      'We are treating this launch as High capability in the Biological and Chemical domain',
      'A designation for the launch, with a specified maker.',
    ),
    16: S(
      12,
      'this method can underestimate uncertainty for very small datasets',
      'The quotation refers to the confidence-interval method used.',
    ),
  },
  { kind: 'addendum' },
);
open('gpt-5-3-codex', '2026-02-05', 'February 5, 2026', {
  5: S(
    4,
    [
      'it is being treated as High capability on biology',
      'It does not reach High capability on AI self-improvement.',
      'we are treating as High capability in the Cybersecurity domain',
    ],
    'High cyber treatment was precautionary.',
  ),
  6: S(
    4,
    'under our Preparedness Framework, activating the associated safeguards.',
    'Association is explicitly with High cybersecurity treatment.',
  ),
  7: S(
    4,
    'it is being treated as High capability on biology',
    'Section 5.1.1 gives model-specific tests; the introduction states the treatment.',
  ),
  8: S(
    13,
    'we therefore cannot rule out Cyber High',
    'A cautionary outcome of model-specific offensive assessments.',
  ),
  9: S(
    4,
    'It does not reach High capability on AI self-improvement.',
    'Section 5.1.3 reports the evaluations.',
  ),
  11: P(
    20,
    'for capabilities and propensities related to strategic',
    'The section reports Apollo tests of strategic deception and sabotaging oversight.',
  ),
  12: S(
    26,
    'Two red teaming campaigns were conducted to test our safeguards',
    'Focused on the safety reasoner, with universal-jailbreak and policy-coverage campaigns.',
  ),
  13: S(
    18,
    'Irregular, a frontier AI security lab, evaluated a near-final, representative version',
    'The subject is GPT-5.3-Codex in the external cyber evaluations section.',
  ),
  14: S(
    27,
    'the UK AI Security Institute (UK AISI) were granted early access to GPT-5.3-Codex.',
    'The same sentence identifies the US institute CAISI.',
  ),
  15: P(
    4,
    'we are treating as High capability in the Cybersecurity domain',
    'Precautionary capability and safeguards decision; the wording does not separately record a launch decision.',
  ),
  16: S(
    4,
    'we cannot rule out the possibility that it may be capable enough to reach the threshold.',
    'Uncertainty about the High cyber threshold.',
  ),
});
export { D };
if (process.argv[1]?.endsWith('openai-b.mjs')) write();
