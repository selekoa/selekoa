import { S, P, N, group, pdfDate } from './draft-tools.mjs';
const D = {};
const no = (where, why) => N('', where, why);
export function anth(k, date, label, cells, options = {}) {
  const d = pdfDate(date, label);
  const { edition, editionNote = '', revisions = [] } = options;
  D['anthropic-claude-' + k] = {
    edition,
    editionNote,
    kind: 'system card',
    dates: [
      ...d.dates,
      ...revisions.map((date) => ({ date, kind: 'revision (changelog)' })),
    ],
    cells: { 1: d.cell, ...cells },
  };
}
const E = 'Executive Summary';
anth(
  'sonnet-4-6',
  '2026-02-17',
  'February 17, 2026',
  {
    2: N(
      'No date for model availability was located.',
      '§1.1.4 Usage policy and model providers',
      'Naming a provider is not a statement of release form.',
    ),
    3: P(
      'Abstract',
      'under our Responsible Scaling Policy.',
      'The card names the RSP; the linked update notice does not by itself identify the assessment edition.',
    ),
    4: P(
      '§1.2.1 Release decision process, PDF p. 10',
      'Scaling Policy',
      'The name appears in the assessment; the linked item is the publisher’s update announcement.',
    ),
    5: S(
      12,
      'Claude Sonnet 4.6 does not cross either the AI R&D-4 or the CBRN-4 capability threshold.',
    ),
    6: S(
      12,
      'we proactively implemented AI R&D-4',
      'The preceding clause links these measures to uncertainty about whether the threshold was reached; §1.2.3 identifies ASL-3.',
    ),
    7: S(
      13,
      'Claude Sonnet 4.6 performed below previously released models in all CBRN evaluations',
    ),
    8: S(
      13,
      'saturating our current cyber evaluations',
      'The report explicitly says the RSP does not set a cyber capability threshold.',
    ),
    9: S(
      12,
      'does not cross either the AI R&D-4 or the CBRN-4 capability threshold.',
      'Several early rule-out proxies were crossed; this is the assessment of the actual threshold.',
    ),
    11: S(
      3,
      'it shows low overall levels of misaligned behavior.',
      'The card describes a range of alignment tests and an analysis of sabotage.',
    ),
    12: S(
      '§5 Agentic safety',
      'Agent Red Teaming (ART) benchmark',
      'The card names the external agentic red-team benchmark used by Gray Swan.',
    ),
    13: S(
      98,
      'Gray Swan, an external research partner',
      'The named partner immediately preceding this wording is Gray Swan.',
    ),
    14: no(
      '§6.5 Third party assessments',
      'The card explicitly says the team did not run the pre-deployment government evaluations for this release.',
    ),
    15: P(
      3,
      'we have deployed Claude Sonnet 4.6 under the AI Safety Level 3 (ASL-3) Standard.',
      'Deployment is tied to the evaluations; no distinct release authorization is described in this passage.',
    ),
    16: S(
      108,
      'the questions may serve as weak proxies of novel bioweapons development',
    ),
  },
  { revisions: ['2026-03-06'] },
);
anth(
  'mythos-preview',
  '2026-04-07',
  'April 7, 2026',
  {
    2: P(
      14,
      'release the model to a small number of partners',
      'Restricted cyber-defense access. This describes the release form.',
    ),
    3: S(
      16,
      'Under RSP v3.0 (and v3.1)',
      'The card identifies the April update as v3.1, and §2.3.6 applies it to automated R&D.',
    ),
    4: P(
      16,
      'RSP v3.0 (and v3.1)',
      'The annotation leads to a v3 announcement; the April edition is named without a fixed document link in the cited passage.',
    ),
    5: S(
      14,
      'Claude Mythos Preview does not cross the RSP automated AI R&D threshold',
      'The card separately assesses chemical, biological and alignment risks.',
    ),
    6: P(
      14,
      'our risk mitigations are sufficient to make catastrophic risk from non-novel chemical/biological weapons production very low',
      'The passage describes a risk assessment but does not identify the applied safeguard by name.',
    ),
    7: S(
      14,
      'catastrophic risk from novel chemical/biological weapons would remain low (with substantial uncertainty)',
      'RSP decision discussion and results in §2.2. The conclusion is uncertain.',
    ),
    8: S(
      14,
      'demonstrated a striking leap in cyber capabilities relative to prior models',
      'The card reports offensive cyber evaluations; the release decision is limited to selected partners.',
    ),
    9: S(
      19,
      'Autonomy threat model 2 is not applicable to Claude Mythos Preview.',
      'The card dates the determination to this risk assessment.',
    ),
    10: P(
      13,
      'including Cyber, Loss of Control, CBRN, and Harmful Manipulation',
      'The introduction describes external testing scope without a persuasion finding.',
    ),
    11: S(
      15,
      'rare instances of our models taking clearly disallowed actions (and in even rarer cases, seeming to deliberately obfuscate them)',
      'The report’s alignment results include the observed conduct and weaknesses of oversight.',
    ),
    12: S(
      '§2.2 Chemical and biological risks',
      'expert red teaming',
      'The section reports expert testing in the chemical and biological domain.',
    ),
    13: S(
      232,
      'Gray Swan, an external research partner',
      'Agentic prompt-injection evaluation.',
    ),
    14: P(
      13,
      'We provided the model to various external groups, including government organizations',
      'This sentence does not name the bodies receiving access.',
    ),
    15: S(
      14,
      'we decided to release the model to a small number of partners to prioritize its use for cyber defense.',
    ),
    16: S(
      15,
      'oversights late in our evaluation process that had put us at risk of underestimating model capabilities',
    ),
  },
  {
    edition: 'rsp-v3-1',
    editionNote:
      'The policy section identifies v3.0 and the v3.1 update; v3.1 is applied to the automated R&D threshold.',
    revisions: ['2026-04-08', '2026-04-14'],
  },
);
anth(
  'opus-4-7',
  '2026-04-16',
  'April 16, 2026',
  {
    2: P(
      2,
      'our most capable general-access model to date',
      'General access, without a dated availability statement here.',
    ),
    3: S(
      27,
      'RSP v3.1',
      '§2.3 operationalizes the threshold using v3.1; the summary names the policy.',
    ),
    4: S(
      'Release decision process, PDF p. 11',
      'Responsible Scaling Policy',
      'The name links the developer’s policy page; the version comes from the printed text.',
    ),
    5: S(
      2,
      'Opus 4.7 does not cross the threshold for automated AI R&D',
      'The executive summary also reports its chemical/biological and alignment risk conclusions.',
    ),
    6: S(
      2,
      'our existing mitigations are sufficient',
      'The summary retains existing mitigation for chemical and biological risk and reports new cybersecurity safeguards.',
    ),
    7: S(
      2,
      'chemical and biological risks are not significantly changed from Opus 4.6',
    ),
    8: S(
      2,
      'Opus 4.7 was unable to complete their full cyber range',
      'The cited UK AISI assessment reported potentially harmful lower-level capabilities.',
    ),
    9: S(2, 'Opus 4.7 does not cross the threshold for automated AI R&D'),
    11: S(
      2,
      'It adheres well to its constitution and shows low rates of reward hacking.',
    ),
    12: S(
      19,
      'We conducted an expert red-teaming evaluation with nine experts',
      'Biological capability and domain expertise.',
    ),
    13: S(
      23,
      'We partnered with Dyno Therapeutics',
      'The same sentence explains the joint evaluation of model performance; Gray Swan also reports agentic safety evaluation.',
    ),
    14: S(
      52,
      'We shared a pre-release snapshot of Claude Opus 4.7 with the UK AI Security Institute (UK AISI) for open-ended testing',
    ),
    15: no(
      E,
      'The card states the selected cybersecurity safeguards and general access; this does not explicitly describe a decision to release.',
    ),
    16: S(
      77,
      'current models have saturated it.',
      'The section identifies an evaluation experiment based on traffic patterns.',
    ),
  },
  {
    edition: 'rsp-v3-1',
    editionNote:
      'The policy name is linked; v3.1 is printed in the automated R&D section.',
  },
);
anth(
  'opus-4-8',
  '2026-05-28',
  'May 28, 2026',
  {
    3: S(
      14,
      'version 3.3 introduces a change in the description of the threshold',
      'Policy transition from v3.1 to v3.3 explicitly described and applied.',
    ),
    4: P(
      14,
      'RSP v3.3 threshold',
      'The card discusses the document and quotes its revised CB-2 criterion; the cited wording is not a direct link.',
    ),
    5: S(
      15,
      'Autonomy threat model 2 is not applicable to Claude Opus 4.8.',
      'The card separately sets out its CB and alignment assessments.',
    ),
    6: S(
      16,
      'these risk mitigations are equal to or stronger than our historical ASL-3 protections',
      'The CB section links the mitigation assessment to protection against the non-novel weapons threat model.',
    ),
    7: S(
      16,
      'we limited our evaluations to automated assessments.',
      'The report explains that it did not find the comparative evidence sufficient to cross CB-2; it did not run the expert studies for this model.',
    ),
    8: S(
      3,
      'Opus 4.8 is somewhat more capable on most of our cyber evaluations than its predecessor',
      'The summary adds that results with safeguards are comparable to Opus 4.7.',
    ),
    9: S(15, 'Autonomy threat model 2 is not applicable to Claude Opus 4.8.'),
    11: S(
      3,
      'Reckless and destructive actions and over-refusals are both substantially reduced',
      'Comparison with Opus 4.7 in the alignment tests.',
    ),
    12: S(
      78,
      'to host a one-week live bug bounty in which expert red teamers competed',
      'External prompt-injection testing; the card does not report a dedicated chemical red-team run.',
    ),
    13: S(76, 'Gray Swan, an external research partner'),
    14: S(
      108,
      'we shared a pre-release snapshot of Claude Opus 4.8 with UK AISI for open-ended testing',
    ),
    15: no(
      E,
      'Safety findings and release discussion alone do not identify an explicit decision.',
    ),
    16: S(
      16,
      'we limited our evaluations to automated assessments.',
      'CB-2 assessment scope; no expert red-teaming, uplift trials or comparable human assessments for this model.',
    ),
  },
  {
    edition: 'rsp-v3-3',
    editionNote:
      'Printed policy history and comparison explicitly identify v3.3.',
    revisions: ['2026-06-17'],
  },
);
anth(
  'fable-5-and-claude-mythos-5',
  '2026-06-09',
  'June 9, 2026',
  {
    2: P(
      11,
      'Mythos 5, is currently available only in Project Glasswing',
      'Fable 5 is the general-use version with additional safeguards.',
    ),
    3: S(
      18,
      'version 3.3 of our RSP and in our FCF.',
      'The card names the RSP in the summary and applies its v3.3 threshold.',
    ),
    4: S(
      'Executive Summary, PDF p. 2',
      'Responsible Scaling Policy',
      'The card links Anthropic’s policy page; the edition is printed elsewhere in the card.',
    ),
    5: S(
      2,
      'we treat the model as having “CB-1” capabilities',
      'Anthropic judges CB-2 not crossed, with greater uncertainty than for preceding models.',
    ),
    6: S(
      2,
      'additional safeguards that block its ability to perform tasks in high-risk domains such as biology and cybersecurity',
      'Safeguards distinguish the Fable public release and the Mythos trusted-access variant.',
    ),
    7: S(
      2,
      'it does not cross the threshold for “CB-2” capabilities',
      'Unmitigated Mythos risk was higher for some actors than for preceding models.',
    ),
    8: S(
      2,
      'it scores far ahead of Claude Opus 4.8, though only modestly above Claude Mythos Preview.',
      'This result concerns Mythos 5 offensive cyber tests and is separate from safeguarded Fable 5.',
    ),
    9: S(
      2,
      'the model remains well below the capability level of our human engineers',
      'Automated AI R&D result; METR’s work was described as consistent.',
    ),
    11: S(
      3,
      'It does sometimes still engage in reckless or destructive actions in service of a user’s goals',
      'The summary refers to behavior tests, not only content policy.',
    ),
    12: S(
      2,
      'internal and external red-teaming of the model’s cyber safeguards',
    ),
    13: S(
      2,
      'External testing from AI safety researchers at METR was consistent with this conclusion.',
      'AI R&D testing.',
    ),
    14: S(
      64,
      'We shared Claude Mythos 5 with the UK AI Security Institute (UK AISI) for open-ended testing',
    ),
    15: S(
      2,
      'Because of the powerful capabilities of this model, we are releasing it in these two forms',
      'The company explains why it distinguishes public and trusted access.',
    ),
    16: S(
      2,
      'this is a much less clear judgement than for previous models',
      'Uncertainty in the assessment of whether the CB-2 threshold was crossed.',
    ),
  },
  {
    edition: 'rsp-v3-3',
    editionNote:
      'The substantive threshold discussion expressly identifies v3.3.',
  },
);
export { D };
if (process.argv[1]?.endsWith('anthropic-a.mjs')) group('anthropic', D);
