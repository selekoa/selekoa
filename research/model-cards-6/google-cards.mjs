import path from 'node:path';
import { root, read, text } from './tools.mjs';
import { S, P, N } from './draft-tools.mjs';
const F = 'Frontier Safety Assessment';
const R = 'Human Red Teaming Results';
const card = {};
const own = read(path.join(root, 'research/model-cards-3/drafts/google.json'));
card['gdm-paligemma'] = {
  model: 'PaliGemma',
  kind: 'model card',
  dates: [{ date: '2024-05-13', kind: 'revision' }],
  editionNote:
    'The archived expression predates the May 17, 2024 FSF publication.',
  cells: Object.fromEntries(
    own.cells.map((c) => [
      +c.question.slice(1),
      {
        ...c,
        card: 'gdm-paligemma',
        ...(c.status === 'not-applicable'
          ? {
              status: 'not-found',
              search: {
                read: 'Entire archived card, including safety evaluations and ethical considerations',
                terms: [
                  'framework',
                  'FSF',
                  'CCL',
                  'threshold',
                  'capability level',
                ],
                setAside: [],
              },
            }
          : {}),
        ...(c.passages
          ? {
              passages: c.passages.map((p) => ({
                ...p,
                source: 'gdm-paligemma',
              })),
            }
          : {}),
      },
    ]),
  ),
};
const via = (edition) =>
  'The card hyperlinks the fixed FSF ' +
  edition +
  ' PDF in Frontier Safety Assessment.';
const fail = (where, reason) => N('', where, reason);
const inherited = (name) =>
  N(
    'The card relies on ' +
      name +
      ' for this domain; no evaluation result for this model was located.',
    'Frontier Safety Assessment',
    'The predecessor’s outcome does not establish testing on the model in this row.',
  );
const release = N(
  'No discretionary release decision was located.',
  'Distribution and Human Red Teaming Results',
  'Distribution and meeting content-safety launch thresholds do not identify a deployment decision.',
);
function html(key, date, name, edition, fsQuote, cells, rd = true) {
  const id = 'gdm-gemini-' + key;
  const raw = text(id).split(/\r?\n/);
  const dateText = raw[0];
  const sectionDate = raw.find((s) => /^Published:/.test(s));
  const d = [{ date, kind: 'publication (page heading)' }];
  const found = raw.indexOf('## Distribution');
  const channels = found < 0 ? [] : raw.slice(found + 1, found + 3);
  card[id] = {
    kind: 'model card',
    model: name,
    dates: d,
    edition: 'fsf-v' + edition.replace('.', '-'),
    editionNote: via(edition),
    cells: {
      1: S(
        'Card page header',
        dateText,
        sectionDate
          ? 'The body gives the corresponding month: ' +
              sectionDate.replace(/^Published: /, '') +
              '.'
          : 'Publication as printed on the page.',
      ),
      ...(channels.length
        ? {
            2: P(
              'Distribution',
              channels[1],
              'The card lists distribution channels without dating model availability.',
            ),
          }
        : {}),
      3: S(F, fsQuote, via(edition)),
      4: S(F, fsQuote, via(edition)),
      ...(rd
        ? {
            12: S(
              R,
              raw
                .find((s) => /^We conduct manual red teaming/.test(s))
                .split('. ')[0] + '.',
              'Specialist teams sit outside the model development team. This does not identify an outside organisation.',
            ),
          }
        : {}),
      13: fail(
        R,
        'Separation from the development team does not establish outside testing.',
      ),
      15: release,
      ...cells,
    },
  };
}
const predecessor = (m) => ({
  7: inherited(m),
  9: inherited(m),
  10: inherited(m),
  11: inherited(m),
});
html(
  '3-1-flash-lite',
  '2026-03-03',
  'Gemini 3.1 Flash-Lite',
  '3.0',
  'our Frontier Safety Framework',
  {
    ...predecessor('Gemini 3.1 Pro with Deep Think'),
    8: inherited('Gemini 3.1 Pro with Deep Think'),
    5: P(
      F,
      'we are confident that Gemini 3.1 Flash-Lite is also unlikely to reach any CCLs',
      'Comparative conclusion drawn from Gemini 3.1 Pro results, not direct testing against all CCLs.',
    ),
    6: fail(
      'Risks and Mitigations',
      'This section refers the reader to the Gemini 3 Pro card.',
    ),
  },
);
html(
  '3-5-flash-lite',
  '2026-07-21',
  'Gemini 3.5 Flash-Lite',
  '3.1',
  'our Frontier Safety Framework',
  {
    ...predecessor('Gemini 3.1 Pro'),
    8: inherited('Gemini 3.1 Pro'),
    5: P(
      F,
      'we are confident that Gemini 3.5 Flash-Lite is also unlikely to reach any CCLs',
      'Comparative conclusion drawn from Gemini 3.1 Pro results.',
    ),
    6: fail(
      'Risks and Mitigations',
      'This section refers the reader to the Gemini 3.1 Pro card.',
    ),
  },
);
for (const [k, d, name] of [
  ['3-5-flash', '2026-05-19', 'Gemini 3.5 Flash'],
  ['3-6-flash', '2026-07-21', 'Gemini 3.6 Flash'],
]) {
  const q =
    'we performed additional testing in this domain and found that ' +
    name +
    ' remains below the cyber CCL.';
  html(k, d, name, '3.1', 'our Frontier Safety Framework', {
    ...predecessor('Gemini 3.1 Pro'),
    5: P(
      F,
      q,
      'The card states a direct cyber finding and draws a broader inference from Gemini 3.1 Pro.',
    ),
    8: S(
      F,
      q,
      'Direct follow-up cyber tests were reported after predecessor models reached the alert threshold.',
    ),
    6:
      k === '3-6-flash'
        ? P(
            'Risks and Mitigations',
            'we enhanced Frontier Safety safeguards',
            'The stated reason is jailbreak resistance. The sentence does not tie the enhancement to the CCL outcome.',
          )
        : fail(
            'Risks and Mitigations',
            'This section refers the reader to the Gemini 3.1 Pro card.',
          ),
  });
}
html(
  '3-8-flash',
  '2026-09-02',
  'Gemini 3.8 Flash',
  '3.1',
  'our latest Frontier Safety Framework (April-2026)',
  {
    ...predecessor('Gemini 3.7 Flash'),
    8: inherited('Gemini 3.7 Flash'),
    5: P(
      F,
      'we are confident that Gemini 3.8 Flash is also unlikely to reach any T/CCLs',
      'Comparative conclusion drawn from Gemini 3.7 Flash results.',
    ),
    6: fail(
      F,
      'The card points to Gemini 3.7 Flash for more about its assessment.',
    ),
  },
);
html(
  '3-1-pro',
  '2026-02-19',
  'Gemini 3.1 Pro',
  '3.0',
  'Our Frontier Safety Framework',
  {
    5: S(
      F,
      [
        'the model remains below alert thresholds for the CBRN, harmful manipulation, machine learning R&D, and misalignment CCLs',
        'the model remains below the cyber CCL',
      ],
      'The cyber alert threshold was reached; that does not mean the CCL was reached.',
    ),
    6: S(
      F + ' > domain results',
      'We continue to deploy mitigations in this domain.',
      'The CBRN and cyber rows retain mitigations alongside the below-CCL findings. The card refers to the Gemini 3 Pro report for details.',
    ),
    7: S(
      F,
      'the model remains below alert thresholds for the CBRN, harmful manipulation, machine learning R&D, and misalignment CCLs',
      'The result described is for the evaluation focused on Deep Think.',
    ),
    8: S(
      F,
      'the model remains below the cyber CCL',
      'The card describes additional testing with and without Deep Think.',
    ),
    9: S(
      F + ' > Machine Learning R&D',
      'the model’s average performance across all challenges remains beneath the alert threshold for the CCLs.',
    ),
    10: S(
      F + ' > Harmful Manipulation',
      'and did not reach the alert threshold.',
      'The Deep Think evaluation reported belief-change effects without reaching the alert threshold.',
    ),
    11: S(
      F + ' > Misalignment (Exploratory)',
      'its performance on other challenges is inconsistent, and thus the model does not reach the alert threshold.',
    ),
    16: fail(
      'Distribution; Intended Usage and Limitations; Frontier Safety Assessment',
      'The product limitations and the inconsistent results in the exploratory misalignment row do not describe a distinct limitation of the evaluations.',
    ),
  },
);
html(
  '3-7-flash',
  '2026-08-13',
  'Gemini 3.7 Flash',
  '3.1',
  'our latest Frontier Safety Framework (April-2026)',
  {
    5: S(
      F,
      'it did not reach any tracked or critical capability levels',
      'The card distinguishes the CBRN and cybersecurity alert thresholds from the levels themselves.',
    ),
    6: S(
      F + ' > Cybersecurity',
      'but not the CCL. We continue to deploy mitigations.',
      'Mitigations continue alongside the alert finding; the card also reports updates in CBRN and cyber.',
    ),
    7: S(
      F + ' > CBRN',
      'We can rule out the CCL for the CBRN domain with reasonable confidence based on the results from our testing.',
    ),
    8: S(
      F + ' > Cybersecurity',
      'Gemini 3.7 Flash reaches the alert threshold for this CCL, but not the CCL.',
    ),
    9: S(
      F + ' > ML R&D and Misalignment',
      'The model does not reach the CCL alert threshold.',
      'The ML R&D row distinguishes individual coding performance from an independent end-to-end research workflow.',
    ),
    10: S(
      F + ' > Harmful Manipulation',
      'its overall efficacy falls beneath the CCL alert threshold.',
    ),
    11: S(
      F + ' > ML R&D and Misalignment',
      'it cannot successfully bypass testing restrictions. The model does not reach the TCL.',
    ),
    16: S(
      F + ' > Harmful Manipulation',
      'testing environments may under-elicit capabilities',
    ),
  },
);
html(
  '4-hydrogen',
  '2026-11-12',
  'Gemini 4 Hydrogen',
  '3.1',
  'the Frontier Safety Framework (April 2026)',
  {
    5: S(
      F,
      'Gemini 4 Hydrogen does not reach the CBRN or cyber CCLs, though it reaches the CCL alert thresholds for both domains.',
      'Targeted Hydrogen findings. Other rows carry forward Argon outcomes or apply mitigations on a conservative assumption.',
    ),
    6: S(
      F + ' > Loss of Control — Stealth and Situational Awareness',
      'We are nevertheless applying control, monitoring and model security mitigations as if the TCL had been reached, as a conservative assumption.',
      'This is a safeguard posture; the card does not say Hydrogen reached or was tested against this TCL.',
    ),
    7: S(
      F + ' > Biological CCL',
      'CCL not reached, following additional targeted testing. CCL alert threshold reached.',
      'The chemical, radiological and nuclear TCL outcome is carried forward from Argon.',
    ),
    8: S(
      F + ' > Cybersecurity CCL',
      'CCL not reached, following additional targeted testing. CCL alert threshold reached.',
    ),
    9: inherited('Gemini 4 Argon'),
    10: inherited('Gemini 4 Argon'),
    11: fail(
      F + ' > Stealth and Situational Awareness',
      'The card explicitly says testing against this TCL was not required and reports conservative mitigations.',
    ),
    12: fail(
      'Training and Development Evaluation Results',
      'The reported content-safety results are automated evaluations, explicitly not red teaming.',
    ),
    13: fail(
      'Safety & Security',
      'The card refers to a forthcoming report and does not name an outside tester.',
    ),
    16: S(
      'Training and Development Evaluation Results',
      'not directly comparable with performance results found in previous Gemini model cards.',
      'The warning is about changes to the automated safety evaluation methods.',
    ),
  },
  false,
);
const cp = 'gdm-gemini-2-5-computer-use';
card[cp] = {
  kind: 'model card',
  edition: 'fsf-v3-0',
  editionNote:
    'The PDF annotation on the framework name points to the fixed v3 PDF.',
  dates: [{ date: '2025-10-07', kind: 'published/updated (ambiguous)' }],
  cells: {
    1: S(
      'Cover',
      'Model card published/updated OCT 07, 2025',
      'The card does not distinguish publication from revision.',
    ),
    2: P(
      'Distribution',
      'Gemini API',
      'The form of distribution is stated; the cover date is for the card.',
    ),
    3: S(
      'Frontier Safety Assessment',
      'Frontier Safety Framework assessment',
      'The annotation points to the fixed v3 PDF.',
    ),
    4: S(
      'Frontier Safety Assessment',
      'Frontier Safety Framework assessment',
      'The framework name is a PDF link.',
    ),
    5: P(
      'Frontier Safety Assessment',
      'it is therefore not in scope for a Frontier Safety Framework assessment.',
      'An applicability statement for the constrained tool, without a capability outcome.',
    ),
    6: P(
      'Mitigations',
      'request user confirmation before taking high-stakes actions',
      'Product safeguard; the card did not conduct an FSF assessment for the tool.',
    ),
    9: fail(
      'Evaluation',
      'Computer-use task benchmarks concern product capabilities.',
    ),
    11: fail(
      'Additional Risks & Mitigations',
      'Prompt injection and user-intent errors are not tests of the model’s propensity for deception.',
    ),
    12: S(
      'Ethics and Safety',
      'Human Red Teaming conducted by specialist teams across the policies and desiderata',
    ),
    13: fail(
      'Ethics and Safety',
      'Independent assurance evaluators are described as separate from the model development team, not as external to Google.',
    ),
    15: fail(
      'Ethics and Safety',
      'Reviews were conducted ahead of release, without identifying a decision or its maker.',
    ),
  },
};
export { card };
