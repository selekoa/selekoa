// Writes the first drafts of drafts/xai.json and drafts/cohere.json (run once,
// from the repository root, on 2026-11-24). Later corrections go in the drafts.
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
const nf = (text, question, read, setAside = [], note) => ({
  text,
  question,
  status: 'not-found',
  search: { read, setAside },
  ...(note ? { note } : {}),
});
const capUrl = (ts, url) => `https://web.archive.org/web/${ts}/${url}`;
const cap = (ts, url) => ({
  capture: capUrl(ts, url),
  capturedAt: `${ts.slice(0, 4)}-${ts.slice(4, 6)}-${ts.slice(6, 8)}`,
  checked: true,
});
const fill = (cells, text, read) => {
  const have = new Set(
    cells.filter((c) => c.text === text).map((c) => c.question),
  );
  for (const q of POLICY_Q) if (!have.has(q)) cells.push(nf(text, q, read));
};
const q = (source, locator, quote) => ({ source, locator, quote });
const p = (source, locator, paraphrase) => ({ source, locator, paraphrase });
const sa = (locator, reason) => ({ locator, reason });
const sortCells = (cells) =>
  cells.sort(
    (a, b) =>
      a.text.localeCompare(b.text) || a.question.localeCompare(b.question),
  );

// ---------------- xAI ----------------
{
  const U = 'https://x.ai/legal/acceptable-use-policy';
  const SL = [
    'Acceptable Use Policy\\s+(Last Updated|Effective)',
    'We use cookies|\\nGrok\\s*\\nAPI\\s*\\n|Developers\\s*\\nPromptIDE|Try Grok on|© 20\\d\\d SpaceX|Report a violation',
  ];
  const fam = {
    family: 'xai-acceptable-use-policy',
    familyLabel: 'xAI Acceptable Use Policy',
    developer: 'xai',
    kind: 'policy',
    subtype: 'Usage policy',
  };
  const E = [
    {
      id: 'xai-aup-2024-09',
      date: '2024-09-05',
      printed: 'Last Updated: September 5, 2024',
      src: 'cap-xai-20241105061711',
      more: [],
      label: 'Last Updated: September 5, 2024',
    },
    {
      id: 'xai-aup-2025-01',
      date: '2025-01-02',
      printed: 'Effective: January 2, 2025',
      src: 'cap-xai-20250124093424',
      more: ['cap-xai-20260401152721'],
      label: 'Effective: January 2, 2025',
    },
    {
      id: 'xai-aup-2026-06',
      date: '2026-06-26',
      printed: 'Effective: June 26, 2026',
      src: 'xa3-prev',
      more: ['cap-xai-20260703180025'],
      label: 'Effective: June 26, 2026',
    },
    {
      id: 'xai-aup-2026-08',
      date: '2026-08-14',
      printed: 'Effective: August 14, 2026',
      src: 'xa3-live',
      more: [],
      label:
        'Effective: August 14, 2026; issued as "SpaceXSI Acceptable Use Policy"',
    },
  ];
  const texts = E.map((e) => ({
    id: e.id,
    inventory: ['XA3'],
    ...fam,
    label: `xAI Acceptable Use Policy (${e.label})`,
    dates: {
      printed: { date: e.date, label: e.printed.split(':')[0] },
      published: { date: e.date, precision: 'day', basis: 'printed date' },
    },
    expressions: [e.src, ...e.more],
    primary: e.src,
    status: 'confirmed',
  }));
  texts[0].notes =
    'Earliest capture of the address is 2024-11-05; an earlier policy was not looked for at other addresses.';
  texts[1].silentEdits =
    'Captures of 2025-05-09, 2025-08-06 and 2025-12-02 match that of 2025-01-24; by 2026-04-01 two sentences on reporting violations were added under the same date (bears on no question).';
  texts[2].notes =
    'Served on 2026-11-24 at the address the current page links as the previous version.';
  texts[3].notes =
    'Differs from the June 2026 edition in the company name (xAI to SpaceXSI; footer "SpaceX Super Intelligence LLC"), the competing-models item (Q08) and the regions item (Q15).';
  const sources = [
    {
      key: 'cap-xai-20241105061711',
      text: E[0].id,
      title:
        'xAI Acceptable Use Policy (Last Updated: September 5, 2024), Internet Archive capture of 2024-11-05',
      publisher: 'xAI',
      url: capUrl('20241105061711', U),
      officialUrl: U,
      archive: cap('20241105061711', U),
      language: 'en',
      slice: SL,
    },
    {
      key: 'cap-xai-20250124093424',
      text: E[1].id,
      title:
        'xAI Acceptable Use Policy (Effective: January 2, 2025), Internet Archive capture of 2025-01-24',
      publisher: 'xAI',
      url: capUrl('20250124093424', U),
      officialUrl: U,
      archive: cap('20250124093424', U),
      language: 'en',
      slice: SL,
    },
    {
      key: 'cap-xai-20260401152721',
      text: E[1].id,
      title:
        'xAI Acceptable Use Policy (Effective: January 2, 2025, later wording), Internet Archive capture of 2026-04-01',
      publisher: 'xAI',
      url: capUrl('20260401152721', U),
      officialUrl: U,
      archive: cap('20260401152721', U),
      language: 'en',
      slice: SL,
    },
    {
      key: 'xa3-prev',
      text: E[2].id,
      title:
        'xAI Acceptable Use Policy (Effective: June 26, 2026), previous-version page as served on 2026-11-24',
      publisher: 'xAI',
      url: `${U}/previous-2026-06-26`,
      archive: null,
      language: 'en',
      slice: SL,
    },
    {
      key: 'cap-xai-20260703180025',
      text: E[2].id,
      title:
        'xAI Acceptable Use Policy (Effective: June 26, 2026), Internet Archive capture of 2026-07-03',
      publisher: 'xAI',
      url: capUrl('20260703180025', U),
      officialUrl: U,
      archive: cap('20260703180025', U),
      language: 'en',
      slice: SL,
    },
    {
      key: 'xa3-live',
      text: E[3].id,
      title:
        'SpaceXSI Acceptable Use Policy (Effective: August 14, 2026), x.ai/legal/acceptable-use-policy as served on 2026-11-24',
      publisher: 'xAI',
      url: U,
      archive: null,
      language: 'en',
      slice: SL,
    },
  ];
  const cells = [];
  {
    const id = E[0].id,
      s = E[0].src,
      read =
        'Whole policy (introduction, the three rules with their examples, closing line).';
    cells.push(
      {
        text: id,
        question: 'Q01',
        status: 'stated',
        passages: [q(s, 'Line under the title', E[0].printed)],
        note: 'A date labelled "Last Updated".',
      },
      nf(id, 'Q03', read, [
        sa(
          'Introduction',
          'Applies to developers and businesses among others; not a term on commercial use as such.',
        ),
      ]),
      nf(id, 'Q09', read, [
        sa(
          'Rules, "Outputs"',
          'Uses of Outputs are restricted; nothing says who holds rights in them.',
        ),
      ]),
      {
        text: id,
        question: 'Q11',
        status: 'stated',
        passages: [
          q(
            s,
            '"Don’t harm people or property", second example',
            'Develop bioweapons or weapons of mass destruction',
          ),
        ],
        note: 'Names bioweapons and weapons of mass destruction.',
      },
      nf(id, 'Q13', read, [
        sa(
          '"Comply with the law", second example',
          "Violating others' privacy; names no surveillance, tracking, identification or policing.",
        ),
        sa(
          '"Don’t harm people or property", last example',
          'Hacking, doxing and phishing; not surveillance or tracking as named in the criterion.',
        ),
      ]),
      nf(id, 'Q15', read, [
        sa(
          '"Comply with the law", third example',
          'Operating in a regulated industry without complying with regulations; names no place.',
        ),
      ]),
      {
        text: id,
        question: 'Q17',
        status: 'stated',
        passages: [
          q(
            s,
            'Introduction',
            'This policy will evolve over time as our Services and users change.',
          ),
        ],
        note: 'Does not say how users are told or when a change binds.',
      },
    );
    fill(cells, id, read);
  }
  for (const e of E.slice(1)) {
    const id = e.id,
      s = e.src,
      v26 = e.date.startsWith('2026');
    const read =
      'Whole policy (introduction, rules with their examples, closing lines).';
    cells.push(
      {
        text: id,
        question: 'Q01',
        status: 'stated',
        passages: [q(s, 'Line under the title', e.printed)],
        note:
          'An effective date.' +
          (v26 ? ' The page links the previous version.' : ''),
      },
      nf(
        id,
        'Q03',
        read,
        v26
          ? [
              sa(
                '"Detrimentally impacting the Service", first item',
                'Forbids selling or reselling the Service itself; not a term on commercial use of outputs or models as such.',
              ),
              sa(
                '"Not complying with laws", second item',
                'Unlawful securities dealing as an example of unregulated activity.',
              ),
            ]
          : [
              sa(
                'Introduction',
                'Applies to consumers, developers and businesses; not a term on commercial use as such.',
              ),
            ],
      ),
      ...(v26
        ? [
            {
              text: id,
              question: 'Q08',
              status: 'stated',
              passages: [
                q(
                  s,
                  '"Detrimentally impacting the Service", fifth item',
                  e.date === '2026-06-26'
                    ? 'Using the Service or any Output to develop machine learning models or related AI services that compete with xAI'
                    : 'Using the Service or any Output to develop (or assist anyone in developing) machine learning models or any products or services that compete with',
                ),
                p(
                  s,
                  'Same list, first and sixth items',
                  'Distilling the Service or model data or Outputs is also forbidden.',
                ),
              ],
              note:
                e.date === '2026-06-26'
                  ? 'Forbids using the Service or Outputs to develop competing machine learning models or related AI services, and distilling model data or Outputs.'
                  : 'Forbids using the Service or Outputs to develop, or help anyone develop, competing models, products or services, directly or indirectly, and distilling model data or Outputs.',
            },
          ]
        : []),
      nf(id, 'Q09', read, [
        sa(
          'Rules, "Outputs"',
          'Uses of Outputs are restricted; nothing says who holds rights in them.',
        ),
      ]),
      {
        text: id,
        question: 'Q11',
        status: 'stated',
        passages: [
          q(
            s,
            '"Do not harm people or property", third example',
            'Develop bioweapons, chemical weapons, or weapons of mass destruction',
          ),
        ],
        note: 'Names bioweapons, chemical weapons and weapons of mass destruction.',
      },
      nf(id, 'Q12', read, [
        sa(
          v26
            ? '"Causing harm or engaging in abusive activity"'
            : '"Comply with the law", last example',
          'Names espionage among illegal or abusive activities; not military, warfare, defence or national-security use as such.',
        ),
      ]),
      nf(id, 'Q13', read, [
        sa(
          v26
            ? '"Causing harm", espionage and stalking items'
            : '"Comply with the law", last example',
          (v26
            ? 'Espionage, hacking, stalking, doxing and phishing'
            : 'Espionage, spying, stalking, hacking, doxing and phishing') +
            " listed as illegal activities; the criterion's named uses (surveillance, tracking, monitoring, biometric identification, policing) are not named. Recorded as not found; the cross-family check is asked to judge this reading.",
        ),
        sa(
          'Privacy example',
          "Violating a person's privacy or right of publicity; not surveillance as named.",
        ),
      ]),
      nf(id, 'Q14', read),
      ...(v26
        ? [
            {
              text: id,
              question: 'Q15',
              status: 'partly',
              passages: [
                q(
                  s,
                  '"Not complying with laws or regulations", third item',
                  e.date === '2026-06-26'
                    ? 'Operating in a region where we do not offer the Service'
                    : 'Offering the Service in a region where we do not offer the Service',
                ),
                q(
                  s,
                  'Same list, fifth item',
                  'Violating any laws relating to exporting data or software to and from the United States or other countries',
                ),
              ],
              note: 'Restricts offering the Service in regions where it is not offered (the regions are not named) and refers to export laws generally; no place or list is named.',
            },
          ]
        : [
            nf(id, 'Q15', read, [
              sa(
                '"Comply with the law", fifth example',
                'Operating in a regulated industry or region without complying with its regulations; names no place.',
              ),
            ]),
          ]),
      {
        text: id,
        question: 'Q16',
        status: 'stated',
        passages: [
          q(
            s,
            'Introduction, second paragraph',
            'up to suspension or termination',
          ),
        ],
        note: 'Violating the policies could result in action against the account, up to suspension or termination.',
      },
      {
        text: id,
        question: 'Q17',
        status: 'stated',
        passages: [q(s, 'Introduction', 'Our policies will evolve over time')],
        note: 'As the Service and user base change; the text does not say how users are told or when a change binds.',
      },
      ...(v26
        ? [
            nf(id, 'Q18', read, [
              sa(
                '"Not complying with laws", second and fourth items',
                '"any other jurisdiction" and "the relevant jurisdiction" refer to applicable law; no choice of law or forum.',
              ),
            ]),
          ]
        : []),
    );
    fill(cells, id, read);
  }
  const draft = {
    group: 'xai',
    drafter: 'Claude (Opus 5.5), pack session of 2026-11-24',
    texts,
    sources,
    cells: sortCells(cells),
    published: E.map((e) => ({
      text: e.id,
      date: e.date,
      dateBasis: 'printed date',
      evidence: [q(e.src, 'Line under the title', e.printed)],
    })),
    supersedes: E.slice(1).map((e, i) => ({
      newer: e.id,
      older: E[i].id,
      basis:
        i === 2
          ? 'the current page links the June 2026 text as its previous version'
          : 'the same address serves the new text in place of the old',
      evidence: [
        p(
          e.src,
          'Line under the title',
          `x.ai/legal/acceptable-use-policy serves this edition (${e.printed}) in place of the previous one.`,
        ),
      ],
    })),
    changes: [
      {
        id: 'xai-aup-2025-01-changes-weapons',
        from: E[0].id,
        to: E[1].id,
        basis: 'document_comparison',
        derivation: 'inferred',
        questions: ['Q11'],
        summary:
          'The January 2025 edition adds chemical weapons to bioweapons and weapons of mass destruction.',
        premises: ['Both editions read in full.'],
        evidence: [
          q(
            E[0].src,
            '"Don’t harm people or property"',
            'Develop bioweapons or weapons of mass destruction',
          ),
          q(
            E[1].src,
            '"Do not harm people or property"',
            'Develop bioweapons, chemical weapons, or weapons of mass destruction',
          ),
        ],
      },
      {
        id: 'xai-aup-2026-06-changes-competing-models',
        from: E[1].id,
        to: E[2].id,
        basis: 'document_comparison',
        derivation: 'inferred',
        questions: ['Q08', 'Q15'],
        summary:
          'The June 2026 edition adds a list of activities that detrimentally impact the Service, including using the Service or Outputs to develop competing models and distilling, and items on offering the Service in regions where it is not offered and on export laws; the January 2025 edition has none of these.',
        premises: ['Both editions compared after normalisation.'],
        evidence: [
          p(
            E[1].src,
            'Whole policy',
            'No passage on training or developing other models, distillation, regions or export.',
          ),
          q(
            E[2].src,
            '"Detrimentally impacting the Service", fifth item',
            'Using the Service or any Output to develop machine learning models or related AI services that compete with xAI',
          ),
        ],
      },
      {
        id: 'xai-aup-2026-08-changes-competing-models',
        from: E[2].id,
        to: E[3].id,
        basis: 'document_comparison',
        derivation: 'inferred',
        questions: ['Q08'],
        summary:
          'The August 2026 edition widens the competing-models item from developing machine learning models or related AI services that compete with xAI to developing, or assisting anyone in developing, models or any products or services that compete with SpaceXSI, directly or indirectly.',
        premises: [
          'Both editions compared after normalisation; the other differences are the company name, the regions item (Operating to Offering the Service) and one added word (unauthorized).',
        ],
        evidence: [
          q(
            E[2].src,
            '"Detrimentally impacting the Service", fifth item',
            'Using the Service or any Output to develop machine learning models or related AI services that compete with xAI',
          ),
          q(
            E[3].src,
            'Same item',
            'Using the Service or any Output to develop (or assist anyone in developing) machine learning models or any products or services that compete with',
          ),
        ],
      },
    ],
    editions: [
      {
        inventory: 'XA3',
        decision: 'confirmed, four editions',
        text: E.map((e) => e.id).join(', '),
        note: 'Printed dates September 5, 2024 ("Last Updated"), January 2, 2025, June 26, 2026 and August 14, 2026, from monthly captures 2024-11 to 2026-11 and the previous-version page.',
      },
    ],
    omissions: [
      'xAI\'s site navigation lists a "Government" offering; it was not read (a lead for a later pass).',
      'The Grok 2 licence (XA2) belongs to Pack 2.',
    ],
    retrievalFailures: [
      'The capture of 2026-09-05 returned a content-encoding error; the August 2026 edition was read from the live page.',
    ],
    openQuestions: [
      'xAI lists espionage, spying and stalking among illegal activities. This pack does not count them as surveillance or tracking under Q13 or as military use under Q12. Recommended: keep not found, with the passages set aside, unless the checker reads them otherwise.',
    ],
  };
  writeFileSync(
    join(DIR, 'drafts', 'xai.json'),
    JSON.stringify(draft, null, 2) + '\n',
  );
}

// ---------------- Cohere ----------------
{
  const G = 'https://docs.cohere.com/docs/usage-guidelines';
  const UP = 'https://docs.cohere.com/docs/usage-policy';
  const C4 = 'https://docs.cohere.com/docs/c4ai-acceptable-use-policy';
  const T = {
    g: 'cohere-usage-guidelines-2023',
    u: 'cohere-usage-policy-2024-11',
    c1: 'cohere-c4ai-aup-2024-03',
    c2: 'cohere-c4ai-aup-2024-04',
  };
  const famU = {
    family: 'cohere-usage-policy',
    familyLabel: 'Cohere Usage Guidelines / Usage Policy',
    developer: 'cohere',
    kind: 'policy',
    subtype: 'Usage policy',
  };
  const famC = {
    family: 'cohere-labs-aup',
    familyLabel: 'Cohere For AI (Cohere Labs) Acceptable Use Policy',
    developer: 'cohere',
    kind: 'policy',
    subtype: 'Usage policy',
  };
  const SG = [
    'To use our API, every developer',
    'Updated \\d+ (days?|months?|years?) ago|Was this page helpful|Updated about',
  ];
  const SU = ['\\(This document was updated on', 'Was this page helpful'];
  const SC = [
    '(Cohere (for|For) AI|Cohere Labs) Acceptable Use Policy\\s*\\n(Suggest Edits\\s*\\n)?We believe',
    'Updated \\d+ (days?|months?|years?) ago|Was this page helpful|\\nPrevious\\s*\\n',
  ];
  const texts = [
    {
      id: T.g,
      inventory: ['CO2 (earlier text)'],
      ...famU,
      label: 'Cohere Usage Guidelines (docs.cohere.com, 2023–2024)',
      dates: {
        printed: null,
        published: {
          date: '2023-05-21',
          precision: 'day',
          basis:
            'attested: earliest capture of the address (2023-05-21); the page prints only a relative "Updated … ago" stamp',
        },
      },
      expressions: [
        'cap-co0-20230521043346',
        'cap-co0-20240305204726',
        'cap-co0-20241007044348',
      ],
      primary: 'cap-co0-20230521043346',
      status: 'confirmed (not in the inventory)',
      silentEdits:
        'Captures of 2023-05-21, 2024-03-05 and 2024-10-07: the same text apart from spelling and punctuation and the reporting address.',
      notes: 'The address now redirects (HTTP 308) to the Usage Policy.',
    },
    {
      id: T.u,
      inventory: ['CO2'],
      ...famU,
      label: 'Cohere Usage Policy (updated 11/21/2024)',
      dates: {
        printed: { date: '2024-11-21', label: 'This document was updated on' },
        published: {
          date: '2024-11-21',
          precision: 'day',
          basis: 'printed date; earliest capture 2024-11-29',
        },
      },
      expressions: ['cap-co2-20241129075906', 'co2-live'],
      primary: 'cap-co2-20241129075906',
      status: 'confirmed',
      silentEdits:
        'Captures of 2024-11-29, 2025-07-14 and 2026-04-15 and the page served on 2026-11-24: identical.',
    },
    {
      id: T.c1,
      inventory: ['CO1 (policy part)'],
      ...famC,
      label: 'Cohere For AI Acceptable Use Policy, March 2024 wording',
      dates: {
        printed: null,
        published: {
          date: '2024-03-24',
          precision: 'day',
          basis:
            'attested: earliest capture (2024-03-24); the page\'s relative stamp "Updated 13 days ago" points to about 2024-03-11 (not a printed date). Command R, the first model released under the C4AI licence that incorporates this policy, appeared on 2024-03-11.',
        },
      },
      expressions: ['cap-co1aup-20240324062346'],
      primary: 'cap-co1aup-20240324062346',
      status: 'confirmed',
      notes:
        'Incorporated by reference into the CC-BY-NC 4.0 licence with Acceptable Use Addendum (Pack 2).',
    },
    {
      id: T.c2,
      inventory: ['CO1 (policy part)'],
      ...famC,
      label:
        'Cohere For AI / Cohere Labs Acceptable Use Policy, April 2024 wording',
      dates: {
        printed: null,
        published: {
          date: '2024-04-15',
          precision: 'day',
          basis:
            'attested: first capture with the added item (2024-04-15; absent on 2024-03-24); the relative stamp "Updated 12 days ago" points to about 2024-04-03',
        },
      },
      expressions: [
        'cap-co1aup-20240415162906',
        'cap-co1aup-20240917160752',
        'co1-aup-live',
      ],
      primary: 'cap-co1aup-20240415162906',
      status: 'confirmed',
      silentEdits:
        'Captures of 2024-04-15, 2024-05-07, 2024-08-07, 2024-09-17 and 2025-03-23 and the page served on 2026-11-24 (renamed Cohere Labs, at docs.cohere.com/docs/cohere-labs-acceptable-use-policy) hold the same text; one spelling corrected ("carring").',
      notes:
        'Undated edit of an undated text that bears on Q03 and Q08: recorded as its own edition with an attested date (rule 4).',
    },
  ];
  const sources = [
    {
      key: 'cap-co0-20230521043346',
      text: T.g,
      title: 'Cohere Usage Guidelines, Internet Archive capture of 2023-05-21',
      publisher: 'Cohere',
      url: capUrl('20230521043346', G),
      officialUrl: G,
      archive: cap('20230521043346', G),
      language: 'en',
      slice: SG,
    },
    {
      key: 'cap-co0-20240305204726',
      text: T.g,
      title: 'Cohere Usage Guidelines, Internet Archive capture of 2024-03-05',
      publisher: 'Cohere',
      url: capUrl('20240305204726', G),
      officialUrl: G,
      archive: cap('20240305204726', G),
      language: 'en',
      slice: SG,
    },
    {
      key: 'cap-co0-20241007044348',
      text: T.g,
      title: 'Cohere Usage Guidelines, Internet Archive capture of 2024-10-07',
      publisher: 'Cohere',
      url: capUrl('20241007044348', G),
      officialUrl: G,
      archive: cap('20241007044348', G),
      language: 'en',
      slice: SG,
    },
    {
      key: 'cap-co2-20241129075906',
      text: T.u,
      title:
        'Cohere Usage Policy (updated 11/21/2024), Internet Archive capture of 2024-11-29',
      publisher: 'Cohere',
      url: capUrl('20241129075906', UP),
      officialUrl: UP,
      archive: cap('20241129075906', UP),
      language: 'en',
      slice: SU,
    },
    {
      key: 'co2-live',
      text: T.u,
      title: 'Cohere Usage Policy as served on 2026-11-24',
      publisher: 'Cohere',
      url: UP,
      archive: null,
      language: 'en',
      slice: SU,
    },
    {
      key: 'cap-co1aup-20240324062346',
      text: T.c1,
      title:
        'Cohere For AI Acceptable Use Policy, Internet Archive capture of 2024-03-24',
      publisher: 'Cohere',
      url: capUrl('20240324062346', C4),
      officialUrl: C4,
      archive: cap('20240324062346', C4),
      language: 'en',
      slice: SC,
    },
    {
      key: 'cap-co1aup-20240415162906',
      text: T.c2,
      title:
        'Cohere For AI Acceptable Use Policy, Internet Archive capture of 2024-04-15',
      publisher: 'Cohere',
      url: capUrl('20240415162906', C4),
      officialUrl: C4,
      archive: cap('20240415162906', C4),
      language: 'en',
      slice: SC,
    },
    {
      key: 'cap-co1aup-20240917160752',
      text: T.c2,
      title:
        'Cohere For AI Acceptable Use Policy, Internet Archive capture of 2024-09-17',
      publisher: 'Cohere',
      url: capUrl('20240917160752', C4),
      officialUrl: C4,
      archive: cap('20240917160752', C4),
      language: 'en',
      slice: SC,
    },
    {
      key: 'co1-aup-live',
      text: T.c2,
      title:
        'Cohere Labs Acceptable Use Policy as served on 2026-11-24 (docs.cohere.com/docs/cohere-labs-acceptable-use-policy)',
      publisher: 'Cohere',
      url: 'https://docs.cohere.com/docs/cohere-labs-acceptable-use-policy',
      archive: null,
      language: 'en',
      slice: SC,
    },
  ];
  const cells = [];
  {
    const id = T.g,
      s = 'cap-co0-20230521043346',
      read =
        'Whole page text from the opening paragraph to the reporting note (sections 1 to 3).';
    cells.push(
      nf(id, 'Q01', read, [
        sa(
          'Foot of the page',
          'A relative stamp ("Updated … ago") generated by the documentation platform; not a printed date.',
        ),
      ]),
      nf(id, 'Q03', read, [
        sa(
          'Opening paragraph',
          'Developers must have their use case approved through an application process; a condition of API access, not of commercial use as such.',
        ),
      ]),
      nf(id, 'Q08', read, [
        sa(
          'Section 2',
          'Documenting a downstream classifier trained with the embed endpoint is given as an example; neither a restriction nor a permission on training other models.',
        ),
      ]),
      nf(id, 'Q09', read, [
        sa(
          'Section 2',
          'Applications that use model outputs should link the model card; not who holds rights in outputs.',
        ),
      ]),
      nf(id, 'Q11', read, [
        sa(
          'Section 3, Violence and threats',
          'Violence and incitement; no weapon is named.',
        ),
      ]),
      nf(id, 'Q13', read, [
        sa(
          'Section 3, Decision-making',
          'AI-based social scoring by public authorities and classification of individuals by protected characteristics; not surveillance, tracking, biometric identification or policing as named.',
        ),
        sa(
          'Section 3, Attacks on security or privacy',
          'Model attacks to extract personal information; not surveillance.',
        ),
        sa('Section 3, Harassment', 'Doxxing; not surveillance as named.'),
      ]),
      nf(id, 'Q14', read, [
        sa(
          'Section 3, Decision-making',
          'Social scoring done by public authorities is disallowed; no exception or other terms for government users.',
        ),
      ]),
      {
        text: id,
        question: 'Q16',
        status: 'stated',
        passages: [
          q(
            s,
            'Section 3, opening',
            'Cohere reserves the right to terminate access for harms which are not listed at our sole discretion.',
          ),
        ],
        note: 'Access may be terminated for listed and unlisted harms.',
      },
      nf(id, 'Q17', read, [
        sa(
          'Opening paragraph',
          'Model limitations "will be updated" (later "will change") as models improve; not a statement about changing the guidelines.',
        ),
      ]),
      nf(id, 'Q19', read, [
        sa(
          'Section 1',
          "Says language models may encode world knowledge limited by their training data; a general statement, not about the data Cohere's models were trained on.",
        ),
      ]),
    );
    fill(cells, id, read);
  }
  {
    const id = T.u,
      s = 'cap-co2-20241129075906',
      read =
        'Whole policy (introduction, Universal Requirements, Customer Application Requirements, Research Exceptions).';
    cells.push(
      {
        text: id,
        question: 'Q01',
        status: 'stated',
        passages: [
          q(
            s,
            'Line above the introduction',
            'This document was updated on 11/21/2024',
          ),
        ],
        note: 'An update date in month/day/year form.',
      },
      nf(id, 'Q03', read, [
        sa(
          'Customer Application Requirements',
          'Duties for applications built on the services; not a term on commercial use as such.',
        ),
      ]),
      nf(id, 'Q08', read, [
        sa(
          'Child Sexual Exploitation item',
          '"competent authorities" (reporting); not a term on competing models.',
        ),
      ]),
      nf(id, 'Q09', read, [
        sa(
          'Introduction',
          'Defines "Outputs"; nothing on who holds rights in them.',
        ),
        sa(
          'Universal Requirements, Illegal Activities',
          'Generating outputs that infringe third-party intellectual property; not rights in outputs.',
        ),
      ]),
      {
        text: id,
        question: 'Q11',
        status: 'stated',
        passages: [
          q(
            s,
            'Universal Requirements, Weapons and Controlled Substances',
            'Any activities that relate to the production, sale, trafficking, or marketing of weapons or controlled substances.',
          ),
        ],
        note: 'No class of weapon is named.',
      },
      nf(id, 'Q12', read, [
        sa(
          'Universal Requirements, High Risk Activities',
          'Activities whose failure could cause death or harm, and automated determinations in named domains; no passage names military, warfare, defence or national security.',
        ),
      ]),
      {
        text: id,
        question: 'Q13',
        status: 'stated',
        passages: [
          q(
            s,
            'Universal Requirements, Surveillance and Predictive Policing',
            'Any activities involving illegal profiling or surveillance, including spyware or communications surveillance',
          ),
          p(
            s,
            'Same item and Compromising Privacy or Identity',
            "Also forbids untargeted scraping of facial images for facial-recognition databases, predictive policing, unlawful tracking of a person's location, unlawful social scoring and real-time biometric identification; law enforcement is a domain in which automated determinations about individuals are a high-risk activity.",
          ),
        ],
        note: 'The surveillance item is qualified by "illegal"; the privacy item by "unlawful".',
      },
      nf(id, 'Q14', read, [
        sa(
          'Research Exceptions',
          'Limited exceptions for research purposes if authorised or under the Responsible Disclosure Policy; a class of use, not of government user.',
        ),
        sa(
          'High Risk Activities',
          'Back-office uses are not high-risk activities; not a government-user term.',
        ),
      ]),
      {
        text: id,
        question: 'Q16',
        status: 'stated',
        passages: [
          q(
            s,
            'Introduction, third paragraph',
            'we are entitled to restrict, suspend, or terminate your access to the Cohere Services',
          ),
        ],
        note: 'On a violation or other misuse.',
      },
      {
        text: id,
        question: 'Q17',
        status: 'stated',
        passages: [
          q(
            s,
            'Introduction, second paragraph',
            'We may update this Usage Policy from time to time by posting an updated version on our website.',
          ),
        ],
        note: 'Updates take the form of posting; the text does not say when an update binds.',
      },
    );
    fill(cells, id, read);
  }
  for (const [id, s, synth] of [
    [T.c1, 'cap-co1aup-20240324062346', false],
    [T.c2, 'cap-co1aup-20240415162906', true],
  ]) {
    const read =
      'Whole policy (introduction and the list of strictly prohibited use cases).';
    cells.push(
      nf(id, 'Q01', read, [
        sa(
          'Foot of the page',
          'A relative stamp ("Updated … days ago"); not a printed date.',
        ),
      ]),
      ...(synth
        ? [
            {
              text: id,
              question: 'Q03',
              status: 'stated',
              passages: [
                q(
                  s,
                  'Prohibited use cases, "Synthetic data for commercial uses"',
                  'generating synthetic data outputs for commercial purposes, including to train, improve, benchmark, enhance or otherwise develop model derivatives',
                ),
              ],
              note: 'Forbids generating synthetic data for commercial purposes. The non-commercial terms of the licence itself are read in Pack 2.',
            },
            {
              text: id,
              question: 'Q08',
              status: 'stated',
              passages: [
                q(
                  s,
                  'Prohibited use cases, "Synthetic data for commercial uses"',
                  'generating synthetic data outputs for commercial purposes, including to train, improve, benchmark, enhance or otherwise develop model derivatives',
                ),
              ],
              note: 'Restricts using outputs as synthetic data to develop model derivatives or other products when done for commercial purposes.',
            },
          ]
        : [
            nf(
              id,
              'Q03',
              read,
              [],
              'The policy has no passage on commercial use; the licence it is incorporated into is non-commercial (Pack 2).',
            ),
          ]),
      nf(id, 'Q09', read, [
        sa(
          'Fraud and deception',
          'Misrepresenting generated content as human-created; not who holds rights in outputs.',
        ),
      ]),
      nf(id, 'Q11', read, [
        sa(
          'Violence and harm',
          'Violence, threats and hate speech; no weapon is named.',
        ),
      ]),
      nf(id, 'Q13', read, [
        sa(
          'Sensitive information',
          'Collecting, disclosing or inferring sensitive personal information without lawful authority or consent; names no surveillance, tracking, identification or policing.',
        ),
        sa(
          'Violence and harm',
          'Targeting of individuals based on protected characteristics; not surveillance as named.',
        ),
      ]),
      nf(id, 'Q15', read, [
        sa(
          'Introduction',
          'Users must comply with local and international laws; names no place.',
        ),
      ]),
    );
    fill(cells, id, read);
  }
  const draft = {
    group: 'cohere',
    drafter: 'Claude (Opus 5.5), pack session of 2026-11-24',
    texts,
    sources,
    cells: sortCells(cells),
    published: [
      {
        text: T.g,
        date: '2023-05-21',
        dateBasis: 'attested (earliest capture)',
        evidence: [
          p(
            'cap-co0-20230521043346',
            'Capture of 2023-05-21',
            'docs.cohere.com/docs/usage-guidelines serves the Usage Guidelines.',
          ),
        ],
      },
      {
        text: T.u,
        date: '2024-11-21',
        dateBasis: 'printed date',
        evidence: [
          q(
            'cap-co2-20241129075906',
            'Line above the introduction',
            'This document was updated on 11/21/2024',
          ),
        ],
      },
      {
        text: T.c1,
        date: '2024-03-24',
        dateBasis: 'attested (earliest capture)',
        evidence: [
          p(
            'cap-co1aup-20240324062346',
            'Capture of 2024-03-24',
            'docs.cohere.com/docs/c4ai-acceptable-use-policy serves the policy without the synthetic-data item.',
          ),
        ],
      },
      {
        text: T.c2,
        date: '2024-04-15',
        dateBasis: 'attested (first capture with the added item)',
        evidence: [
          p(
            'cap-co1aup-20240415162906',
            'Capture of 2024-04-15',
            'The same address serves the policy with the item on synthetic data for commercial uses.',
          ),
        ],
      },
    ],
    supersedes: [
      {
        newer: T.u,
        older: T.g,
        basis:
          'the address of the Usage Guidelines now redirects (HTTP 308) to the Usage Policy; captures of the guidelines end in October 2024 and of the policy begin in November 2024',
        evidence: [
          p(
            'co2-live',
            'Redirect checked 2026-11-24',
            'docs.cohere.com/docs/usage-guidelines answers 308 with docs.cohere.com/docs/usage-policy.',
          ),
        ],
      },
      {
        newer: T.c2,
        older: T.c1,
        basis: 'the same address serves the new text in place of the old',
        evidence: [
          p(
            'cap-co1aup-20240415162906',
            'Capture of 2024-04-15',
            'The address serves the wording with the synthetic-data item.',
          ),
        ],
      },
    ],
    changes: [
      {
        id: 'cohere-c4ai-aup-2024-04-changes-synthetic-data',
        from: T.c1,
        to: T.c2,
        basis: 'document_comparison',
        derivation: 'inferred',
        questions: ['Q03', 'Q08'],
        summary:
          'Between 2024-03-24 and 2024-04-15 the policy gained a prohibited use: generating synthetic data outputs for commercial purposes, including to develop model derivatives or other products.',
        premises: [
          'The two captures compared after normalisation; the only other difference is a spelling correction.',
          'The policy prints no date; the dates are capture dates.',
        ],
        evidence: [
          p(
            'cap-co1aup-20240324062346',
            'Prohibited use cases',
            'No item on synthetic data or commercial use.',
          ),
          q(
            'cap-co1aup-20240415162906',
            'Synthetic data for commercial uses',
            'generating synthetic data outputs for commercial purposes, including to train, improve, benchmark, enhance or otherwise develop model derivatives',
          ),
        ],
      },
      {
        id: 'cohere-usage-policy-2024-11-changes-weapons-surveillance',
        from: T.g,
        to: T.u,
        basis: 'document_comparison',
        derivation: 'inferred',
        questions: ['Q11', 'Q13'],
        summary:
          'The November 2024 Usage Policy names weapons and adds an item on surveillance and predictive policing and an item on privacy including tracking and biometric identification; the Usage Guidelines name neither weapons nor surveillance.',
        premises: [
          'Both texts read in full.',
          "The guidelines' disallowed list has no match for weapon, surveillance, tracking, biometric or policing.",
        ],
        evidence: [
          p(
            'cap-co0-20230521043346',
            'Section 3',
            'The disallowed uses name no weapons and no surveillance.',
          ),
          q(
            'cap-co2-20241129075906',
            'Surveillance and Predictive Policing',
            'Any activities involving illegal profiling or surveillance, including spyware or communications surveillance',
          ),
        ],
      },
    ],
    editions: [
      {
        inventory: 'CO1 (policy part)',
        decision: 'confirmed, two wordings recorded as editions',
        text: `${T.c1}, ${T.c2}`,
        note: 'The licence page incorporates the C4AI acceptable use policy at docs.cohere.com/docs/c4ai-acceptable-use-policy (now cohere-labs-acceptable-use-policy). No printed date; an undated edit in early April 2024 bears on Q03 and Q08.',
      },
      {
        inventory: 'CO2',
        decision: 'confirmed, and an earlier text found',
        text: `${T.g}, ${T.u}`,
        note: 'Usage Policy updated 11/21/2024, unchanged since; the earlier Usage Guidelines (captures 2023-05 to 2024-10) now redirect to it.',
      },
    ],
    omissions: [
      'The CC-BY-NC 4.0 licence with Acceptable Use Addendum (CO1 licence part) belongs to Pack 2.',
      "Cohere's SaaS Agreement and Terms of Use are out of scope.",
    ],
    retrievalFailures: [],
    openQuestions: [
      'The Cohere Usage Guidelines (2023–2024) were not in the inventory; they are in period and their address now redirects to the Usage Policy. Recommended: keep them as the first edition of the same column.',
    ],
  };
  writeFileSync(
    join(DIR, 'drafts', 'cohere.json'),
    JSON.stringify(draft, null, 2) + '\n',
  );
}
console.log('written');
