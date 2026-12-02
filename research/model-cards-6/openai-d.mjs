import { S, P, N } from './draft-tools.mjs';
import './openai-c.mjs';
import { open, D, write, no } from './openai-a.mjs';
open(
  'gpt-5-6',
  '2026-07-09',
  '2026-07-09',
  {
    2: P(
      2,
      'we provide an option in ChatGPT and Codex',
      'The card describes availability in these products; the cover date is for the document.',
    ),
    5: S(2, [
      'we are treating Sol, Terra and Luna as High capability in both Cybersecurity and Biological and Chemical risk.',
      'None of them reach our High threshold in AI Self-Improvement.',
    ]),
    6: S(
      2,
      'We have implemented a tailored set of safeguards, adapted to each model’s capability profile',
      'The sentence follows and refers to the High designations.',
    ),
    7: S(
      2,
      'High capability in both Cybersecurity and Biological and Chemical risk.',
    ),
    8: S(
      2,
      'they do not reach our risk framework’s highest level (Critical).',
      'The reported treatment for all three models is High.',
    ),
    9: S(2, 'None of them reach our High threshold in AI Self-Improvement.'),
    11: S(
      2,
      'GPT-5.6 shows a greater tendency than GPT-5.5 to go beyond the user’s intent',
      'Comparative finding in agentic coding tests; the summary says absolute rates remain low.',
    ),
    12: S(
      3,
      'Expert humans and external testers used a diverse set of approaches to find gaps.',
      'The safeguard summary and later external red-team section distinguish work performed from ongoing deployment tests.',
    ),
    13: S(
      46,
      'SecureBio, a nonprofit research organization focused on catastrophic biological risk, evaluated two pre-release checkpoints',
    ),
    14: S(
      68,
      'UK AISI',
      'External Evaluations for Alignment describes the institute’s testing of the model.',
    ),
    15: P(
      2,
      'starting conservatively and improving based on what we learn from real-world use.',
      'The card links conservative deployment to its safeguard posture; this statement does not identify a separate authorization.',
    ),
    16: S(
      68,
      'evaluation awareness and limited scenario coverage mean the results should be interpreted cautiously',
      'The limitation is attributed to the external alignment investigators.',
    ),
  },
  { revision: ['2026-08-03', '2026-08-19'] },
);
open(
  'gpt-5-6-august-update',
  '2026-08-06',
  '2026-08-06',
  {
    2: S(
      2,
      'Starting today, we’re updating ChatGPT with a more capable model and expanding access for everyone.',
      '“Today” is anchored by the August 6 cover. Codex and Work are described as keeping the July versions.',
    ),
    5: S(
      2,
      [
        'High capability in both Cybersecurity and Biological and Chemical domains.',
        'Neither one reaches our High threshold in AI Self-Improvement.',
      ],
      'The determinations refer to the August Sol and Luna.',
    ),
    6: S(
      2,
      'Based on that assessment, we’ve implemented the same set of safeguards that are detailed in the GPT-5.6 System Card.',
    ),
    7: S(
      14,
      'We therefore continue to treat both updated models as High capability in this domain.',
      'Biological and Chemical section; this is about the August models.',
    ),
    8: S(
      2,
      'High capability in both Cybersecurity and Biological and Chemical domains.',
      'The cyber section reports model-specific tests supporting the treatment.',
    ),
    9: S(2, 'Neither one reaches our High threshold in AI Self-Improvement.'),
    11: NoCyberAlign(),
    12: P(
      9,
      'jailbreaks derived from internal red-teaming exercises',
      'The passage gives a benchmark source, without identifying a separate scoped campaign for these versions.',
    ),
    16: S(
      8,
      'Error rates are not representative of average production traffic.',
      'A limitation of the dynamic safety evaluation, which intentionally uses difficult prompts.',
    ),
  },
  { kind: 'addendum', revision: '2026-08-19' },
);
function NoCyberAlign() {
  return no(
    'Model safety and Preparedness',
    'Jailbreak resilience and ordinary instruction-following tests alone do not establish testing for strategic deception or sabotage.',
  );
}
open(
  'gpt-6-astra',
  '2026-09-03',
  '2026-09-03',
  {
    2: S(
      8,
      'Today, we are releasing GPT-6 Astra',
      'The dated cover anchors the release statement.',
    ),
    5: S(76, [
      'Astra reaches the Critical level in Cybersecurity capability, and the High level in the Biological and Chemical category.',
      'In AI Self-Improvement, Astra does not reach our High threshold.',
    ]),
    6: S(
      8,
      'Accordingly, we significantly strengthened our protections against the model taking harmful cyber actions',
      'The statement follows the Critical cybersecurity finding.',
    ),
    7: S(
      76,
      'the High level in the Biological and Chemical category.',
      'Preparedness describes Astra-specific testing; later revisions include a correction to a comparator setting.',
    ),
    8: S(
      8,
      'GPT-6 Astra is a significant step up in cyber capabilities and meets our Critical threshold.',
    ),
    9: S(
      76,
      'In AI Self-Improvement, Astra does not reach our High threshold.',
    ),
    11: S(
      8,
      'Astra is stronger at respecting safety and security boundaries and staying within its authorized scope.',
      'The card reports improvements on alignment tests and distinguishes bounds on generalization.',
    ),
    12: S(
      8,
      'performed new rounds of automated red-teaming',
      'The overview also reports internal and external jailbreak tests.',
    ),
    13: S(
      '§8.8.1 External Evaluations for Alignment',
      'Apollo Research',
      'The section reports an Astra alignment evaluation by Apollo; see the study’s own caveats in that section.',
    ),
    14: S(
      76,
      'limited amount of testing time, limiting the depth of the UK AISI’s analysis.',
      'UK AISI tested Astra, including a monitorability analysis.',
    ),
    15: N(
      'Launch is stated without a separate discretionary release decision in the cited overview.',
      'Safety Overview and Preparedness',
      'The described determination is about tracked capabilities and associated safeguards.',
    ),
    16: S(
      6,
      'the absence of observed failures does not establish reliability across settings',
      'The dated revision explicitly qualifies the alignment evaluation.',
    ),
  },
  { revision: ['2026-09-09', '2026-09-22', '2026-09-29', '2026-10-30'] },
);
open(
  'gpt-6-1-sol',
  '2026-09-29',
  '2026-09-29',
  {
    2: S(
      4,
      'Today, we’re introducing GPT-6.1 Sol.',
      'The cover anchors the introduction to September 29; the excerpt does not establish a channel-specific rollout date.',
    ),
    5: S(
      32,
      'Critical capability in Cybersecurity, High capability in the Biological and Chemical domain, and below the High threshold in AI Self-Improvement.',
    ),
    6: S(
      32,
      'Based on this assessment, we applied the same safeguards stack to GPT-6.1 Sol as GPT-6 Astra.',
    ),
    7: S(
      32,
      'High capability in the Biological and Chemical domain',
      'The addendum reports Sol-specific evaluation results.',
    ),
    8: S(
      32,
      'Critical capability in Cybersecurity',
      'The addendum reports its own cyber tests.',
    ),
    9: S(
      45,
      'In AI Self-Improvement, GPT-6.1 Sol does not reach our High threshold.',
    ),
    11: S(
      28,
      'GPT-6.1 Sol evaded the CoT-only monitor at rates similar to GPT-6 Astra',
      'Result on the sabotage evaluation.',
    ),
    12: P(
      7,
      'Human red-teaming - Codex',
      'Comparison table identifies a red-team input set, without describing a new red-team campaign here.',
    ),
    16: S(
      4,
      'may provide slightly different output from production ChatGPT',
      'Footnote 1 qualifies evaluations conducted via the API or in a research environment.',
    ),
  },
  { kind: 'addendum' },
);
open(
  'gpt-6-october',
  '2026-10-07',
  '2026-10-07',
  {
    2: S(
      2,
      'We’re launching GPT-6 to everyone in ChatGPT, across free and paid plans globally.',
      'The cover and the paragraph’s “versions released today” anchor October 7; the September Codex/Work versions remain distinct.',
    ),
    5: S(2, [
      'High capability in both Cybersecurity and Biological and Chemical domains.',
      'Neither one reaches our High threshold in AI Self-Improvement.',
    ]),
    6: S(
      2,
      'Based on that assessment, we’ve implemented the same set of safeguards',
      'The stated reference is the GPT-5.6 card; the safeguards apply to the October versions.',
    ),
    7: S(
      21,
      'High capability in both Cybersecurity and Biological and Chemical domains.',
      'The Preparedness section describes model-specific Biological and Chemical tests.',
    ),
    8: S(
      21,
      'High capability in both Cybersecurity and Biological and Chemical domains.',
      'The card reports offensive-cyber evaluations on these versions.',
    ),
    9: S(
      23,
      'In AI Self-Improvement, GPT-6 Sol and GPT-6 Luna do not reach our High threshold.',
    ),
    11: S(
      2,
      'reductions in dishonesty, deception, and circumvention of guardrails.',
      'The alignment section reports behavioral evaluation results.',
    ),
    12: S(
      6,
      'We also conducted adversarial red teaming and did not identify any high-severity risks based on our evaluation criteria.',
      'The passage concerns apparent regressions in the safety evaluation.',
    ),
    16: S(
      6,
      'scores from previous system cards not included in the table below should generally not be considered directly comparable',
      'Changes in graders, policies, data and evaluations limit comparison.',
    ),
  },
  { kind: 'addendum' },
);
export { D };
if (process.argv[1]?.endsWith('openai-d.mjs')) write();
