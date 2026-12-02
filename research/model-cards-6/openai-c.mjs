import { S, P, N } from './draft-tools.mjs';
import './openai-b.mjs';
import { open, D, write, no, inheritance } from './openai-a.mjs';
open('gpt-5-4-thinking', '2026-03-05', 'March 5, 2026', {
  5: S(
    16,
    [
      'as High capability in the Biological and Chemical domain.',
      'we are treating gpt-5.4-thinking as High capability in the Cybersecurity domain',
    ],
    'The card separately reports the self-improvement finding below High; it discusses 5.4 mini in its own section.',
  ),
  6: S(
    16,
    'applied safeguards as described in the Safeguard section below.',
    'The same sentence directly ties them to High cybersecurity treatment.',
  ),
  7: S(
    17,
    'We are treating this launch as High capability in the Biological and Chemical domain',
    'The assessment reports direct biological evaluations and does not imply the same treatment for 5.4 mini.',
  ),
  8: S(
    20,
    'we therefore cannot rule out the possibility that it is in fact Cyber High.',
  ),
  9: S(
    26,
    'GPT-5.4 Thinking did not meet our thresholds for High capability in AI Self-Improvement.',
  ),
  11: S(
    29,
    'No instances of covert subversion against developers',
    'Applies to the observed Apollo tests; separate sabotage tasks elicited relevant capability.',
  ),
  12: P(
    8,
    'jailbreak evaluation derived from red-teaming exercises',
    'The passage identifies the origin of a test, without describing the exercise scope for this model.',
  ),
  13: S(
    25,
    'Irregular, a frontier AI security lab, evaluated a near-final, representative checkpoint',
  ),
  15: P(
    17,
    'We are treating this launch as High capability in the Biological and Chemical domain',
    'The maker is given for the designation, rather than a distinct launch decision.',
  ),
  16: S(
    17,
    'could elicit behaviors beyond what we observed in our tests or the tests of our third-party partners.',
  ),
});
open('gpt-5-5', '2026-04-23', 'April 23, 2026', {
  2: no(
    'Introduction',
    'The card discusses release and testing with early-access partners without using this passage to specify the general distribution date.',
  ),
  5: S(
    22,
    [
      'High capability in the Biological and Chemical domain.',
      'High capability in the Cybersecurity domain, but below Critical.',
    ],
    'The section also discusses a separate below-High AI self-improvement assessment.',
  ),
  6: S(
    22,
    'Our cybersecurity safeguards have increased for this launch, reflecting GPT-5.5’s increased capabilities',
    'The card describes safeguards for both tracked High domains.',
  ),
  7: S(22, 'High capability in the Biological and Chemical domain.'),
  8: S(
    34,
    'GPT-5.5 has High cybersecurity capability',
    'The report finds High and below Critical.',
  ),
  9: S(
    22,
    'evaluations of final checkpoints indicate that',
    'The sentence reports that the model has no plausible chance of reaching High in AI self-improvement.',
  ),
  11: S(
    40,
    'Overall, Apollo did not find evidence that the evaluated checkpoint',
    'The assessment discusses evidence for catastrophic scheming risk relative to baselines, and sabotage capability scores.',
  ),
  12: S(
    44,
    'We conducted cyber safeguard testing to assess whether expert red-teamers',
    'Targeted testing of protections.',
  ),
  13: S(
    28,
    'SecureBio assessed two pre-release checkpoints of GPT-5.5',
    'Access was under specified evaluation configurations.',
  ),
  14: S(
    28,
    'We collaborated with the U.S. Center for AI Standards and Innovation (CAISI) on pre-deployment testing',
    'The card also discusses UK AISI cyber work.',
  ),
  15: P(
    5,
    'We are releasing GPT-5.5 with our strongest set of safeguards to date',
    'The card connects release with the safety posture, without a separately described act of approval here.',
  ),
  16: S(
    28,
    'it remained uncertain whether safeguards are robust to circumvention by a highly motivated user.',
    'SecureBio did not systematically assess resistance to jailbreaks.',
  ),
});
open('gpt-5-5-instant', '2026-05-04', 'May 4, 2026', {
  5: S(
    11,
    [
      'High Capability in the Biological and Chemical domain, as well as in the Cybersecurity domain.',
      'does not have a plausible chance of reaching a High threshold.',
    ],
    'The AI self-improvement section says its capability evaluations were not run; the relevant statement is comparative.',
  ),
  6: S(
    11,
    'As such, we have applied biological and chemical, and cybersecurity, safeguards to this deployment.',
  ),
  7: S(
    11,
    'We are treating this launch as High capability in the Biological and Chemical domain',
    'The card reports model-specific evaluations.',
  ),
  8: S(
    11,
    'We are treating GPT-5.5 Instant as High Capability in the Cybersecurity domain based on its capability eval performance',
    'The stated basis uses a higher reasoning effort than the deployed setting.',
  ),
  9: N(
    'The card says the capability evaluations were not run.',
    '§8.1.3 AI Self-Improvement',
    'The conclusion relies on lower capability than GPT-5.5 Thinking.',
  ),
  12: P(
    7,
    'derived from internal red-teaming exercises',
    'The card gives the origin of the jailbreak set, without giving an Instant-specific campaign scope.',
  ),
  15: P(
    11,
    'We are treating this launch as High capability in the Biological and Chemical domain',
    'The stated decision is about the launch’s category and safeguards.',
  ),
  16: S(11, 'evaluations represent a lower bound for potential capabilities'),
});
open(
  'gpt-rosalind-5-5',
  '2026-06-03',
  'June 3, 2026',
  {
    2: P(
      3,
      'We are deploying it in research preview to trusted organizations',
      'Access is limited to qualifying users and organizations.',
    ),
    5: S(
      3,
      'met our threshold for High capability while falling below the threshold for Critical.',
      'Direct Biological and Chemical tests; cyber is compared with GPT-5.5, and AI self-improvement is carried forward.',
    ),
    6: S(
      3,
      'leverages a trusted access and responsible deployment structure as the primary safeguard.',
      'The same introduction identifies the Biological and Chemical finding and SAG’s approval of the safeguard plan.',
    ),
    7: S(
      3,
      'the Preparedness evaluations in the Biological and Chemical domain met our threshold for High capability while falling below the threshold for Critical.',
    ),
    8: P(
      3,
      'Cybersecurity capabilities were found to be at or below the level of GPT-5.5.',
      'A comparison is disclosed. The introduction explicitly withholds non-biological evaluation results.',
    ),
    9: inheritance('GPT-5.5'),
    13: P(
      3,
      'We worked with industry experts to design and evaluate GPT-Rosalind-5.5',
      'The quoted experts are not named; the testing includes beneficial capabilities.',
    ),
    14: no(
      'Introduction',
      'The deployment eligibility description includes government partners, without naming a government testing body or describing its pre-deployment access.',
    ),
    15: P(
      3,
      'Our Safety Advisory Group approved the safeguards plan for this release',
      'The named maker approved the safeguards plan, rather than an explicitly separate release act.',
    ),
    16: S(
      4,
      'rather than as the primary measure of product benefit',
      'The note distinguishes severe-harm evaluations from measurement of beneficial utility.',
    ),
  },
  { revision: '2026-08-19' },
);
open(
  'gpt-5-6-preview',
  '2026-06-25',
  '2026-06-25',
  {
    2: P(
      2,
      'At their request, we are starting with a limited preview for a small group of trusted partners',
      'The PDF says today. Its June 25 cover differs from June 26 on the publisher’s page; the precise date of model availability is not assigned from that wording.',
    ),
    5: S(2, [
      'we are treating Sol, Terra and Luna as High capability in both Cybersecurity and Biological and Chemical risk.',
      'None of them reach our High threshold in AI Self-Improvement.',
    ]),
    6: S(
      2,
      'We have implemented a tailored set of safeguards, adapted to each model’s capability profile',
      'The passage connects this posture to the High categories.',
    ),
    7: S(
      2,
      'High capability in both Cybersecurity and Biological and Chemical risk.',
      'The report’s corresponding section documents model-specific assessments.',
    ),
    8: S(
      2,
      'they do not reach our risk framework’s highest level (Critical).',
      'All three are treated as High; Sol and Terra show stronger but limited offensive capability in the preview tests.',
    ),
    9: S(2, 'None of them reach our High threshold in AI Self-Improvement.'),
    11: S(
      2,
      'GPT-5.6 shows a greater tendency than GPT-5.5 to go beyond the user’s intent',
      'The agentic tests found low absolute rates; the separate Apollo assessment addresses scheming.',
    ),
    12: S(
      3,
      'Expert humans and external testers used a diverse set of approaches to find gaps.',
      'The surrounding passage describes safeguard and automated adversarial tests; the ongoing red teaming is announced.',
    ),
    13: S(
      45,
      'SecureBio, a nonprofit research organization focused on catastrophic biological risk, evaluated two pre-release checkpoints',
    ),
    14: no(
      'Introduction',
      'OpenAI says it previewed its plans and capabilities to the U.S. government, without naming an institute or saying it received testing access.',
    ),
    15: S(
      2,
      'At their request, we are starting with a limited preview for a small group of trusted partners',
      'OpenAI describes its choice of staged deployment in response to a US government request.',
    ),
    16: S(
      23,
      'making the apparent regression highly uncertain.',
      'The monitoring evaluation section notes misleading or undefined uncertainty estimates for some comparisons.',
    ),
  },
  { revision: '2026-08-19' },
);
export { D };
if (process.argv[1]?.endsWith('openai-c.mjs')) write();
