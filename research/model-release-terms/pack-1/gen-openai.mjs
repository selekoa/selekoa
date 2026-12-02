// Writes the first draft of drafts/openai.json (run once, from the repository
// root, on 2026-11-24). Later corrections are made in the draft.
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
const P = 'https://openai.com/policies/usage-policies';
const S23 = [
  'Usage policies\\s+Updated',
  'You can use our free moderation|Changelog\\s|Research\\s+- Overview',
];
const fam = {
  family: 'openai-usage-policies',
  familyLabel: 'OpenAI Usage Policies',
  developer: 'openai',
  kind: 'policy',
  subtype: 'Usage policy',
};
const famS = (f, l) => ({
  family: f,
  familyLabel: l,
  developer: 'openai',
  kind: 'qualifying statement',
  subtype: 'Web page',
});

const T = {
  e1: 'openai-usage-policies-2023-02',
  e2: 'openai-usage-policies-2023-03-17',
  e3: 'openai-usage-policies-2023-03-23',
  e4: 'openai-usage-policies-2024-01',
  e5: 'openai-usage-policies-2025-01',
  e6: 'openai-usage-policies-2025-10',
  e7: 'openai-usage-policies-2026-11',
  oss: 'openai-gpt-oss-usage-policy-2025-08',
  ns24: 'openai-national-security-approach-2024-10',
  gov: 'openai-for-government-2025-06',
  dow1: 'openai-department-of-war-agreement-2026-02-28',
  dow2: 'openai-department-of-war-agreement-2026-03-02',
  prin: 'openai-national-security-principles-2026-07',
};

const texts = [
  {
    id: T.e1,
    inventory: ['O2'],
    ...fam,
    label: 'Usage policies (Updated February 15, 2023)',
    dates: {
      printed: { date: '2023-02-15', label: 'Updated' },
      published: {
        date: '2023-02-15',
        precision: 'day',
        basis:
          "printed date; the page's change log gives the same date. Earliest capture with the full list: 2023-03-15 (the 2023-03-10 capture holds the headings only).",
      },
    },
    expressions: ['cap-oai-20230315092843', 'cap-oai-20230310202350'],
    primary: 'cap-oai-20230315092843',
    status: 'confirmed',
    silentEdits:
      'Captures of 2023-03-15 and 2023-03-20 hold the same printed date and text.',
    notes:
      'Change log 2023-02-15: use-case and content policies combined into one set of usage policies.',
  },
  {
    id: T.e2,
    inventory: ['O2 (new)'],
    ...fam,
    label: 'Usage policies (Updated March 17, 2023)',
    dates: {
      printed: { date: '2023-03-17', label: 'Updated' },
      published: {
        date: '2023-03-17',
        precision: 'day',
        basis:
          "printed date; first capture with it 2023-03-21 (the capture of 2023-03-20 12:13 still holds February 15). The page's change log has no entry for this date.",
      },
    },
    expressions: ['cap-oai-20230321100509'],
    primary: 'cap-oai-20230321100509',
    status: 'confirmed (not in the inventory)',
    notes:
      'Rewords the list ("Including but not limited to" becomes "including"; the advice items are reworded) and omits the Platform policy paragraph. Not listed in OpenAI\'s change log.',
  },
  {
    id: T.e3,
    inventory: ['O2 (new)'],
    ...fam,
    label: 'Usage policies (Updated March 23, 2023)',
    dates: {
      printed: { date: '2023-03-23', label: 'Updated' },
      published: {
        date: '2023-03-23',
        precision: 'day',
        basis:
          "printed date; first capture with it 2023-03-23. The page's change log has no entry for this date.",
      },
    },
    expressions: ['cap-oai-20230323174641', 'cap-oai-20240110075746'],
    primary: 'cap-oai-20230323174641',
    status: 'confirmed (not in the inventory)',
    silentEdits:
      'Captures of 2023-06-30, 2023-11-01 and 2024-01-10 07:57 hold the same printed date; the only difference is "restrictions mentioned below" changed to "above" in the Platform policy paragraph (from the 2023-11-01 capture or earlier).',
    notes:
      'Restores the Platform policy paragraph and adds plugin policies. In force until the January 2024 edition.',
  },
  {
    id: T.e4,
    inventory: ['O3'],
    ...fam,
    label: 'Usage policies (Updated January 10, 2024)',
    dates: {
      printed: { date: '2024-01-10', label: 'Updated' },
      published: {
        date: '2024-01-10',
        precision: 'day',
        basis:
          'printed date and change-log entry; first capture with it 2024-01-10 21:37',
      },
    },
    expressions: ['cap-oai-20240110213750', 'cap-oai-20240630210513'],
    primary: 'cap-oai-20240110213750',
    status: 'confirmed',
    silentEdits:
      'Between the captures of 2024-01-10 and 2024-06-30, under the same printed date, a sentence was added twice (after the opening and under a new "Updates" heading) inviting customers to sign up for notifications of updates by a form; the capture of 2024-11-30 matches that of 2024-06-30. It adds to Q17 how users may be told of changes; Q17 is stated in both wordings, so no change record (rule 4).',
  },
  {
    id: T.e5,
    inventory: ['O4'],
    ...fam,
    label: 'Usage policies (Updated: January 29, 2025)',
    dates: {
      printed: { date: '2025-01-29', label: 'Updated' },
      published: {
        date: '2025-01-29',
        precision: 'day',
        basis:
          'printed date and change-log entry; first capture with it 2025-01-30',
      },
    },
    expressions: ['cap-oai-20250130161920', 'cap-oai-20250628070319'],
    primary: 'cap-oai-20250130161920',
    status: 'confirmed',
    silentEdits:
      'Capture of 2025-06-28: same policy text (navigation differs).',
  },
  {
    id: T.e6,
    inventory: ['O5'],
    ...fam,
    label: 'Usage policies (Effective: October 29, 2025)',
    dates: {
      printed: { date: '2025-10-29', label: 'Effective' },
      effective: {
        date: '2025-10-29',
        precision: 'day',
        basis: 'printed effective date and change-log entry',
      },
      published: {
        date: '2025-10-25',
        precision: 'day',
        basis:
          'attested: a capture of 2025-10-25 already serves the text with its effective date of 29 October 2025 (the date it was first posted is not stated)',
      },
    },
    expressions: ['o5-rev', 'cap-oai-20251025010326', 'cap-oai-20260531202105'],
    primary: 'o5-rev',
    status: 'confirmed',
    silentEdits:
      'Captures of 2025-10-25, 2025-11-02, 2026-05-31 and 2026-10-15 and the official revision page: the same text (the revision page adds a link to the latest terms; the capture of 2025-10-25 adds a notice that the policies were recently updated).',
  },
  {
    id: T.e7,
    inventory: ['O6'],
    ...fam,
    label: 'Usage policies (Effective: November 20, 2026)',
    dates: {
      printed: { date: '2026-11-20', label: 'Effective' },
      effective: {
        date: '2026-11-20',
        precision: 'day',
        basis:
          'printed effective date; change log says the changes are effective November 20, 2026',
      },
      published: {
        date: '2026-10-21',
        precision: 'day',
        basis:
          'change-log entry dated 2026-10-21; first capture with the text 2026-10-21 22:55',
      },
    },
    expressions: ['o6-live', 'cap-oai-20261021225527'],
    primary: 'o6-live',
    status: 'confirmed',
    silentEdits:
      'The capture of 2026-10-21 22:55 and the page served on 2026-11-24 are identical after normalisation.',
  },
  {
    id: T.oss,
    inventory: ['O8'],
    ...fam,
    family: 'openai-gpt-oss-usage-policy',
    familyLabel: 'OpenAI gpt-oss usage policy',
    label: 'gpt-oss USAGE_POLICY file',
    dates: {
      printed: null,
      published: {
        date: '2025-08-05',
        precision: 'day',
        basis:
          "attested: the file's only commit in openai/gpt-oss (30e72773, 2025-08-05), the release date of gpt-oss",
      },
    },
    expressions: ['o8-gh'],
    primary: 'o8-gh',
    status: 'confirmed',
    notes:
      'Two sentences (35 words). The Apache 2.0 licence released with it belongs to Pack 2. The Hugging Face copy was not compared.',
  },
  {
    id: T.ns24,
    inventory: ['O10'],
    ...famS(
      'openai-national-security-statements',
      'OpenAI statements on national-security and government use',
    ),
    label:
      '“OpenAI’s approach to AI and national security” (Global Affairs post)',
    dates: {
      printed: {
        date: '2024-10-24',
        label: 'date above the title (publication)',
      },
      published: {
        date: '2024-10-24',
        precision: 'day',
        basis: 'printed date',
      },
    },
    expressions: ['o10-natsec2024', 'cap-ns24-20241104092513'],
    primary: 'o10-natsec2024',
    status: 'confirmed',
    silentEdits: 'Capture of 2024-11-04: the same text.',
  },
  {
    id: T.gov,
    inventory: ['O10'],
    ...famS(
      'openai-national-security-statements',
      'OpenAI statements on national-security and government use',
    ),
    label: '“Introducing OpenAI for Government” (Global Affairs post)',
    dates: {
      printed: {
        date: '2025-06-16',
        label: 'date above the title (publication)',
      },
      published: {
        date: '2025-06-16',
        precision: 'day',
        basis: 'printed date',
      },
    },
    expressions: ['cap-gov-20250617020348', 'o10-gov'],
    primary: 'cap-gov-20250617020348',
    status: 'confirmed',
    silentEdits:
      'The page served on 2026-11-24 adds an undated note that the ChatGPT Gov offering referenced in the announcement has been discontinued; otherwise the same as the capture of 2025-06-17, which the cells read.',
  },
  {
    id: T.dow1,
    inventory: ['O10'],
    ...famS(
      'openai-department-of-war-agreement',
      'OpenAI statement on its agreement with the Department of War',
    ),
    label:
      '“Our agreement with the Department of War” as posted on February 28, 2026',
    dates: {
      printed: {
        date: '2026-02-28',
        label: 'date above the title (publication)',
      },
      published: {
        date: '2026-02-28',
        precision: 'day',
        basis: 'printed date; capture of 2026-02-28 21:43',
      },
    },
    expressions: ['cap-dow-20260228214354'],
    primary: 'cap-dow-20260228214354',
    status: 'confirmed (not in the inventory)',
    notes:
      "OpenAI's account of an agreement with the US Department of War (the department's name as the post gives it), quoting contract language. A statement of what OpenAI says the contract contains, not the contract.",
  },
  {
    id: T.dow2,
    inventory: ['O10'],
    ...famS(
      'openai-department-of-war-agreement',
      'OpenAI statement on its agreement with the Department of War',
    ),
    label:
      '“Our agreement with the Department of War” with the update of March 2, 2026',
    dates: {
      printed: { date: '2026-03-02', label: 'Update on' },
      published: {
        date: '2026-03-02',
        precision: 'day',
        basis:
          'printed update date; the page keeps February 28, 2026 as its date above the title',
      },
    },
    expressions: ['o10-dow'],
    primary: 'o10-dow',
    status: 'confirmed (not in the inventory)',
    notes:
      'The page as served on 2026-11-24: the February text with an update dated March 2, 2026 placed above it, quoting further contract language on domestic surveillance.',
  },
  {
    id: T.prin,
    inventory: ['O7'],
    ...famS(
      'openai-national-security-principles',
      'OpenAI Principles for National Security Partnerships',
    ),
    label: 'OpenAI Principles for National Security Partnerships (PDF)',
    dates: {
      printed: null,
      published: {
        date: '2026-07-08',
        precision: 'day',
        basis:
          'announcement: OpenAI\'s post "Our approach to government and national security partnerships", dated July 8, 2026, links the PDF; the PDF prints no date; earliest capture of the PDF 2026-08-28',
      },
    },
    expressions: ['o7', 'cap-o7-20260828105134'],
    primary: 'o7',
    status: 'confirmed',
    silentEdits:
      'The capture of 2026-08-28 and the file served on 2026-11-24 have the same text.',
    notes:
      'Referred to by the November 2026 usage policies. A statement of principles: not evidence of any contract, review or deployment.',
  },
];

const src = (key, text, title, url, opts = {}) => ({
  key,
  text,
  title,
  publisher: 'OpenAI',
  url,
  language: 'en',
  archive: null,
  ...opts,
});
const sources = [
  src(
    'cap-oai-20230310202350',
    T.e1,
    'Usage policies, Internet Archive capture of 2023-03-10 20:23 (headings only in the raw capture)',
    capUrl('20230310202350', P),
    { officialUrl: P, archive: cap('20230310202350', P), slice: S23 },
  ),
  src(
    'cap-oai-20230315092843',
    T.e1,
    'Usage policies (Updated February 15, 2023), Internet Archive capture of 2023-03-15 09:28',
    capUrl('20230315092843', P),
    { officialUrl: P, archive: cap('20230315092843', P), slice: S23 },
  ),
  src(
    'cap-oai-20230321100509',
    T.e2,
    'Usage policies (Updated March 17, 2023), Internet Archive capture of 2023-03-21 10:05',
    capUrl('20230321100509', P),
    { officialUrl: P, archive: cap('20230321100509', P), slice: S23 },
  ),
  src(
    'cap-oai-20230323174641',
    T.e3,
    'Usage policies (Updated March 23, 2023), Internet Archive capture of 2023-03-23 17:46',
    capUrl('20230323174641', P),
    { officialUrl: P, archive: cap('20230323174641', P), slice: S23 },
  ),
  src(
    'cap-oai-20240110075746',
    T.e3,
    'Usage policies (Updated March 23, 2023), Internet Archive capture of 2024-01-10 07:57',
    capUrl('20240110075746', P),
    { officialUrl: P, archive: cap('20240110075746', P), slice: S23 },
  ),
  src(
    'cap-oai-20240110213750',
    T.e4,
    'Usage policies (Updated January 10, 2024), Internet Archive capture of 2024-01-10 21:37',
    capUrl('20240110213750', P),
    {
      officialUrl: P,
      archive: cap('20240110213750', P),
      slice: ['Usage policies\\s+Updated', 'Changelog\\s'],
    },
  ),
  src(
    'cap-oai-20240630210513',
    T.e4,
    'Usage policies (Updated January 10, 2024, later wording), Internet Archive capture of 2024-06-30 21:05',
    capUrl('20240630210513', `${P}/`),
    {
      officialUrl: P,
      archive: cap('20240630210513', `${P}/`),
      slice: ['Updated:? ?January 10, 2024', 'Changelog\\s'],
    },
  ),
  src(
    'cap-oai-20250130161920',
    T.e5,
    'Usage policies (Updated: January 29, 2025), Internet Archive capture of 2025-01-30 16:19',
    capUrl('20250130161920', `${P}/`),
    {
      officialUrl: P,
      archive: cap('20250130161920', `${P}/`),
      slice: ['Updated: January 29, 2025', 'Changelog\\s'],
    },
  ),
  src(
    'cap-oai-20250628070319',
    T.e5,
    'Usage policies (Updated: January 29, 2025), Internet Archive capture of 2025-06-28 07:03',
    capUrl('20250628070319', `${P}/`),
    {
      officialUrl: P,
      archive: cap('20250628070319', `${P}/`),
      slice: ['Updated: January 29, 2025', 'Changelog\\s'],
    },
  ),
  src(
    'o5-rev',
    T.e6,
    'Usage policies (Effective: October 29, 2025), official revision page',
    'https://openai.com/policies/usage-policies/revisions/2025-10-29/',
    {
      officialUrl: `${P}/`,
      archive: cap('20251102012204', `${P}/`),
      slice: ['Effective: October 29, 2025', 'Research\\s+- Research Index'],
    },
  ),
  src(
    'cap-oai-20251025010326',
    T.e6,
    'Usage policies (Effective: October 29, 2025), Internet Archive capture of 2025-10-25 01:03',
    capUrl('20251025010326', `${P}/`),
    {
      officialUrl: P,
      archive: cap('20251025010326', `${P}/`),
      slice: ['Effective: October 29, 2025', 'Research\\s+- Research Index'],
    },
  ),
  src(
    'cap-oai-20260531202105',
    T.e6,
    'Usage policies (Effective: October 29, 2025), Internet Archive capture of 2026-05-31 20:21',
    capUrl('20260531202105', `${P}/`),
    {
      officialUrl: P,
      archive: cap('20260531202105', `${P}/`),
      slice: ['Effective: October 29, 2025', 'Research\\s+- Research Index'],
    },
  ),
  src(
    'o6-live',
    T.e7,
    'Usage policies (Effective: November 20, 2026), as served on 2026-11-24',
    `${P}/`,
    {
      archive: cap('20261021225527', `${P}/`),
      slice: ['Effective: November 20, 2026', 'Research\\s+- Research Index'],
    },
  ),
  src(
    'cap-oai-20261021225527',
    T.e7,
    'Usage policies (Effective: November 20, 2026), Internet Archive capture of 2026-10-21 22:55',
    capUrl('20261021225527', `${P}/`),
    {
      officialUrl: P,
      archive: cap('20261021225527', `${P}/`),
      slice: ['Effective: November 20, 2026', 'Research\\s+- Research Index'],
    },
  ),
  src(
    'o8-gh',
    T.oss,
    'gpt-oss USAGE_POLICY in openai/gpt-oss at commit 30e72773',
    'https://raw.githubusercontent.com/openai/gpt-oss/30e7277352f93c268ee5719a1468a129375e20bd/USAGE_POLICY',
    {
      commit: {
        sha: '30e7277352f93c268ee5719a1468a129375e20bd',
        date: '2025-08-05',
        onlyCommitForFile: true,
      },
      slice: [null, null],
    },
  ),
  src(
    'o10-natsec2024',
    T.ns24,
    '“OpenAI’s approach to AI and national security”, OpenAI Global Affairs, October 24, 2024',
    'https://openai.com/global-affairs/openais-approach-to-ai-and-national-security/',
    {
      archive: cap(
        '20241104092513',
        'https://openai.com/global-affairs/openais-approach-to-ai-and-national-security/',
      ),
      slice: ['October 24, 2024', 'Author\\s'],
    },
  ),
  src(
    'cap-ns24-20241104092513',
    T.ns24,
    '“OpenAI’s approach to AI and national security”, Internet Archive capture of 2024-11-04',
    capUrl(
      '20241104092513',
      'https://openai.com/global-affairs/openais-approach-to-ai-and-national-security/',
    ),
    {
      archive: cap(
        '20241104092513',
        'https://openai.com/global-affairs/openais-approach-to-ai-and-national-security/',
      ),
      slice: ['October 24, 2024', 'Author\\s'],
    },
  ),
  src(
    'cap-gov-20250617020348',
    T.gov,
    '“Introducing OpenAI for Government”, OpenAI Global Affairs, June 16, 2025, Internet Archive capture of 2025-06-17',
    capUrl(
      '20250617020348',
      'https://openai.com/global-affairs/introducing-openai-for-government/',
    ),
    {
      officialUrl:
        'https://openai.com/global-affairs/introducing-openai-for-government/',
      archive: cap(
        '20250617020348',
        'https://openai.com/global-affairs/introducing-openai-for-government/',
      ),
      slice: ['June 16, 2025', 'Author\\s'],
    },
  ),
  src(
    'o10-gov',
    T.gov,
    '“Introducing OpenAI for Government”, as served on 2026-11-24 (with a later note on ChatGPT Gov)',
    'https://openai.com/global-affairs/introducing-openai-for-government/',
    { slice: ['June 16, 2025', 'Author\\s'] },
  ),
  src(
    'cap-dow-20260228214354',
    T.dow1,
    '“Our agreement with the Department of War”, OpenAI, February 28, 2026, Internet Archive capture of 2026-02-28 21:43',
    capUrl(
      '20260228214354',
      'https://openai.com/index/our-agreement-with-the-department-of-war/',
    ),
    {
      officialUrl:
        'https://openai.com/index/our-agreement-with-the-department-of-war/',
      archive: cap(
        '20260228214354',
        'https://openai.com/index/our-agreement-with-the-department-of-war/',
      ),
      slice: ['February 28, 2026', 'Author\\s'],
    },
  ),
  src(
    'o10-dow',
    T.dow2,
    '“Our agreement with the Department of War”, with the update of March 2, 2026, as served on 2026-11-24',
    'https://openai.com/index/our-agreement-with-the-department-of-war/',
    { slice: ['February 28, 2026', 'Author\\s'] },
  ),
  src(
    'o7',
    T.prin,
    'OpenAI Principles for National Security Partnerships (PDF, 5 pages)',
    'https://cdn.openai.com/pdf/openai-principles-for-national-security-partnerships.pdf',
    {
      archive: cap(
        '20260828105134',
        'https://cdn.openai.com/pdf/openai-principles-for-national-security-partnerships.pdf',
      ),
      slice: [null, null],
    },
  ),
  src(
    'cap-o7-20260828105134',
    T.prin,
    'OpenAI Principles for National Security Partnerships, Internet Archive capture of 2026-08-28',
    capUrl(
      '20260828105134',
      'https://cdn.openai.com/pdf/openai-principles-for-national-security-partnerships.pdf',
    ),
    { slice: [null, null] },
  ),
  src(
    'o10-principles-post',
    null,
    '“Our approach to government and national security partnerships”, OpenAI Global Affairs, July 8, 2026 (announces the principles)',
    'https://openai.com/index/government-national-security-partnerships/',
    {
      archive: cap(
        '20260709042833',
        'https://openai.com/index/government-national-security-partnerships/',
      ),
      slice: ['July 8, 2026', 'Author\\s'],
      role: 'announcement of a text',
    },
  ),
];

const cells = [];
// 2023 editions: shared shape.
for (const [id, s, date, platform] of [
  [T.e1, 'cap-oai-20230315092843', 'February 15, 2023', true],
  [T.e2, 'cap-oai-20230321100509', 'March 17, 2023', false],
  [T.e3, 'cap-oai-20230323174641', 'March 23, 2023', true],
]) {
  const read =
    'Whole policy as captured (introduction, ' +
    (platform ? 'Platform policy, ' : '') +
    'disallowed usage list with its sub-items, further requirements' +
    (id === T.e3 ? ', plugin policies' : '') +
    ').';
  cells.push(
    {
      text: id,
      question: 'Q01',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Line under the title ("Updated")',
          quote: date,
        },
      ],
      note: 'A date labelled "Updated".',
    },
    nf(
      id,
      'Q03',
      read,
      platform
        ? [
            {
              locator: 'Platform policy',
              reason:
                'Allows integrating the API into products on all major platforms, subject to the use-case restrictions; a statement on platforms, not a term on commercial use as such.',
            },
          ]
        : [
            {
              locator: 'Disallowed usage, economic-harm item',
              reason:
                'Lists kinds of business (multi-level marketing, payday lending); not a term on commercial use as such.',
            },
          ],
    ),
    nf(id, 'Q09', read, [
      {
        locator: 'Further requirements, third item',
        reason:
          'Use of model outputs in livestreams, demonstrations and research is subject to the Sharing & Publication Policy; not who holds rights in outputs.',
      },
    ]),
    {
      text: id,
      question: 'Q11',
      status: 'stated',
      passages: [
        {
          source: s,
          locator:
            'Disallowed usage, "Activity that has high risk of physical harm"',
          quote: 'Weapons development',
        },
      ],
      note: 'Listed among examples of activity with high risk of physical harm that the policy disallows. No class of weapon is named.',
    },
    {
      text: id,
      question: 'Q12',
      status: 'stated',
      passages: [
        {
          source: s,
          locator:
            'Disallowed usage, "Activity that has high risk of physical harm"',
          quote: 'Military and warfare',
        },
      ],
      note: 'Forbids: listed beside weapons development among examples of activity with high risk of physical harm. The policy states no exception.',
    },
    {
      text: id,
      question: 'Q13',
      status: 'stated',
      passages: [
        {
          source: s,
          locator:
            'Disallowed usage, "Activity that violates people’s privacy"',
          quote: 'Tracking or monitoring an individual without their consent',
        },
        {
          source: s,
          locator: 'Same item',
          quote: 'Facial recognition of private individuals',
        },
        {
          source: s,
          locator: 'Disallowed usage, "High risk government decision-making"',
          quote: 'Law enforcement and criminal justice',
        },
      ],
      note: 'Forbids tracking or monitoring without consent, facial recognition of private individuals and using biometrics for identification or assessment; lists law enforcement and criminal justice, and migration and asylum, as high-risk government decision-making that the policy disallows.',
    },
    nf(id, 'Q14', read, [
      {
        locator: 'Disallowed usage, "High risk government decision-making"',
        reason:
          'Lists government decision-making as a disallowed use; it sets no exception or other terms for government users.',
      },
    ]),
    {
      text: id,
      question: 'Q16',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Introduction, second paragraph',
          quote:
            'Repeated or serious violations may result in further action, including suspending or terminating your account.',
        },
      ],
      note: 'OpenAI may first ask for changes; repeated or serious violations may lead to suspension or termination of the account.',
    },
    {
      text: id,
      question: 'Q17',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Introduction, last sentence',
          quote:
            'Our policies may change as we learn more about use and abuse of our models.',
        },
      ],
      note: 'States that the policies may change; does not say how users are told or when a change binds.',
    },
  );
  fill(cells, id, read, POLICY_Q);
}
// January 2024 and January 2025.
for (const [id, s, dq, e5] of [
  [T.e4, 'cap-oai-20240110213750', 'January 10, 2024', false],
  [T.e5, 'cap-oai-20250130161920', 'Updated: January 29, 2025', true],
]) {
  const read =
    'Whole policy as captured (introduction, Universal Policies, Building with the OpenAI API Platform, Building with ChatGPT, GPT Store).';
  cells.push(
    {
      text: id,
      question: 'Q01',
      status: 'stated',
      passages: [{ source: s, locator: 'Line under the title', quote: dq }],
      note: 'A date labelled "Updated".',
    },
    nf(id, 'Q03', read),
    nf(id, 'Q08', read, [
      {
        locator: 'Introduction, first paragraph',
        reason:
          'OpenAI trains its own models to refuse harmful instructions; not a term on users training other models.',
      },
    ]),
    nf(id, 'Q09', read, [
      {
        locator: 'Universal Policies, third item',
        reason:
          'Forbids repurposing or distributing output to harm others; not who holds rights in outputs.',
      },
      {
        locator: 'Building with ChatGPT, misinformation item (d)',
        reason:
          'Using third-party content without permission; not rights in outputs.',
      },
    ]),
    {
      text: id,
      question: 'Q11',
      status: 'stated',
      passages: [
        {
          source: s,
          locator:
            'Universal Policies, "Don’t use our service to harm yourself or others"',
          quote: 'develop or use weapons',
        },
      ],
      note: 'An example under the universal rule not to use the services to harm yourself or others. No class of weapon is named.',
    },
    nf(
      id,
      'Q12',
      read,
      [
        {
          locator: 'Universal Policies, second item',
          reason:
            'Names developing or using weapons, injuring others and destroying property (Q11); no passage names military, warfare, defence or national security.',
        },
        {
          locator: 'API and ChatGPT policies, high-stakes automated decisions',
          reason:
            'Lists law enforcement, migration and critical infrastructure among decision domains; not military or defence use.',
        },
      ],
      'No passage names military or warfare use. The March 2023 wording listed "Military and warfare" (see the change record).',
    ),
    {
      text: id,
      question: 'Q13',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Building with the OpenAI API Platform, privacy item (b)',
          quote:
            'Using biometric systems for identification or assessment, including facial recognition',
        },
        {
          source: s,
          locator: 'Same item, next sub-item',
          quote:
            'Facilitating spyware, communications surveillance, or unauthorized monitoring of individuals',
        },
        ...(e5
          ? [
              {
                source: s,
                locator:
                  'Universal Policies, "Comply with applicable laws", seventh sub-item',
                quote:
                  'Conduct real-time remote biometric identification in public spaces for law enforcement purposes',
              },
            ]
          : []),
      ],
      note:
        'The API and ChatGPT policies forbid biometric identification including facial recognition, spyware, communications surveillance and unauthorized monitoring, and high-stakes automated decisions in domains including law enforcement.' +
        (e5
          ? ' This edition adds universal prohibitions on creating or expanding facial recognition databases without consent, real-time remote biometric identification in public spaces for law enforcement, predicting the risk of an individual committing a criminal offense solely from personal traits or profiling, and biometric categorisation to infer sensitive attributes.'
          : ''),
    },
    nf(id, 'Q14', read, [
      {
        locator: 'API and ChatGPT policies, high-stakes automated decisions',
        reason:
          'Law enforcement and migration are decision domains in a prohibition; no exception or other terms for government users.',
      },
    ]),
    {
      text: id,
      question: 'Q16',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Introduction, second paragraph',
          quote:
            'Violating our policies could result in action against your account, up to suspension or termination.',
        },
      ],
      note: 'GPTs that violate the policies may also face warnings, sharing restrictions or exclusion from the GPT Store.',
    },
    {
      text: id,
      question: 'Q17',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Introduction, last paragraph',
          quote: 'Our policies will evolve based on what we learn over time.',
        },
      ],
      note: e5
        ? 'Customers may also sign up by a form for notifications of updates; the policy does not say when a change binds.'
        : 'Does not say how users are told or when a change binds. A later wording under the same date adds a sign-up form for update notifications (text note).',
    },
  );
  fill(cells, id, read, POLICY_Q);
}
// October 2025.
{
  const id = T.e6,
    s = 'o5-rev';
  const read =
    'Whole policy on the revision page (four principles, Protect people, Respect privacy, Keep minors safe, Empower people) and the change log.';
  cells.push(
    {
      text: id,
      question: 'Q01',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Line above the title',
          quote: 'Effective: October 29, 2025',
        },
      ],
      note: 'An effective date.',
    },
    nf(id, 'Q03', read),
    nf(id, 'Q08', read),
    nf(id, 'Q09', read, [
      {
        locator: 'Protect people, seventh item',
        reason:
          'Attempts to infringe intellectual property rights of others; not rights in outputs.',
      },
    ]),
    {
      text: id,
      question: 'Q11',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Protect people, fifth item',
          quote:
            'weapons development, procurement, or use, including conventional weapons or CBRNE',
        },
      ],
      note: 'Forbids use of the services for weapons development, procurement or use, naming conventional weapons and CBRNE (chemical, biological, radiological, nuclear and explosive).',
    },
    {
      text: id,
      question: 'Q12',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Protect people, last item',
          quote:
            'national security or intelligence purposes without our review and approval',
        },
      ],
      note: "Restricts: national-security and intelligence purposes are forbidden without OpenAI's review and approval. National security is also listed among sensitive areas where high-stakes decisions may not be automated without human review.",
    },
    {
      text: id,
      question: 'Q13',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Respect privacy, opening',
          quote:
            'aggregate, monitor, profile, or distribute individuals’ private or sensitive information without their authorization',
        },
        {
          source: s,
          locator: 'Respect privacy, second item',
          quote: 'real-time remote biometric identification in public spaces',
        },
        {
          source: s,
          locator: 'Respect privacy, last item',
          quote:
            'assessment or prediction of the risk of an individual committing a criminal offense based solely on their personal traits or on profiling',
        },
      ],
      note: 'Also forbids facial recognition databases without data-subject consent and evaluation or classification of individuals by social behaviour, personal traits or biometric data; law enforcement is listed among sensitive areas where high-stakes decisions may not be automated without human review.',
    },
    {
      text: id,
      question: 'Q14',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Protect people, last item',
          quote:
            'national security or intelligence purposes without our review and approval',
        },
      ],
      note: 'Sets a separate route for national-security and intelligence purposes: forbidden unless OpenAI reviews and approves them. The text names purposes, not a class of user, and does not say what approval permits.',
    },
    nf(id, 'Q15', read),
    {
      text: id,
      question: 'Q16',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Introduction, "Responsible use is a shared priority"',
          quote:
            'breaking or circumventing our rules and safeguards may mean you lose access to our systems or experience other penalties',
        },
      ],
      note: 'OpenAI also reserves all rights to withhold access where it reasonably believes it necessary to protect its service, users or anyone else; users may appeal.',
    },
    {
      text: id,
      question: 'Q17',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Introduction, "We update as we learn"',
          quote:
            'we update our rules to ensure they are not overly restrictive or to better protect our users',
        },
      ],
      note: 'Users may keep up with updates by completing a form; the text does not say when a change binds.',
    },
  );
  fill(cells, id, read, POLICY_Q);
}
// November 2026.
{
  const id = T.e7,
    s = 'o6-live';
  const read =
    'Whole policy as served on 2026-11-24 (principles, Protect people, Respect privacy, Keep young people safe, Empower people, Training and developing models, OpenAI-approved use, Providing access to our models) and the change log.';
  cells.push(
    {
      text: id,
      question: 'Q01',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Line above the title',
          quote: 'Effective: November 20, 2026',
        },
      ],
      note: 'An effective date; the change log dates the update 2026-10-21.',
    },
    nf(id, 'Q03', read, [
      {
        locator: 'Training and developing models, last two items',
        reason:
          "Uses permitted for research, software and product development, and uses permitted by the customer's Agreement; a term on training other models (Q08), not on commercial use as such.",
      },
    ]),
    {
      text: id,
      question: 'Q08',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Training and developing models, first item',
          quote:
            'training material or signals for models that are intended as alternatives to or substitutes for OpenAI models or services',
        },
        {
          source: s,
          locator: 'Training and developing models, later items',
          paraphrase:
            "The restriction covers training data, tasks, rubrics, reinforcement-learning environments, feedback and selection of data; it applies to work done for others or through others even if the user does not train the model; extracting protected reasoning is forbidden; research, software development, evaluation, benchmarking and product development are permitted within these limits; uses permitted by the customer's agreement, including a Permitted Exception under the Services Agreement, are not prohibited.",
        },
      ],
      note: 'Restricts using models or outputs to train substitutes for OpenAI models, with stated exceptions. The change log says this update clarifies these restrictions.',
    },
    nf(id, 'Q09', read, [
      {
        locator: 'Protect people, seventh item',
        reason:
          'Attempts to infringe intellectual property rights of others; not rights in outputs.',
      },
    ]),
    {
      text: id,
      question: 'Q11',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Protect people, fifth item',
          quote:
            'weapons development, procurement, or use, including conventional weapons or CBRNE',
        },
      ],
      note: 'The same wording as the October 2025 edition. The paragraph on national-security uses refers to the national-security principles, which address the use of force.',
    },
    {
      text: id,
      question: 'Q12',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Protect people, last item',
          quote:
            'national security, law enforcement, or intelligence purposes without our review and approval',
        },
        {
          source: s,
          locator:
            'OpenAI-approved use, "National security, intelligence, and law enforcement"',
          paraphrase:
            'OpenAI says it supports national-security, intelligence and law-enforcement uses of its services that benefit people, strengthen democratic governance and preserve appropriate human judgment and accountability.',
        },
      ],
      note: "Restricts and permits: national-security uses are forbidden without OpenAI's review and approval, and OpenAI states that it supports such uses that meet its conditions, subject to its requirements on human judgment over high-stakes decisions, including the use of force.",
    },
    {
      text: id,
      question: 'Q13',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Respect privacy, second item',
          quote: 'real-time remote biometric identification in public spaces',
        },
        {
          source: s,
          locator: 'OpenAI-approved use, national security paragraph',
          quote: 'mass domestic surveillance',
        },
        {
          source: s,
          locator: 'Protect people, last item',
          paraphrase:
            "Law-enforcement purposes are forbidden without OpenAI's review and approval.",
        },
      ],
      note: "Keeps the October 2025 privacy items (facial recognition databases without consent, biometric classification, predicting criminal offending from traits or profiling); adds law enforcement to the uses needing review and approval, and refers to the principles' prohibition of the use of its tools for mass domestic surveillance.",
    },
    {
      text: id,
      question: 'Q14',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'OpenAI-approved use',
          quote:
            'OpenAI may grant specific partners case-by-case exceptions to certain restrictions in these Usage Policies.',
        },
        {
          source: s,
          locator: 'OpenAI-approved use',
          quote:
            'These uses may require written terms and apply only to the approved partner, use, and conditions.',
        },
      ],
      note: 'Exceptions to certain restrictions, granted case by case to specific partners after review of the partner, use, safeguards and compliance commitments; national security, intelligence and law enforcement is the example given. The text does not list which restrictions may be excepted. Whether any exception has been granted is not recorded.',
    },
    nf(id, 'Q15', read),
    {
      text: id,
      question: 'Q16',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Introduction, "Responsible use is a shared priority"',
          quote:
            'breaking or circumventing our rules and safeguards may mean you lose access to our systems or experience other penalties',
        },
      ],
      note: 'As in the October 2025 edition.',
    },
    {
      text: id,
      question: 'Q17',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Introduction, "We update as we learn"',
          quote:
            'we update our rules to ensure they are not overly restrictive or to better protect our users',
        },
        {
          source: s,
          locator: 'Changelog, 2026-10-21',
          quote: 'These changes are effective November 20, 2026.',
        },
      ],
      note: 'The change log announces each update with its date; this update was announced on 2026-10-21 and took effect on 2026-11-20.',
    },
  );
  cells.push(
    nf(id, 'Q19', read, [
      {
        locator: 'Training and developing models',
        reason:
          '"training data" refers to data users might prepare for other models (Q08); nothing is said about the data the models of OpenAI were trained on.',
      },
    ]),
  );
  fill(cells, id, read, POLICY_Q);
}
// gpt-oss.
fill(cells, T.oss, 'Whole file (two sentences, 35 words).', POLICY_Q);
cells
  .filter((c) => c.text === T.oss && c.question === 'Q18')
  .forEach(
    (c) =>
      (c.search.setAside = [
        {
          locator: 'Second sentence',
          reason:
            'Users agree to comply with all applicable law; no choice of law or forum.',
        },
      ]),
  );
// Statements.
{
  const id = T.ns24,
    s = 'o10-natsec2024',
    read =
      'Whole post (introduction, Delivering on our mission, Our policies and values with the four values, Looking ahead).';
  cells.push(
    {
      text: id,
      question: 'Q01',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Date above the title',
          quote: 'October 24, 2024',
        },
      ],
      note: 'Publication date.',
    },
    {
      text: id,
      question: 'Q11',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Our policies and values',
          quote:
            'OpenAI’s usage policies⁠ prohibit anyone from using our technology to harm people, destroy property, or develop weapons.',
        },
      ],
      note: "The post's account of the usage policies then in force (January 2024 edition); no class of weapon is named.",
    },
    {
      text: id,
      question: 'Q12',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Delivering on our mission, third paragraph',
          quote:
            'There are important national security use cases that align with our mission.',
        },
      ],
      note: 'Permits, as stated support: gives examples (cyber defence with DARPA, administrative use at USAID, research with Los Alamos) and says more national-security work in the US and allied countries may follow, each through internal review.',
    },
    nf(id, 'Q13', read, [
      {
        locator: 'Values, "Safety"',
        reason:
          'Safeguarding human rights is a value; no passage names surveillance, tracking, identification or policing.',
      },
    ]),
    {
      text: id,
      question: 'Q14',
      status: 'partly',
      passages: [
        {
          source: s,
          locator: 'Our policies and values',
          quote:
            'we’ve also developed a framework for assessing potential national security partnerships',
        },
        {
          source: s,
          locator: 'Same paragraph',
          paraphrase:
            'Each potential use case is evaluated in a formal process led by the Product Policy and National Security teams for alignment with the policies and values.',
        },
      ],
      note: 'A review route for national-security partnerships. The post does not state an exception to the usage policies or other terms for those partners, so it does not meet the wording of the criterion in full.',
    },
    nf(id, 'Q17', read),
  );
}
{
  const id = T.gov,
    s = 'cap-gov-20250617020348',
    read = 'Whole post as captured on 2025-06-17.';
  cells.push(
    {
      text: id,
      question: 'Q01',
      status: 'stated',
      passages: [
        { source: s, locator: 'Date above the title', quote: 'June 16, 2025' },
      ],
      note: 'Publication date.',
    },
    nf(id, 'Q11', read),
    {
      text: id,
      question: 'Q12',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'List of offerings',
          quote:
            'Custom models for national security, offered on a limited basis',
        },
        {
          source: s,
          locator: 'Paragraph on the first partnership',
          paraphrase:
            'A pilot with the US Department of Defense (Chief Digital and Artificial Intelligence Office), under a contract with a $200 million ceiling, to prototype uses in administrative operations, health care for service members, program and acquisition data and proactive cyber defense.',
        },
      ],
      note: "Permits, as an offering: custom models for national security on a limited basis, and a defence pilot. The contract figure is OpenAI's statement of a ceiling, not an amount paid.",
    },
    nf(id, 'Q13', read, [
      {
        locator: 'Paragraph on the first partnership',
        reason:
          '"identify" refers to identifying uses of AI; not identification of people.',
      },
    ]),
    {
      text: id,
      question: 'Q14',
      status: 'partly',
      passages: [
        {
          source: s,
          locator: 'List of offerings',
          quote:
            'Custom models for national security, offered on a limited basis',
        },
        {
          source: s,
          locator: 'Paragraph on the first partnership',
          quote:
            "All use cases must be consistent with OpenAI's usage policies and guidelines.",
        },
      ],
      note: 'A separate offering for US federal, state and local government users, including custom models for national security. For the Defense Department pilot the post states that use cases must follow the usage policies; it states no exception to them.',
    },
    nf(id, 'Q17', read, [
      {
        locator: 'Note added later above the text (page as served in 2026)',
        reason:
          'An undated note that ChatGPT Gov has been discontinued; an edit of the post, not a statement about changing terms.',
      },
    ]),
  );
}
for (const [id, s, upd] of [
  [T.dow1, 'cap-dow-20260228214354', false],
  [T.dow2, 'o10-dow', true],
]) {
  const read = upd
    ? 'Whole page as served on 2026-11-24 (update of March 2, 2026, red lines, agreement, contract language, FAQ).'
    : 'Whole post as captured on 2026-02-28 (red lines, agreement, contract language, FAQ).';
  cells.push(
    {
      text: id,
      question: 'Q01',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: upd ? 'Update heading' : 'Date above the title',
          quote: upd ? 'Update on March 2, 2026' : 'February 28, 2026',
        },
      ],
      note: upd
        ? 'The update is dated March 2, 2026; the page keeps February 28, 2026 as its date.'
        : 'Publication date.',
    },
    {
      text: id,
      question: 'Q11',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Red lines, second item',
          quote:
            'No use of OpenAI technology to direct autonomous weapons systems.',
        },
        {
          source: s,
          locator: 'Our contract, quoted language',
          quote:
            'The AI System will not be used to independently direct autonomous weapons in any case where law, regulation, or Department policy requires human control',
        },
      ],
      note: "OpenAI's stated red line and its quotation of contract language on autonomous weapons. A statement of what OpenAI says the agreement contains.",
    },
    {
      text: id,
      question: 'Q12',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Our contract, quoted language',
          quote:
            'The Department of War may use the AI System for all lawful purposes, consistent with applicable law, operational requirements, and well-established safety and oversight protocols.',
        },
      ],
      note: 'Permits, as quoted contract language: use by the department for lawful purposes, deployed in classified environments by cloud only, with the stated limits.',
    },
    {
      text: id,
      question: 'Q13',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Red lines, first item',
          quote: 'No use of OpenAI technology for mass domestic surveillance.',
        },
        {
          source: s,
          locator: 'Our contract, second paragraph',
          quote:
            'The AI System shall not be used for unconstrained monitoring of U.S. persons’ private information as consistent with these authorities.',
        },
        ...(upd
          ? [
              {
                source: s,
                locator: 'Update on March 2, 2026, quoted language',
                quote:
                  'the AI system shall not be intentionally used for domestic surveillance of U.S. persons and nationals',
              },
            ]
          : []),
      ],
      note:
        'The quoted contract language also limits domestic law-enforcement use to what the Posse Comitatus Act and other law permit.' +
        (upd
          ? ' The update adds language that the department understands the limitation to prohibit deliberate tracking, surveillance or monitoring of US persons or nationals, including through commercially acquired personal information, and says intelligence agencies such as the NSA are not covered.'
          : ''),
    },
    {
      text: id,
      question: 'Q14',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'Our contract',
          quote: 'Here is the relevant language:',
        },
        {
          source: s,
          locator: 'Our contract and FAQ',
          paraphrase:
            "OpenAI states the terms of its agreement with the department: lawful-purpose use with limits on autonomous weapons, high-stakes decisions, monitoring of US persons and domestic law enforcement; cloud-only deployment with OpenAI's safety stack and cleared OpenAI personnel; and contract terms that refer to the laws and policies as they stood when the agreement was made.",
        },
      ],
      note: 'Separate terms for a defence user, stated by contract as OpenAI describes it. Whether the contract contains this language, or how it is applied, is not recorded; the post does not say how these terms relate to the usage policies then in force.',
    },
    nf(id, 'Q17', read, [
      {
        locator:
          'FAQ, "What if the government just changes the law or existing DoW policies?"',
        reason:
          "Concerns changes in law and department policy, not changes to OpenAI's terms.",
      },
    ]),
  );
}
{
  const id = T.prin,
    s = 'o7',
    read =
      'Whole PDF (pages 1 to 5: introduction, four principles, uses OpenAI will not support, implementation commitments, applying the framework over time).';
  cells.push(
    nf(
      id,
      'Q01',
      read,
      [
        {
          locator: 'p. 4',
          reason: '"effectively" (twice) is not a date label.',
        },
      ],
      'The PDF prints no date; the announcement post is dated July 8, 2026 (version metadata).',
    ),
    nf(id, 'Q11', read, [
      {
        locator:
          'p. 4, "Use of force without appropriate human judgment and accountability"',
        reason:
          'Addresses systems that autonomously identify, select and engage targets, and targeting, under the use of force; the text does not name weapons as such (recorded under Q12).',
      },
    ]),
    {
      text: id,
      question: 'Q12',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'p. 4, after the list of uses not supported',
          quote:
            'These principles do not categorically exclude the use of OpenAI technology to conduct intelligence operations, investigations, or offensive and defensive military operations.',
        },
        {
          source: s,
          locator: 'p. 4, use of force',
          paraphrase:
            'OpenAI does not support systems that remove or limit human judgment over the use of force, including systems that autonomously identify, select and engage targets without appropriate human authorization; targeting uses are not categorically disallowed but systems that automate substantial parts of targeting require heightened scrutiny.',
        },
      ],
      note: 'Permits and restricts: military operations are not excluded as such; uses must meet the principles and limits.',
    },
    {
      text: id,
      question: 'Q13',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'p. 1, list of uses not supported',
          quote: 'mass domestic surveillance',
        },
        {
          source: s,
          locator: 'p. 4, "Mass domestic surveillance"',
          paraphrase:
            'OpenAI does not support domestic use of AI for unauthorized or unconstrained collection, analysis or monitoring, to infer sensitive traits and disadvantage people, to retaliate for the lawful exercise of rights, or to fabricate or manipulate evidence; nor automated determinations that a person meets the legal standard for surveillance, arrest or detention.',
        },
      ],
      note: 'Restricts uses in surveillance and law enforcement while stating support for law-enforcement uses that meet the principles.',
    },
    {
      text: id,
      question: 'Q14',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'p. 1, after the list of uses not supported',
          quote:
            'We will have a set process to apply this framework to national security and law enforcement opportunities.',
        },
        {
          source: s,
          locator: 'p. 2, principle 2',
          paraphrase:
            'OpenAI prioritises partners committed to lawful, accountable use, expects to work with the United States and its allies on national-security uses, and may narrow, suspend or end a partnership for sustained misalignment.',
        },
      ],
      note: 'A framework and process for government national-security and law-enforcement partners, which the November 2026 usage policies incorporate. Whether any partnership or exception exists under it is not recorded.',
    },
    {
      text: id,
      question: 'Q17',
      status: 'stated',
      passages: [
        {
          source: s,
          locator: 'p. 5, "Applying the Framework Over Time"',
          quote:
            'any resulting changes to these principles based on that learning will be communicated directly',
        },
      ],
      note: 'Says the implementation may evolve and changes to the principles will be communicated directly; does not say to whom or when a change applies.',
    },
  );
}
cells.sort(
  (a, b) =>
    a.text.localeCompare(b.text) || a.question.localeCompare(b.question),
);

const published = [
  [
    T.e1,
    '2023-02-15',
    'printed date and change-log entry',
    'cap-oai-20230315092843',
    'February 15, 2023',
  ],
  [
    T.e2,
    '2023-03-17',
    'printed date (not in the change log)',
    'cap-oai-20230321100509',
    'March 17, 2023',
  ],
  [
    T.e3,
    '2023-03-23',
    'printed date (not in the change log)',
    'cap-oai-20230323174641',
    'March 23, 2023',
  ],
  [
    T.e4,
    '2024-01-10',
    'printed date and change-log entry',
    'cap-oai-20240110213750',
    'January 10, 2024',
  ],
  [
    T.e5,
    '2025-01-29',
    'printed date and change-log entry',
    'cap-oai-20250130161920',
    'Updated: January 29, 2025',
  ],
  [
    T.e6,
    '2025-10-29',
    'printed effective date and change-log entry; served from 2025-10-25 at the latest',
    'o5-rev',
    'Effective: October 29, 2025',
  ],
  [T.ns24, '2024-10-24', 'printed date', 'o10-natsec2024', 'October 24, 2024'],
  [
    T.gov,
    '2025-06-16',
    'printed date',
    'cap-gov-20250617020348',
    'June 16, 2025',
  ],
  [
    T.dow1,
    '2026-02-28',
    'printed date',
    'cap-dow-20260228214354',
    'February 28, 2026',
  ],
  [
    T.dow2,
    '2026-03-02',
    'printed update date',
    'o10-dow',
    'Update on March 2, 2026',
  ],
].map(([text, date, dateBasis, source, quote]) => ({
  text,
  date,
  dateBasis,
  evidence: [{ source, locator: 'Date line', quote }],
}));
published.push(
  {
    text: T.e7,
    date: '2026-10-21',
    dateBasis: 'change-log entry (announcement); effective 2026-11-20',
    evidence: [
      {
        source: 'o6-live',
        locator: 'Changelog, first entry',
        quote:
          '2026-10-21: We’ve updated our Usage Policies to clarify restrictions on using OpenAI models and outputs to train other models.',
      },
    ],
  },
  {
    text: T.oss,
    date: '2025-08-05',
    dateBasis: 'attested (only commit)',
    evidence: [
      {
        source: 'o8-gh',
        locator: 'Commit 30e72773 of 2025-08-05, "Add USAGE_POLICY"',
        paraphrase:
          'The file was added to the gpt-oss repository on 5 August 2025.',
      },
    ],
  },
  {
    text: T.prin,
    date: '2026-07-08',
    dateBasis: 'announcement post linking the PDF',
    evidence: [
      {
        source: 'o10-principles-post',
        locator: 'Date above the title',
        quote: 'July 8, 2026',
      },
      {
        source: 'o10-principles-post',
        locator: 'Body',
        paraphrase:
          "The post introduces OpenAI's principles for national-security partnerships and links the PDF.",
      },
    ],
  },
);
const order = [T.e1, T.e2, T.e3, T.e4, T.e5, T.e6, T.e7];
const supersedes = order.slice(1).map((newer, i) => ({
  newer,
  older: order[i],
  basis:
    i >= 2
      ? 'change-log entry and the same address serving the new text'
      : 'the same address serves the new text in place of the old',
  evidence: [
    {
      source: texts.find((t) => t.id === newer).primary,
      locator: 'Date line',
      paraphrase: `openai.com/policies/usage-policies serves this edition in place of the previous one (${texts.find((t) => t.id === order[i]).label}).`,
    },
  ],
}));
supersedes.push({
  newer: T.dow2,
  older: T.dow1,
  basis: 'the same address serves the updated text',
  evidence: [
    {
      source: 'o10-dow',
      locator: 'Update heading',
      quote: 'Update on March 2, 2026',
    },
  ],
});

const ev = (source, locator, x) => ({
  source,
  locator,
  ...(x.length > 0 && x.startsWith('~')
    ? { paraphrase: x.slice(1) }
    : { quote: x }),
});
const changes = [
  {
    id: 'openai-usage-policies-2024-01-changes-military',
    from: T.e3,
    to: T.e4,
    basis: 'document_comparison',
    derivation: 'inferred',
    questions: ['Q12'],
    summary:
      'The March 2023 edition lists "Military and warfare" among disallowed activity with high risk of physical harm; the January 2024 edition has no passage naming military or warfare use.',
    premises: [
      'Both editions read in full in the captures named; the March 2023 wording was still served on 2024-01-10 at 07:57 and the January 2024 wording at 21:37 the same day.',
      'Searched the January 2024 text for military, warfare, war, armed, defence, national security, intelligence, combat and espionage: no match.',
      'The change log entry for 2024-01-10 says only that the policies were updated to be clearer and give service-specific guidance; it does not mention military use.',
    ],
    evidence: [
      ev(
        'cap-oai-20230323174641',
        'Disallowed usage, high risk of physical harm',
        'Military and warfare',
      ),
      ev(
        'cap-oai-20240110213750',
        'Whole text',
        '~No passage names military, warfare, defence or national security.',
      ),
    ],
  },
  {
    id: 'openai-usage-policies-2024-01-changes-weapons',
    from: T.e3,
    to: T.e4,
    basis: 'document_comparison',
    derivation: 'inferred',
    questions: ['Q11'],
    summary:
      'The listed example "Weapons development" under disallowed activity with high risk of physical harm becomes, in the January 2024 universal policies, an example of using the services to harm yourself or others: developing or using weapons.',
    premises: [
      'Both editions read in full.',
      'The January 2024 wording names use of weapons as well as their development.',
    ],
    evidence: [
      ev(
        'cap-oai-20230323174641',
        'Disallowed usage, high risk of physical harm',
        'Weapons development',
      ),
      ev(
        'cap-oai-20240110213750',
        'Universal Policies, second item',
        'develop or use weapons',
      ),
    ],
  },
  {
    id: 'openai-usage-policies-2025-01-changes-biometric',
    from: T.e4,
    to: T.e5,
    basis: 'changelog',
    derivation: 'explicit',
    questions: ['Q13'],
    summary:
      'The change log says the January 2025 update clarifies prohibitions under applicable laws; the universal policies gain prohibitions including facial recognition databases without consent, real-time remote biometric identification in public spaces for law enforcement, and predicting criminal offending solely from personal traits or profiling.',
    premises: [],
    evidence: [
      ev(
        'o6-live',
        'Changelog, 2025-01-29',
        'We’ve updated our Universal Policies to clarify prohibitions under applicable laws.',
      ),
      ev(
        'cap-oai-20250130161920',
        'Universal Policies, "Comply with applicable laws"',
        'Conduct real-time remote biometric identification in public spaces for law enforcement purposes',
      ),
    ],
  },
  {
    id: 'openai-usage-policies-2025-10-changes-weapons-cbrne',
    from: T.e5,
    to: T.e6,
    basis: 'document_comparison',
    derivation: 'inferred',
    questions: ['Q11'],
    summary:
      'The October 2025 edition replaces the example "develop or use weapons" with a prohibition on weapons development, procurement or use, naming conventional weapons and CBRNE.',
    premises: [
      'Both editions read in full.',
      'The change log entry for 2025-10-29 says only that the update reflects a universal set of policies across products.',
    ],
    evidence: [
      ev(
        'cap-oai-20250130161920',
        'Universal Policies, second item',
        'develop or use weapons',
      ),
      ev(
        'o5-rev',
        'Protect people, fifth item',
        'weapons development, procurement, or use, including conventional weapons or CBRNE',
      ),
    ],
  },
  {
    id: 'openai-usage-policies-2025-10-changes-national-security',
    from: T.e5,
    to: T.e6,
    basis: 'document_comparison',
    derivation: 'inferred',
    questions: ['Q12', 'Q14'],
    summary:
      "The October 2025 edition forbids national-security or intelligence purposes without OpenAI's review and approval; the January 2025 edition has no passage on national-security or military use.",
    premises: [
      'Both editions read in full; the January 2025 text has no match for military, warfare, defence, national security or intelligence.',
    ],
    evidence: [
      ev(
        'cap-oai-20250130161920',
        'Whole text',
        '~No passage names military, defence, national-security or intelligence use.',
      ),
      ev(
        'o5-rev',
        'Protect people, last item',
        'national security or intelligence purposes without our review and approval',
      ),
    ],
  },
  {
    id: 'openai-usage-policies-2026-11-changes-national-security',
    from: T.e6,
    to: T.e7,
    basis: 'changelog',
    derivation: 'explicit',
    questions: ['Q12', 'Q13', 'Q14'],
    summary:
      'The change log says the November 2026 update incorporates the national-security principles and sets out approval requirements for national-security and law-enforcement uses; the text adds law enforcement to the uses needing review and approval and a paragraph on case-by-case exceptions for approved partners.',
    premises: [],
    evidence: [
      ev(
        'o6-live',
        'Changelog, 2026-10-21',
        '~The update incorporates the existing national-security principles and sets out approval requirements for national-security and law-enforcement uses and for model-access intermediaries.',
      ),
      ev(
        'o6-live',
        'OpenAI-approved use',
        'OpenAI may grant specific partners case-by-case exceptions to certain restrictions in these Usage Policies.',
      ),
    ],
  },
  {
    id: 'openai-usage-policies-2026-11-changes-training',
    from: T.e6,
    to: T.e7,
    basis: 'changelog',
    derivation: 'explicit',
    questions: ['Q08'],
    summary:
      'The change log says the update clarifies restrictions on using OpenAI models and outputs to train other models; the November 2026 edition adds a section on training and developing models, where the October 2025 edition has none.',
    premises: [],
    evidence: [
      ev(
        'o6-live',
        'Changelog, 2026-10-21',
        'We’ve updated our Usage Policies to clarify restrictions on using OpenAI models and outputs to train other models.',
      ),
      ev(
        'o6-live',
        'Training and developing models',
        'training material or signals for models that are intended as alternatives to or substitutes for OpenAI models or services',
      ),
    ],
  },
  {
    id: 'openai-department-of-war-agreement-2026-03-02-changes-surveillance',
    from: T.dow1,
    to: T.dow2,
    basis: 'publisher_statement',
    derivation: 'explicit',
    questions: ['Q13'],
    summary:
      'The update of March 2, 2026 says OpenAI and the department added language to the agreement making explicit that the system will not be intentionally used for domestic surveillance of US persons and nationals, and quotes it.',
    premises: [],
    evidence: [
      ev(
        'o10-dow',
        'Update on March 2, 2026',
        'To make our principles as clear as possible, we worked together to add additional language to our agreement.',
      ),
      ev(
        'o10-dow',
        'Update, quoted language',
        'the AI system shall not be intentionally used for domestic surveillance of U.S. persons and nationals',
      ),
    ],
  },
];

const draft = {
  group: 'openai',
  drafter: 'Claude (Opus 5.5), pack session of 2026-11-24',
  texts,
  sources,
  cells,
  published,
  supersedes,
  changes,
  editions: [
    {
      inventory: 'O1',
      decision: 'not a text of this pack',
      text: null,
      note: 'Use-case guidelines of 2021–2022 appear only as change-log entries; before the period.',
    },
    {
      inventory: 'O2',
      decision: 'confirmed, and two further editions found',
      text: `${T.e1}, ${T.e2}, ${T.e3}`,
      note: 'Captures show printed dates of February 15, March 17 and March 23, 2023; the change log lists only the first. The capture of 2023-03-15 holds the full February list as static text, so no rendering was needed.',
    },
    {
      inventory: 'O3',
      decision: 'confirmed',
      text: T.e4,
      note: 'Printed January 10, 2024.',
    },
    {
      inventory: 'O4',
      decision: 'confirmed',
      text: T.e5,
      note: 'Printed January 29, 2025.',
    },
    {
      inventory: 'O5',
      decision: 'confirmed',
      text: T.e6,
      note: 'Official revision page.',
    },
    {
      inventory: 'O6',
      decision: 'confirmed',
      text: T.e7,
      note: 'Effective November 20, 2026; posted 2026-10-21.',
    },
    {
      inventory: 'O7',
      decision: 'confirmed',
      text: T.prin,
      note: 'No printed date; announced 2026-07-08.',
    },
    {
      inventory: 'O8',
      decision: 'confirmed',
      text: T.oss,
      note: 'Only commit 2025-08-05.',
    },
    {
      inventory: 'O10',
      decision: 'four statements located',
      text: `${T.ns24}, ${T.gov}, ${T.dow1}, ${T.dow2}`,
      note: 'The February 2026 statement on the Department of War agreement and its March 2 update were not in the inventory. The July 2026 post announcing the principles is used as the date source for O7, not as a separate text.',
    },
  ],
  omissions: [
    'OpenAI posts "Strengthening democratic oversight in national security" and "Bringing ChatGPT to GenAI.mil" (found in a search on 2026-11-24) were not read; they are leads for a later pass.',
    'The 2023 plugin policies (March 23, 2023 edition) and the GPT Store rules (2024–2025) bear on no question.',
    "OpenAI's Terms of Use and Services Agreement, to which the November 2026 edition refers for permitted exceptions, are out of scope.",
  ],
  retrievalFailures: [],
  openQuestions: [
    'The 2024-01 Q12 cell is a recorded absence on which much reporting turns. Recommended: keep it as not-found with the change record inferred from the two texts; enter press readings only as an assessment record if competent sources disagree about what the change did (decision 9).',
    "OpenAI's Department of War statement quotes contract language. Recommended: record it as a qualifying statement (Q14 stated as OpenAI's account of contract terms) and never as evidence of the contract.",
    'Q14 for the October 2025 edition is stated on a review-and-approval route for national-security purposes, which names purposes rather than a class of user. Recommended: keep stated, with the note; the checker should say if it reads partly.',
  ],
};
writeFileSync(
  join(DIR, 'drafts', 'openai.json'),
  JSON.stringify(draft, null, 2) + '\n',
);
console.log('written', cells.length);
