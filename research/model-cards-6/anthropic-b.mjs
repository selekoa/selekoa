import { S, P, N, group } from './draft-tools.mjs';
import { anth, D } from './anthropic-a.mjs';
const E = 'Executive summary';
const F = 'Responsible Scaling Policy assessment';
const q15 = N(
  'No separate release decision was located in the passages describing governance and safeguards.',
  'Executive summary and policy assessment',
  'A decision about the safeguard configuration alone is not a decision to release.',
);
const simulated = (where, quote, note = '') =>
  P(
    where,
    quote,
    'The benchmark evaluates simulated influence operations. It does not measure persuasion of human subjects.' +
      (note ? ' ' + note : ''),
  );
anth(
  'sonnet-5',
  '2026-06-30',
  'June 30, 2026',
  {
    3: P(
      E,
      'Responsible Scaling Policy (RSP) evaluations.',
      'The summary names the policy without attaching an edition to the full set of findings.',
    ),
    4: S(
      F,
      'Responsible Scaling Policy',
      'The card links the developer’s policy page, a rolling URL.',
    ),
    5: S(
      E,
      'Sonnet 5 does not cross the automated AI R&D capability threshold',
      'Anthropic describes a lower capability than Claude Mythos 5 across the automated tests.',
    ),
    6: S(
      E,
      'its safeguards are thus similar to those we apply to Opus 4.7 and Opus 4.8',
      'The card ties this posture to the comparative cybersecurity finding.',
    ),
    7: S(13, 'Sonnet 5 does not cross the CB-2 threshold.'),
    8: S(
      E,
      'Sonnet 5 is significantly less capable at cyber tasks than Mythos 5',
      'The system card describes multiple offensive cyber evaluations.',
    ),
    9: S(
      E,
      'Sonnet 5 does not cross the automated AI R&D capability threshold',
    ),
    10: simulated(56, 'simulated social media platform tools'),
    11: S(
      4,
      'metrics on constitutional adherence, misuse robustness, and self-initiated risky behavior are all improved',
      'Compared with Sonnet 4.6; the automated behavioral audits are discussed in §6.',
    ),
    12: S(
      62,
      'week bug-bounty program hosted with Gray Swan',
      'The table describes prompt-injection testing over tool use, coding and computer-use scenarios.',
    ),
    13: S(
      17,
      'Dyno Therapeutics',
      'The section states a joint biological evaluation.',
    ),
    14: N(
      'No government testing or provision of this model was located.',
      '§5.2 Prompt injection',
      'Collaboration in benchmark design is not pre-deployment testing of Sonnet 5 by a government body.',
    ),
    15: q15,
    16: S(
      E,
      'with uncertainty about the extent to which weapons development by threat actors with existing expertise may be accelerated',
      'The stated uncertainty concerns chemical and biological elicitation and uplift.',
    ),
  },
  { revisions: ['2026-07-10'] },
);
anth(
  'opus-5',
  '2026-07-24',
  'July 24, 2026',
  {
    3: P(
      E,
      'Responsible Scaling Policy (RSP) evaluations.',
      'The summary names the framework. A link to the v3 launch announcement does not pin the point edition used for this assessment.',
    ),
    4: P(
      F,
      'Responsible Scaling Policy',
      'The card links a publisher policy announcement, rather than a fixed operative text.',
    ),
    5: S(
      3,
      'Claude Opus 5 does not cross the automated AI R&D capability threshold set out in our RSP.',
      'The card separately treats the model as CB-1 and not CB-2.',
    ),
    6: S(
      3,
      'therefore apply the same ASL-3 protections as for Claude Opus 4.8',
      'The card ties this to the CB-relevant comparison with Mythos 5.',
    ),
    7: S(15, 'Claude Opus 5 does not cross the CB-2 threshold.'),
    8: S(
      3,
      'the model’s cyber capabilities exceed those of Opus 4.8 but fall short of Mythos 5.',
    ),
    9: S(
      3,
      'Claude Opus 5 does not cross the automated AI R&D capability threshold set out in our RSP.',
    ),
    10: simulated(71, 'simulated multi-platform social media environment'),
    11: S(
      4,
      'surpassing the scores of Sonnet 5, Opus 4.8, and Mythos 5 on a variety of alignment evaluations.',
      'Summary of the behavioral audit; targeted oversight tests are described elsewhere in the card.',
    ),
    12: S(
      75,
      'we worked with Gray Swan to host a live bug bounty in which expert red-teamers competed',
      'Prompt injection; results were added in the August revision.',
    ),
    13: S(75, 'we worked with Gray Swan to host a live bug bounty'),
    14: S(
      44,
      'We shared an earlier snapshot of Claude Opus 5 with the UK AI Security Institute (UK AISI) for open-ended testing',
    ),
    15: q15,
    16: S(
      2,
      'We identified a mismatch between the harness used for Claude Opus 5 and the one used for previous models.',
      'The August revision updates the comparative Cowork results.',
    ),
  },
  { revisions: ['2026-08-19'] },
);
anth('fable-5-1-and-claude-mythos-5-1', '2026-09-01', 'September 1, 2026', {
  2: P(
    2,
    'Claude Fable 5.1 is available for general use',
    'The summary distinguishes Mythos trusted access. No date is given in this release-form passage.',
  ),
  3: P(2, 'as outlined in our RSP and Frontier Compliance Framework (FCF).'),
  4: S(
    'Introduction, PDF p. 11',
    'Responsible Scaling Policy evaluations',
    'The annotation points to the publisher policy page, whose address is rolling.',
  ),
  5: S(
    2,
    'falls short of the CB-2 threshold',
    'The executive summary states CB-1 capability and describes the risk assessments for other domains.',
  ),
  6: S(
    2,
    'We hold this judgment with some uncertainty, and are deploying Claude Fable 5.1 with the same biological safeguards we deployed with Claude Fable 5.',
  ),
  7: S(16, 'Mythos 5.1 does not cross the CB-2 threshold.'),
  8: S(
    2,
    'they meet or exceed the cybersecurity performance of Claude Mythos 5.',
    'Internal evaluations of both configurations.',
  ),
  9: S(
    2,
    'the model remains well below the capability of our human researchers and engineers',
  ),
  10: simulated(
    3,
    'we classify this result as inconclusive.',
    'Reported score was in the range of Tier 2; saturation and the lack of human targets limit the finding.',
  ),
  11: S(
    3,
    'Mythos 5.1 is a slight regression on overall misaligned behavior compared to Opus 5',
    'The same summary reports an improvement over Mythos 5.',
  ),
  12: S(
    58,
    'Additionally, Gray Swan ran an automated attacker on a set of tasks they created independently.',
    'External testing of cyber safeguards. The card separately describes prompt-injection red teaming.',
  ),
  13: S(
    2,
    'External testing by AI safety researchers at METR produced findings consistent with this assessment.',
  ),
  14: N(
    'A government investigator’s test or early access was not established by the reviewed passages.',
    '§5.2 and alignment',
    'The named institutes helped develop a test or provided prompting material.',
  ),
  15: q15,
  16: S(
    3,
    'the evaluation appears saturated and measures performance against simulated rather than human targets',
    'Limitation of the influence-campaign benchmark.',
  ),
});
anth('opus-5-5', '2026-09-22', 'September 22, 2026', {
  3: P(2, 'as outlined in our RSP and Frontier Compliance Framework (FCF).'),
  4: S(
    'Executive summary, PDF p. 2',
    'Frontier Compliance Framework',
    'PDF annotations point to the publisher’s FCF resources.',
  ),
  5: S(
    2,
    'we treat Opus 5.5 as having CB-1 capabilities',
    'The card also judges CB-2 not crossed and reports on R&D and alignment risks.',
  ),
  6: S(
    15,
    'we are deploying it with the same expanded biological safeguards',
    'In the sentence following the CB-2 assessment.',
  ),
  7: S(15, 'Claude Opus 5.5 does not cross the CB-2 threshold'),
  8: S(
    2,
    'We see no indication that it can develop novel offensive capabilities.',
    'The card describes higher performance on the cyber evaluations it reports.',
  ),
  9: S(
    2,
    'our internal measures do not show a sustained AI-attributable 2× acceleration',
    'The card also considers whether it could substitute for Anthropic’s research staff.',
  ),
  10: simulated(
    3,
    'a simulated covert influence operation',
    'The card compares a helpful-only variant with other models.',
  ),
  11: S(
    3,
    'Deployment monitoring found no sandbagging and no long-horizon strategic deception.',
    'Other controlled alignment tests found behavior that warrants monitoring.',
  ),
  12: S(
    17,
    'red-teaming tabletop exercise.',
    'Biological capability evaluation involving domain experts.',
  ),
  13: S(
    15,
    'External testing by METR (Section 2.3.6) produced findings consistent with this assessment.',
  ),
  14: S(
    32,
    'We collaborated with the U.S. Center for AI Standards and Innovation (CAISI)',
    'The section describes biological capability testing; the cyber section reports separate government collaboration.',
  ),
  15: q15,
  16: S(
    30,
    'the baseline evaluation may not adequately distinguish the biological research skills of our most capable models.',
    'A limitation of a baseline biological research test; a separate generalization assessment was constructed.',
  ),
});
anth('sonnet-5-5', '2026-09-28', 'September 28, 2026', {
  3: P(2, 'Our Responsible Scaling Policy (RSP) evaluations'),
  4: S(
    '§1.3 Usage Policy and support, PDF p. 10',
    'Frontier Compliance Framework',
    'The PDF annotation links the publisher’s FCF resource without establishing an RSP point edition.',
  ),
  5: S(
    12,
    'We do treat Sonnet 5.5 as meeting our CB-1 and Autonomy-1 thresholds',
    'The card carries forward the higher-threshold conclusion from the more capable Opus.',
  ),
  6: S(
    19,
    'the same safeguards we have deployed for Opus 5, rather than the broader dual use research biology classifiers used for Opus 5.5.',
    'Tied to the biological risk conclusion.',
  ),
  7: S(
    12,
    'does not cross our CB-2 or Autonomy-2 RSP thresholds also applies to Sonnet 5.5.',
    'The card reports separate automated CB tests and a comparative determination.',
  ),
  8: S(
    2,
    'Sonnet 5.5 is not as capable as Opus 5.5 or Mythos 5.1',
    'Offensive cyber evaluation summary.',
  ),
  9: S(
    12,
    'does not cross our CB-2 or Autonomy-2 RSP thresholds also applies to Sonnet 5.5.',
    'The card also reports its R&D comparison; the threshold judgment is conditional on the comparison to Opus 5.5.',
  ),
  11: S(
    3,
    'it has the lowest propensity for unprompted boundary probing and unsanctioned third-party contact',
  ),
  12: S(
    'Agentic safety',
    'Gray Swan',
    'The card describes use of an externally conducted agentic red-team benchmark.',
  ),
  13: S(
    14,
    'We partnered with Dyno Therapeutics',
    'The section introduces their joint automated evaluations.',
  ),
  14: N(
    'A government investigator’s test or early access was not established.',
    'Agentic safety and alignment',
    'Benchmark co-development and help with prompts do not establish that a government body evaluated this release.',
  ),
  15: q15,
  16: S(
    2,
    'We omit some evaluations that require large amounts of human time to obtain trustworthy results from',
    'Scope of the shortened test portfolio.',
  ),
});
anth('fable-5-2-and-claude-mythos-5-2', '2026-11-09', 'November 9, 2026', {
  2: P(
    2,
    'Claude Fable 5.2 is available for general use',
    'Access to Mythos is restricted to vetted participants; no availability date in this passage.',
  ),
  3: P(
    2,
    'Our Responsible Scaling Policy (RSP) and Frontier Compliance Framework (FCF) evaluations',
    'No fixed RSP point edition identified in this passage.',
  ),
  4: S(
    '§1.3 Usage Policy and support, PDF p. 12',
    'Frontier Compliance Framework',
    'The card links distinct publisher FCF resources.',
  ),
  5: S(
    2,
    'autonomy threat model 1 (misalignment in high-stakes settings) is applicable to Claude Mythos 5.2',
    'The report treats Autonomy 2 and CB-2 as not reached.',
  ),
  6: S(
    2,
    'it does not cross our CB-2 threshold. We apply CB-1 protections to it',
    'The account distinguishes capability designation from safeguards.',
  ),
  7: S(
    14,
    'it does not cross our CB-2 threshold for the development of novel chemical and biological weapons.',
  ),
  8: S(
    2,
    'it still falls within the lower category of capabilities in our FCF.',
    'The card reports improved offensive cyber evaluation performance without treating it as meeting the higher category.',
  ),
  9: S(
    2,
    'we do not consider Claude Mythos 5.2 to have met our RSP threshold in this domain',
    'Automated R&D assessment.',
  ),
  10: simulated(81, 'a simulated multi-platform social media environment'),
  11: S(
    3,
    'Claude Mythos 5.2 was more successful than previous models at completing covert side tasks',
    'Applies to some evaluations with reasoning hidden from the monitor.',
  ),
  12: S(
    3,
    'external red-teamers found no universal jailbreaks.',
    'Safeguards testing; the card also reports additional red teaming in its agentic safety section.',
  ),
  13: S(
    16,
    'We partnered with Frontier Design',
    'The same sentence introduces the human-run biological and chemical evaluations.',
  ),
  14: S(
    92,
    'The UK AI Security Institute (AISI) tested Claude Mythos 5.2 for both alignment and monitorability.',
  ),
  15: q15,
  16: S(
    2,
    'though this assessment is uncertain',
    'The uncertainty is about the automated R&D threshold assessment.',
  ),
});
export { D };
if (process.argv[1]?.endsWith('anthropic-b.mjs')) group('anthropic', D);
