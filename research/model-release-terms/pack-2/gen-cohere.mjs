// Writes the first draft of drafts/cohere.json (run once, from the repository
// root, on 2026-11-26). Later corrections go in the draft.
import {
  q,
  p,
  sa,
  st,
  nf,
  withPolicy,
  fill,
  cap,
  capUrl,
  writeDraft,
} from './lib.mjs';

const U = 'https://cohere.com/c4ai-cc-by-nc-license';
const POLICY = 'cohere-c4ai-aup-2024-03';
const SL = [
  'By exercising the Licensed Rights',
  '(?<=incorporated by reference into this Public License\\.)',
];
const id = 'cohere-cc-by-nc-addendum-2024-03';
const capSrc = (key, ts, title) => ({
  key,
  text: id,
  title,
  publisher: 'Cohere',
  url: capUrl(ts, U),
  officialUrl: U,
  archive: cap(ts, U),
  language: 'en',
  slice: SL,
});
const texts = [
  {
    id,
    inventory: ['CO1'],
    family: 'cohere-cc-by-nc-addendum',
    familyLabel: 'Cohere CC-BY-NC 4.0 License with Acceptable Use Addendum',
    developer: 'cohere',
    kind: 'licence',
    subtype: 'Licence',
    label:
      'CC-BY-NC 4.0 License with Acceptable Use Addendum (Cohere For AI, later Cohere Labs)',
    dates: {
      printed: null,
      published: {
        date: '2024-03-24',
        precision: 'day',
        basis:
          'attested: earliest capture of cohere.com/c4ai-cc-by-nc-license (2024-03-24); the page prints no date. Command R, released under it, was published on Hugging Face on 2024-03-11 (inventory).',
      },
    },
    expressions: [
      'cap-co1-20240324053322',
      'cap-co1-20240917173806',
      'cap-co1-20250413135044',
      'co1-live',
    ],
    primary: 'cap-co1-20240324053322',
    readWith: [POLICY],
    pairing:
      'The Acceptable Use Addendum makes the grant of Section 2.a subject to the C4AI acceptable use policy at a named address, "hereby incorporated by reference". The policy edition at that address when the licence was first captured is the March 2024 wording (`cohere-c4ai-aup-2024-03`); from April 2024 the address served the April wording (`cohere-c4ai-aup-2024-04`), which adds a ban on generating synthetic data for commercial purposes (open question 2).',
    status: 'confirmed',
    silentEdits:
      'Captures of 2024-03-24, 2024-09-17 and 2025-04-13 hold the same licence text (tools.mjs cmp, page furniture aside). The page served on 2026-11-26 (redirected to cohere.com/cohere-labs-cc-by-nc-license) names "Cohere Labs" and the policy’s new address instead of "Cohere for AI (C4AI)"; no other difference.',
    notes:
      'The page prints the whole Creative Commons Attribution-NonCommercial 4.0 International Public License, then the addendum. Cohere is the licensor; Creative Commons is not a party.',
  },
];
const sources = [
  capSrc(
    'cap-co1-20240324053322',
    '20240324053322',
    'CC-BY-NC 4.0 License with Acceptable Use Addendum, cohere.com, Internet Archive capture of 2024-03-24',
  ),
  capSrc(
    'cap-co1-20240917173806',
    '20240917173806',
    'CC-BY-NC 4.0 License with Acceptable Use Addendum, cohere.com, Internet Archive capture of 2024-09-17',
  ),
  capSrc(
    'cap-co1-20250413135044',
    '20250413135044',
    'CC-BY-NC 4.0 License with Acceptable Use Addendum, cohere.com, Internet Archive capture of 2025-04-13',
  ),
  {
    key: 'co1-live',
    text: id,
    title:
      'CC-BY-NC 4.0 License with Acceptable Use Addendum, cohere.com/cohere-labs-cc-by-nc-license as served on 2026-11-26',
    publisher: 'Cohere',
    url: 'https://cohere.com/cohere-labs-cc-by-nc-license',
    archive: null,
    language: 'en',
    slice: SL,
  },
];
const s = 'cap-co1-20240324053322';
const read =
  'Whole licence (preamble, Sections 1–8 of the Creative Commons legal code, Acceptable Use Addendum).';
const cells = [
  nf(id, 'Q01', read, [
    sa(
      'Title; Section 1, "Effective Technological Measures"',
      '"4.0" is the version of the Creative Commons licence and "December 20, 1996" the date of the WIPO Copyright Treaty; neither dates this text.',
    ),
  ]),
  st(id, 'Q02', [
    q(
      s,
      'Section 2.a.1',
      'worldwide, royalty-free, non-sublicensable, non-exclusive, irrevocable license to exercise the Licensed Rights in the Licensed Material',
    ),
    p(
      s,
      'Section 2.a.1; Acceptable Use Addendum',
      'The licence covers reproducing and sharing the Licensed Material and producing, reproducing and sharing Adapted Material, for NonCommercial purposes only; the grant is subject to compliance with the incorporated policy.',
    ),
  ]),
  st(
    id,
    'Q03',
    [
      q(
        s,
        'Section 1, "NonCommercial"',
        'not primarily intended for or directed towards commercial advantage or monetary compensation',
      ),
      p(
        s,
        'Section 2.a.1',
        'Every right is granted for NonCommercial purposes only.',
      ),
    ],
    'Forbids commercial use under this licence; the licence names no separate commercial route.',
  ),
  nf(id, 'Q04', read, [
    sa(
      'Section 1, "NonCommercial"',
      'Commercial use is outside the grant; no threshold.',
    ),
  ]),
  st(
    id,
    'Q05',
    [
      p(
        s,
        'Section 3.a.1–2',
        'A licensee sharing the material, modified or not, must keep the creator identification, copyright notice, licence notice, disclaimer notice and link supplied with it, say whether it modified the material, and indicate the licence; it may do so in any reasonable manner.',
      ),
    ],
    'Attribution in a reasonable manner; no fixed phrase and no naming rule.',
  ),
  st(
    id,
    'Q06',
    [
      p(
        s,
        'Section 3.a.1(C); Section 2.a.5',
        'Shared material must include the text of, or a link to, the licence; every recipient automatically receives an offer from the licensor on the same terms, and no additional terms or technological measures may restrict a recipient’s exercise of the rights.',
      ),
    ],
    'Recipients take the licence, including the addendum, from the licensor directly.',
  ),
  st(id, 'Q07', [
    p(
      s,
      'Section 1, "Adapted Material"; Section 2.a.1(B); Section 3.a.4',
      'Adapted Material may be produced and shared for NonCommercial purposes; the licensee may apply its own Adapter’s License to its contributions, which must not prevent recipients from complying with this licence.',
    ),
  ]),
  withPolicy(id, 'Q08', POLICY, {
    read,
    note: 'The April 2024 wording of the policy, served at the same address from April 2024, forbids generating synthetic data for commercial purposes, including to train or develop model derivatives (its Q08 cell is stated).',
  }),
  nf(id, 'Q09', read, [
    sa(
      'Section 2.b',
      'Moral, patent and trademark rights are not licensed; nothing on outputs of the model.',
    ),
  ]),
  st(
    id,
    'Q10',
    [
      q(
        s,
        'Acceptable Use Addendum',
        'which is hereby incorporated by reference into this Public License',
      ),
      p(
        s,
        'Acceptable Use Addendum',
        'The licence granted under Section 2.a is subject to compliance with the Cohere For AI acceptable use policy at a named address.',
      ),
    ],
    `Incorporates the policy (here \`${POLICY}\`). The licence says nothing on changes to the policy; Pack 1 found the policy changed at the same address in April 2024 without a printed date.`,
  ),
  withPolicy(id, 'Q11', POLICY, { read }),
  withPolicy(id, 'Q12', POLICY, { read }),
  withPolicy(id, 'Q13', POLICY, {
    read,
    setAside: [
      sa(
        'Section 3.a.1',
        '"Identification of the creator(s)" is an attribution duty; not identification of people as a use.',
      ),
    ],
  }),
  withPolicy(id, 'Q14', POLICY, {
    read,
    setAside: [
      sa(
        'Section 8.d',
        'Nothing limits privileges and immunities of the Licensor or the licensee, "including from the legal processes of any jurisdiction or authority"; not terms for government users.',
      ),
    ],
  }),
  withPolicy(id, 'Q15', POLICY, {
    read,
    setAside: [
      sa(
        'Section 1, "Sui Generis Database Rights"',
        'Names the EU database directive to define a kind of right; not an exclusion of a place.',
      ),
    ],
  }),
  st(id, 'Q16', [
    p(
      s,
      'Section 6.a–c',
      'The rights terminate automatically if the licensee fails to comply; they are reinstated if the failure is cured within 30 days of discovering it, or by the licensor’s express reinstatement. The licensor may also offer the material on other terms or stop distributing it.',
    ),
  ]),
  nf(id, 'Q17', read, [
    sa(
      'Section 7.a–b',
      'The licensor is not bound by additional terms the licensee communicates; the licence states no right to change its own terms.',
    ),
  ]),
  nf(id, 'Q18', read, [
    sa(
      'Section 8.d',
      'Privileges and immunities of any jurisdiction are preserved; no choice of law or forum.',
    ),
  ]),
  nf(id, 'Q19', read, [
    sa(
      'Section 1, "Sui Generis Database Rights"; Section 4',
      'Database rights in the Licensed Material; nothing on the data the model was trained on.',
    ),
  ]),
];
fill(cells, id, read);

writeDraft({
  group: 'cohere',
  drafter: 'Claude (Opus 5.5), pack session of 2026-11-26',
  texts,
  sources,
  cells,
  published: [
    {
      text: id,
      by: 'cohere',
      date: '2024-03-24',
      precision: 'day',
      basis: texts[0].dates.published.basis,
    },
  ],
  supersedes: [],
  changes: [],
  editions: [
    {
      inventory: 'CO1',
      decision:
        'confirmed as one licence text (the CC BY-NC 4.0 legal code with Cohere’s addendum), unchanged except for the 2026 rename',
      text: id,
      note: 'The policy part of CO1 is in Pack 1.',
    },
  ],
  omissions: [
    'Model cards of the Command R and Aya releases that name this licence were not read; the Hugging Face repositories are gated.',
    'The plain Creative Commons Attribution-NonCommercial 4.0 licence, without Cohere’s addendum (used for some other releases, for example by Mistral’s Voxtral TTS metadata), is not a text of this pack.',
  ],
  retrievalFailures: [],
  openQuestions: [],
});
