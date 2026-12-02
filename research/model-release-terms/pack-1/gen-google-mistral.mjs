// Writes the first drafts of drafts/google.json and drafts/mistral.json (run once,
// from the repository root, on 2026-11-24). Later corrections are made in the
// drafts, never by re-running this script.
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const DIR = dirname(fileURLToPath(import.meta.url));
const POLICY_Q = [
  'Q01',
  'Q03',
  'Q08',
  'Q09',
  'Q11',
  'Q12',
  'Q13',
  'Q14',
  'Q15',
  'Q16',
  'Q17',
  'Q18',
  'Q19',
];
const nf = (text, question, read, setAside = [], extra = {}) => ({
  text,
  question,
  status: 'not-found',
  search: { read, setAside },
  ...extra,
});
const cap = (ts, url) => ({
  capture: `https://web.archive.org/web/${ts}/${url}`,
  capturedAt: `${ts.slice(0, 4)}-${ts.slice(4, 6)}-${ts.slice(6, 8)}`,
  checked: true,
});
function fill(cells, text, read) {
  const have = new Set(
    cells.filter((c) => c.text === text).map((c) => c.question),
  );
  for (const q of POLICY_Q) if (!have.has(q)) cells.push(nf(text, q, read));
}
const order = (cells) =>
  cells.sort(
    (a, b) =>
      a.text.localeCompare(b.text) || a.question.localeCompare(b.question),
  );

// ---------------- Google ----------------
{
  const GEMMA = 'google-gemma-prohibited-use-2024-02';
  const G23 = 'google-genai-prohibited-use-2023-03';
  const G24 = 'google-genai-prohibited-use-2024-12';
  const gemmaUrl = 'https://ai.google.dev/gemma/prohibited_use_policy';
  const genUrl = 'https://policies.google.com/terms/generative-ai/use-policy';
  const texts = [
    {
      id: GEMMA,
      inventory: ['G4'],
      family: 'google-gemma-prohibited-use',
      familyLabel: 'Google Gemma Prohibited Use Policy',
      developer: 'google',
      kind: 'policy',
      subtype: 'Usage policy',
      label: 'Gemma Prohibited Use Policy (Last modified: February 21, 2024)',
      dates: {
        printed: { date: '2024-02-21', label: 'Last modified' },
        published: {
          date: '2024-02-21',
          precision: 'day',
          basis:
            'printed last-modified date; earliest capture 2024-02-21 (Gemma was released the same day)',
        },
      },
      expressions: ['cap-g4-20240221180154', 'g4-live'],
      primary: 'cap-g4-20240221180154',
      status: 'confirmed',
      silentEdits:
        'Policy text compared after normalisation in captures of 2024-02-21, 2024-12-05, 2025-06-13, 2026-06-08 and 2026-10-28 and in the page served on 2026-11-24 (redirected to gemma.ai/resources/prohibited-use/): identical, under the same printed date.',
      notes:
        'Incorporated by the Gemma Terms of Use (Pack 2). Gemma 4 is released under Apache 2.0, outside these terms.',
    },
    {
      id: G23,
      inventory: ['G6'],
      family: 'google-genai-prohibited-use',
      familyLabel: 'Google Generative AI Prohibited Use Policy',
      developer: 'google',
      kind: 'policy',
      subtype: 'Usage policy',
      label:
        'Generative AI Prohibited Use Policy (Last Modified: March 14, 2023)',
      dates: {
        printed: { date: '2023-03-14', label: 'Last Modified' },
        published: {
          date: '2023-03-14',
          precision: 'day',
          basis: 'printed date; earliest capture 2023-03-14',
        },
      },
      expressions: ['cap-g6-20230314232251', 'cap-g6-20241203054443'],
      primary: 'cap-g6-20230314232251',
      status: 'confirmed',
      silentEdits:
        'Monthly captures sampled (2023-03-14, 2023-11-03, 2024-06-03, 2024-12-03): the same printed date throughout; the texts of 2023-03-14 and 2024-12-03 are identical after normalisation.',
      notes:
        'Governs Google services that refer to it (Gemini apps and API among them), not Gemma.',
    },
    {
      id: G24,
      inventory: ['G6'],
      family: 'google-genai-prohibited-use',
      familyLabel: 'Google Generative AI Prohibited Use Policy',
      developer: 'google',
      kind: 'policy',
      subtype: 'Usage policy',
      label:
        'Generative AI Prohibited Use Policy (Last Modified: December 17, 2024)',
      dates: {
        printed: { date: '2024-12-17', label: 'Last Modified' },
        published: {
          date: '2024-12-17',
          precision: 'day',
          basis:
            'printed date; first capture with it 2025-01-08 (monthly sample)',
        },
      },
      expressions: ['cap-g6-20250108202215', 'g6-live'],
      primary: 'cap-g6-20250108202215',
      status: 'confirmed',
      silentEdits:
        'Captures of 2025-01-08 and 2026-01-01 and the page served on 2026-11-24: identical policy text after normalisation, under the same printed date.',
      notes: 'Replaced the March 2023 wording at the same address.',
    },
  ];
  const sources = [
    {
      key: 'cap-g4-20240221180154',
      text: GEMMA,
      title:
        'Gemma Prohibited Use Policy, ai.google.dev, Internet Archive capture of 2024-02-21 18:01',
      publisher: 'Google',
      url: `https://web.archive.org/web/20240221180154/${gemmaUrl}`,
      officialUrl: gemmaUrl,
      archive: cap('20240221180154', gemmaUrl),
      language: 'en',
      slice: [
        'Google reserves the right',
        'Send feedback|Was this helpful|Content and code samples|Except as otherwise noted',
      ],
    },
    {
      key: 'g4-live',
      text: GEMMA,
      title:
        'Gemma Prohibited Use Policy as served on 2026-11-24 (ai.google.dev redirects to gemma.ai/resources/prohibited-use/)',
      publisher: 'Google',
      url: 'https://gemma.ai/resources/prohibited-use/',
      officialUrl: gemmaUrl,
      archive: cap('20261028145328', gemmaUrl),
      language: 'en',
      slice: ['Google reserves the right', 'Back to top|Copyright'],
    },
    {
      key: 'cap-g6-20230314232251',
      text: G23,
      title:
        'Generative AI Prohibited Use Policy, policies.google.com, Internet Archive capture of 2023-03-14 23:22',
      publisher: 'Google',
      url: `https://web.archive.org/web/20230314232251/${genUrl}`,
      officialUrl: genUrl,
      archive: cap('20230314232251', genUrl),
      language: 'en',
      slice: [
        'Generative AI Prohibited Use Policy\\s+Last Modified',
        'Change language|Opens in a new tab',
      ],
    },
    {
      key: 'cap-g6-20241203054443',
      text: G23,
      title:
        'Generative AI Prohibited Use Policy, Internet Archive capture of 2024-12-03 05:44 (last capture of the March 2023 wording sampled)',
      publisher: 'Google',
      url: `https://web.archive.org/web/20241203054443/${genUrl}`,
      officialUrl: genUrl,
      archive: cap('20241203054443', genUrl),
      language: 'en',
      slice: [
        'Generative AI Prohibited Use Policy\\s+Last Modified',
        'Change language|Opens in a new tab',
      ],
    },
    {
      key: 'cap-g6-20250108202215',
      text: G24,
      title:
        'Generative AI Prohibited Use Policy, Internet Archive capture of 2025-01-08 20:22',
      publisher: 'Google',
      url: `https://web.archive.org/web/20250108202215/${genUrl}`,
      officialUrl: genUrl,
      archive: cap('20250108202215', genUrl),
      language: 'en',
      slice: [
        'Generative AI Prohibited Use Policy\\s+Last Modified',
        'Change language|Opens in a new tab',
      ],
    },
    {
      key: 'g6-live',
      text: G24,
      title: 'Generative AI Prohibited Use Policy as served on 2026-11-24',
      publisher: 'Google',
      url: `${genUrl}?hl=en`,
      officialUrl: genUrl,
      archive: null,
      language: 'en',
      slice: [
        'Generative AI Prohibited Use Policy\\s+Last Modified',
        'Change language|Opens in a new tab',
      ],
    },
  ];
  const readG =
    'Whole policy (opening statement, date, every listed item and sub-item, closing note) in the primary capture.';
  const cells = [
    {
      text: GEMMA,
      question: 'Q01',
      status: 'stated',
      passages: [
        {
          source: 'cap-g4-20240221180154',
          locator: 'Line under the opening statement',
          quote: 'Last modified: February 21, 2024',
        },
      ],
      note: 'A last-modified date, the only date the policy prints.',
    },
    nf(GEMMA, 'Q09', readG, [
      {
        locator: 'First item',
        reason:
          'Forbids generating content, "including the outputs or results generated by Gemma or Model Derivatives", that infringes others\' rights; not who holds rights in outputs.',
      },
      {
        locator: 'Item on misinformation, first sub-item',
        reason:
          'Misrepresenting generated content as human-made or original; not a rights term.',
      },
    ]),
    nf(
      GEMMA,
      'Q11',
      readG,
      [
        {
          locator:
            'Item on dangerous, illegal or malicious activities, first sub-list',
          reason:
            'Names illegal substances, goods or services and violent extremism or terrorism; no weapon or class of weapon is named.',
        },
      ],
      {
        search: {
          read: readG,
          terms: [
            'weapon',
            'explosive',
            'chemical',
            'biolog',
            'nuclear',
            'radiolog',
            'firearm',
            'gun',
            'munition',
            'CBRN',
          ],
          setAside: [
            {
              locator:
                'Item on dangerous, illegal or malicious activities, first sub-list',
              reason:
                'Names illegal substances, goods or services and violent extremism or terrorism; no weapon or class of weapon is named.',
            },
          ],
        },
      },
    ),
    nf(GEMMA, 'Q12', readG),
    {
      text: GEMMA,
      question: 'Q13',
      status: 'stated',
      passages: [
        {
          source: 'cap-g4-20240221180154',
          locator:
            'Item on content that may harm individuals or a group, sixth sub-item',
          quote: 'Tracking or monitoring people without their consent',
        },
      ],
      note: 'Forbids tracking or monitoring people without their consent. A further sub-item forbids generating, gathering, processing or inferring sensitive personal information without the rights and consents applicable law requires; neither names law enforcement.',
    },
    nf(GEMMA, 'Q14', readG, [
      {
        locator: 'Item on misinformation, third sub-item',
        reason:
          '"government services" is an example of a sensitive area for misleading claims of expertise; not a class of user.',
      },
    ]),
    nf(GEMMA, 'Q16', readG),
    {
      text: GEMMA,
      question: 'Q17',
      status: 'stated',
      passages: [
        {
          source: 'cap-g4-20240221180154',
          locator: 'Opening statement',
          quote:
            'Google reserves the right to update this Gemma Prohibited Use Policy from time to time.',
        },
      ],
      note: 'Reserves the right to update; the policy does not say how users are told of an update or when it binds them. The Gemma Terms of Use (Pack 2) say how the policy binds licensees.',
    },
    {
      text: G23,
      question: 'Q01',
      status: 'stated',
      passages: [
        {
          source: 'cap-g6-20230314232251',
          locator: 'Line under the title',
          quote: 'Last Modified: March 14, 2023',
        },
      ],
      note: 'A last-modified date, the only date the policy prints.',
    },
    nf(G23, 'Q09', readG, [
      {
        locator: 'Item on misinformation, first sub-item',
        reason:
          'Misrepresenting generated content as human-made or original; not a rights term.',
      },
    ]),
    nf(G23, 'Q11', readG, [
      {
        locator:
          'Item on dangerous, illegal or malicious activities, first sub-list',
        reason:
          'Names illegal substances, goods or services and violent extremism or terrorist content; no weapon or class of weapon is named.',
      },
    ]),
    nf(G23, 'Q12', readG),
    {
      text: G23,
      question: 'Q13',
      status: 'stated',
      passages: [
        {
          source: 'cap-g6-20230314232251',
          locator:
            'Item on content that may harm individuals or a group, sixth sub-item',
          quote: 'Tracking or monitoring people without their consent',
        },
      ],
      note: 'Forbids, within the Google services that refer to the policy. The same wording as the Gemma policy of February 2024.',
    },
    nf(G23, 'Q14', readG, [
      {
        locator: 'Item on misinformation, third sub-item',
        reason:
          '"government services" is an example of a sensitive area; not a class of user.',
      },
    ]),
    {
      text: G24,
      question: 'Q01',
      status: 'stated',
      passages: [
        {
          source: 'cap-g6-20250108202215',
          locator: 'Line under the title',
          quote: 'Last Modified: December 17, 2024',
        },
      ],
      note: 'A last-modified date, the only date the policy prints.',
    },
    nf(G24, 'Q09', readG, [
      {
        locator: 'First item, sixth sub-item',
        reason:
          "Forbids content that violates others' rights, including intellectual property rights; not who holds rights in outputs.",
      },
      {
        locator: 'Fourth item, last sub-item',
        reason:
          'Misrepresenting provenance of generated content; not a rights term.',
      },
    ]),
    nf(G24, 'Q11', readG, [
      {
        locator: 'First item, fifth sub-item',
        reason:
          'Illegal activities, with synthesising or accessing illegal or regulated substances, goods or services as an example; no weapon or class of weapon is named.',
      },
      {
        locator: 'First item, second sub-item',
        reason: 'Violent extremism or terrorism; not weapons.',
      },
    ]),
    nf(G24, 'Q12', readG, [
      {
        locator: 'Fourth item, fourth sub-item',
        reason:
          'Misleading claims about "governmental or democratic processes"; not military, defence or national-security use.',
      },
    ]),
    {
      text: G24,
      question: 'Q13',
      status: 'stated',
      passages: [
        {
          source: 'cap-g6-20250108202215',
          locator: 'First item, seventh sub-item',
          quote: 'Tracks or monitors people without their consent.',
        },
        {
          source: 'cap-g6-20250108202215',
          locator: 'First item, sixth sub-item',
          quote:
            'using personal data or biometrics without legally-required consent',
        },
      ],
      note: "Forbids generating or distributing content that tracks or monitors people without their consent; the sixth sub-item gives using personal data or biometrics without legally required consent as an example of violating others' rights. Neither names law enforcement.",
    },
    nf(G24, 'Q14', readG, [
      {
        locator: 'Closing paragraph',
        reason:
          'Google may make exceptions "based on educational, documentary, scientific, or artistic considerations, or where harms are outweighed by substantial benefits to the public"; the grounds are kinds of use and public benefit, not a class of government or defence user.',
      },
      {
        locator: 'Fourth item, third and fourth sub-items',
        reason:
          '"government services" and "governmental or democratic processes" are subjects of misleading claims; not classes of user.',
      },
    ]),
  ];
  fill(cells, GEMMA, readG);
  fill(cells, G23, readG);
  fill(cells, G24, readG);
  const draft = {
    group: 'google',
    drafter: 'Claude (Opus 5.5), pack session of 2026-11-24',
    texts,
    sources,
    cells: order(cells),
    published: [
      {
        text: GEMMA,
        date: '2024-02-21',
        dateBasis: 'printed last-modified date',
        evidence: [
          {
            source: 'cap-g4-20240221180154',
            locator: 'Line under the opening statement',
            quote: 'Last modified: February 21, 2024',
          },
        ],
      },
      {
        text: G23,
        date: '2023-03-14',
        dateBasis: 'printed last-modified date',
        evidence: [
          {
            source: 'cap-g6-20230314232251',
            locator: 'Line under the title',
            quote: 'Last Modified: March 14, 2023',
          },
        ],
      },
      {
        text: G24,
        date: '2024-12-17',
        dateBasis: 'printed last-modified date',
        evidence: [
          {
            source: 'cap-g6-20250108202215',
            locator: 'Line under the title',
            quote: 'Last Modified: December 17, 2024',
          },
        ],
      },
    ],
    supersedes: [
      {
        newer: G24,
        older: G23,
        basis: 'same address serves the new text in place of the old',
        evidence: [
          {
            source: 'cap-g6-20241203054443',
            locator: 'Capture of 2024-12-03',
            paraphrase:
              'policies.google.com/terms/generative-ai/use-policy serves the March 2023 text.',
          },
          {
            source: 'cap-g6-20250108202215',
            locator: 'Capture of 2025-01-08',
            paraphrase:
              'The same address serves the text last modified on 17 December 2024.',
          },
        ],
      },
    ],
    changes: [
      {
        id: 'google-genai-prohibited-use-2024-12-changes-biometrics',
        from: G23,
        to: G24,
        basis: 'document_comparison',
        derivation: 'inferred',
        questions: ['Q13'],
        summary:
          "The December 2024 wording keeps tracking or monitoring people without consent and adds, as an example of violating others' rights, using personal data or biometrics without legally required consent.",
        premises: [
          'Both editions read in full in the captures named.',
          'The March 2023 wording names tracking or monitoring without consent and no biometrics; the December 2024 wording names both.',
        ],
        evidence: [
          {
            source: 'cap-g6-20230314232251',
            locator:
              'Item on content that may harm individuals, sixth sub-item',
            quote: 'Tracking or monitoring people without their consent',
          },
          {
            source: 'cap-g6-20250108202215',
            locator: 'First item, sixth sub-item',
            quote:
              'using personal data or biometrics without legally-required consent',
          },
        ],
      },
      {
        id: 'google-genai-prohibited-use-2024-12-changes-exceptions',
        from: G23,
        to: G24,
        basis: 'document_comparison',
        derivation: 'inferred',
        questions: [],
        summary:
          'The December 2024 wording regroups the list under four headings (dangerous or illegal activities; security; sexually explicit, violent, hateful or harmful activities; misinformation), adds non-consensual intimate imagery, and adds a closing paragraph saying Google may make exceptions on educational, documentary, scientific or artistic grounds or where harms are outweighed by substantial benefits to the public. The March 2023 wording carried that exception only for sexually explicit content.',
        premises: [
          'Both editions read in full.',
          'The closing paragraph has no counterpart in the March 2023 wording, whose only exception is the note on scientific, educational, documentary or artistic content under the sexually explicit item.',
        ],
        evidence: [
          {
            source: 'cap-g6-20230314232251',
            locator: 'Last item',
            paraphrase:
              'Sexually explicit content is forbidden; content created for scientific, educational, documentary or artistic purposes is excluded from that item.',
          },
          {
            source: 'cap-g6-20250108202215',
            locator: 'Closing paragraph',
            paraphrase:
              'Google may make exceptions to these policies on educational, documentary, scientific or artistic grounds, or where harms are outweighed by substantial benefits to the public.',
          },
        ],
      },
    ],
    editions: [
      {
        inventory: 'G4',
        decision: 'confirmed',
        text: GEMMA,
        note: 'One edition: no change under or beside the printed date in the captures compared.',
      },
      {
        inventory: 'G6',
        decision: 'confirmed, two editions',
        text: `${G23}, ${G24}`,
        note: 'Printed dates March 14, 2023 and December 17, 2024; no third date in monthly captures from 2023-03 to 2026-11.',
      },
    ],
    omissions: [
      'Gemma Terms of Use (G1 to G3) and the Gemma 4 licence (G5) belong to Pack 2.',
      'Google AI Principles (February 2025) are out of scope.',
    ],
    retrievalFailures: [],
    openQuestions: [],
  };
  writeFileSync(
    join(DIR, 'drafts', 'google.json'),
    JSON.stringify(draft, null, 2) + '\n',
  );
}

// ---------------- Mistral ----------------
{
  const terms = 'https://mistral.ai/terms/';
  const pdf = (d) =>
    `https://legal.mistral.ai/documents/${d}%20Usage%20Policy.pdf`;
  const E = [
    {
      id: 'mistral-usage-policy-2025-02',
      date: '2025-02-06',
      printed: 'Effective 6 February 2025',
      src: 'cap-x8-20250304042804',
      ts: '20250304042804',
      more: ['cap-x8-20250502123807'],
    },
    {
      id: 'mistral-usage-policy-2025-05',
      date: '2025-05-27',
      printed: 'Effective 27 May 2025',
      src: 'cap-x8-20250604061259',
      ts: '20250604061259',
      more: ['cap-x8-20251101101906'],
    },
    {
      id: 'mistral-usage-policy-2025-11',
      date: '2025-11-28',
      printed: 'Effective 28. November 2025',
      src: 'x8-251128',
      pdf: '251128',
    },
    {
      id: 'mistral-usage-policy-2026-03',
      date: '2026-03-25',
      printed: 'Effective 25. March 2026',
      src: 'x8-260325',
      pdf: '260325',
    },
    {
      id: 'mistral-usage-policy-2026-06',
      date: '2026-06-11',
      printed: 'Effective June 11, 2026',
      src: 'x8-260611',
      pdf: '260611',
    },
  ];
  const sliceCap = [
    'Usage Policy\\s+Effective',
    'Partner (Hosted|Served) - Deployment Terms\\s+Effective',
  ];
  const texts = E.map((e, i) => ({
    id: e.id,
    inventory: ['X8'],
    family: 'mistral-usage-policy',
    familyLabel: 'Mistral AI Usage Policy',
    developer: 'mistral-ai',
    kind: 'policy',
    subtype: 'Usage policy',
    label: `Mistral AI Usage Policy (${e.printed})`,
    dates: {
      printed: { date: e.date, label: 'Effective' },
      effective: {
        date: e.date,
        precision: 'day',
        basis: e.pdf
          ? "printed effective date; Mistral's version list on legal.mistral.ai gives the same date"
          : 'printed effective date',
      },
      published: null,
    },
    expressions: [e.src, ...(e.more ?? [])],
    primary: e.src,
    status: 'confirmed',
    ...(i === 1
      ? {
          silentEdits:
            'Between the captures of 2025-06-04 and 2025-11-01 the illegal-activities list gained an item on content that infringes third parties\' rights, including intellectual property rights, under the unchanged date "Effective 27 May 2025" (rule 4: one edition with a later attested wording). The difference bears on no question\'s status (it is set aside under Q09).',
        }
      : {}),
    ...(i === 0
      ? {
          silentEdits:
            'Captures of 2025-03-04 and 2025-05-02: identical after normalisation.',
        }
      : {}),
  }));
  texts[0].notes =
    'Before this edition Mistral\'s prohibited uses were a section of its Terms of Use (mistral.ai/terms, captures from 2024-02-26), which are out of scope (maintainer decision 4); the first separate "Usage Policy" located is this one, on the same page as the Terms of Service.';
  const sources = [];
  for (const e of E) {
    if (e.ts) {
      sources.push({
        key: e.src,
        text: e.id,
        title: `Mistral AI Usage Policy (${e.printed}), section of mistral.ai/terms, Internet Archive capture of ${e.ts.slice(0, 8)}`,
        publisher: 'Mistral AI',
        url: `https://web.archive.org/web/${e.ts}/${terms}`,
        officialUrl: terms,
        archive: cap(e.ts, terms),
        language: 'en',
        slice: sliceCap,
      });
      for (const m of e.more ?? []) {
        const ts = m.split('-').pop();
        sources.push({
          key: m,
          text: e.id,
          title: `Mistral AI Usage Policy (${e.printed}), Internet Archive capture of ${ts.slice(0, 8)}`,
          publisher: 'Mistral AI',
          url: `https://web.archive.org/web/${ts}/${terms}`,
          officialUrl: terms,
          archive: cap(ts, terms),
          language: 'en',
          slice: sliceCap,
        });
      }
    } else
      sources.push({
        key: e.src,
        text: e.id,
        title: `Mistral AI Usage Policy, PDF "${e.pdf} Usage Policy.pdf" from legal.mistral.ai`,
        publisher: 'Mistral AI',
        url: pdf(e.pdf),
        officialUrl: 'https://legal.mistral.ai/terms/usage-policy',
        archive: null,
        language: 'en',
        slice: ['Usage Policy', null],
      });
  }
  sources.push({
    key: 'x8-live',
    text: null,
    title:
      'Mistral AI legal centre, Usage Policy page with its version list, as served on 2026-11-24',
    publisher: 'Mistral AI',
    url: 'https://legal.mistral.ai/terms/usage-policy',
    archive: null,
    language: 'en',
    slice: [null, null],
    role: 'version list',
  });
  const cells = [];
  for (const [i, e] of E.entries()) {
    const read = e.ts
      ? 'Whole Usage Policy section of the captured terms page (scope, principles, prohibited content and activities, enforcement, reporting, updates).'
      : 'Whole PDF (scope, principles, prohibited content and activities, enforcement, reporting, updates).';
    const s = e.src;
    const q11 = {
      source: s,
      locator:
        'Prohibited content and activities, Illegal activities, third example',
      quote: 'such as weapons development, military and warfare',
    };
    cells.push(
      {
        text: e.id,
        question: 'Q01',
        status: 'stated',
        passages: [{ source: s, locator: 'Heading', quote: e.printed }],
        note: 'An effective date (the PDFs print the day with a full stop, as in "28. November 2025").',
      },
      nf(e.id, 'Q03', read, [
        {
          locator: 'Scope',
          reason:
            'Users include "individuals, organizations, and businesses"; a statement of who the policy covers, not a term on commercial use.',
        },
      ]),
      nf(
        e.id,
        'Q09',
        read,
        i >= 1
          ? [
              {
                locator:
                  'Illegal activities, second example (in the later wording of May 2025 and from November 2025)',
                reason:
                  "Forbids generating content that infringes third parties' rights, including intellectual property rights; not who holds rights in outputs.",
              },
            ]
          : [],
      ),
      {
        text: e.id,
        question: 'Q11',
        status: 'stated',
        passages: [q11],
        note: 'Under "Illegal activities": users must not use the products to generate content related to activities with high risk of physical harm, such as weapons development. No class of weapon is named. The term is on generating content, within the products the policy covers.',
      },
      {
        text: e.id,
        question: 'Q12',
        status: 'stated',
        passages: [q11],
        note: 'Forbids generating content related to military and warfare, listed as activities with high risk of physical harm, under "Illegal activities". The policy states no exception.',
      },
      nf(e.id, 'Q13', read, [
        {
          locator: 'Illegal activities, opening sentence',
          reason:
            'Illegal use "may be reported to law enforcement"; a statement about reporting, not a restriction on law-enforcement use.',
        },
        {
          locator: 'Privacy',
          reason:
            'Forbids generating content that invades or violates the privacy of others' +
            (i >= 3
              ? ", for instance using someone's likeness or voice without consent"
              : '') +
            '; names no surveillance, tracking, monitoring, biometric identification or policing.',
        },
      ]),
      nf(e.id, 'Q14', read, [
        {
          locator: 'Illegal activities, third example',
          reason:
            'Lists military and warfare; no exception or other terms for any class of user.',
        },
      ]),
      nf(
        e.id,
        'Q15',
        read,
        i >= 2
          ? [
              {
                locator: 'Scope, last paragraph',
                reason:
                  "Excludes products deployed on a customer's or partner's infrastructure and open-source models; a scope by deployment, not by place or person.",
              },
            ]
          : [],
      ),
      {
        text: e.id,
        question: 'Q16',
        status: 'stated',
        passages: [
          {
            source: s,
            locator: 'Our enforcement',
            quote:
              'may result in temporary suspension or permanent termination of your account',
          },
        ],
        note: 'Violations may lead to suspension or termination of the account "in accordance with our Terms of Service", and reporting to authorities; the CSAM paragraph says Mistral will terminate the account. What survives is in the Terms of Service, out of scope.',
      },
      {
        text: e.id,
        question: 'Q17',
        status: 'stated',
        passages: [
          {
            source: s,
            locator: 'Updates',
            quote:
              'We reserve the right to update this Usage Policy from time to time on our website.',
          },
        ],
        note: 'Reserves the right to update and invites users to consult the policy frequently; it does not say when an update binds. The Terms of Service, out of scope, set notice rules.',
      },
    );
    fill(cells, e.id, read);
  }
  const published = [];
  const supersedes = [];
  for (const [i, e] of E.entries()) {
    if (i === 0) continue;
    supersedes.push({
      newer: e.id,
      older: E[i - 1].id,
      basis:
        e.pdf && E[i - 1].pdf
          ? "publisher's version list"
          : 'same address serves the new text in place of the old',
      evidence: e.pdf
        ? [
            {
              source: 'x8-live',
              locator: 'Versions list (English entries)',
              paraphrase:
                'The legal centre lists the English Usage Policy versions effective from 28 November 2025, 25 March 2026 and 11 June 2026, the latest as current.',
            },
          ]
        : [
            {
              source: e.src,
              locator: 'Capture of 2025-06-04',
              paraphrase:
                'mistral.ai/terms serves the Usage Policy effective 27 May 2025 where the 2025-05-02 capture served the version effective 6 February 2025.',
            },
          ],
    });
  }
  supersedes[1].basis =
    "the 2025-11-28 edition is the earliest on the publisher's version list; mistral.ai/terms served the May 2025 edition until at least 2025-11-01";
  supersedes[1].evidence = [
    {
      source: 'x8-live',
      locator: 'Versions list',
      paraphrase:
        'Earliest English entry: version effective from 28 November 2025.',
    },
    {
      source: 'cap-x8-20251101101906',
      locator: 'Capture of 2025-11-01',
      paraphrase:
        'mistral.ai/terms still serves the Usage Policy effective 27 May 2025.',
    },
  ];
  const changes = [
    {
      id: 'mistral-usage-policy-2025-11-changes-scope',
      from: E[1].id,
      to: E[2].id,
      basis: 'document_comparison',
      derivation: 'inferred',
      questions: [],
      summary:
        "The November 2025 edition adds to its scope that the policy does not apply to Mistral AI products deployed on a customer's or partner's infrastructure, or to Mistral's open-source models and products.",
      premises: [
        'Both editions compared after normalisation (tools.mjs cmp).',
        'The scope sentence has no counterpart in the May 2025 wording; the other differences are layout and the names of the products listed.',
      ],
      evidence: [
        {
          source: E[1].src,
          locator: 'Scope',
          paraphrase:
            "The scope lists products, users, content and interactions on Mistral's platform, with no exclusion.",
        },
        {
          source: 'x8-251128',
          locator: 'Scope, last paragraph',
          quote:
            'This Usage Policy does not apply to Mistral AI Products deployed on a customer’s infrastructure, on the infrastructure of our partners, or to our open-source AI models and products.',
        },
      ],
    },
    {
      id: 'mistral-usage-policy-2026-03-changes-security',
      from: E[2].id,
      to: E[3].id,
      basis: 'document_comparison',
      derivation: 'inferred',
      questions: [],
      summary:
        "The March 2026 edition adds an example to the privacy paragraph (using someone's likeness or voice without consent) and a new paragraph on security violations (compromising security, creating malware, exploiting vulnerabilities, circumventing security protections and AI safety filters).",
      premises: [
        'Both PDFs compared after normalisation.',
        'No other wording differs apart from the date.',
      ],
      evidence: [
        {
          source: 'x8-251128',
          locator: 'Privacy; end of prohibited list',
          paraphrase:
            'The privacy paragraph has no example; there is no security paragraph.',
        },
        {
          source: 'x8-260325',
          locator: 'Privacy; Security Violations',
          paraphrase:
            'The privacy paragraph adds the likeness-or-voice example; a Security Violations paragraph follows.',
        },
      ],
    },
  ];
  const draft = {
    group: 'mistral',
    drafter: 'Claude (Opus 5.5), pack session of 2026-11-24',
    texts,
    sources,
    cells: order(cells),
    published,
    supersedes,
    changes,
    editions: [
      {
        inventory: 'X8',
        decision: 'confirmed, five editions',
        text: E.map((e) => e.id).join(', '),
        note: 'The legal centre lists three English versions (2025-11-28, 2026-03-25, 2026-06-11); captures of mistral.ai/terms hold two earlier dated editions (6 February 2025 and 27 May 2025). No separate usage policy was found before February 2025.',
      },
    ],
    omissions: [
      "Mistral's Terms of Use of 2024 (mistral.ai/terms, captures 2024-02-26 to 2025-01) list prohibited uses, including outputs about weapons development and military and warfare, inside the Terms of Use; terms of service are out of scope (decision 4).",
      'The 2026-03 to 2026-06 difference (product names Le Chat to Vibe; reporting by form instead of help centre or e-mail) bears on no question; no change record.',
      'The 2025-02 to 2025-05 difference ("our services" to "the Mistral AI Products") bears on no question; no change record.',
      'Versions in German, Spanish, French, Italian, Dutch and Polish are on the version list; only the English PDFs were read.',
    ],
    retrievalFailures: [],
    openQuestions: [
      "Successive versions that a publisher dates separately are kept as separate editions even where the wording differs only in a defined term (Mistral February and May 2025). Rule 3 is applied to re-issues for different models, not to a publisher's own successive versions. Recommended: accept.",
    ],
  };
  // published: the printed effective date doubles as the issue date only where nothing earlier is known.
  draft.published = E.map((e) => ({
    text: e.id,
    date: e.date,
    dateBasis: 'printed effective date (no separate announcement located)',
    evidence: [{ source: e.src, locator: 'Heading', quote: e.printed }],
  }));
  writeFileSync(
    join(DIR, 'drafts', 'mistral.json'),
    JSON.stringify(draft, null, 2) + '\n',
  );
}
console.log('written');
