// Writes the first draft of drafts/deepseek.json (run once, from the
// repository root, on 2026-11-26). Later corrections go in the draft.
import { q, p, sa, st, nf, fill, writeDraft } from './lib.mjs';

const GH = 'https://raw.githubusercontent.com/deepseek-ai';
const id = 'deepseek-licence-1-0-2023-10';
const gh = (key, repo, sha, title, date) => ({
  key,
  text: id,
  title,
  publisher: 'DeepSeek',
  url: `${GH}/${repo}/${sha}/LICENSE-MODEL`,
  commit: { repo: `deepseek-ai/${repo}`, sha, path: 'LICENSE-MODEL', date },
  archive: null,
  language: 'en',
});
const texts = [
  {
    id,
    inventory: ['D1'],
    family: 'deepseek-licence',
    familyLabel: 'DeepSeek License Agreement',
    developer: 'deepseek',
    kind: 'licence',
    subtype: 'Licence',
    label: 'DEEPSEEK LICENSE AGREEMENT, Version 1.0',
    dates: {
      printed: { date: '2023-10-23', label: 'Version 1.0' },
      published: {
        date: '2023-11-29',
        precision: 'day',
        basis:
          'attested: earliest commit holding the file (deepseek-ai/DeepSeek-LLM f8b3d77b, 2023-11-29; the repository was rebased, so its listed history starts that day). The text prints "Version 1.0, 23 October 2023".',
      },
    },
    expressions: ['d1-gh', 'd1v3-gh'],
    primary: 'd1-gh',
    copies: [
      {
        source: 'd1-gh',
        issuedAs: 'LICENSE-MODEL, deepseek-ai/DeepSeek-LLM',
        attested: '2023-11-29 (f8b3d77b)',
      },
      {
        source: 'd1v3-gh',
        issuedAs: 'LICENSE-MODEL, deepseek-ai/DeepSeek-V3',
        attested: '2024-12-26 (4c2fdb8f, "Release DeepSeek-V3")',
      },
    ],
    readWith: [],
    status: 'confirmed',
    rule3:
      'One text: the DeepSeek-LLM and DeepSeek-V3 files are identical after normalisation (0 changed lines), both printing Version 1.0 of 23 October 2023.',
    notes:
      'The use restrictions are Attachment A of the licence itself. Code is under a separate LICENSE-CODE (MIT). DeepSeek’s later releases (R1 and V3-0324 onward) give MIT for the weights; they are release statements under the shared MIT text, not editions of this licence.',
  },
];
const sources = [
  gh(
    'd1-gh',
    'DeepSeek-LLM',
    'f8b3d77beb4449d77932eccc6abe08826ad3c608',
    'DEEPSEEK LICENSE AGREEMENT Version 1.0, deepseek-ai/DeepSeek-LLM LICENSE-MODEL at f8b3d77b',
    '2023-11-29',
  ),
  gh(
    'd1v3-gh',
    'DeepSeek-V3',
    '4c2fdb8f55e049553b9f4f1a3241f86d739c8cf8',
    'DEEPSEEK LICENSE AGREEMENT Version 1.0, deepseek-ai/DeepSeek-V3 LICENSE-MODEL at 4c2fdb8f',
    '2024-12-26',
  ),
];
const s = 'd1-gh';
const read =
  'Whole licence (Preamble; Sections I–IV, paragraphs 1–14; Attachment A, Use Restrictions).';
const cells = [
  st(
    id,
    'Q01',
    [q(s, 'Under the title', 'Version 1.0, 23 October 2023')],
    'A version number with a date.',
  ),
  st(id, 'Q02', [
    q(
      s,
      'Paragraph 2',
      'perpetual, worldwide, non-exclusive, no-charge, royalty-free, irrevocable copyright license',
    ),
    p(
      s,
      'Paragraphs 2 and 3',
      'The copyright licence covers reproducing, preparing, publicly displaying and performing, sublicensing and distributing the Complementary Material, the Model and its derivatives; a patent licence of the same qualities covers making, using, selling, importing and transferring the Model and Complementary Material.',
    ),
  ]),
  st(
    id,
    'Q03',
    [
      p(
        s,
        'Paragraphs 3, 4 and 12',
        'The patent licence covers offering to sell and selling the Model; the licensee may host it for third-party remote access (for example software-as-a-service) and may charge a fee for support or warranty when redistributing.',
      ),
    ],
    'Permits commercial use, subject to the use-based restrictions of Attachment A; no separate commercial licence or threshold.',
  ),
  nf(id, 'Q04', read, [
    sa('Paragraphs 2–4', 'No threshold of users, revenue or other measure.'),
  ]),
  st(
    id,
    'Q05',
    [
      p(
        s,
        'Paragraph 4.c–d',
        'Modified files must carry prominent notices of the change, and copyright, patent, trademark and attribution notices that pertain to the Model must be retained.',
      ),
    ],
    'Notices are kept; no fixed phrase and no naming rule.',
  ),
  st(id, 'Q06', [
    q(
      s,
      'Paragraph 4.a',
      'Use-based restrictions as referenced in paragraph 5 MUST be included as an enforceable provision by You in any type of legal agreement',
    ),
    p(
      s,
      'Paragraphs 4.a–b and 5',
      'Subsequent users must be told the Model and derivatives are subject to paragraph 5; third-party recipients get a copy of the licence; and the licensee must require all its users to comply with paragraph 5.',
    ),
  ]),
  st(id, 'Q07', [
    p(
      s,
      'Paragraph 1 ("Derivatives of the Model"); paragraph 4.e; Preamble',
      'Derivatives (modifications, works based on the Model, and models trained to perform similarly to it) may be distributed under different terms, provided those terms keep the use-based restrictions and the licensee’s use complies with the licence.',
    ),
  ]),
  st(
    id,
    'Q08',
    [
      p(
        s,
        'Paragraph 1, "Derivatives of the Model"',
        'Derivatives include any other model created or initialised by transfer of patterns of the Model’s weights, parameters, activations or output so as to perform similarly to it, including distillation and training on synthetic data generated by the Model.',
      ),
    ],
    'Does not forbid training other models; brings a model trained on the Model’s output to perform similarly within the derivatives, which carry the use-based restrictions.',
  ),
  st(
    id,
    'Q09',
    [
      q(
        s,
        'Paragraph 6',
        'DeepSeek claims no rights in the Output You generate using the Model.',
      ),
    ],
    'Subject to "except as set forth herein"; no use of the output may contravene the licence.',
  ),
  nf(id, 'Q10', read, [
    sa(
      'Paragraph 5; Attachment A',
      'The use restrictions are an attachment of the licence itself, not a separate policy incorporated by reference.',
    ),
  ]),
  nf(id, 'Q11', read, [
    sa(
      'Attachment A',
      'Eleven restricted uses; none names weapons. Military use is recorded under Q12.',
    ),
  ]),
  st(
    id,
    'Q12',
    [q(s, 'Attachment A, second item', 'For military use in any way')],
    'Forbids. No exception is stated.',
  ),
  nf(id, 'Q13', read, [
    sa(
      'Attachment A, sixth, eighth and ninth items',
      'Forbids generating or disseminating personal identifiable information without authorisation, fully automated decisions that adversely affect legal rights, and discrimination based on predicted personal characteristics; none names surveillance, tracking, identification or law enforcement.',
    ),
  ]),
  nf(id, 'Q14', read, [
    sa(
      'Paragraphs 10–11',
      '"Agreed to in writing" and "contract" concern the warranty and liability terms with any licensee; not terms for government users.',
    ),
  ]),
  nf(id, 'Q15', read, [
    sa(
      'Attachment A, first item; paragraph 14',
      'Use may not violate national or international law; PRC law governs the agreement (Q18). Neither excludes a place.',
    ),
  ]),
  st(
    id,
    'Q16',
    [
      p(
        s,
        'Paragraph 3; paragraph 7',
        'Patent licences end on the date the licensee brings patent litigation alleging that the Model or Complementary Material infringes; DeepSeek reserves the right to restrict, remotely or otherwise, usage that violates the licence.',
      ),
    ],
    'Only the patent licence ends on a stated condition; the copyright licence is stated to be irrevocable.',
  ),
  nf(id, 'Q17', read, [
    sa(
      'Paragraph 7, heading "Updates and Runtime Restrictions"',
      'The paragraph reserves a right to restrict usage that violates the licence; it says nothing about changing the licence.',
    ),
    sa(
      'Paragraph 5',
      '"Updating" the Model is among permitted uses; not a change to the licence.',
    ),
  ]),
  st(id, 'Q18', [
    p(
      s,
      'Paragraph 14',
      'Governed by PRC laws (the UN Convention on Contracts for the International Sale of Goods excluded); the courts where Hangzhou DeepSeek Artificial Intelligence Fundamental Technology Research Co., Ltd. is domiciled have exclusive jurisdiction.',
    ),
  ]),
  st(
    id,
    'Q19',
    [
      p(
        s,
        'Paragraph 1, "Data"',
        'Data is information extracted from the dataset used to train, pretrain or evaluate the Model, and is not licensed under the licence.',
      ),
      p(
        s,
        'Paragraph 9',
        'The Model may contain personal information and works with intellectual-property rights; the licence does not give the licensee a legal basis for processing them.',
      ),
    ],
    'Says the training data is not licensed and that the Model may contain personal information; names no source or cut-off.',
  ),
];
fill(cells, id, read);

writeDraft({
  group: 'deepseek',
  drafter: 'Claude (Opus 5.5), pack session of 2026-11-26',
  texts,
  sources,
  cells,
  published: [
    {
      text: id,
      by: 'deepseek',
      date: '2023-11-29',
      precision: 'day',
      basis: texts[0].dates.published.basis,
    },
  ],
  supersedes: [],
  changes: [],
  editions: [
    {
      inventory: 'D1',
      decision: 'confirmed; one text in every copy compared',
      text: id,
      note: '',
    },
    {
      inventory: 'D2',
      decision: 'release statements under MIT (shared group)',
      text: '—',
      note: '',
    },
    {
      inventory: 'D3',
      decision:
        'in the dataset (source-cn-r1-readme); used as a release statement',
      text: '—',
      note: '',
    },
  ],
  omissions: [
    'Hugging Face copies of the licence (DeepSeek-V2, V2.5, VL2 and others) were not compared one by one; the two GitHub copies, eleven months apart, are identical.',
  ],
  retrievalFailures: [],
  openQuestions: [],
});
