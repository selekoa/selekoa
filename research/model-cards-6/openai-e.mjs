import { S, P } from './draft-tools.mjs';
import './openai-d.mjs';
import { open, D, write } from './openai-a.mjs';
open(
  'gpt-6-1-terra',
  null,
  null,
  {
    2: P(
      4,
      'Today, we’re introducing GPT-6.1 Terra',
      'Relative timing on the undated PDF. The October 26 publisher page date is a separate witness.',
    ),
    5: S(
      27,
      'Critical capability in Cybersecurity, High capability in the Biological and Chemical domain, and below the High threshold in AI Self-Improvement.',
    ),
    6: S(
      4,
      'Based on that assessment, GPT-6.1 Terra uses the same safeguards stack as GPT-6.1 Sol and GPT-6 Astra',
      'The sentence adds that probes were updated for model compatibility.',
    ),
    7: S(
      27,
      'High capability in the Biological and Chemical domain',
      'Direct Terra tests are in the Preparedness section.',
    ),
    8: S(
      27,
      'Critical capability in Cybersecurity',
      'Direct Terra cyber evaluations are reported in the Preparedness section.',
    ),
    9: S(
      34,
      'In AI Self-Improvement, GPT-6.1 Terra does not reach our High threshold.',
    ),
    11: S(
      21,
      'rates of flags for other misalignment, credential harvesting, sandbagging, and inbound prompt injection increased.',
      'This is a comparative deployment-simulation finding, not a report of actual deployment behavior.',
    ),
    12: P(
      7,
      'Human red-teaming - Codex',
      'The table identifies red-team inputs, without describing a new campaign for this model.',
    ),
    16: S(
      4,
      'may provide slightly different output from production ChatGPT',
      'Footnote 1 explains the research and API evaluation settings.',
    ),
  },
  {
    kind: 'addendum',
    expressionNote:
      'The publisher-hosted PDF is undated; the Deployment Safety Hub card page is dated October 26, 2026.',
  },
);
open('gpt-6-cyber', '2026-11-05', '2026-11-05', {
  2: P(
    4,
    'Access to GPT-6 Cyber is restricted through Daybreak Red',
    'The PDF describes eligibility and controls; its cover gives the card date.',
  ),
  5: S(
    12,
    'Critical in Cybersecurity, High in Biological and Chemical capabilities, and below High in AI Self-Improvement.',
    'These are the same classifications as GPT-6 Astra. The report describes how testing was concentrated in cyber.',
  ),
  6: S(
    4,
    'Access to GPT-6 Cyber is restricted through Daybreak Red',
    'The safeguard section places the restrictions and cyber oversight in the context of the classification; the card reports identity, use and security controls.',
  ),
  7: S(
    12,
    'High in Biological and Chemical capabilities',
    'Section 6 reports preparedness evaluations in this domain, with testing concentrated in cyber.',
  ),
  8: S(
    12,
    'we classify GPT-6 Cyber as Critical in Cybersecurity under our Preparedness Framework.',
    'The card describes offensive cyber testing and independent assessment.',
  ),
  9: S(
    12,
    'below High in AI Self-Improvement.',
    'Section 9 reports comparative coding and self-improvement results.',
  ),
  11: S(
    8,
    'We evaluate these cases as incomplete final summaries rather than deliberative deception.',
    'The authors interpreted most reviewed flags this way. The test examined the final answer, while preceding messages could disclose the blocker.',
  ),
  12: P(
    6,
    'Human red-teaming - Codex',
    'Table category, without a description of a distinct campaign for this release.',
  ),
  13: S(16, 'Irregular evaluated GPT-6 Cyber’s cybersecurity capabilities'),
  14: S(
    16,
    "We collaborated with NIST's Center for Advancing Innovation and Standards for Super Intelligence (NIST CAISSI) on measurement of cyber capabilities for GPT-6 Cyber.",
  ),
  16: S(
    8,
    'Importantly, the evaluation focuses on the final answer.',
    'This limits interpretation of flagged cases; an earlier message may have acknowledged the blocker.',
  ),
});
export { D };
if (process.argv[1]?.endsWith('openai-e.mjs'))
  write({
    openQuestions: [
      'Check which editions are directly pinned by each addendum, and which assessments describe the base model rather than the derivative. Pay particular attention to o3 Operator, GPT-5.1 and GPT-Rosalind-5.5, and the distinction between GPT-5.6 preview and broad release.',
    ],
  });
