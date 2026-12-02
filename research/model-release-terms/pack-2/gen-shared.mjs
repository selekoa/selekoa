// Writes the first draft of drafts/shared.json (run once, from the repository
// root, on 2026-11-26): the shared open licences, each answered once, and the
// release statements that put a developer's model under one of them.
// Later corrections go in the draft.
import { q, p, sa, st, nf, fill, cap, capUrl, writeDraft } from './lib.mjs';

const HF = 'https://huggingface.co';
const A = 'shared-apache-2-0';
const M = 'shared-mit';
const APACHE = 'https://www.apache.org/licenses/LICENSE-2.0.txt';
const MITURL = 'https://opensource.org/license/mit';
const SL_A = ['Apache License', 'END OF TERMS AND CONDITIONS'];
const SL_M = ['Copyright <YEAR>', '(?<=OTHER DEALINGS IN THE\\s+SOFTWARE\\.)'];
const texts = [
  {
    id: A,
    inventory: ['shared'],
    family: 'apache-2-0',
    familyLabel: 'Apache License 2.0',
    developer: 'apache',
    kind: 'licence',
    subtype: 'Licence',
    label: 'Apache License, Version 2.0 (January 2004)',
    dates: {
      printed: {
        date: '2004-01',
        label: 'Version 2.0, January 2004',
        precision: 'month',
      },
      published: {
        date: '2004-01',
        precision: 'month',
        basis: 'printed version date (month)',
      },
    },
    expressions: ['apache-2-0', 'cap-apache-20260101050120'],
    primary: 'apache-2-0',
    readWith: [],
    status: 'confirmed',
    notes:
      'One shared text, answered once (scope, "Which texts"); the terms and conditions end at "END OF TERMS AND CONDITIONS", and the appendix on how to apply the licence is not read. Copies in model repositories were compared with this text (release statements below).',
  },
  {
    id: M,
    inventory: ['shared'],
    family: 'mit-licence',
    familyLabel: 'MIT License',
    developer: 'osi',
    kind: 'licence',
    subtype: 'Licence',
    label:
      'MIT License (template text published by the Open Source Initiative)',
    dates: {
      printed: null,
      published: null,
    },
    expressions: ['mit-osi', 'cap-mit-20260101044841'],
    primary: 'mit-osi',
    readWith: [],
    status: 'confirmed',
    notes:
      'One shared text with a copyright line to fill in ("Copyright <YEAR> <COPYRIGHT HOLDER>"); copies differ in that line only (convention C5). Undated: the template carries no date, and the pack records no edition date for it. Modified MIT licences (Mistral, Qwen Community, Kimi, MiniMax) are their own texts.',
  },
];
const relSrc = (key, title, url, commit) => ({
  key,
  text: null,
  title,
  publisher: commit?.publisher ?? null,
  url,
  ...(commit ? { commit } : {}),
  archive: null,
  language: 'en',
});
const hfc = (repo, sha, path, date) => ({
  repo: `huggingface.co/${repo}`,
  sha,
  path,
  ...(date ? { date } : {}),
});
const sources = [
  {
    key: 'apache-2-0',
    text: A,
    title:
      'Apache License, Version 2.0, apache.org text file as served on 2026-11-26',
    publisher: 'The Apache Software Foundation',
    url: APACHE,
    archive: null,
    language: 'en',
    slice: SL_A,
  },
  {
    key: 'cap-apache-20260101050120',
    text: A,
    title:
      'Apache License, Version 2.0, Internet Archive capture of 2026-01-01',
    publisher: 'The Apache Software Foundation',
    url: capUrl('20260101050120', APACHE),
    officialUrl: APACHE,
    archive: cap('20260101050120', APACHE),
    language: 'en',
    slice: SL_A,
  },
  {
    key: 'mit-osi',
    text: M,
    title: 'The MIT License, opensource.org as served on 2026-11-26',
    publisher: 'Open Source Initiative',
    url: MITURL,
    archive: null,
    language: 'en',
    slice: SL_M,
  },
  {
    key: 'cap-mit-20260101044841',
    text: M,
    title:
      'The MIT License, opensource.org, Internet Archive capture of 2026-01-01',
    publisher: 'Open Source Initiative',
    url: capUrl('20260101044841', MITURL),
    officialUrl: MITURL,
    archive: cap('20260101044841', MITURL),
    language: 'en',
    slice: SL_M,
  },
  // Release statements.
  relSrc(
    'rel-gemma4-readme',
    'google/gemma-4-26B-A4B-it README (model card) at 4d7ae498',
    `${HF}/google/gemma-4-26B-A4B-it/raw/4d7ae4984b7db7de8f8457170b3f1a419ee76d52/README.md`,
    {
      ...hfc(
        'google/gemma-4-26B-A4B-it',
        '4d7ae4984b7db7de8f8457170b3f1a419ee76d52',
        'README.md',
      ),
      publisher: 'Google',
    },
  ),
  relSrc(
    'g5-apache',
    'Gemma 4 license page (gemma.ai/resources/apache-2.md.txt) as served on 2026-11-26',
    'https://gemma.ai/resources/apache-2.md.txt',
    { publisher: 'Google' },
  ),
  relSrc(
    'rel-mistral7b-readme',
    'mistralai/Mistral-7B-v0.1 README at 27d67f1b',
    `${HF}/mistralai/Mistral-7B-v0.1/raw/27d67f1b5f57dc0953326b2601d68371d40ea8da/README.md`,
    {
      ...hfc(
        'mistralai/Mistral-7B-v0.1',
        '27d67f1b5f57dc0953326b2601d68371d40ea8da',
        'README.md',
      ),
      publisher: 'Mistral AI',
    },
  ),
  relSrc(
    'rel-mistralsmall3-readme',
    'mistralai/Mistral-Small-24B-Base-2501 README at b0a2e4ed',
    `${HF}/mistralai/Mistral-Small-24B-Base-2501/raw/b0a2e4ed093c26997495ae625528f81ea04b749f/README.md`,
    {
      ...hfc(
        'mistralai/Mistral-Small-24B-Base-2501',
        'b0a2e4ed093c26997495ae625528f81ea04b749f',
        'README.md',
      ),
      publisher: 'Mistral AI',
    },
  ),
  relSrc(
    'rel-qwen2-7b-lic',
    'Qwen/Qwen2-7B LICENSE at 453ed157',
    `${HF}/Qwen/Qwen2-7B/raw/453ed1575b739b5b03ce3758b23befdb0967f40e/LICENSE`,
    {
      ...hfc(
        'Qwen/Qwen2-7B',
        '453ed1575b739b5b03ce3758b23befdb0967f40e',
        'LICENSE',
      ),
      publisher: 'Alibaba Cloud (Qwen)',
    },
  ),
  relSrc(
    'rel-qwen3-lic',
    'Qwen/Qwen3-235B-A22B LICENSE at 8efa6172 (the commit that added it, 2025-07-26)',
    `${HF}/Qwen/Qwen3-235B-A22B/raw/8efa61729e24bd65b1d152b5ab5409052aa80e65/LICENSE`,
    {
      ...hfc(
        'Qwen/Qwen3-235B-A22B',
        '8efa61729e24bd65b1d152b5ab5409052aa80e65',
        'LICENSE',
        '2025-07-26',
      ),
      publisher: 'Alibaba Cloud (Qwen)',
    },
  ),
  relSrc(
    'rel-r1-lic',
    'deepseek-ai/DeepSeek-R1 LICENSE at 56d4cbbb',
    `${HF}/deepseek-ai/DeepSeek-R1/raw/56d4cbbb4d29f4355bab4b9a39ccb717a14ad5ad/LICENSE`,
    {
      ...hfc(
        'deepseek-ai/DeepSeek-R1',
        '56d4cbbb4d29f4355bab4b9a39ccb717a14ad5ad',
        'LICENSE',
      ),
      publisher: 'DeepSeek',
    },
  ),
  relSrc(
    'rel-v3-0324-lic',
    'deepseek-ai/DeepSeek-V3-0324 LICENSE at e9b33add',
    `${HF}/deepseek-ai/DeepSeek-V3-0324/raw/e9b33add76883f293d6bf61f6bd89b497e80e335/LICENSE`,
    {
      ...hfc(
        'deepseek-ai/DeepSeek-V3-0324',
        'e9b33add76883f293d6bf61f6bd89b497e80e335',
        'LICENSE',
      ),
      publisher: 'DeepSeek',
    },
  ),
  relSrc(
    'rel-gptoss-lic',
    'openai/gpt-oss-120b LICENSE at b5c939de',
    `${HF}/openai/gpt-oss-120b/raw/b5c939de8f754692c1647ca79fbf85e8c1e70f8a/LICENSE`,
    {
      ...hfc(
        'openai/gpt-oss-120b',
        'b5c939de8f754692c1647ca79fbf85e8c1e70f8a',
        'LICENSE',
      ),
      publisher: 'OpenAI',
    },
  ),
  relSrc(
    'rel-gptoss-readme',
    'openai/gpt-oss-120b README at b5c939de',
    `${HF}/openai/gpt-oss-120b/raw/b5c939de8f754692c1647ca79fbf85e8c1e70f8a/README.md`,
    {
      ...hfc(
        'openai/gpt-oss-120b',
        'b5c939de8f754692c1647ca79fbf85e8c1e70f8a',
        'README.md',
      ),
      publisher: 'OpenAI',
    },
  ),
  relSrc(
    'rel-grok1-gh',
    'xai-org/grok-1 LICENSE.txt at be76c959 (GitHub)',
    'https://raw.githubusercontent.com/xai-org/grok-1/be76c959faa3ee0a6b5fa6770b793ab6e7c9abab/LICENSE.txt',
    {
      repo: 'xai-org/grok-1',
      sha: 'be76c959faa3ee0a6b5fa6770b793ab6e7c9abab',
      path: 'LICENSE.txt',
      publisher: 'xAI',
    },
  ),
  relSrc(
    'ms1b-hf',
    'microsoft/phi-2 LICENSE at 7e10f3ea (MIT, 2024-01-05)',
    `${HF}/microsoft/phi-2/raw/7e10f3ea09c0ebd373aebc73bc6e6ca58204628d/LICENSE`,
    {
      ...hfc(
        'microsoft/phi-2',
        '7e10f3ea09c0ebd373aebc73bc6e6ca58204628d',
        'LICENSE',
        '2024-01-05',
      ),
      publisher: 'Microsoft',
    },
  ),
  relSrc(
    'rel-phi4-lic',
    'microsoft/phi-4 LICENSE at 2db69c1c',
    `${HF}/microsoft/phi-4/raw/2db69c1c3e91a05d2c64a3185acfbaf36f744e25/LICENSE`,
    {
      ...hfc(
        'microsoft/phi-4',
        '2db69c1c3e91a05d2c64a3185acfbaf36f744e25',
        'LICENSE',
      ),
      publisher: 'Microsoft',
    },
  ),
];

const cells = [];
{
  const id = A,
    s = 'apache-2-0';
  const read =
    'Terms and conditions, Sections 1–9 (the appendix on applying the licence not read).';
  cells.push(
    st(
      id,
      'Q01',
      [q(s, 'Heading', 'Version 2.0, January 2004')],
      'A version with month and year.',
    ),
    st(id, 'Q02', [
      q(
        s,
        'Section 2',
        'perpetual, worldwide, non-exclusive, no-charge, royalty-free, irrevocable copyright license',
      ),
      p(
        s,
        'Sections 2 and 3',
        'Each contributor licenses reproducing, preparing derivative works, publicly displaying and performing, sublicensing and distributing the Work, and grants a patent licence of the same qualities to make, use, sell, import and transfer it.',
      ),
    ]),
    st(
      id,
      'Q03',
      [
        p(
          s,
          'Sections 3 and 9',
          'The patent licence covers offering to sell and selling the Work, and a redistributor may charge a fee for support, warranty or indemnity.',
        ),
      ],
      'Permits commercial use; no condition on it.',
    ),
    nf(id, 'Q04', read),
    st(
      id,
      'Q05',
      [
        p(
          s,
          'Section 4.b–d',
          'Modified files must carry prominent notices of the change; copyright, patent, trademark and attribution notices must be kept in derivative works; and the attribution notices of any NOTICE file must be reproduced.',
        ),
      ],
      'Notices are kept; no fixed phrase or naming rule.',
    ),
    st(id, 'Q06', [
      q(
        s,
        'Section 4.a',
        'You must give any other recipients of the Work or Derivative Works a copy of this License',
      ),
    ]),
    st(id, 'Q07', [
      p(
        s,
        'Section 1, "Derivative Works"; Section 4',
        'Derivative works may be distributed in any medium, with or without modifications; the licensee may add its own copyright statement and different licence terms for its modifications, provided its use otherwise complies with the licence.',
      ),
    ]),
    nf(id, 'Q08', read),
    nf(id, 'Q09', read, [
      sa(
        'Section 1, "Legal Entity"; Sections 4 and 9',
        '"Ownership" defines control of an entity and "own" qualifies the licensee’s notices and obligations; the licence covers the Work, not outputs of a model.',
      ),
    ]),
    nf(id, 'Q10', read, [
      sa(
        'Sections 1 and 3',
        '"Incorporated" concerns contributions incorporated in the Work; no use policy is named.',
      ),
    ]),
    nf(id, 'Q11', read),
    nf(id, 'Q12', read),
    nf(id, 'Q13', read, [
      sa(
        'Section 1, "Contribution"',
        '"Issue tracking systems" are a channel for contributions; not tracking of people.',
      ),
    ]),
    nf(id, 'Q14', read, [
      sa(
        'Section 8',
        '"Contract" names a legal theory and "agreed to in writing" an exception for any licensee; not terms for government users.',
      ),
    ]),
    nf(id, 'Q15', read),
    st(
      id,
      'Q16',
      [
        p(
          s,
          'Section 3',
          'Patent licences for the Work end on the date the licensee files patent litigation alleging that the Work or a contribution infringes.',
        ),
      ],
      'Only the patent licence ends on a stated condition; the copyright licence is irrevocable.',
    ),
    nf(id, 'Q17', read, [
      sa(
        'Section 4.b',
        '"Changed the files" concerns modified works; no right to change the licence.',
      ),
    ]),
    nf(id, 'Q18', read),
    nf(id, 'Q19', read),
  );
  fill(cells, id, read);
}
{
  const id = M,
    s = 'mit-osi';
  const read =
    'Whole licence (copyright line, permission paragraph, condition, disclaimer).';
  cells.push(
    nf(id, 'Q01', read, [
      sa(
        'Copyright line',
        '"<YEAR>" is a placeholder for the copyright holder’s year.',
      ),
    ]),
    st(
      id,
      'Q02',
      [
        q(
          s,
          'Permission paragraph',
          'the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software',
        ),
      ],
      'Free of charge, subject to the notice condition.',
    ),
    st(
      id,
      'Q03',
      [p(s, 'Permission paragraph', 'The rights include selling copies.')],
      'Permits commercial use; no condition on it.',
    ),
    nf(id, 'Q04', read),
    st(
      id,
      'Q05',
      [
        p(
          s,
          'Condition',
          'The copyright notice and the permission notice must be included in all copies or substantial portions of the Software.',
        ),
      ],
      'Keeps the notice; no display or naming rule.',
    ),
    st(id, 'Q06', [
      p(
        s,
        'Condition',
        'The permission notice must be included in all copies or substantial portions of the Software.',
      ),
    ]),
    st(id, 'Q07', [
      p(
        s,
        'Permission paragraph',
        'The rights include modifying and merging the Software, without other conditions on modified versions.',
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
        'Disclaimer',
        '"An action of contract" names a legal theory; not terms for government users.',
      ),
    ]),
    nf(id, 'Q15', read),
    nf(id, 'Q16', read),
    nf(id, 'Q17', read, [
      sa(
        'Permission paragraph',
        '"Modify" concerns the Software; no right to change the licence.',
      ),
    ]),
    nf(id, 'Q18', read),
    nf(id, 'Q19', read),
  );
  fill(cells, id, read);
}

// Release statements: a developer's own file or metadata naming a shared licence.
const rel = (o) => o;
const releases = [
  rel({
    id: 'rel-google-gemma-4',
    developer: 'google',
    release: 'Gemma 4 (2026), for example google/gemma-4-26B-A4B-it',
    licence: A,
    statement:
      'Model-card metadata gives "license: apache-2.0" with a link to Google’s Gemma 4 licence page; that page prints the Apache License 2.0. The Gemma Terms of Use of April 2026 say Gemma 4 has its own licence.',
    evidence: [
      p(
        'rel-gemma4-readme',
        'Model-card metadata',
        'The metadata names apache-2.0 and links ai.google.dev/gemma/docs/gemma_4_license.',
      ),
      p(
        'g5-apache',
        'Whole page',
        'Google’s Gemma 4 licence page prints the Apache License 2.0 (tools.mjs cmp with the apache.org text: wording identical apart from the page heading and the appendix).',
      ),
    ],
    note: 'Release date not established from the repository history (not read); the Gemma terms edition of April 2026 is the earliest Google text seen naming Gemma 4.',
  }),
  rel({
    id: 'rel-mistral-7b',
    developer: 'mistral',
    release: 'Mistral 7B (mistralai/Mistral-7B-v0.1, first commit 2023-09-20)',
    licence: A,
    statement: 'Model-card metadata gives "license: apache-2.0".',
    evidence: [
      p(
        'rel-mistral7b-readme',
        'Model-card metadata',
        'The metadata names apache-2.0.',
      ),
    ],
    note: 'Read at the repository head; the metadata at the first commit was not compared. The repository holds no licence file.',
  }),
  rel({
    id: 'rel-mistral-small-3',
    developer: 'mistral',
    release:
      'Mistral Small 3 (mistralai/Mistral-Small-24B-Base-2501, first commit 2025-01-23)',
    licence: A,
    statement: 'Model-card metadata gives "license: apache-2.0".',
    evidence: [
      p(
        'rel-mistralsmall3-readme',
        'Model-card metadata',
        'The metadata names apache-2.0.',
      ),
    ],
    note: 'The inventory’s statement of 2025-01-30 moving general-purpose models to Apache 2.0 (X4) was not retrieved.',
  }),
  rel({
    id: 'rel-qwen2-7b',
    developer: 'alibaba',
    release:
      'Qwen2-7B (2024-06), one of the Qwen2 sizes outside the Tongyi Qianwen licence',
    licence: A,
    statement: 'LICENSE file and model-card metadata (apache-2.0).',
    evidence: [
      p(
        'rel-qwen2-7b-lic',
        'Whole file',
        'The file is the Apache License 2.0 with the appendix’s copyright line filled in as "Copyright 2024 Alibaba Cloud" (tools.mjs cmp: one changed line).',
      ),
    ],
  }),
  rel({
    id: 'rel-qwen3',
    developer: 'alibaba',
    release: 'Qwen3 (Qwen/Qwen3-235B-A22B, first commit 2025-04-27)',
    licence: A,
    statement:
      'Model-card metadata (apache-2.0); a LICENSE file was added only on 2025-07-26.',
    evidence: [
      p(
        'rel-qwen3-lic',
        'Whole file',
        'The file added on 2025-07-26 is the Apache License 2.0 with "Copyright 2024 Alibaba Cloud" (one changed line).',
      ),
    ],
    note: 'The dataset already holds Alibaba’s Chinese announcement placing eight Qwen3 models under Apache 2.0 (cn-qwen3-license); the file and the announcement are kept apart, as the scope requires.',
  }),
  rel({
    id: 'rel-deepseek-r1',
    developer: 'deepseek',
    release: 'DeepSeek-R1 (2025-01-20)',
    licence: M,
    statement:
      'LICENSE file (MIT, "Copyright (c) 2023 DeepSeek") and model-card metadata (mit).',
    evidence: [
      p(
        'rel-r1-lic',
        'Whole file',
        'The MIT License with the copyright line "Copyright (c) 2023 DeepSeek".',
      ),
    ],
    note: 'The dataset already holds the pinned R1 README licence section (source-cn-r1-readme, claims deepseek-r1-policy and cn-deepseek-r1-license) with its qualification about upstream models; not recorded again.',
  }),
  rel({
    id: 'rel-deepseek-v3-0324',
    developer: 'deepseek',
    release: 'DeepSeek-V3-0324 (2025-03-24)',
    licence: M,
    statement: 'LICENSE file (MIT) and model-card metadata (mit).',
    evidence: [
      p(
        'rel-v3-0324-lic',
        'Whole file',
        'The same MIT file as DeepSeek-R1’s (0 changed lines).',
      ),
    ],
    note: 'The GitHub repository deepseek-ai/DeepSeek-V3 still holds the DeepSeek License Agreement as LICENSE-MODEL for the V3 release of December 2024.',
  }),
  rel({
    id: 'rel-openai-gpt-oss',
    developer: 'openai',
    release: 'gpt-oss-120b and gpt-oss-20b (2025-08)',
    licence: A,
    statement:
      'LICENSE file (the Apache License 2.0, identical to apache.org) and model-card metadata (apache-2.0); the repository also holds OpenAI’s gpt-oss usage policy.',
    evidence: [
      p(
        'rel-gptoss-lic',
        'Whole file',
        'Identical to the apache.org text (0 changed lines).',
      ),
      p(
        'rel-gptoss-readme',
        'Model-card metadata',
        'The metadata names apache-2.0.',
      ),
    ],
    note: 'The usage policy is Pack 1’s `openai-gpt-oss-usage-policy-2025-08`. The Apache text does not incorporate it, so no licence cell is read with it (open question 4).',
  }),
  rel({
    id: 'rel-xai-grok-1',
    developer: 'xai',
    release: 'Grok-1 (2024-03-17)',
    licence: A,
    statement:
      'LICENSE.txt in xai-org/grok-1 (GitHub), identical to apache.org; Hugging Face metadata apache-2.0.',
    evidence: [
      p(
        'rel-grok1-gh',
        'Whole file',
        'Identical to the apache.org text (0 changed lines).',
      ),
    ],
    note: 'The dataset holds xm-open-weights on the Grok-1 release.',
  }),
  rel({
    id: 'rel-microsoft-phi-2-mit',
    developer: 'microsoft',
    release: 'Phi-2, relicensed (commit 7e10f3ea, 2024-01-05)',
    licence: M,
    statement:
      'The LICENSE file was replaced by the MIT License three weeks after release; the file begins "phyagi." before the copyright line, which a commit of 2024-02-06 changes to "Microsoft.".',
    evidence: [
      p(
        'ms1b-hf',
        'Whole file',
        'The MIT License with "Copyright Microsoft Corporation." preceded by the word "phyagi.".',
      ),
    ],
    note: 'Replaces `microsoft-phi-2-research-licence-2023-12` for the Phi-2 weights in the repository from that date; whether copies obtained earlier stay under the research licence is not stated.',
  }),
  rel({
    id: 'rel-microsoft-phi-4',
    developer: 'microsoft',
    release: 'Phi-4 (microsoft/phi-4, first commit 2024-12-11)',
    licence: M,
    statement:
      'LICENSE file (MIT, "Copyright (c) Microsoft Corporation.") and model-card metadata (mit).',
    evidence: [
      p(
        'rel-phi4-lic',
        'Whole file',
        'The MIT License with Microsoft’s copyright line.',
      ),
    ],
    note: 'The dataset holds the Phi-4 model card.',
  }),
];

writeDraft({
  group: 'shared',
  drafter: 'Claude (Opus 5.5), pack session of 2026-11-26',
  texts,
  sources,
  cells,
  published: [],
  supersedes: [],
  changes: [],
  releases,
  editions: [
    {
      inventory: 'Shared open licences',
      decision:
        'Apache 2.0 and MIT answered once each; releases recorded as release statements',
      text: `${A}, ${M}`,
      note: 'The plan’s "statements naming the licence of about 30 releases" is cut to one or two representative releases per developer (open question 5).',
    },
  ],
  omissions: [
    'Release statements are representative, not exhaustive: one or two releases per developer, read at the repository head unless a commit is named.',
    'The Creative Commons Attribution-NonCommercial 4.0 licence without Cohere’s addendum is not answered as a shared text.',
  ],
  retrievalFailures: [],
  openQuestions: [],
});
