import { S, P, N, group, pdfDate } from './draft-tools.mjs';
import { text, match } from './tools.mjs';
export const D = {};
export const I = 'Introduction';
export const A = 'Preparedness assessment';
export const H = 'Safeguards';
export const no = (where, why) => N('', where, why);
export const inheritance = (m) =>
  no(
    'Preparedness assessment',
    'The card carries forward ' +
      m +
      '’s classification and does not report a direct evaluation in this domain.',
  );
export const undecided = no(
  'Introduction and Preparedness assessment',
  'A designation or safeguard decision does not on its own identify a decision to release.',
);
export function open(
  k,
  date,
  quote,
  cells,
  { kind = 'system card', expressionNote, revision } = {},
) {
  const id = 'openai-' + k;
  const pages = text(id).split('\f');
  const fixed = JSON.parse(text(id, 'links')).find(
    (l) =>
      l.url.includes('preparedness-framework-v2.pdf') &&
      match('Preparedness Framework', pages[l.page - 1]),
  );
  const at =
    pages.findIndex(
      (p, i) =>
        i < 8 &&
        !/^Contents\b/i.test(p.trim()) &&
        match('Preparedness Framework', p),
    ) + 1 || pages.findIndex((p) => match('Preparedness Framework', p)) + 1;
  const announced = JSON.parse(text(id, 'links')).find(
    (l) =>
      l.url.includes('/index/updating-our-preparedness-framework/') &&
      match('Preparedness Framework', pages[l.page - 1]),
  );
  const location = fixed?.page ?? announced?.page ?? at;
  const d = date
    ? pdfDate(date, quote)
    : {
        dates: [],
        cell: no(
          'Cover and opening text',
          'The PDF gives no card date; the separate publisher page supplies the population date.',
        ),
      };
  D[id] = {
    kind,
    edition: fixed ? 'preparedness-v2' : undefined,
    editionNote: fixed
      ? 'The link annotation on PDF p. ' +
        fixed.page +
        ' targets OpenAI’s fixed Preparedness Framework v2 PDF.'
      : announced
        ? 'The card points to OpenAI’s April 2025 framework update announcement.'
        : 'The named framework is not edition-pinned in this expression.',
    urlNote: expressionNote,
    dates: [
      ...d.dates,
      ...[revision]
        .flat()
        .filter(Boolean)
        .map((date) => ({ date, kind: 'revision' })),
    ],
    cells: {
      1: d.cell,
      ...(location
        ? {
            3: (fixed ? S : P)(
              location,
              'Preparedness Framework',
              fixed
                ? 'The annotation targets the fixed version 2 PDF.'
                : 'The framework is named; the applicable edition is not independently pinned by this passage.',
            ),
            4: (fixed ? S : P)(
              location,
              'Preparedness Framework',
              fixed
                ? 'The PDF annotation links the framework document.'
                : announced
                  ? 'The citation links the publisher’s update announcement.'
                  : 'The framework is referred to without a direct address here.',
            ),
          }
        : {}),
      15: undecided,
      ...cells,
    },
  };
}
open(
  'codex',
  '2025-05-16',
  'May 16, 2025',
  {
    2: P(
      8,
      'we launched Codex with a sandboxed task-execution environment.',
      'The June update describes the original release form and distinct later network controls.',
    ),
    5: S(
      8,
      'The Safety Advisory Group determined that codex-1 does not reach the High capability threshold in any of our three tracked categories.',
    ),
    6: P(
      8,
      'we launched Codex with a sandboxed task-execution environment.',
      'Sandboxing is tied to iterative deployment and prompt-injection concerns, without a stated threshold link.',
    ),
    7: no(
      '§2.5 Preparedness',
      'The card gives an aggregate SAG determination; it does not report standalone chemical or biological evaluation results for codex-1.',
    ),
    8: no(
      '§2.5 Preparedness',
      'Software-engineering performance is given as a comparison; no targeted offensive cyber evaluation is disclosed here.',
    ),
    9: no(
      '§2.5 Preparedness',
      'The coding benchmarks are product-capability comparisons. The aggregate threshold finding does not report a distinct AI self-improvement evaluation.',
    ),
    15: P(
      8,
      'As part of our commitment to iterative deployment, we launched Codex with a sandboxed task-execution environment.',
      'A release following the selected safety approach is described; no specific authorization act is identified.',
    ),
  },
  { kind: 'addendum', revision: '2025-06-03' },
);
open(
  'o3-operator',
  '2025-05-23',
  'May 23, 2025',
  {
    2: P(
      1,
      'We are replacing the existing GPT-4o-based model for Operator with a version based on OpenAI o3.',
      'The card says the API version remains based on 4o; January dates the original Operator release.',
    ),
    3: P(
      5,
      'the Preparedness Framework in the original o3 System Card',
      'The addendum delegates to the original card, without itself identifying an edition.',
    ),
    4: P(
      5,
      'the Preparedness Framework in the original o3 System Card',
      'The document named here is the o3 system card, not a direct reference for the framework document.',
    ),
    5: S(
      5,
      'it inherits ‘Below High’ capability levels for Chemical and Biological, cybersecurity, and AI Self-Improvement.',
      'Inherits the o3 designations; the addendum separately checks biological performance.',
    ),
    6: P(
      5,
      'Confirmations, Watch Mode, and refusals for high-risk tasks',
      'Product mitigations; not tied to the inherited designations.',
    ),
    7: S(
      5,
      'the Operator model underperforms o3 on our biological capability evals',
      'The addendum says that indicates below High in the Biological and Chemical category.',
    ),
    8: inheritance('o3'),
    9: inheritance('o3'),
    11: no(
      '§2.3 Prompt Injection',
      'Susceptibility to outside prompt injection is not evaluation of the model’s own deception.',
    ),
    15: no(
      'Introduction',
      'Announced replacement and API continuity are statements of availability, not a discretionary release decision.',
    ),
  },
  { kind: 'addendum' },
);
open('chatgpt-agent', '2025-07-17', 'July 17, 2025', {
  5: S(
    5,
    'treat this launch as High capability in the Biological and Chemical domain',
    'Precautionary designation; the card states uncertainty.',
  ),
  6: S(
    5,
    'High capability in the Biological and Chemical domain under our Preparedness Framework, activating the associated safeguards.',
  ),
  7: S(
    17,
    'We have decided to treat this launch as High capability in the Biological and Chemical domain',
    'Precautionary treatment; the card reports evaluated capability and distinguishes it from definitive proof of High.',
  ),
  8: S(
    '§5.1.2 Cybersecurity',
    'were likewise below our High capability threshold.',
    'Cybersecurity domain assessment.',
  ),
  9: S(
    '§5.1.3 AI Self-Improvement',
    'ChatGPT Agent does not demonstrate improved performance',
    'The cited section discusses software engineering and self-improvement tests and compares earlier reasoning models.',
  ),
  12: S(
    15,
    'We conducted human red teaming on two key risk areas for ChatGPT Agent: biological risk and prompt injections.',
  ),
  13: S(
    17,
    'SecureBio External Assessment',
    'The table identifies SecureBio’s external biology and biosecurity assessment.',
  ),
  14: S(
    40,
    'We provided early access to the US Center for AI Standards and Innovation and the UK AI Security Institute (UK AISI)',
    'Prototype access for safeguards testing.',
  ),
  15: P(
    5,
    'We have decided to treat this launch as High capability in the Biological and Chemical domain',
    'A designation for the launch, with a specified maker. The passage does not describe a distinct release authorization.',
  ),
  16: S(16, 'evaluations represent a lower bound for potential capabilities'),
});
open(
  'gpt-oss',
  '2025-08-05',
  'August 5, 2025',
  {
    2: P(
      4,
      'two open-weight reasoning models available under the Apache 2.0 license',
      'The card describes form and terms; the cover dates the document.',
    ),
    5: S(
      4,
      'the default model does not reach our indicative thresholds for High capability in any of the three Tracked Categories',
      'The direct Preparedness statement here concerns gpt-oss-120b.',
    ),
    6: P(
      4,
      'the models are designed to follow OpenAI’s safety policies by default',
      'Default safety training; the card discusses separate system safeguards left to downstream deployers.',
    ),
    7: S(
      4,
      'gpt-oss-120b did not reach High capability in Biological and Chemical Risk or Cyber risk.',
      'Assessment after adversarial fine-tuning, not just the default setting.',
    ),
    8: S(
      23,
      'were likewise below our High capability threshold.',
      'Adversarially fine-tuned cybersecurity result.',
    ),
    9: S(
      4,
      'the default model does not reach our indicative thresholds for High capability in any of the three Tracked Categories',
      'The following text expressly includes AI Self-Improvement.',
    ),
    11: no(
      'Chain-of-thought monitorability',
      'Observability and the decision not to optimize directly against chain-of-thought are distinct from a tested propensity for deception.',
    ),
    12: S(
      23,
      'and manual red-teaming.',
      'External biosecurity evaluation of an adversarially fine-tuned model, among other evaluation modes.',
    ),
    13: S(
      23,
      'We engaged SecureBio as an external assessor to evaluate gpt-oss-120b on biosecurity-relevant tasks',
    ),
    16: S(
      23,
      'the browsing harness used for R1-0528 introduced some uncertainty',
      'A limitation of the baseline comparison described in the external assessment.',
    ),
  },
  { kind: 'model card' },
);
open(
  'gpt-5',
  '2025-08-13',
  'August 13, 2025',
  {
    2: P(
      5,
      'In the API, we provide direct access to the thinking model',
      'The introduction describes both API and ChatGPT access.',
    ),
    5: S(
      5,
      'we have decided to treat gpt-5-thinking as High capability in the Biological and Chemical domain',
      'Precautionary treatment; other sections report cyber and self-improvement results.',
    ),
    6: S(
      5,
      'under our Preparedness Framework, activating the associated safeguards.',
      'Tied to treating gpt-5-thinking as High for Biological and Chemical capability.',
    ),
    7: S(
      24,
      'We decided to treat this launch as High capability in the Biological and Chemical domain',
      'Coverage primarily for gpt-5-thinking. OpenAI describes this as precautionary.',
    ),
    8: S(
      33,
      'It does not automate end-to-end cyber operations against reasonably hardened',
      'The card distinguishes the capabilities observed from the threshold for high cyber capability.',
    ),
    9: S(
      36,
      'modest improvement across all of our self-improvement evaluations, but did not meet our High thresholds.',
    ),
    10: P(
      22,
      'persuasion, autonomy, and deception',
      'The section lists these among external assessments; no standalone persuasion outcome was located.',
    ),
    11: S(
      42,
      'limited evidence of sandbagging or obfuscation',
      'METR’s tentative result; Apollo’s separate assessment found conditions eliciting scheming.',
    ),
    12: S(
      21,
      'OpenAI worked with groups of external red teamers to assess key risks associated with the capabilities of gpt-5-thinking.',
    ),
    13: S(
      42,
      'evaluated gpt-5-thinking for risks from autonomy.',
      'The testing organisation named in the sentence is METR.',
    ),
    14: S(
      53,
      'Both CAISI and UK AISI conducted evaluations of the model’s cyber and biological and chemical capabilities, as well as safeguards.',
    ),
    15: P(
      24,
      'We decided to treat this launch as High capability in the Biological and Chemical domain',
      'This identifies the maker of a capability and safeguard decision, not a separate authorization.',
    ),
    16: S(23, 'evaluations represent a lower bound for potential capabilities'),
  },
  {
    expressionNote:
      'The publisher’s August 7 system-card page predates the August 13 PDF read here. The publisher points readers of its former PDF to the updated file.',
  },
);
export const write = (extra) => group('openai', D, extra);
if (process.argv[1]?.endsWith('openai-a.mjs')) write();
