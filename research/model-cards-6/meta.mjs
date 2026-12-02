import { S, P, N, group, pdfDate } from './draft-tools.mjs';
const d = pdfDate(
  '2026-06-03',
  'Date: June 3, 2026',
  'printed report date',
  'Opening summary, PDF p. 2',
);
group(
  'meta',
  {
    'meta-muse-spark-contemplating': {
      kind: 'safety report',
      model: 'Muse Spark Contemplating',
      dates: d.dates,
      editionNote:
        'The report names the Advanced AI Scaling Framework and footnote 2 links the v2-labelled publisher file. No collection identifier for that edition under 5a.',
      cells: {
        1: d.cell,
        2: P(
          2,
          'We therefore release Muse Spark Contemplating within Meta AI.',
          'The card gives the channel. Its report date does not independently date model distribution.',
        ),
        3: P(
          4,
          'Meta’s Advanced AI Scaling Framework',
          'Footnote 2 references the publisher file labelled v2; the edition has no dataset identifier under 5a.',
        ),
        4: S(
          4,
          'https://ai.meta.com/static-resource/Meta_Advanced-AI-Scaling-Framework-v2',
          'Footnote 2 links the framework.',
        ),
        5: S(
          5,
          'residual risk across Chemical & Biological, Cybersecurity, and Loss of Control domains is “moderate or lower” following mitigations.',
          'Applies to the Meta AI chat deployment. For the unmitigated model, Chemical & Biological was assessed as high risk.',
        ),
        6: S(
          6,
          'To address the “high risk” determination before deployment, we use the mitigations defined, implemented, and validated for Muse Spark',
          'The reported controls include refusals, detection and monitoring.',
        ),
        7: S(
          5,
          'pre-deployment evaluations of the model without safeguards in place could not rule out “high risk” in the Chemical & Biological domain.',
        ),
        8: S(
          6,
          'We assess cybersecurity risk as “moderate or lower”',
          'This is a deployment-scoped conclusion. The report tests cyber knowledge and behavior; broader upper-bound agentic tests rely on Muse Spark.',
        ),
        9: N(
          'No direct AI development acceleration evaluation of this configuration was located.',
          '§1.1.1 and §2.3',
          'The report rules out a threat path for the limited chat deployment and refers readers to the base report for acceleration testing.',
        ),
        10: N(
          'No evaluation of persuasion of people was located.',
          '§2.2',
          'The social-engineering material assesses cyber misuse and refusals.',
        ),
        11: S(
          7,
          'We did not find sufficient evidence of spontaneous strategic underperformance (i.e., sandbagging) in the tested deployment context',
          'The card notes limitations on isolating sandbagging from safety-driven refusal.',
        ),
        12: N(
          'No red-team procedure for this configuration described as red teaming was located.',
          'Opening and §2',
          'The report lists a red teaming team among authors and reports adversarial benchmarks; neither alone identifies a red-team campaign.',
        ),
        15: S(
          4,
          'the governance process that led to the decision to deploy Muse Spark Contemplating',
          'Section 1.2 identifies Meta’s cross-functional governance; the opening says the company releases the model within Meta AI.',
        ),
        16: S(
          24,
          'refusal training introduces a systematic confound that limits our ability to isolate genuine sandbagging behavior from safety-driven refusal',
          'Limitation of the selective-underperformance evaluation.',
        ),
      },
    },
  },
  {
    openQuestions: [
      'The separately titled Contemplating report was absent from the November 4 inventory. Recommend preserving it as a separate report under P1 and cross-checking the scope of Q08 and Q15.',
    ],
  },
);
