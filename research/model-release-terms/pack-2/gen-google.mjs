// Writes the first draft of drafts/google.json (run once, from the repository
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

const U = 'https://ai.google.dev/gemma/terms';
const POLICY = 'google-gemma-prohibited-use-2024-02';
const SL = [
  'The terms below apply|Last modified:',
  'Note: Previous versions|!!! Note|Send feedback|Except as otherwise noted|Previous versions of these',
];
const fam = {
  family: 'google-gemma-terms',
  familyLabel: 'Gemma Terms of Use',
  developer: 'google',
  kind: 'licence',
  subtype: 'Licence',
};
const capSrc = (key, text, ts, title) => ({
  key,
  text,
  title,
  publisher: 'Google',
  url: capUrl(ts, U),
  officialUrl: U,
  archive: cap(ts, U),
  language: 'en',
  slice: SL,
});
const E = [
  {
    id: 'google-gemma-terms-2024-02',
    date: '2024-02-21',
    printed: 'Last modified: February 21, 2024',
    inv: ['G1'],
    srcs: [
      {
        key: 'g1-md',
        title:
          'Gemma Terms of Use (Last modified: February 21, 2024), Google’s terms archive, Markdown file',
        url: 'https://gemma.ai/resources/terms-archive/terms_02_21_24.md.txt',
        officialUrl: 'https://ai.google.dev/gemma/terms-archive/terms_02_21_24',
      },
      ['cap-g-20240222072002', '20240222072002'],
    ],
    basis:
      'printed date; listed on Google’s terms archive page; earliest capture of ai.google.dev/gemma/terms on 2024-02-22. Gemma was announced on 2024-02-21.',
  },
  {
    id: 'google-gemma-terms-2024-04',
    date: '2024-04-01',
    printed: 'Last modified: April 1, 2024',
    inv: ['G2'],
    srcs: [
      {
        key: 'g2-md',
        title:
          'Gemma Terms of Use (Last modified: April 1, 2024), Google’s terms archive, Markdown file',
        url: 'https://gemma.ai/resources/terms-archive/terms_04_01_24.md.txt',
        officialUrl: 'https://ai.google.dev/gemma/terms-archive/terms_04_01_24',
      },
      ['cap-g-20240510173138', '20240510173138'],
      ['cap-g-20250303104105', '20250303104105'],
    ],
    basis:
      'printed date; listed on Google’s terms archive page as "Updated Terms of Use revising Section 4.1 regarding model updates and maintenance".',
  },
  {
    id: 'google-gemma-terms-2025-03',
    date: '2025-03-24',
    printed: 'Last modified: March 24, 2025',
    inv: ['G3'],
    srcs: [
      ['cap-g-20250327181737', '20250327181737'],
      ['cap-g-20251210213937', '20251210213937'],
    ],
    basis:
      'printed date; earliest capture holding it is of 2025-03-27 (the capture of 2025-03-23 is not compared; that of 2025-03-03 holds the April 2024 edition). Not listed on Google’s terms archive page.',
  },
  {
    id: 'google-gemma-terms-2026-04',
    date: '2026-04-01',
    printed: 'Last modified: April 1, 2026',
    inv: ['G3'],
    srcs: [
      {
        key: 'g3-md',
        title:
          'Gemma Terms of Use (Last modified: April 1, 2026), gemma.ai Markdown file as served on 2026-11-26',
        url: 'https://gemma.ai/resources/terms.md.txt',
        officialUrl: U,
      },
      {
        key: 'g3-html',
        title:
          'Gemma Terms of Use (Last modified: April 1, 2026), ai.google.dev/gemma/terms (redirected to gemma.ai/resources/terms/) as served on 2026-11-26',
        url: U,
      },
      ['cap-g-20260402164009', '20260402164009'],
      ['cap-g-20261103151902', '20261103151902'],
    ],
    basis: 'printed date; earliest capture holding it is of 2026-04-02.',
  },
];

const texts = [];
const srcs = [];
for (const e of E) {
  const keys = [];
  for (const s of e.srcs) {
    if (Array.isArray(s)) {
      srcs.push(
        capSrc(
          s[0],
          e.id,
          s[1],
          `Gemma Terms of Use (${e.printed}), Internet Archive capture of ${s[1].slice(0, 4)}-${s[1].slice(4, 6)}-${s[1].slice(6, 8)}`,
        ),
      );
      keys.push(s[0]);
    } else {
      srcs.push({
        ...s,
        text: e.id,
        publisher: 'Google',
        archive: null,
        language: 'en',
        slice: SL,
      });
      keys.push(s.key);
    }
  }
  texts.push({
    id: e.id,
    inventory: e.inv,
    ...fam,
    label: `Gemma Terms of Use (${e.printed})`,
    dates: {
      printed: { date: e.date, label: 'Last modified' },
      published: { date: e.date, precision: 'day', basis: e.basis },
    },
    expressions: keys,
    primary: keys[0],
    readWith: [POLICY],
    pairing:
      'Section 3.2 incorporates the Gemma Prohibited Use Policy by reference; Pack 1 found one edition of that policy ("Last modified: February 21, 2024"), unchanged in captures to November 2026, so every edition of the terms is read with it.',
    status: 'confirmed',
  });
}
texts[0].notes =
  'The archive copy and the capture of 2024-02-22 hold the same terms (the capture adds page furniture only).';
texts[1].notes =
  'Differs from the February edition only in Section 4.1: the duty to make reasonable efforts to use the latest version of Gemma is removed.';
texts[2].notes =
  'Differs from the April 2024 edition in the definition of "Gemma", which now means the models listed in an Appendix rather than those identified at ai.google.dev/gemma, and in the added Appendix. The captures of 2025-03-27 and 2025-12-10 hold the same text.';
texts[3].notes =
  'Differs from the March 2025 edition in the addresses of the terms and the policy (gemma.ai), a line saying the terms apply to the models in the Appendix and that Gemma 4 has its own licence, and a longer Appendix. Kept as a separate edition because Google dates it separately (Pack 1 decision 2).';

const cells = [];
for (const [i, t] of texts.entries()) {
  const id = t.id,
    s = t.primary;
  const read =
    'Whole terms (preamble, Sections 1–4' + (i >= 2 ? ', Appendix' : '') + ').';
  cells.push(
    st(
      id,
      'Q01',
      [q(s, 'Under the title', E[i].printed)],
      'A last-modified date.',
    ),
    st(
      id,
      'Q02',
      [
        p(
          s,
          'Section 2.2',
          'The licensee may use, reproduce, modify, Distribute, perform or display any of the Gemma Services only in accordance with the agreement.',
        ),
      ],
      'Names the acts permitted; the terms state no exclusivity, territory or royalty, and the grant is not worded as a licence under named rights.',
    ),
    nf(id, 'Q03', read, [
      sa(
        'Preamble; Section 2.2',
        '"Reproducing" and "reproduction" match the search term "production"; the terms neither permit, forbid nor condition commercial use as such.',
      ),
    ]),
    nf(id, 'Q04', read, [
      sa(
        'Sections 1.1 and 3.1',
        'Defines users and recipients; sets no threshold.',
      ),
    ]),
    st(
      id,
      'Q05',
      [
        p(
          s,
          'Section 3.1, conditions 3 and 4',
          'Modified files must carry prominent notices that they were modified, and every Distribution other than through a Hosted Service must carry a "Notice" text file with a fixed sentence saying Gemma is provided under and subject to the Gemma Terms of Use at a named address.',
        ),
      ],
      'A fixed notice and modification notices; no naming rule for derivatives.',
    ),
    st(
      id,
      'Q06',
      [
        q(
          s,
          'Section 3.1, condition 1',
          'You must include the use restrictions referenced in Section 3.2 as an enforceable provision in any agreement',
        ),
        p(
          s,
          'Section 3.1, conditions 1 and 2',
          'The distributor must also tell subsequent users that Gemma or Model Derivatives are subject to those restrictions, and give every third-party recipient a copy of the agreement.',
        ),
      ],
      'The use restrictions, including the incorporated policy, must be made enforceable against recipients.',
    ),
    st(
      id,
      'Q07',
      [
        p(
          s,
          'Section 1.1(e); Section 3.1, last paragraph',
          'Model Derivatives include modifications, works based on Gemma and models trained to perform similarly to it; the licensee may add its own terms for its modifications or for Model Derivatives as a whole, provided they do not conflict with the agreement and its use of Gemma complies with it.',
        ),
      ],
      'Permitted, with the conditions of Section 3.1 (Q05, Q06) and the use restrictions.',
    ),
    st(
      id,
      'Q08',
      [
        q(
          s,
          'Section 1.1(e)',
          'any other machine learning model which is created by transfer of patterns of the weights, parameters, operations, or Output of Gemma',
        ),
        p(
          s,
          'Section 1.1(e)',
          'The definition names distillation and training on synthetic Outputs generated by Gemma; Outputs themselves are not Model Derivatives.',
        ),
      ],
      'Does not forbid training other models; brings a model trained on Gemma’s Outputs to perform similarly to Gemma within "Model Derivatives", so the agreement’s conditions apply to it.',
    ),
    st(
      id,
      'Q09',
      [
        q(
          s,
          'Section 3.3',
          'Google claims no rights in Outputs you generate using Gemma.',
        ),
      ],
      'The user and its users are responsible for Outputs and their uses.',
    ),
    st(
      id,
      'Q10',
      [
        q(
          s,
          'Section 3.2, item 1',
          'which is hereby incorporated by reference into this Agreement',
        ),
        p(
          s,
          'Section 3.2',
          'The Gemma Services must not be used for the restricted uses set forth in the Gemma Prohibited Use Policy at a named address, or in violation of applicable law; Google reserves the right to restrict, remotely or otherwise, usage it reasonably believes violates the agreement.',
        ),
      ],
      `Incorporates the policy (\`${POLICY}\`) by reference. The terms do not say the policy may change; the policy reserves Google’s right to update it from time to time (its Q17 cell is stated).`,
    ),
    withPolicy(id, 'Q11', POLICY, { read }),
    withPolicy(id, 'Q12', POLICY, { read }),
    withPolicy(id, 'Q13', POLICY, { read }),
    withPolicy(id, 'Q14', POLICY, {
      read,
      setAside: [
        sa(
          'Sections 4.4 and 4.6',
          '"Contract" names a legal theory and the UN Convention on Contracts for the International Sale of Goods; neither concerns government users.',
        ),
      ],
    }),
    withPolicy(id, 'Q15', POLICY, {
      read,
      setAside: [
        sa(
          'Section 4.6',
          'Choice of law and forum (Q18), not an exclusion of a place.',
        ),
      ],
    }),
    st(id, 'Q16', [
      p(
        s,
        'Section 4.5; Section 3.2',
        'Google may terminate the agreement if the licensee breaches any term; the licensee must then delete and stop using and distributing all copies of Gemma and Model Derivatives; named sections survive. Google also reserves the right to restrict usage it reasonably believes violates the agreement.',
      ),
    ]),
    nf(id, 'Q17', read, [
      sa(
        'Section 4.1',
        i === 0
          ? 'Google may update Gemma (the model), and the licensee must make reasonable efforts to use the latest version; this concerns the model, not the terms.'
          : 'Google may update Gemma (the model); this concerns the model, not the terms.',
      ),
      ...(i >= 2
        ? [
            sa(
              'Note under the Appendix',
              'Says previous versions of the terms are archived; states no right to change the terms or how a change binds.',
            ),
          ]
        : []),
    ]),
    st(id, 'Q18', [
      p(
        s,
        'Section 4.6',
        'Governed by the laws of the State of California (the UN Convention on Contracts for the International Sale of Goods excluded); the state and federal courts of Santa Clara County, California, have exclusive jurisdiction.',
      ),
    ]),
    nf(id, 'Q19', read, [
      sa(
        'Section 1.1(c), (e)',
        'Defines Gemma as models, trained weights and parameters, and derivatives by training; says nothing about Gemma’s training data.',
      ),
    ]),
  );
  fill(cells, id, read);
}

writeDraft({
  group: 'google',
  drafter: 'Claude (Opus 5.5), pack session of 2026-11-26',
  texts,
  sources: srcs,
  cells,
  published: texts.map((t) => ({
    text: t.id,
    by: 'google',
    date: t.dates.published.date,
    precision: 'day',
    basis: t.dates.published.basis,
  })),
  supersedes: texts.slice(1).map((t, i) => ({
    newer: t.id,
    older: texts[i].id,
    basis:
      'Google revises the one text in place for every Gemma model listed; its archive page lists the earlier edition as previously published.',
  })),
  changes: [
    {
      id: 'chg-google-gemma-terms-2024-04',
      from: texts[0].id,
      to: texts[1].id,
      basis: 'publisher_statement',
      derivation: 'explicit',
      questions: [],
      summary:
        'Google’s terms archive describes the April 2024 edition as revising Section 4.1 on model updates and maintenance; the texts differ there only: the duty to make reasonable efforts to use the latest version of Gemma is removed.',
      premises: [
        'tools.mjs cmp of g1-md and g2-md: one changed sentence in Section 4.1, plus a duplicated word corrected in Section 4.3.',
      ],
      evidence: [
        p(
          'g2-md',
          'Section 4.1',
          'The April 2024 Section 4.1 says only that Google may update Gemma from time to time.',
        ),
      ],
      statement:
        'Terms archive page (gemma.ai/resources/terms-archive, served 2026-11-26): the April 1, 2024 entry revises Section 4.1 regarding model updates and maintenance.',
    },
    {
      id: 'chg-google-gemma-terms-2025-03',
      from: texts[1].id,
      to: texts[2].id,
      basis: 'document_comparison',
      derivation: 'inferred',
      questions: [],
      summary:
        'The March 2025 edition defines Gemma as the models listed in an Appendix, instead of those identified at ai.google.dev/gemma, and adds the Appendix. No question’s answer changes.',
      premises: [
        'tools.mjs cmp of g2-md and cap-g-20251210213937: one definition changed; the other differences are spacing.',
        'Google’s archive page does not list this edition; no statement of the change was located.',
      ],
      evidence: [],
    },
    {
      id: 'chg-google-gemma-terms-2026-04',
      from: texts[2].id,
      to: texts[3].id,
      basis: 'document_comparison',
      derivation: 'inferred',
      questions: [],
      summary:
        'The April 2026 edition moves the addresses of the terms and the policy to gemma.ai, says the terms apply to the models in the Appendix and that Gemma 4 has its own licence, and lists more models. No question’s answer changes.',
      premises: [
        'tools.mjs cmp of cap-g-20251210213937 and g3-md: only addresses and spacing differ in Sections 1–4.',
      ],
      evidence: [],
    },
  ],
  editions: [
    { inventory: 'G1', decision: 'confirmed', text: texts[0].id, note: '' },
    { inventory: 'G2', decision: 'confirmed', text: texts[1].id, note: '' },
    {
      inventory: 'G3',
      decision:
        'two editions: March 2025 (found in captures, not in Google’s archive) and April 2026',
      text: `${texts[2].id}, ${texts[3].id}`,
      note: 'The inventory asked whether the 2026 text differs from G2 beyond the date; it does, by the March 2025 edition in between.',
    },
    {
      inventory: 'G5',
      decision: 'release statement under Apache 2.0 (shared group)',
      text: '—',
      note: '',
    },
  ],
  omissions: [
    'Kaggle and Hugging Face copies of the Gemma terms (gated) were not read; Google’s own pages and captures are the copies of record.',
    'Captures between 2024-05-10 and 2025-03-03, and between 2025-03-27 and 2026-04-02, were sampled (first, middle, last), not read one by one.',
  ],
  retrievalFailures: [],
  openQuestions: [],
});
