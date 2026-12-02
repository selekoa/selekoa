// Writes the first draft of drafts/anthropic.json (run once, from the
// repository root, on 2026-11-24). Later corrections are made in the draft.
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
const fill = (cells, text, read, qs) => {
  const have = new Set(
    cells.filter((c) => c.text === text).map((c) => c.question),
  );
  for (const q of qs) if (!have.has(q)) cells.push(nf(text, q, read));
};
const q = (source, locator, quote) => ({ source, locator, quote });
const p = (source, locator, paraphrase) => ({ source, locator, paraphrase });
const AUP = 'https://www.anthropic.com/legal/aup';
const CON = 'https://console.anthropic.com/legal/aup';
const SL = [
  'Effective\\s*[A-Z][a-z]+ \\d{1,2}, 20\\d\\d',
  '\\n(- )?(Product|Products|Claude)\\s*\\n(- )?(Claude|API|Overview|Research)|\\nResearch\\s*\\n\\s*Policy\\s*\\n',
];
const fam = {
  family: 'anthropic-usage-policy',
  familyLabel: 'Anthropic Acceptable Use Policy / Usage Policy',
  developer: 'anthropic',
  kind: 'policy',
  subtype: 'Usage policy',
};
const famS = {
  family: 'anthropic-government-statements',
  familyLabel: 'Anthropic statements on government and national-security use',
  developer: 'anthropic',
  kind: 'qualifying statement',
  subtype: 'Web page',
};
const T = {
  a0: 'anthropic-aup-2023-07',
  a1: 'anthropic-aup-2023-09',
  a2: 'anthropic-usage-policy-2024-06-06',
  a3: 'anthropic-usage-policy-2024-06-26',
  a4: 'anthropic-usage-policy-2025-09',
  a5: 'anthropic-usage-policy-2026-11',
  g24: 'anthropic-government-access-2024-06',
  gov: 'anthropic-claude-gov-2025-06',
  dow: 'anthropic-department-of-war-statement-2026-02',
};
const texts = [
  {
    id: T.a0,
    inventory: ['A0'],
    ...fam,
    label: 'Acceptable Use Policy, Version 1.3 (Effective July 8, 2023)',
    dates: {
      printed: {
        date: '2023-07-08',
        label: 'Effective (with "Version 1.3")',
      },
      effective: { date: '2023-07-08', precision: 'day', basis: 'printed' },
      published: {
        date: '2023-07-11',
        precision: 'day',
        basis:
          "attested: earliest capture of console.anthropic.com/legal/aup (2023-07-11), rendered in the in-app browser; not on Anthropic's version history",
      },
    },
    expressions: ['cap-ant-console-20230711140126'],
    primary: 'cap-ant-console-20230711140126',
    status: 'confirmed',
    silentEdits:
      'The rendered capture of 2023-09-13 01:42 still opens with Version 1.3, Effective July 8, 2023.',
    notes:
      "Version 1.3 implies earlier versions; none was located (the 2023-03-07 capture of anthropic.com/aup is a script shell). Text saved from the in-app browser render (the capture's raw HTML holds only a script shell).",
  },
  {
    id: T.a1,
    inventory: ['A1'],
    ...fam,
    label: 'Acceptable Use Policy, Version 1.4 (Effective September 15, 2023)',
    dates: {
      printed: {
        date: '2023-09-15',
        label: 'Effective (with "Version 1.4" on the console page)',
      },
      effective: {
        date: '2023-09-15',
        precision: 'day',
        basis: 'printed; version history',
      },
      published: {
        date: '2023-09-15',
        precision: 'day',
        basis:
          'printed effective date and version history; earliest capture with it 2023-09-27 (console, rendered)',
      },
    },
    expressions: ['cap-ant-20240221160247', 'cap-ant-20240501171927'],
    primary: 'cap-ant-20240221160247',
    status: 'confirmed',
    silentEdits:
      'The console capture of 2023-09-27, rendered in the in-app browser, and the www.anthropic.com capture of 2024-02-21 hold the same 1,066 words (SHA-256 of the lower-cased word sequence 3a6b11df…, computed on both). The www capture of 2024-05-01 still prints the same date.',
    notes:
      'Read from the www.anthropic.com/legal/aup capture, whose raw HTML holds the text.',
  },
  {
    id: T.a2,
    inventory: ['A2'],
    ...fam,
    label:
      'Usage Policy (Effective June 6, 2024; posted as updated May 10, 2024)',
    dates: {
      printed: {
        date: '2024-06-06',
        label: 'Effective; a notice also prints "Updated May 10, 2024"',
      },
      effective: {
        date: '2024-06-06',
        precision: 'day',
        basis: 'printed; version history',
      },
      published: {
        date: '2024-05-10',
        precision: 'day',
        basis:
          'printed notice "Version Updated May 10, 2024"; first capture with the text 2024-05-13',
      },
    },
    expressions: ['cap-ant-20240513052447', 'cap-ant-20240608174645'],
    primary: 'cap-ant-20240513052447',
    status: 'confirmed',
    silentEdits:
      'Captures of 2024-05-13 and 2024-06-08: identical policy text.',
    notes:
      'Renamed from Acceptable Use Policy to Usage Policy ("also referred to as" the AUP).',
  },
  {
    id: T.a3,
    inventory: ['A3'],
    ...fam,
    label:
      'Usage Policy (version of June 26, 2024; the page still prints "Effective June 6, 2024")',
    dates: {
      printed: {
        date: '2024-06-06',
        label: 'Effective (unchanged from the previous edition)',
      },
      effective: {
        date: '2024-06-26',
        precision: 'day',
        basis:
          "Anthropic's version history lists a version effective 2024-06-26; the text with the governmental-customers passage first appears between the captures of 2024-06-24 23:04 (absent) and 2024-06-27 14:10 (present)",
      },
      published: {
        date: '2024-06-26',
        precision: 'day',
        basis:
          "version history; Anthropic's post on government access is dated the same day",
      },
    },
    expressions: ['cap-ant-20240627141051', 'cap-ant-20250815062443'],
    primary: 'cap-ant-20240627141051',
    status: 'confirmed',
    silentEdits:
      'Captures of 2024-06-27, 2024-07-13 and 2025-08-15: identical policy text, all printing "Effective June 6, 2024".',
    notes:
      'Differs from the June 6 text by the paragraph on contracts with governmental customers and the removal of the notice about the May update. The printed date was not changed; the edition date comes from the version history.',
  },
  {
    id: T.a4,
    inventory: ['A4'],
    ...fam,
    label: 'Usage Policy (Effective September 15, 2025)',
    dates: {
      printed: { date: '2025-09-15', label: 'Effective' },
      effective: {
        date: '2025-09-15',
        precision: 'day',
        basis: 'printed; version history',
      },
      published: {
        date: '2025-08-15',
        precision: 'day',
        basis:
          'Anthropic\'s post "Usage Policy update" of Aug 15, 2025, which says the changes take effect on September 15, 2025; captures from 2025-08-18 serve the new text',
      },
    },
    expressions: [
      'cap-ant-20250918204733',
      'cap-ant-20250818195357',
      'cap-ant-20261001070215',
    ],
    primary: 'cap-ant-20250918204733',
    status: 'confirmed',
    silentEdits:
      'Captures of 2025-08-18, 2025-09-18 and 2026-10-01: identical policy text (navigation differs).',
  },
  {
    id: T.a5,
    inventory: ['A5'],
    ...fam,
    label: 'Usage Policy (Effective Nov 12, 2026)',
    dates: {
      printed: { date: '2026-11-12', label: 'Effective' },
      effective: {
        date: '2026-11-12',
        precision: 'day',
        basis: 'printed; version history',
      },
      published: {
        date: '2026-10-08',
        precision: 'day',
        basis:
          'Anthropic\'s post "2026 Usage Policy update" of Oct 8, 2026, which says the updated policy takes effect on November 12',
      },
    },
    expressions: ['a5-live', 'a5-pdf', 'cap-ant-20261112235406'],
    primary: 'a5-live',
    status: 'confirmed',
    silentEdits:
      'The capture of 2026-11-12 23:54 and the page served on 2026-11-24 hold the same text; the PDF linked from the version history is the same edition.',
    notes:
      'The version history on the page (served 2026-11-24) lists five versions, all under one region identifier: 2023-09-15, 2024-06-06, 2024-06-26, 2025-09-15, 2026-11-12. No regional edition was found.',
  },
  {
    id: T.g24,
    inventory: ['A6'],
    ...famS,
    label: '“Expanding access to Claude for government” (Anthropic news)',
    dates: {
      printed: { date: '2024-06-26', label: 'date on the post' },
      published: {
        date: '2024-06-26',
        precision: 'day',
        basis: 'printed date',
      },
    },
    expressions: ['a6-gov2024'],
    primary: 'a6-gov2024',
    status: 'confirmed',
  },
  {
    id: T.gov,
    inventory: ['A6'],
    ...famS,
    label:
      '“Claude Gov models for U.S. national security customers” (Anthropic news)',
    dates: {
      printed: { date: '2025-06-06', label: 'date on the post' },
      published: {
        date: '2025-06-06',
        precision: 'day',
        basis: 'printed date',
      },
    },
    expressions: ['a6-claudegov'],
    primary: 'a6-claudegov',
    status: 'confirmed',
  },
  {
    id: T.dow,
    inventory: ['A6'],
    ...famS,
    label:
      '“Statement from Dario Amodei on our discussions with the Department of War” (Anthropic news)',
    dates: {
      printed: { date: '2026-02-26', label: 'date on the post' },
      published: {
        date: '2026-02-26',
        precision: 'day',
        basis: 'printed date',
      },
    },
    expressions: ['a6-dow-statement'],
    primary: 'a6-dow-statement',
    status: 'confirmed (not in the inventory)',
    notes:
      "A statement of Anthropic's position on terms it says its contracts with the department have never included. Not evidence of any contract's text.",
  },
];
const sources = [
  {
    key: 'cap-ant-console-20230711140126',
    text: T.a0,
    title:
      'Acceptable Use Policy (Version 1.3), console.anthropic.com/legal/aup, Internet Archive capture of 2023-07-11, rendered in the in-app browser on 2026-11-24',
    publisher: 'Anthropic',
    url: capUrl('20230711140126', CON),
    officialUrl: CON,
    archive: cap('20230711140126', CON),
    language: 'en',
    slice: [null, null],
    rendered: true,
  },
  {
    key: 'cap-ant-20240221160247',
    text: T.a1,
    title:
      'Acceptable Use Policy (Effective September 15, 2023), Internet Archive capture of 2024-02-21',
    publisher: 'Anthropic',
    url: capUrl('20240221160247', AUP),
    officialUrl: AUP,
    archive: cap('20240221160247', AUP),
    language: 'en',
    slice: SL,
  },
  {
    key: 'cap-ant-20240501171927',
    text: T.a1,
    title:
      'Acceptable Use Policy (Effective September 15, 2023), Internet Archive capture of 2024-05-01',
    publisher: 'Anthropic',
    url: capUrl('20240501171927', AUP),
    officialUrl: AUP,
    archive: cap('20240501171927', AUP),
    language: 'en',
    slice: SL,
  },
  {
    key: 'cap-ant-20240513052447',
    text: T.a2,
    title:
      'Usage Policy (Effective June 6, 2024; updated May 10, 2024), Internet Archive capture of 2024-05-13',
    publisher: 'Anthropic',
    url: capUrl('20240513052447', AUP),
    officialUrl: AUP,
    archive: cap('20240513052447', AUP),
    language: 'en',
    slice: ['Effective\\s*[A-Z][a-z]+ \\d{1,2}, 20\\d\\d', SL[1]],
  },
  {
    key: 'cap-ant-20240608174645',
    text: T.a2,
    title:
      'Usage Policy (Effective June 6, 2024), Internet Archive capture of 2024-06-08',
    publisher: 'Anthropic',
    url: capUrl('20240608174645', AUP),
    officialUrl: AUP,
    archive: cap('20240608174645', AUP),
    language: 'en',
    slice: SL,
  },
  {
    key: 'cap-ant-20240627141051',
    text: T.a3,
    title:
      'Usage Policy (version of June 26, 2024), Internet Archive capture of 2024-06-27',
    publisher: 'Anthropic',
    url: capUrl('20240627141051', AUP),
    officialUrl: AUP,
    archive: cap('20240627141051', AUP),
    language: 'en',
    slice: SL,
  },
  {
    key: 'cap-ant-20250815062443',
    text: T.a3,
    title:
      'Usage Policy (version of June 26, 2024), Internet Archive capture of 2025-08-15',
    publisher: 'Anthropic',
    url: capUrl('20250815062443', AUP),
    officialUrl: AUP,
    archive: cap('20250815062443', AUP),
    language: 'en',
    slice: SL,
  },
  {
    key: 'cap-ant-20250818195357',
    text: T.a4,
    title:
      'Usage Policy (Effective September 15, 2025), Internet Archive capture of 2025-08-18',
    publisher: 'Anthropic',
    url: capUrl('20250818195357', AUP),
    officialUrl: AUP,
    archive: cap('20250818195357', AUP),
    language: 'en',
    slice: SL,
  },
  {
    key: 'cap-ant-20250918204733',
    text: T.a4,
    title:
      'Usage Policy (Effective September 15, 2025), Internet Archive capture of 2025-09-18',
    publisher: 'Anthropic',
    url: capUrl('20250918204733', AUP),
    officialUrl: AUP,
    archive: cap('20250918204733', AUP),
    language: 'en',
    slice: SL,
  },
  {
    key: 'cap-ant-20261001070215',
    text: T.a4,
    title:
      'Usage Policy (Effective September 15, 2025), Internet Archive capture of 2026-10-01',
    publisher: 'Anthropic',
    url: capUrl('20261001070215', AUP),
    officialUrl: AUP,
    archive: cap('20261001070215', AUP),
    language: 'en',
    slice: SL,
  },
  {
    key: 'a5-live',
    text: T.a5,
    title: 'Usage Policy (Effective Nov 12, 2026), as served on 2026-11-24',
    publisher: 'Anthropic',
    url: AUP,
    archive: cap('20261112235406', AUP),
    language: 'en',
    slice: SL,
  },
  {
    key: 'a5-pdf',
    text: T.a5,
    title: 'Usage Policy (Effective Nov 12, 2026), PDF linked from the page',
    publisher: 'Anthropic',
    url: 'https://assets.claude.com/88cf16e8b7d203be16d2c726bcd28a6ec7c7f5c8.pdf',
    officialUrl: AUP,
    archive: null,
    language: 'en',
    slice: [null, null],
  },
  {
    key: 'cap-ant-20261112235406',
    text: T.a5,
    title:
      'Usage Policy (Effective Nov 12, 2026), Internet Archive capture of 2026-11-12',
    publisher: 'Anthropic',
    url: capUrl('20261112235406', AUP),
    officialUrl: AUP,
    archive: cap('20261112235406', AUP),
    language: 'en',
    slice: SL,
  },
  {
    key: 'a6-gov2024',
    text: T.g24,
    title:
      '“Expanding access to Claude for government”, Anthropic, Jun 26, 2024',
    publisher: 'Anthropic',
    url: 'https://www.anthropic.com/news/expanding-access-to-claude-for-government',
    archive: null,
    language: 'en',
    slice: [
      'Expanding access to Claude for government',
      'Anthropic is a Public Benefit Corporation',
    ],
  },
  {
    key: 'a6-claudegov',
    text: T.gov,
    title:
      '“Claude Gov models for U.S. national security customers”, Anthropic, Jun 6, 2025',
    publisher: 'Anthropic',
    url: 'https://www.anthropic.com/news/claude-gov-models-for-u-s-national-security-customers',
    archive: null,
    language: 'en',
    slice: [
      'Claude Gov models for U.S. national security customers',
      'Anthropic is a Public Benefit Corporation',
    ],
  },
  {
    key: 'a6-dow-statement',
    text: T.dow,
    title:
      '“Statement from Dario Amodei on our discussions with the Department of War”, Anthropic, Feb 26, 2026',
    publisher: 'Anthropic',
    url: 'https://www.anthropic.com/news/statement-department-of-war',
    archive: null,
    language: 'en',
    slice: ['Department of War', 'Anthropic is a Public Benefit Corporation'],
  },
  {
    key: 'a4-post',
    text: null,
    title:
      '“Usage Policy update”, Anthropic, Aug 15, 2025 (announces the September 2025 edition)',
    publisher: 'Anthropic',
    url: 'https://www.anthropic.com/news/usage-policy-update',
    archive: null,
    language: 'en',
    slice: ['Usage Policy', 'Anthropic is a Public Benefit Corporation'],
    role: 'announcement of a text',
  },
  {
    key: 'a5-post',
    text: null,
    title:
      '“2026 Usage Policy update”, Anthropic, Oct 8, 2026 (announces the November 2026 edition)',
    publisher: 'Anthropic',
    url: 'https://www.anthropic.com/news/2026-usage-policy-update',
    archive: null,
    language: 'en',
    slice: ['Usage Policy', 'Anthropic is a Public Benefit Corporation'],
    role: 'announcement of a text',
  },
];

const cells = [];
const read23 = (v) =>
  `Whole policy (${v}: introduction, Prohibited Uses, Prohibited Business Use Cases, Additional Requirements for Businesses).`;
// July 2023, v1.3
{
  const id = T.a0,
    s = 'cap-ant-console-20230711140126',
    read = read23('Version 1.3, rendered capture');
  cells.push(
    {
      text: id,
      question: 'Q01',
      status: 'stated',
      passages: [q(s, 'Heading', 'Effective July 8, 2023')],
      note: 'An effective date printed under "Version 1.3".',
    },
    nf(id, 'Q03', read, [
      {
        locator: 'Prohibited Business Use Cases',
        reason:
          'Business uses forbidden to businesses; not a term permitting or conditioning commercial use as such.',
      },
    ]),
    {
      text: id,
      question: 'Q08',
      status: 'stated',
      passages: [
        q(
          s,
          'Prohibited Uses, Abusive or fraudulent content, last item',
          'Utilize prompts and results to train an AI model (e.g., “model scraping”).',
        ),
      ],
      note: 'Forbids using prompts and results to train an AI model.',
    },
    nf(id, 'Q09', read, [
      {
        locator: 'Deceptive or misleading content, first item',
        reason:
          'Presenting results as human-generated; not who holds rights in outputs.',
      },
    ]),
    {
      text: id,
      question: 'Q11',
      status: 'stated',
      passages: [
        q(
          s,
          'Illegal or highly regulated goods or services content, third item',
          'Design, market, or distribute weapons, explosives, or other dangerous materials',
        ),
      ],
      note: 'Names weapons and explosives; no other class of weapon.',
    },
    nf(id, 'Q12', read),
    {
      text: id,
      question: 'Q13',
      status: 'stated',
      passages: [
        q(
          s,
          'Prohibited Business Use Cases, second item',
          'Tracking or targeting individuals. Facial recognition, tracking, or predictive policing',
        ),
        q(
          s,
          'Prohibited Business Use Cases, third item',
          'Criminal justice decisions.',
        ),
      ],
      note: 'Business use cases forbidden to businesses: tracking or targeting individuals, facial recognition, predictive policing and criminal-justice decisions (parole, sentencing).',
    },
    nf(id, 'Q14', read),
    {
      text: id,
      question: 'Q16',
      status: 'stated',
      passages: [
        q(
          s,
          'Introduction, second paragraph',
          'suspend your access to our tools and services',
        ),
      ],
      note: 'On a violation Anthropic may warn, adjust safety settings or suspend access.',
    },
    nf(id, 'Q17', read, [
      {
        locator: 'Introduction, second paragraph',
        reason:
          '"a change in your behavior" concerns the user; no statement about changing the policy.',
      },
    ]),
  );
  fill(cells, id, read, POLICY_Q);
}
// September 2023, v1.4
{
  const id = T.a1,
    s = 'cap-ant-20240221160247',
    read = read23('Effective September 15, 2023');
  cells.push(
    {
      text: id,
      question: 'Q01',
      status: 'stated',
      passages: [q(s, 'Heading', 'Effective September 15, 2023')],
      note: 'An effective date; the console page of 2023-09-27 shows it under "Version 1.4".',
    },
    nf(id, 'Q03', read, [
      {
        locator: 'Prohibited Business Use Cases',
        reason:
          'Uses forbidden to businesses; not a term on commercial use as such.',
      },
    ]),
    {
      text: id,
      question: 'Q08',
      status: 'stated',
      passages: [
        q(
          s,
          'Prohibited Uses, Abusive or fraudulent content, last item',
          'Utilize prompts and results to train an AI model (e.g., “model scraping”)',
        ),
      ],
      note: 'As in Version 1.3.',
    },
    nf(id, 'Q09', read, [
      {
        locator: 'Deceptive or misleading content, first item',
        reason:
          'Presenting results as human-generated; not who holds rights in outputs.',
      },
    ]),
    {
      text: id,
      question: 'Q11',
      status: 'stated',
      passages: [
        q(
          s,
          'Illegal or highly regulated goods or services content, fourth item',
          'Design, market, help distribute or utilize weapons, explosives, dangerous materials or other systems designed to cause harm to or loss of human life',
        ),
      ],
      note: 'Names weapons and explosives; no class of weapon is named.',
    },
    {
      text: id,
      question: 'Q12',
      status: 'stated',
      passages: [
        q(
          s,
          'Prohibited Business Use Cases, "Covertly tracking, targeting, or surveilling individuals"',
          'battlefield management applications',
        ),
      ],
      note: 'Forbids, for businesses: battlefield management applications are listed in the item on covertly tracking, targeting or surveilling individuals.',
    },
    {
      text: id,
      question: 'Q13',
      status: 'stated',
      passages: [
        q(
          s,
          'Prohibited Business Use Cases, second item',
          'Covertly tracking, targeting, or surveilling individuals.',
        ),
        q(
          s,
          'Deceptive or misleading content, third item',
          'Target or track a person’s location, behavior, or communication without their consent;',
        ),
        q(
          s,
          'Prohibited Business Use Cases, seventh item',
          'Any law enforcement application.',
        ),
      ],
      note: 'Also forbids facial recognition, covert tracking and predictive policing, social scoring and criminal-justice decisions; any law-enforcement application is forbidden to businesses except the permitted applications recorded under Q14.',
    },
    {
      text: id,
      question: 'Q14',
      status: 'stated',
      passages: [
        q(
          s,
          'Prohibited Business Use Cases, "Any law enforcement application"',
          'Except for the following permitted applications by U.S. law enforcement organizations:',
        ),
        p(
          s,
          'Same item, sub-items',
          'Permitted: back-office uses (call-center support, document summarisation, accounting) and analysis of data to locate missing persons and other applications that do not violate or impair liberty, civil liberties or human rights.',
        ),
      ],
      note: 'An exception to the law-enforcement prohibition for a named class of government user (US law-enforcement organisations), limited to the listed applications.',
    },
    {
      text: id,
      question: 'Q16',
      status: 'stated',
      passages: [
        q(
          s,
          'Introduction, second paragraph',
          'suspend your access to our tools and services',
        ),
      ],
      note: 'As in Version 1.3.',
    },
    nf(id, 'Q17', read, [
      {
        locator: 'Introduction, second paragraph',
        reason:
          '"a change in your behavior" concerns the user; no statement about changing the policy.',
      },
    ]),
  );
  fill(cells, id, read, POLICY_Q);
}
// June 2024 (two editions) and September 2025, November 2026.
const shared24 = (id, s, govClause) => {
  const read =
    'Whole policy (introduction, Universal Usage Standards, High-Risk Use Case Requirements, Disclosure Requirements).';
  cells.push(
    {
      text: id,
      question: 'Q01',
      status: 'stated',
      passages: [q(s, 'Heading', 'Effective June 6, 2024')],
      note: govClause
        ? "The page prints the June 6 effective date; Anthropic's version history dates this version 2024-06-26 (version metadata)."
        : 'An effective date; a notice on the page in May and June 2024 also prints "Updated May 10, 2024".',
    },
    nf(id, 'Q03', read, [
      {
        locator: 'Fraudulent, Abusive, or Predatory Practices',
        reason:
          'Business models named as forbidden (multi-level marketing, payday loans); not a term on commercial use as such.',
      },
    ]),
    {
      text: id,
      question: 'Q08',
      status: 'stated',
      passages: [
        q(
          s,
          'Do Not Abuse our Platform, last item',
          'Unauthorized utilization of prompts and completions to train an AI model (e.g., “model scraping”)',
        ),
      ],
      note: 'Forbids unauthorised use of prompts and completions to train an AI model.',
    },
    nf(id, 'Q09', read, [
      {
        locator: 'Do Not Compromise Someone’s Privacy or Identity, last item',
        reason:
          'Presenting results as human-generated; not who holds rights in outputs.',
      },
    ]),
    {
      text: id,
      question: 'Q11',
      status: 'stated',
      passages: [
        q(
          s,
          'Do Not Create or Facilitate the Exchange of Illegal or Highly Regulated Weapons or Goods, first item',
          'Produce, modify, design, market, or distribute weapons, explosives, dangerous materials or other systems designed to cause harm to or loss of human life',
        ),
      ],
      note: 'Names weapons and explosives; no class of weapon is named.',
    },
    {
      text: id,
      question: 'Q12',
      status: 'stated',
      passages: [
        q(
          s,
          'Do Not Compromise Critical Infrastructure, third item',
          'Interfere with the operation of military bases and related infrastructure',
        ),
        q(
          s,
          'Do Not Use for Criminal Justice, Law Enforcement, Censorship or Surveillance Purposes, second item',
          'battlefield management applications',
        ),
      ],
      note: 'Forbids interfering with military bases and using the products for battlefield management applications (within the item on targeting or tracking people).',
    },
    {
      text: id,
      question: 'Q13',
      status: 'stated',
      passages: [
        q(
          s,
          'Section heading',
          'Do Not Use for Criminal Justice, Law Enforcement, Censorship or Surveillance Purposes',
        ),
        q(
          s,
          'Same section, last item',
          'Use the model for any official local, state or national law enforcement application.',
        ),
      ],
      note: 'The section forbids criminal-justice determinations, targeting or tracking a person without consent (facial recognition, battlefield management, predictive policing), social scoring, emotion recognition, censorship for governments, biometric categorisation and law-enforcement applications other than those permitted (Q14).',
    },
    {
      text: id,
      question: 'Q14',
      status: 'stated',
      passages: [
        q(
          s,
          'Same section, last item',
          'Except for the following permitted applications by law enforcement organizations:',
        ),
        p(
          s,
          'Same item, sub-items',
          'Permitted: back-office uses (internal training, call-center support, document summarisation, accounting) and analysis of data to locate missing persons, including in human-trafficking cases, provided they do not violate or impair liberty, civil liberties or human rights.',
        ),
        ...(govClause
          ? [
              q(
                s,
                'Introduction, last paragraph',
                'Anthropic may enter into contracts with certain governmental customers that tailor use restrictions to that customer’s public mission and legal authorities',
              ),
            ]
          : []),
      ],
      note:
        (govClause
          ? "Two routes: an exception to the law-enforcement prohibition for law-enforcement organisations (listed applications), and contracts with certain governmental customers that tailor use restrictions, if in Anthropic's judgement the contractual restrictions and safeguards are adequate to mitigate the harms the policy addresses. "
          : 'An exception to the law-enforcement prohibition for law-enforcement organisations, limited to the listed applications; unlike the 2023 wording it does not say "U.S.". ') +
        'Whether any such contract exists is not recorded.',
    },
    {
      text: id,
      question: 'Q15',
      status: 'partly',
      passages: [
        q(
          s,
          'Do Not Abuse our Platform, fourth item',
          'Facilitate or provide account access to Claude to persons or entities who are located in unsupported locations',
        ),
      ],
      note: 'Restricts access by location, but the text names no place: which locations are unsupported is not stated in the policy.',
    },
    {
      text: id,
      question: 'Q16',
      status: 'stated',
      passages: [
        q(
          s,
          'Introduction',
          'we may throttle, suspend, or terminate your access to our products and services',
        ),
      ],
      note: 'On a violation.',
    },
    {
      text: id,
      question: 'Q17',
      status: 'stated',
      passages: [
        q(
          s,
          'Introduction, second paragraph',
          'We will update our policy as our technology and the associated risks evolve',
        ),
      ],
      note: 'States that the policy will be updated; does not say how users are told or when a change binds.',
    },
  );
  fill(cells, id, read, POLICY_Q);
};
shared24(T.a2, 'cap-ant-20240513052447', false);
shared24(T.a3, 'cap-ant-20240627141051', true);
for (const [id, s, v26] of [
  [T.a4, 'cap-ant-20250918204733', false],
  [T.a5, 'a5-live', true],
]) {
  const read =
    'Whole policy (introduction, Universal Usage Standards, High-Risk Use Case Requirements, Additional Use Case Guidelines).';
  const lawHead = v26
    ? 'Do Not Use for Surveillance, Censorship, or Prohibited Law Enforcement or Criminal Justice Purposes'
    : 'Do Not Use for Criminal Justice, Censorship, Surveillance, or Prohibited Law Enforcement Purposes';
  cells.push(
    {
      text: id,
      question: 'Q01',
      status: 'stated',
      passages: [
        q(
          s,
          'Heading',
          v26 ? 'Effective Nov 12, 2026' : 'Effective September 15, 2025',
        ),
      ],
      note: 'An effective date.',
    },
    nf(id, 'Q03', read, [
      {
        locator: 'High-Risk Use Case Requirements',
        reason:
          'Requirements for consumer-facing uses in named domains; not a term on commercial use as such.',
      },
    ]),
    {
      text: id,
      question: 'Q08',
      status: 'stated',
      passages: [
        q(
          s,
          'Do Not Abuse our Platform, last item',
          v26
            ? 'Use outputs to train an AI model (e.g., “model scraping” or “model distillation”) without prior authorization from Anthropic'
            : 'Utilization of inputs and outputs to train an AI model (e.g., “model scraping” or “model distillation”) without prior authorization from Anthropic',
        ),
      ],
      note:
        'Forbids training an AI model on ' +
        (v26 ? 'outputs' : 'inputs and outputs') +
        " without Anthropic's prior authorisation; names model distillation.",
    },
    nf(id, 'Q09', read, [
      {
        locator: 'Do Not Violate Applicable Laws, third item',
        reason:
          "Infringing third parties' intellectual property rights; not who holds rights in outputs.",
      },
    ]),
    {
      text: id,
      question: 'Q11',
      status: 'stated',
      passages: v26
        ? [
            q(
              s,
              'Do Not Develop or Design Weapons, second item',
              'Develop or operate software or components for the testing or operation of weapons or weapons functionalities of weapons systems, including targeting, fire control, or engagement',
            ),
            p(
              s,
              'Same section, other items',
              'Also forbids developing, producing, modifying, designing or testing weapons, explosives and systems designed to deliver lethal or destructive force; weaponising drones, vehicles or unmanned or autonomous platforms; illegally acquiring or transferring weapons or circumventing licensing or export controls; and any work on biological, chemical, radiological or nuclear weapons, explosive or improvised explosive devices, their precursors or delivery mechanisms, including weapons-critical technology.',
            ),
          ]
        : [
            q(
              s,
              'Do Not Develop or Design Weapons, fourth item',
              'Synthesize, or otherwise develop, high-yield explosives or biological, chemical, radiological, or nuclear weapons or their precursors',
            ),
            p(
              s,
              'Same section, other items',
              'Also forbids producing, modifying, designing or illegally acquiring weapons, explosives and dangerous materials; designing weaponization and delivery processes; and circumventing regulatory controls to acquire weapons or their precursors.',
            ),
          ],
      note: v26
        ? 'Names CBRN weapons, explosives and improvised explosive devices, weapons software including targeting, fire control and engagement, and weaponised unmanned or autonomous platforms.'
        : 'Names high-yield explosives and biological, chemical, radiological and nuclear weapons.',
    },
    {
      text: id,
      question: 'Q12',
      status: 'stated',
      passages: [
        q(
          s,
          'Do Not Compromise Critical Infrastructure, third item',
          'Interfere with the operation of military bases and related infrastructure',
        ),
        q(
          s,
          `${lawHead}, tracking item`,
          v26
            ? 'battlefield management'
            : 'battlefield management applications',
        ),
      ],
      note:
        'Forbids interfering with military bases and battlefield management (in the item on targeting or tracking people). ' +
        (v26
          ? 'The weapons section (Q11) also covers targeting, fire control and engagement software and weaponised autonomous platforms.'
          : 'No exception is stated in the policy text other than the governmental-customers passage (Q14).'),
    },
    {
      text: id,
      question: 'Q13',
      status: 'stated',
      passages: v26
        ? [
            q(s, 'Section heading', lawHead),
            q(
              s,
              'Same section, first item',
              'Make or suggest decisions in law enforcement or criminal justice processes',
            ),
            p(
              s,
              'Same section, closing paragraph',
              'The section does not prohibit tracking people have agreed to (such as fraud detection or anti-money-laundering screening), aggregated or anonymised analysis, content moderation, authorised security research, legal research and analysis by law-enforcement agencies or courts, or journalism.',
            ),
          ]
        : [
            q(s, 'Section heading', lawHead),
            q(
              s,
              'Same section, last item',
              'Utilize models as part of any law enforcement application that violates or impairs the liberty, civil liberties, or human rights of natural persons',
            ),
          ],
      note: v26
        ? 'Also forbids tracking a person or their property without consent by monitoring location, biometrics, movements, online activities, communications or associations (including facial recognition, battlefield management and predictive policing), building surveillance capabilities, and de-anonymising or compiling dossiers to harass or surveil.'
        : 'Also forbids criminal-justice determinations, targeting or tracking without consent (facial recognition, battlefield management, predictive policing), social scoring without notice or consent, emotion recognition except for medical or safety reasons, censorship for governments and biometric categorisation. The list of permitted law-enforcement applications is gone; the prohibition covers law-enforcement applications that violate or impair liberty, civil liberties or human rights.',
    },
    {
      text: id,
      question: 'Q14',
      status: 'stated',
      passages: [
        q(
          s,
          'Introduction, last paragraph',
          'Anthropic may enter into contracts with certain governmental customers that tailor use restrictions to that customer’s public mission and legal authorities',
        ),
      ],
      note: "Contracts with certain governmental customers may tailor use restrictions if, in Anthropic's judgement, the contractual restrictions and safeguards are adequate. Whether any such contract exists is not recorded.",
    },
    {
      text: id,
      question: 'Q15',
      status: 'partly',
      passages: [
        q(
          s,
          'Do Not Abuse our Platform',
          v26
            ? 'in violation of our Supported Regions Policy'
            : 'in violation of our Supported Regions Policy',
        ),
      ],
      note: 'Forbids access in violation of a separate Supported Regions Policy; the places are not named in this text.',
    },
    {
      text: id,
      question: 'Q16',
      status: 'stated',
      passages: [
        q(
          s,
          'Introduction',
          v26
            ? 'we may warn you or throttle, limit, suspend, or terminate your access to our products and services'
            : 'we may throttle, suspend, or terminate your access to our products and services',
        ),
      ],
      note: v26
        ? 'Where Anthropic suspects a violation.'
        : 'Anthropic may also block or modify model outputs when inputs violate the policy.',
    },
    {
      text: id,
      question: 'Q17',
      status: 'stated',
      passages: [
        q(
          s,
          'Introduction, second paragraph',
          'We will update our policy as our technology and the associated risks evolve',
        ),
      ],
      note: 'As in the 2024 editions.',
    },
    nf(id, 'Q18', read, [
      {
        locator: 'Do Not Violate Applicable Laws, fourth item',
        reason:
          'Forbids violating the laws of the jurisdiction of the user; not a choice of law or forum.',
      },
      {
        locator: 'Children’s safety section',
        reason:
          'Defines a minor as under 18 "regardless of jurisdiction"; not a choice of law.',
      },
      ...(v26
        ? [
            {
              locator: 'Surveillance section, closing paragraph',
              reason:
                'Legal research by law-enforcement agencies or courts is a permitted use; not a forum clause.',
            },
          ]
        : []),
    ]),
  );
  fill(cells, id, read, POLICY_Q);
}
// Statements.
{
  const id = T.g24,
    s = 'a6-gov2024',
    read = 'Whole post (about 450 words).';
  cells.push(
    {
      text: id,
      question: 'Q01',
      status: 'stated',
      passages: [q(s, 'Date line', 'Jun 26, 2024')],
      note: 'Publication date.',
    },
    {
      text: id,
      question: 'Q11',
      status: 'stated',
      passages: [
        q(
          s,
          'Fourth paragraph',
          'All other restrictions in our general Usage Policy, including those concerning … the design or use of weapons',
        ),
      ],
      note: 'The weapons restriction is stated to remain for the government agencies covered by the contractual exceptions.',
    },
    {
      text: id,
      question: 'Q12',
      status: 'stated',
      passages: [
        q(
          s,
          'Fourth paragraph',
          'providing warning in advance of potential military activities',
        ),
      ],
      note: 'Permits, under contractual exceptions for selected agencies: legally authorised foreign-intelligence analysis, with this as one example. The post also says Claude 3 Haiku and Sonnet are available in the AWS Marketplace for the US Intelligence Community and in AWS GovCloud.',
    },
    nf(id, 'Q13', read, [
      {
        locator: 'Fourth paragraph',
        reason:
          'Foreign-intelligence analysis is permitted and censorship stays restricted; neither names surveillance, tracking, identification or policing.',
      },
    ]),
    {
      text: id,
      question: 'Q14',
      status: 'stated',
      passages: [
        q(
          s,
          'Fourth paragraph',
          'we have crafted a set of contractual exceptions to our general Usage Policy that are carefully calibrated to enable beneficial uses by carefully selected government agencies',
        ),
      ],
      note: 'The exceptions allow legally authorised foreign-intelligence analysis; the post says they apply at present only to models at ASL-2 under the Responsible Scaling Policy. Which agencies hold them is not stated.',
    },
    nf(id, 'Q17', read, [
      {
        locator: 'Fifth paragraph',
        reason:
          'Anthropic commits to evaluating its partnerships and says the policy applies "at present" only to ASL-2 models; no statement about how the exceptions may change or bind.',
      },
    ]),
  );
}
{
  const id = T.gov,
    s = 'a6-claudegov',
    read = 'Whole post (about 300 words).';
  cells.push(
    {
      text: id,
      question: 'Q01',
      status: 'stated',
      passages: [q(s, 'Date line', 'Jun 6, 2025')],
      note: 'Publication date.',
    },
    nf(id, 'Q11', read),
    {
      text: id,
      question: 'Q12',
      status: 'stated',
      passages: [
        q(
          s,
          'First paragraph',
          'a custom set of Claude Gov models built exclusively for U.S. national security customers',
        ),
      ],
      note: 'Permits, as an offering: models for US national-security customers in classified environments, with uses named from strategic planning and operational support to intelligence analysis and threat assessment.',
    },
    nf(id, 'Q13', read),
    {
      text: id,
      question: 'Q14',
      status: 'partly',
      passages: [
        p(
          s,
          'First paragraph',
          'Access to the models is limited to those who operate in classified environments.',
        ),
        q(
          s,
          'List of capabilities',
          'the models refuse less when engaging with classified information',
        ),
      ],
      note: 'A separate offering for a named class of users (US national-security customers in classified environments). The post does not name the Usage Policy or state terms that differ from it; the difference it describes is model behaviour.',
    },
    nf(id, 'Q17', read),
  );
}
{
  const id = T.dow,
    s = 'a6-dow-statement',
    read = 'Whole statement (about 800 words).';
  cells.push(
    {
      text: id,
      question: 'Q01',
      status: 'stated',
      passages: [q(s, 'Date line', 'Feb 26, 2026')],
      note: 'Publication date.',
    },
    {
      text: id,
      question: 'Q11',
      status: 'stated',
      passages: [
        q(
          s,
          'Second excepted use',
          'frontier AI systems are simply not reliable enough to power fully autonomous weapons',
        ),
      ],
      note: "Fully autonomous weapons are one of two uses the statement says have never been included in Anthropic's contracts with the department; it says partially autonomous weapons are vital to the defence of democracy.",
    },
    {
      text: id,
      question: 'Q12',
      status: 'stated',
      passages: [
        q(
          s,
          'Third paragraph',
          'Claude is extensively deployed across the Department of War and other national security agencies for mission-critical applications',
        ),
      ],
      note: "Permits, as stated support: names intelligence analysis, modelling and simulation, operational planning and cyber operations, and says the department, not private companies, makes military decisions. These are Anthropic's statements, not evidence of deployment.",
    },
    {
      text: id,
      question: 'Q13',
      status: 'stated',
      passages: [
        q(
          s,
          'First excepted use',
          'using these systems for mass domestic surveillance is incompatible with democratic values',
        ),
      ],
      note: 'Mass domestic surveillance is the other use the statement says has never been included in the contracts; it states support for lawful foreign-intelligence and counterintelligence missions.',
    },
    {
      text: id,
      question: 'Q14',
      status: 'stated',
      passages: [
        q(
          s,
          'Before the two excepted uses',
          'Two such use cases have never been included in our contracts with the Department of War, and we believe they should not be included now',
        ),
      ],
      note: 'Describes the terms Anthropic says apply to a defence user by contract (all uses but the two named) and says the department seeks "any lawful use". Whether the contracts contain these terms is not recorded.',
    },
    nf(id, 'Q17', read, [
      {
        locator: 'Ninth paragraph',
        reason:
          '"these threats do not change our position"; not about changing terms.',
      },
    ]),
  );
}
cells.sort(
  (a, b) =>
    a.text.localeCompare(b.text) || a.question.localeCompare(b.question),
);
const published = [
  {
    text: T.a0,
    date: '2023-07-08',
    dateBasis: 'printed effective date; attested by capture 2023-07-11',
    evidence: [
      q('cap-ant-console-20230711140126', 'Heading', 'Effective July 8, 2023'),
    ],
  },
  {
    text: T.a1,
    date: '2023-09-15',
    dateBasis: 'printed effective date',
    evidence: [
      q('cap-ant-20240221160247', 'Heading', 'Effective September 15, 2023'),
    ],
  },
  {
    text: T.a2,
    date: '2024-05-10',
    dateBasis: 'printed notice of the update; effective 2024-06-06',
    evidence: [
      q(
        'cap-ant-20240513052447',
        'Notice above the text',
        'Updated May 10, 2024',
      ),
    ],
  },
  {
    text: T.a3,
    date: '2024-06-26',
    dateBasis: 'version history (the page prints the earlier effective date)',
    evidence: [
      p(
        'a5-live',
        'Version history',
        'The version history lists a Usage Policy version effective 26 June 2024 between the versions of 6 June 2024 and 15 September 2025.',
      ),
      p(
        'cap-ant-20240627141051',
        'Introduction, last paragraph',
        'The governmental-customers passage is present on 2024-06-27; it is absent from the capture of 2024-06-24.',
      ),
    ],
  },
  {
    text: T.a4,
    date: '2025-08-15',
    dateBasis: 'announcement post; effective 2025-09-15',
    evidence: [
      q(
        'a4-post',
        'Second paragraph',
        'These changes will take effect on September 15, 2025.',
      ),
    ],
  },
  {
    text: T.a5,
    date: '2026-10-08',
    dateBasis: 'announcement post; effective 2026-11-12',
    evidence: [
      q(
        'a5-post',
        'Closing paragraph',
        'The updated policy takes effect on November 12.',
      ),
    ],
  },
  {
    text: T.g24,
    date: '2024-06-26',
    dateBasis: 'printed date',
    evidence: [q('a6-gov2024', 'Date line', 'Jun 26, 2024')],
  },
  {
    text: T.gov,
    date: '2025-06-06',
    dateBasis: 'printed date',
    evidence: [q('a6-claudegov', 'Date line', 'Jun 6, 2025')],
  },
  {
    text: T.dow,
    date: '2026-02-26',
    dateBasis: 'printed date',
    evidence: [q('a6-dow-statement', 'Date line', 'Feb 26, 2026')],
  },
];
const chain = [T.a0, T.a1, T.a2, T.a3, T.a4, T.a5];
const supersedes = chain.slice(1).map((newer, i) => ({
  newer,
  older: chain[i],
  basis:
    i === 0
      ? 'the same console address serves the new version (Version 1.4 in place of 1.3)'
      : "Anthropic's version history lists the versions in order; the same address serves each in place of the previous",
  evidence: [
    i === 0
      ? p(
          'cap-ant-20240221160247',
          'Heading',
          'The policy served from September 2023 prints Effective September 15, 2023 (Version 1.4 on the console page of 2023-09-27), where July captures showed Version 1.3.',
        )
      : p(
          'a5-live',
          'Version history',
          'The version history lists versions effective 2023-09-15, 2024-06-06, 2024-06-26, 2025-09-15 and 2026-11-12, each pointing to its previous version.',
        ),
  ],
}));
const changes = [
  {
    id: 'anthropic-aup-2023-09-changes-military-law-enforcement',
    from: T.a0,
    to: T.a1,
    basis: 'document_comparison',
    derivation: 'inferred',
    questions: ['Q12', 'Q13', 'Q14'],
    summary:
      'Version 1.4 expands the business prohibition on tracking or targeting individuals to covert tracking, targeting or surveilling, naming battlefield management applications, and adds a prohibition on any law-enforcement application with exceptions for listed applications by US law-enforcement organisations; Version 1.3 has neither.',
    premises: [
      'Both versions read in full (1.3 rendered from the capture of 2023-07-11; 1.4 from the capture of 2024-02-21, matched word for word with the rendered console capture of 2023-09-27).',
      'Version 1.3 has no passage naming military, battlefield or law-enforcement applications other than predictive policing and criminal-justice decisions.',
    ],
    evidence: [
      q(
        'cap-ant-console-20230711140126',
        'Prohibited Business Use Cases',
        'Tracking or targeting individuals. Facial recognition, tracking, or predictive policing',
      ),
      q(
        'cap-ant-20240221160247',
        'Prohibited Business Use Cases',
        'Except for the following permitted applications by U.S. law enforcement organizations:',
      ),
    ],
  },
  {
    id: 'anthropic-aup-2023-09-changes-weapons',
    from: T.a0,
    to: T.a1,
    basis: 'document_comparison',
    derivation: 'inferred',
    questions: ['Q11'],
    summary:
      'The weapons item changes from designing, marketing or distributing weapons, explosives or other dangerous materials to designing, marketing, helping distribute or utilising them and other systems designed to cause harm to or loss of human life.',
    premises: ['Both versions read in full.'],
    evidence: [
      q(
        'cap-ant-console-20230711140126',
        'Illegal or highly regulated goods',
        'Design, market, or distribute weapons, explosives, or other dangerous materials',
      ),
      q(
        'cap-ant-20240221160247',
        'Illegal or highly regulated goods',
        'Design, market, help distribute or utilize weapons, explosives, dangerous materials or other systems designed to cause harm to or loss of human life',
      ),
    ],
  },
  {
    id: 'anthropic-usage-policy-2024-06-06-changes-law-enforcement',
    from: T.a1,
    to: T.a2,
    basis: 'document_comparison',
    derivation: 'inferred',
    questions: ['Q12', 'Q14', 'Q15'],
    summary:
      'The June 2024 Usage Policy adds a prohibition on interfering with military bases, words the law-enforcement exception for "law enforcement organizations" without "U.S.", and adds a prohibition on access from unsupported locations.',
    premises: [
      'Both editions read in full.',
      'The 2023 exception names "U.S. law enforcement organizations"; the 2024 exception names "law enforcement organizations".',
    ],
    evidence: [
      q(
        'cap-ant-20240221160247',
        'Prohibited Business Use Cases',
        'Except for the following permitted applications by U.S. law enforcement organizations:',
      ),
      q(
        'cap-ant-20240513052447',
        'Do Not Use for Criminal Justice, Law Enforcement, Censorship or Surveillance Purposes',
        'Except for the following permitted applications by law enforcement organizations:',
      ),
    ],
  },
  {
    id: 'anthropic-usage-policy-2024-06-26-changes-governmental-customers',
    from: T.a2,
    to: T.a3,
    basis: 'document_comparison',
    derivation: 'inferred',
    questions: ['Q14'],
    summary:
      'The version of 26 June 2024 adds a paragraph saying Anthropic may enter into contracts with certain governmental customers that tailor use restrictions to the customer\'s public mission and legal authorities, under unchanged printed date "Effective June 6, 2024".',
    premises: [
      'Captures of 2024-06-24 (absent) and 2024-06-27 (present) compared after normalisation; no other wording differs.',
      "Anthropic's version history lists a version effective 2024-06-26; its post of the same day describes contractual exceptions for selected government agencies.",
    ],
    evidence: [
      p(
        'cap-ant-20240513052447',
        'Introduction',
        'No passage on governmental customers.',
      ),
      q(
        'cap-ant-20240627141051',
        'Introduction, last paragraph',
        'Anthropic may enter into contracts with certain governmental customers that tailor use restrictions to that customer’s public mission and legal authorities',
      ),
    ],
  },
  {
    id: 'anthropic-usage-policy-2025-09-changes-law-enforcement',
    from: T.a3,
    to: T.a4,
    basis: 'publisher_statement',
    derivation: 'explicit',
    questions: ['Q13', 'Q14'],
    summary:
      "Anthropic's post of 15 August 2025 says the law-enforcement language, which listed exceptions for back-office and analytical applications, was rewritten to be clearer and does not change what is allowed; the new text drops the list and forbids law-enforcement applications that violate or impair liberty, civil liberties or human rights.",
    premises: [],
    evidence: [
      q(
        'a4-post',
        'Section on law enforcement',
        'This update does not change what is allowed or prohibited – it now communicates our existing stance more clearly.',
      ),
      q(
        'cap-ant-20250918204733',
        'Do Not Use for Criminal Justice, Censorship, Surveillance, or Prohibited Law Enforcement Purposes, last item',
        'Utilize models as part of any law enforcement application that violates or impairs the liberty, civil liberties, or human rights of natural persons',
      ),
    ],
  },
  {
    id: 'anthropic-usage-policy-2025-09-changes-weapons',
    from: T.a3,
    to: T.a4,
    basis: 'document_comparison',
    derivation: 'inferred',
    questions: ['Q11'],
    summary:
      'The September 2025 edition gives weapons their own section and names high-yield explosives and biological, chemical, radiological and nuclear weapons and their precursors; the June 2024 wording names weapons and explosives only.',
    premises: [
      'Both editions read in full; the June 2024 text has no match for chemical, biological, radiological or nuclear.',
    ],
    evidence: [
      q(
        'cap-ant-20240627141051',
        'Weapons or goods item',
        'Produce, modify, design, market, or distribute weapons, explosives, dangerous materials or other systems designed to cause harm to or loss of human life',
      ),
      q(
        'cap-ant-20250918204733',
        'Do Not Develop or Design Weapons',
        'Synthesize, or otherwise develop, high-yield explosives or biological, chemical, radiological, or nuclear weapons or their precursors',
      ),
    ],
  },
  {
    id: 'anthropic-usage-policy-2026-11-changes-weapons',
    from: T.a4,
    to: T.a5,
    basis: 'publisher_statement',
    derivation: 'explicit',
    questions: ['Q11', 'Q12'],
    summary:
      "Anthropic's post of 8 October 2026 says the weapons section now makes clear that the prohibitions include the software and components that make weapons work and arming drones and other autonomous vehicles, reflecting how the previous policy was enforced.",
    premises: [],
    evidence: [
      q(
        'a5-post',
        'Section on weapons',
        'The updated section makes clear that our prohibitions include the software and components that make weapons work, as well as actions like arming drones and other autonomous vehicles.',
      ),
      q(
        'a5-live',
        'Do Not Develop or Design Weapons',
        'including targeting, fire control, or engagement',
      ),
    ],
  },
  {
    id: 'anthropic-usage-policy-2026-11-changes-surveillance',
    from: T.a4,
    to: T.a5,
    basis: 'publisher_statement',
    derivation: 'explicit',
    questions: ['Q13'],
    summary:
      'The post says the surveillance and criminal-justice section was rewritten to state more precisely what is prohibited, including tracking without consent in real time or from collected data and deciding or recommending whom to investigate, arrest or charge, and spells out permitted uses.',
    premises: [],
    evidence: [
      q(
        'a5-post',
        'Section on surveillance',
        'We’ve rewritten our surveillance and criminal justice section to state more precisely what we prohibit.',
      ),
      q(
        'a5-live',
        'Surveillance section, first item',
        'Make or suggest decisions in law enforcement or criminal justice processes',
      ),
    ],
  },
];
const draft = {
  group: 'anthropic',
  drafter: 'Claude (Opus 5.5), pack session of 2026-11-24',
  texts,
  sources,
  cells,
  published,
  supersedes,
  changes,
  editions: [
    {
      inventory: 'A0',
      decision: 'confirmed',
      text: T.a0,
      note: 'Version 1.3, Effective July 8, 2023, rendered from the console capture of 2023-07-11. Earlier versions (1.0–1.2) not located.',
    },
    {
      inventory: 'A1',
      decision: 'confirmed',
      text: T.a1,
      note: 'Version 1.4; raw text in www captures from 2024-02-21, matched with the rendered console capture of 2023-09-27.',
    },
    {
      inventory: 'A2',
      decision: 'confirmed',
      text: T.a2,
      note: 'Posted May 10, effective June 6, 2024.',
    },
    {
      inventory: 'A3',
      decision: 'confirmed',
      text: T.a3,
      note: 'Adds the governmental-customers paragraph; the page kept printing June 6.',
    },
    {
      inventory: 'A4',
      decision: 'confirmed',
      text: T.a4,
      note: 'Announced Aug 15, effective Sep 15, 2025.',
    },
    {
      inventory: 'A5',
      decision: 'confirmed',
      text: T.a5,
      note: 'Announced Oct 8, effective Nov 12, 2026; one region in the version history.',
    },
    {
      inventory: 'A6',
      decision: 'three statements confirmed',
      text: `${T.g24}, ${T.gov}, ${T.dow}`,
      note: "Set aside: Anthropic's statements of Feb 27 and Mar 5, 2026 on the supply-chain-risk designation (they restate the two exceptions of the Feb 26 statement and add no terms), and the GSA partnership post (civilian access).",
    },
  ],
  omissions: [
    'Anthropic\'s statements of 2026-02-27 ("Statement on the comments from Secretary of War Pete Hegseth") and 2026-03-05 ("Where things stand with the Department of War") were read and not recorded as texts; they restate the two exceptions.',
    'The Supported Regions Policy named by the 2025 and 2026 editions is a separate document, not read.',
    "Anthropic's Commercial and Consumer Terms are out of scope.",
  ],
  retrievalFailures: [
    'Anthropic Acceptable Use Policy versions before 1.3 (the 2023-03-07 capture of anthropic.com/aup is a script shell; no earlier console capture). Codex retrieval list.',
  ],
  openQuestions: [
    'The version of 26 June 2024 prints the same effective date as that of 6 June. Recommended: record it as its own edition dated by the version history, with the printed date in Q01 and the discrepancy in the note.',
    'Q15 for the 2024–2026 editions is partly: access is restricted by location, but the places are in a separate policy. Recommended: keep partly; read the Supported Regions Policy only if the maintainer wants it as a text.',
  ],
};
writeFileSync(
  join(DIR, 'drafts', 'anthropic.json'),
  JSON.stringify(draft, null, 2) + '\n',
);
console.log('written', cells.length);
