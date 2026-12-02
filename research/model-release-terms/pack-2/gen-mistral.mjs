// Writes the first draft of drafts/mistral.json (run once, from the repository
// root, on 2026-11-26). Later corrections go in the draft.
import { q, p, sa, st, nf, fill, cap, capUrl, writeDraft } from './lib.mjs';

const HF = 'https://huggingface.co';
const MNPL = 'https://mistral.ai/licenses/MNPL-0.1.md';
const MRL = 'https://mistral.ai/licenses/MRL-0.1.md';
const base = {
  developer: 'mistral',
  kind: 'licence',
  subtype: 'Licence',
  status: 'confirmed',
  readWith: [],
};
const capSrc = (key, text, ts, url, title) => ({
  key,
  text,
  title,
  publisher: 'Mistral AI',
  url: capUrl(ts, url),
  officialUrl: url,
  archive: cap(ts, url),
  language: 'en',
});
const live = (key, text, url, title) => ({
  key,
  text,
  title,
  publisher: 'Mistral AI',
  url,
  archive: null,
  language: 'en',
});
const hf = (key, text, repo, sha, path, title, date) => ({
  key,
  text,
  title,
  publisher: 'Mistral AI',
  url: `${HF}/${repo}/raw/${sha}/${path}`,
  commit: { repo: `huggingface.co/${repo}`, sha, path, date },
  archive: null,
  language: 'en',
});

const T = {
  mnpl: 'mistral-mnpl-0-1-2024-05',
  mrl: 'mistral-mrl-0-1-2024-07',
  mit: 'mistral-modified-mit-2025-12',
  eco: 'mistral-ecosystem-licence-2026-10',
};
const texts = [
  {
    id: T.mnpl,
    inventory: ['X2'],
    family: 'mistral-mnpl',
    familyLabel: 'Mistral AI Non-Production License',
    ...base,
    label: 'Mistral AI Non-Production License (MNPL-0.1)',
    dates: {
      printed: null,
      published: {
        date: '2024-05-29',
        precision: 'day',
        basis:
          'attested: Hugging Face release commit of Codestral-22B-v0.1 (21b20744, 2024-05-29, "Release 240529"), which holds MNPL-0.1.md, and earliest capture of mistral.ai/licenses/MNPL-0.1.md (2024-05-29). The text prints no date; "0.1" is in the address and file name only.',
      },
    },
    expressions: [
      'cap-mnpl-20240529193242',
      'x2-hf',
      'cap-mnpl-20240529151315',
      'cap-mnpl-20261004203834',
      'x2-mnpl',
    ],
    primary: 'cap-mnpl-20240529193242',
    silentEdits:
      'The release-day file in the Codestral repository and the capture of 2024-05-29 15:13 say the licensee may not supply the "Mistral Models, Derivatives, or Outputs" in the course of a commercial activity; by the capture of 19:32 the same day, and in every later capture and the page served on 2026-11-26, "Outputs" is gone from that sentence. The status of no question changes (Q03 stays stated), so this is one edition with an earlier attested wording (rule 4); the cells read the later wording and Q03 notes the earlier one.',
  },
  {
    id: T.mrl,
    inventory: ['X3'],
    family: 'mistral-mrl',
    familyLabel: 'Mistral AI Research License',
    ...base,
    label: 'Mistral AI Research License (MRL-0.1)',
    dates: {
      printed: null,
      published: {
        date: '2024-07-24',
        precision: 'day',
        basis:
          'attested: earliest capture of mistral.ai/licenses/MRL-0.1.md (2024-07-24), the day Mistral Large 2 was released under it. The text prints no date.',
      },
    },
    expressions: ['cap-mrl-20240724221502', 'cap-mrl-20261002085054', 'x3-mrl'],
    primary: 'cap-mrl-20240724221502',
    silentEdits:
      'The captures of 2024-07-24 and 2026-10-02 and the page served on 2026-11-26 hold the same text (0 changed lines). The README metadata of Ministral-8B-Instruct-2410 (55fcc08d, 2024-10-16) names "mrl" and links this address.',
  },
  {
    id: T.mit,
    inventory: ['X5', 'X6'],
    family: 'mistral-modified-mit',
    familyLabel: 'Mistral Modified MIT License',
    ...base,
    label:
      'Modified MIT License (Devstral 2, December 2025; reissued for Mistral Medium 3.5)',
    dates: {
      printed: null,
      published: {
        date: '2025-12-09',
        precision: 'day',
        basis:
          'attested: first commit of mistralai/Devstral-2-123B-Instruct-2512 holding the file (c4c11598, 2025-12-09). The text prints "Attribution notice: 2025 - Mistral AI", a year in an attribution line (Q01).',
      },
    },
    expressions: ['x5-hf', 'x6-hf'],
    primary: 'x5-hf',
    copies: [
      {
        source: 'x5-hf',
        issuedAs: 'Modified MIT License, Devstral-2-123B-Instruct-2512',
        attested:
          '2025-12-09 (c4c11598); "Attribution notice: 2025 - Mistral AI"',
      },
      {
        source: 'x6-hf',
        issuedAs: 'Modified MIT License, Mistral-Medium-3.5-128B',
        attested:
          '2026-04-29 (32f566da); "Attribution notice: 2026 - Mistral AI"',
      },
    ],
    rule3:
      'One edition with two copies: the two files differ only in the year of the attribution notice (tools.mjs cmp: one changed line). The head of each repository holds the same file as its first commit.',
    notes:
      'A per-release licence file, not published at a Mistral address of its own. Hugging Face metadata of both repositories gives "other".',
  },
  {
    id: T.eco,
    inventory: ['X7'],
    family: 'mistral-ecosystem-licence',
    familyLabel: 'Mistral Ecosystem Open-Weight License',
    ...base,
    label: 'Mistral Ecosystem Open-Weight License (Mistral Large 4)',
    dates: {
      printed: null,
      published: {
        date: '2026-10-29',
        precision: 'day',
        basis:
          'attested: initial release commit of mistralai/Mistral-Large-4-1T-A52B (9bc53578, 2026-10-29). The text prints "Attribution notice: 2026 - Mistral" (Q01). The inventory dated the release September 2026 from memory; the repository’s history starts on 2026-10-29.',
      },
    },
    expressions: ['x7-hf'],
    primary: 'x7-hf',
    notes:
      'Calls itself "a modified version of the MIT license". The head of the repository holds the same file. Hugging Face metadata gives "other".',
  },
];
const sources = [
  capSrc(
    'cap-mnpl-20240529193242',
    T.mnpl,
    '20240529193242',
    MNPL,
    'Mistral AI Non-Production License (MNPL-0.1), Internet Archive capture of 2024-05-29 19:32',
  ),
  hf(
    'x2-hf',
    T.mnpl,
    'mistralai/Codestral-22B-v0.1',
    '21b207444f8c84a1afac6b714995c0a6ce4fe7bc',
    'MNPL-0.1.md',
    'MNPL-0.1.md in mistralai/Codestral-22B-v0.1 at the release commit 21b20744 (earlier wording)',
    '2024-05-29',
  ),
  capSrc(
    'cap-mnpl-20240529151315',
    T.mnpl,
    '20240529151315',
    MNPL,
    'Mistral AI Non-Production License (MNPL-0.1), Internet Archive capture of 2024-05-29 15:13 (earlier wording)',
  ),
  capSrc(
    'cap-mnpl-20261004203834',
    T.mnpl,
    '20261004203834',
    MNPL,
    'Mistral AI Non-Production License (MNPL-0.1), Internet Archive capture of 2026-10-04',
  ),
  live(
    'x2-mnpl',
    T.mnpl,
    MNPL,
    'Mistral AI Non-Production License (MNPL-0.1), as served on 2026-11-26',
  ),
  capSrc(
    'cap-mrl-20240724221502',
    T.mrl,
    '20240724221502',
    MRL,
    'Mistral AI Research License (MRL-0.1), Internet Archive capture of 2024-07-24',
  ),
  capSrc(
    'cap-mrl-20261002085054',
    T.mrl,
    '20261002085054',
    MRL,
    'Mistral AI Research License (MRL-0.1), Internet Archive capture of 2026-10-02',
  ),
  live(
    'x3-mrl',
    T.mrl,
    MRL,
    'Mistral AI Research License (MRL-0.1), as served on 2026-11-26',
  ),
  hf(
    'x5-hf',
    T.mit,
    'mistralai/Devstral-2-123B-Instruct-2512',
    'c4c11598224f6a666dd750f43f3ace7665998517',
    'LICENSE',
    'Modified MIT License, mistralai/Devstral-2-123B-Instruct-2512 LICENSE at c4c11598',
    '2025-12-09',
  ),
  hf(
    'x6-hf',
    T.mit,
    'mistralai/Mistral-Medium-3.5-128B',
    '32f566da413d9fde169ee1276a7551f4a2d660fb',
    'LICENSE',
    'Modified MIT License, mistralai/Mistral-Medium-3.5-128B LICENSE at 32f566da',
    '2026-04-29',
  ),
  hf(
    'x7-hf',
    T.eco,
    'mistralai/Mistral-Large-4-1T-A52B',
    '9bc535781e2938f0cc827614ba863070ccf44591',
    'LICENSE',
    'Mistral Ecosystem Open-Weight License, mistralai/Mistral-Large-4-1T-A52B LICENSE at 9bc53578',
    '2026-10-29',
  ),
];

const cells = [];
// ---- MNPL and MRL ----
for (const which of ['mnpl', 'mrl']) {
  const id = T[which],
    s = texts.find((t) => t.id === id).primary;
  const mnpl = which === 'mnpl';
  const name = mnpl
    ? 'Mistral AI Non-Production License'
    : 'Mistral AI Research License';
  const read =
    'Whole licence (Sections 1–9, including the definitions in Section 9).';
  cells.push(
    nf(id, 'Q01', read, [
      sa(
        'Title; definition of "Agreement"',
        'The text names the licence without a version or date; "0.1" appears only in the address and file name.',
      ),
    ]),
    st(id, 'Q02', [
      q(
        s,
        'Section 2.1',
        'non-exclusive, royalty-free, worldwide, non-sublicensable, non-transferable, limited license',
      ),
      p(
        s,
        'Section 2.1',
        'The licence covers using, copying, modifying and distributing the Mistral Model and Mistral’s own derivatives, and creating derivatives, subject to the limitations of Section 3.',
      ),
    ]),
    st(
      id,
      'Q03',
      mnpl
        ? [
            p(
              s,
              'Section 3.2; Section 9, "Non-Production Environment" and "Personal"',
              'The models and derivatives may be used only for testing, research, personal or evaluation purposes in settings that exclude live conditions, commercial operations, revenue-generating activities and direct impact on end users; they may not be supplied in the course of a commercial activity, paid or free, including as a hosted or managed service.',
            ),
            p(
              s,
              'Section 3.3',
              'Any use not expressly authorised needs a licence from Mistral AI, which it may grant at its sole discretion.',
            ),
          ]
        : [
            q(
              s,
              'Section 3.2',
              'You shall only use the Mistral Models, Derivatives (whether or not created by Mistral AI) and Outputs for Research Purposes.',
            ),
            p(
              s,
              'Section 9, "Research Purposes"; preamble',
              'Research Purposes are personal, scientific or academic research for non-profit and non-commercial purposes, not connected to commercial activities or business operations, and exclude employees’ and contractors’ daily tasks for companies; any other purpose needs a licence Mistral AI may grant at its sole discretion.',
            ),
          ],
      mnpl
        ? 'Forbids commercial and production use; a separate licence is available at Mistral AI’s discretion. In the release-day wording (x2-hf) Outputs, too, could not be supplied in the course of a commercial activity.'
        : 'Forbids commercial use of the models, derivatives and outputs; a separate licence is available at Mistral AI’s discretion.',
    ),
    nf(id, 'Q04', read, [
      sa(
        'Section 3',
        'Commercial use is forbidden outright; no threshold is set.',
      ),
    ]),
    st(
      id,
      'Q05',
      [
        p(
          s,
          'Section 2.2; Section 2.3; Section 3.1',
          `Copies of the models must keep a "Notice" text file with a fixed sentence saying they are licensed by Mistral AI under the ${name}; derivatives must carry prominent notices that the model was modified; and a derivative may not be presented as an official or endorsed Mistral AI product.`,
        ),
      ],
      'A fixed notice and modification notices; no naming rule for derivatives.',
    ),
    st(id, 'Q06', [
      p(
        s,
        'Sections 2.2 and 2.3',
        'A distributor must make a copy of the agreement available to recipients, whose rights come directly from Mistral AI; terms imposed on recipients of the licensee’s own derivatives may neither limit their use of the Mistral Model under this licence nor conflict with it.',
      ),
    ]),
    st(id, 'Q07', [
      p(
        s,
        'Section 2.3; Section 4.3; Section 9, "Derivative"',
        'Derivatives (modified, customised or fine-tuned versions and works based on the model) may be created and distributed under additional or different terms, but remain subject to the usage limitations of Section 3.',
      ),
    ]),
    nf(id, 'Q08', read, [
      sa(
        mnpl
          ? 'Section 9, "Non-Production Environment"'
          : 'Section 9, "Research Purposes"',
        mnpl
          ? 'Names training among non-production uses of the models; does not address training another model with the models or outputs.'
          : 'Excludes testing and proof-of-concept work for companies; does not address training another model.',
      ),
      sa(
        'Section 9, "Derivative" and "Outputs"',
        mnpl
          ? 'Fine-tuned versions are derivatives and outputs are not; nothing brings a separately trained model within either.'
          : 'Fine-tuned versions are derivatives; nothing brings a separately trained model within the definition.',
      ),
    ]),
    st(
      id,
      'Q09',
      [
        q(
          s,
          'Section 4.2',
          'We claim no ownership rights in and to the Outputs.',
        ),
      ],
      mnpl
        ? 'The user is responsible for its outputs and their use under the agreement.'
        : 'Outputs are subject to the research-only limitation of Section 3.',
    ),
    nf(
      id,
      'Q10',
      read,
      [],
      'The use limitations are in the licence itself (Section 3); no separate policy is named.',
    ),
    nf(id, 'Q11', read),
    nf(id, 'Q12', read),
    nf(id, 'Q13', read),
    nf(id, 'Q14', read, [
      sa(
        'Sections 5 and 6',
        '"Agreed to in writing" names exceptions to the liability and warranty terms by written agreement with any licensee; not terms for government users.',
      ),
    ]),
    nf(id, 'Q15', read, [
      sa(
        'Section 9, "Mistral AI"; Sections 8.1–8.2',
        'Names Mistral AI’s registered seat in Paris and the governing law and forum (Q18); not an exclusion of a place.',
      ),
    ]),
    st(id, 'Q16', [
      p(
        s,
        'Sections 7.2 and 7.3',
        'Mistral AI may terminate the agreement at any time if the licensee is in breach; the licensee must then stop using and delete all models and derivatives, and Sections 5–8 survive. Licences end immediately if the licensee brings an intellectual-property claim over the model or a derivative.',
      ),
    ]),
    nf(id, 'Q17', read, [
      sa(
        'Sections 2 and 9',
        '"Modify" and "modified" concern modifying the model; the licence states no right to change its own terms.',
      ),
    ]),
    st(id, 'Q18', [
      p(
        s,
        'Sections 8.1 and 8.2',
        'Governed by the laws of France (the UN Convention on Contracts for the International Sale of Goods excluded); the courts of Paris have exclusive jurisdiction.',
      ),
    ]),
    nf(id, 'Q19', read),
  );
  fill(cells, id, read);
}

// ---- Modified MIT (Devstral 2) and Ecosystem licence (Large 4) ----
{
  const id = T.mit,
    s = 'x5-hf';
  const read =
    'Whole licence (title, attribution notice, permission paragraph, conditions 1 and 2, warranty disclaimer).';
  cells.push(
    nf(id, 'Q01', read, [
      sa(
        'Attribution notice',
        '"2025 - Mistral AI" is a year in an attribution line, not labelled as the date of the licence (open question 3).',
      ),
    ]),
    st(
      id,
      'Q02',
      [
        p(
          s,
          'Permission paragraph',
          'Permission is granted free of charge to anyone obtaining the weights to deal in the Model without restriction, including the rights to use, copy, modify, merge, publish, distribute, sublicense and sell copies, and to permit others to do so, subject to the conditions.',
        ),
      ],
      'The MIT permission wording, with a revenue condition (Q04).',
    ),
    st(
      id,
      'Q03',
      [
        p(
          s,
          'Permission paragraph; condition 2',
          'The rights include selling copies; a company whose monthly revenue exceeds the threshold may not exercise any rights and may ask Mistral AI for a commercial licence or use Mistral AI’s hosted services.',
        ),
      ],
      'Permitted, with the revenue condition of Q04.',
    ),
    st(
      id,
      'Q04',
      [
        q(
          s,
          'Condition 2',
          'global consolidated monthly revenue of your company (or that of your employer) exceeds $20 million',
        ),
      ],
      'Measured for the preceding month, in dollars or the equivalent; above it the licensee may not exercise any rights under the licence, for the Model and any derivatives, modifications or combined works, and may request a commercial licence that Mistral AI may grant at its sole discretion.',
    ),
    st(
      id,
      'Q05',
      [
        p(
          s,
          'Condition 1',
          'The attribution notice and the permission notice must be included in all copies or substantial portions of the Model.',
        ),
      ],
      'Keeps the attribution line; no display or naming rule.',
    ),
    st(id, 'Q06', [
      p(
        s,
        'Condition 1',
        'The permission notice, which carries the conditions, must be included in all copies or substantial portions of the Model.',
      ),
    ]),
    st(id, 'Q07', [
      p(
        s,
        'Permission paragraph; condition 2',
        'The rights include modifying and merging the Model; the revenue condition applies to derivatives, modifications and combined works, whether provided by Mistral AI or a third party.',
      ),
    ]),
    nf(id, 'Q08', read),
    nf(id, 'Q09', read),
    nf(id, 'Q10', read),
    nf(id, 'Q11', read),
    nf(id, 'Q12', read),
    nf(id, 'Q13', read),
    nf(id, 'Q14', read, [
      sa(
        'Warranty disclaimer',
        '"An action of contract" names a legal theory; not terms for government users.',
      ),
    ]),
    nf(id, 'Q15', read, [
      sa(
        'Condition 2',
        '"Its equivalent in another currency" concerns the revenue measure; no place is named.',
      ),
    ]),
    nf(id, 'Q16', read, [
      sa(
        'Condition 2',
        'A licensee above the revenue threshold is not authorised to exercise any rights; a condition of the grant, not a termination clause.',
      ),
    ]),
    nf(id, 'Q17', read, [
      sa(
        'Sections 2 and 9',
        '"Modify" and "modified" concern modifying the model; the licence states no right to change its own terms.',
      ),
    ]),
    nf(id, 'Q18', read),
    nf(id, 'Q19', read),
  );
}
{
  const id = T.eco,
    s = 'x7-hf';
  const read =
    'Whole licence (title, attribution notice, permission paragraph, conditions 1–3 with the "Model as a Service" definition, warranty disclaimer, contact line).';
  cells.push(
    nf(id, 'Q01', read, [
      sa(
        'Attribution notice',
        '"2026 - Mistral" is a year in an attribution line, not labelled as the date of the licence (open question 3).',
      ),
    ]),
    st(
      id,
      'Q02',
      [
        p(
          s,
          'Permission paragraph',
          'Permission is granted free of charge to deal in the Model without restriction, including the rights to use, copy, modify, merge, publish, distribute, sublicense and sell copies; to run, deploy, further train or otherwise modify it and create derivative works; and to permit others to do so, subject to the conditions.',
        ),
      ],
      'Calls itself a modified version of the MIT licence.',
    ),
    st(
      id,
      'Q03',
      [
        q(
          s,
          'Condition 2',
          'must enter into a separate commercial license with Mistral before using the Model or its derivative works for any commercial purpose',
        ),
        p(
          s,
          'Conditions 2 and 3',
          'This applies where the licensee or an affiliate operates a "Model as a Service" business, defined as giving third parties access to the Model for inference or post-training with meaningful control over inputs, parameters or training data; internal use and use through Mistral’s products are excepted.',
        ),
      ],
      'Commercial use is permitted except for licensees operating a Model-as-a-Service business, who need a separate licence.',
    ),
    nf(id, 'Q04', read, [
      sa(
        'Condition 2',
        'The condition turns on a kind of business ("Model as a Service"), not on a measured threshold of users or revenue.',
      ),
    ]),
    st(
      id,
      'Q05',
      [
        p(
          s,
          'Condition 1',
          'The copyright notice and the permission notice must be included in all copies or substantial portions of the Model.',
        ),
      ],
      'Keeps the notices; no display or naming rule.',
    ),
    st(id, 'Q06', [
      p(
        s,
        'Condition 1',
        'The permission notice, which carries the conditions, must be included in all copies or substantial portions of the Model.',
      ),
    ]),
    st(id, 'Q07', [
      p(
        s,
        'Permission paragraph (b); condition 2',
        'The rights include further training or otherwise modifying the Model and creating derivative works; the Model-as-a-Service condition applies to derivative works too.',
      ),
    ]),
    nf(id, 'Q08', read, [
      sa(
        'Permission paragraph (b)',
        'Permits further training of the Model itself; does not address training another model with it or its outputs.',
      ),
    ]),
    nf(id, 'Q09', read, [
      sa(
        'Warranty disclaimer',
        'The Model and "any output therefrom" are provided as is; no statement of who holds rights in outputs.',
      ),
    ]),
    nf(id, 'Q10', read),
    nf(id, 'Q11', read),
    nf(id, 'Q12', read),
    nf(id, 'Q13', read),
    nf(id, 'Q14', read, [
      sa(
        'Condition 2; warranty disclaimer',
        'A separate commercial licence for Model-as-a-Service businesses, and "an action of contract"; neither concerns government users.',
      ),
    ]),
    nf(id, 'Q15', read),
    nf(id, 'Q16', read, [
      sa(
        'Condition 2, "Model as a Service"',
        '"Access to the Model" describes a kind of business; not a condition on which rights end.',
      ),
    ]),
    nf(id, 'Q17', read, [
      sa(
        'Title; permission paragraph',
        '"Modify" and "modified" concern modifying the model; the licence states no right to change its own terms.',
      ),
    ]),
    nf(id, 'Q18', read),
    nf(id, 'Q19', read, [
      sa(
        'Condition 2, "Model as a Service"',
        'Names a third party’s control over "training data" when post-training the Model; says nothing about the data the Model was trained on.',
      ),
    ]),
  );
}

writeDraft({
  group: 'mistral',
  drafter: 'Claude (Opus 5.5), pack session of 2026-11-26',
  texts,
  sources,
  cells,
  published: texts.map((t) => ({
    text: t.id,
    by: 'mistral',
    date: t.dates.published.date,
    precision: 'day',
    basis: t.dates.published.basis,
  })),
  supersedes: [],
  changes: [],
  editions: [
    {
      inventory: 'X1',
      decision: 'release statements under Apache 2.0 (shared group)',
      text: '—',
      note: '',
    },
    {
      inventory: 'X2',
      decision:
        'confirmed; a same-day edit on 2024-05-29 recorded as an earlier wording',
      text: T.mnpl,
      note: '',
    },
    { inventory: 'X3', decision: 'confirmed', text: T.mrl, note: '' },
    {
      inventory: 'X4',
      decision:
        'not pursued: a statement moving models to Apache 2.0 is a release statement, not a licence text',
      text: '—',
      note: '',
    },
    {
      inventory: 'X5, X6',
      decision: 'one edition with two copies (rule 3)',
      text: T.mit,
      note: '',
    },
    {
      inventory: 'X7',
      decision: 'confirmed; released 2026-10-29 by the repository history',
      text: T.eco,
      note: '',
    },
  ],
  omissions: [
    'Other Mistral releases under per-release licence files (for example Voxtral TTS, whose metadata gives cc-by-nc-4.0) were not compared beyond the three listed in the inventory.',
    'Mistral’s Usage Policy is not read with any open-weight licence: from its November 2025 edition it says it does not apply to Mistral’s open models (Pack 1).',
  ],
  retrievalFailures: [],
  openQuestions: [],
});
