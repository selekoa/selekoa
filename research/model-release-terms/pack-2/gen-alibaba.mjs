// Writes the first draft of drafts/alibaba.json (run once, from the repository
// root, on 2026-11-26). Later corrections go in the draft.
import { q, p, sa, st, pt, nf, fill, writeDraft } from './lib.mjs';

const HF = 'https://huggingface.co';
const GH = 'https://raw.githubusercontent.com/QwenLM/Qwen';
const base = {
  developer: 'alibaba',
  kind: 'licence',
  subtype: 'Licence',
  status: 'confirmed',
  readWith: [],
};
const hf = (key, text, repo, sha, path, title, date) => ({
  key,
  text,
  title,
  publisher: 'Alibaba Cloud (Qwen)',
  url: `${HF}/${repo}/raw/${sha}/${path}`,
  commit: { repo: `huggingface.co/${repo}`, sha, path, date },
  archive: null,
  language: 'en',
});
const gh = (key, text, sha, path, title, date) => ({
  key,
  text,
  title,
  publisher: 'Alibaba Cloud (Qwen)',
  url: `${GH}/${sha}/${encodeURI(path)}`,
  commit: { repo: 'QwenLM/Qwen', sha, path, date },
  archive: null,
  language: 'en',
});

const T = {
  tq: 'alibaba-tongyi-qianwen-licence-2023-08',
  q25: 'alibaba-qwen-licence-2024-09',
  tqr: 'alibaba-tongyi-qianwen-research-licence-2023-11',
  q25r: 'alibaba-qwen-research-licence-2024-09',
  comm: 'alibaba-qwen-community-licence-1-0-2026-08',
  max: 'alibaba-qwen3-8-max-licence-2026-08',
};
const FAM_L = { family: 'alibaba-qwen-licence', familyLabel: 'Qwen licence' };
const FAM_R = {
  family: 'alibaba-qwen-research-licence',
  familyLabel: 'Qwen research licence',
};
const texts = [
  {
    id: T.tq,
    inventory: ['Q1', 'Q3', 'Q4'],
    ...FAM_L,
    ...base,
    label:
      'Tongyi Qianwen LICENSE AGREEMENT (Qwen-7B, 2023; reissued unchanged for Qwen1.5-72B and Qwen2-72B)',
    dates: {
      printed: { date: '2023-08-03', label: 'Tongyi Qianwen Release Date' },
      published: {
        date: '2023-08-03',
        precision: 'day',
        basis:
          'printed date; first commit of QwenLM/Qwen (ba2d85a1, 2023-08-03) holds the text',
      },
    },
    expressions: [
      'q1-hf',
      'qgh-ba2d85a1',
      'qgh-9c6bd5ca',
      'qgh-fc57dea2',
      'qgh-tq',
      'q3-hf',
      'q4-hf',
    ],
    primary: 'q1-hf',
    copies: [
      {
        source: 'qgh-ba2d85a1',
        issuedAs: 'QwenLM/Qwen LICENSE, first commit',
        attested: '2023-08-03 (ba2d85a1)',
      },
      {
        source: 'q1-hf',
        issuedAs: 'Qwen/Qwen-7B LICENSE',
        attested:
          '2023-09-24 (cf1a074d), the earliest commit in the listed Hugging Face history',
      },
      {
        source: 'q3-hf',
        issuedAs: 'Qwen/Qwen1.5-72B LICENSE',
        attested: '2024-01-31 (abd290a6); same file blob as Qwen-7B’s',
      },
      {
        source: 'q4-hf',
        issuedAs: 'Qwen/Qwen2-72B LICENSE',
        attested:
          '2024-05-31 (f7f62283); same file blob as Qwen-7B’s; the file of the initial commit of 2024-05-22 was empty',
      },
    ],
    rule3:
      'The Qwen1.5-72B and Qwen2-72B files are byte-identical to Qwen-7B’s (Hugging Face ETag 5be33384 in all three), still printing "Tongyi Qianwen Release Date: August 3, 2023". So the inventory’s Q1, Q3 and Q4 are one edition.',
    silentEdits:
      'GitHub history of QwenLM/Qwen LICENSE: a same-day commit (9c6bd5ca, 2023-08-03) fixes the attribution notice’s quotation and changes "Tongyi Qianwen Model" to "Materials" in Section 7.a; commit fc57dea2 (2023-09-25) generalises the model names in the definition (Qwen-7B and Qwen-7B-Chat to Qwen and Qwen-Chat). Neither bears on a question: one edition with later attested wordings (rule 4). From e8e15962 (2023-11-30) the repository LICENSE file is Apache 2.0 for the code and the agreement is kept in a file of its own name (qgh-tq), identical to the Hugging Face copies.',
    notes:
      'The Hugging Face history of Qwen-7B starts on 2023-09-24, seven weeks after release; the GitHub copy is the release-day text.',
  },
  {
    id: T.q25,
    inventory: ['Q5'],
    ...FAM_L,
    ...base,
    label: 'Qwen LICENSE AGREEMENT (Qwen2.5-72B, 2024)',
    dates: {
      printed: {
        date: '2024-09-19',
        label: 'Qwen LICENSE AGREEMENT Release Date',
      },
      published: {
        date: '2024-09-19',
        precision: 'day',
        basis:
          'printed date; the file was created on 2024-09-18 (347606f5) and updated the same day (0df185c2), the day before the printed date',
      },
    },
    expressions: ['q5-hf', 'q5a-hf'],
    primary: 'q5-hf',
    rule3:
      'Against the 2023 agreement, after masking names and dates: the redistribution clause names products and services containing the materials, and the ban on improving other large language models is replaced by a duty to display "Built with Qwen" or "Improved using Qwen" (six changed lines). Its own edition. The two commits of 2024-09-18 differ only in spacing.',
    notes:
      'Each Qwen generation’s licence governs that generation’s models; the 2024 text does not replace the 2023 one, so there is no supersession.',
  },
  {
    id: T.tqr,
    inventory: ['Q2'],
    ...FAM_R,
    ...base,
    label: 'Tongyi Qianwen RESEARCH LICENSE AGREEMENT (Qwen-1.8B, 2023)',
    dates: {
      printed: { date: '2023-11-30', label: 'Tongyi Qianwen Release Date' },
      published: {
        date: '2023-11-30',
        precision: 'day',
        basis:
          'printed date; Qwen/Qwen-1_8B commit 82c8589f and QwenLM/Qwen e8e15962 of the same day hold it',
      },
    },
    expressions: ['q2-hf', 'qgh-research'],
    primary: 'q2-hf',
    rule3: 'The GitHub and Hugging Face files are identical (0 changed lines).',
  },
  {
    id: T.q25r,
    inventory: ['Q6'],
    ...FAM_R,
    ...base,
    label: 'Qwen RESEARCH LICENSE AGREEMENT (Qwen2.5-3B, 2024)',
    dates: {
      printed: {
        date: '2024-09-19',
        label: 'Qwen RESEARCH LICENSE AGREEMENT Release Date',
      },
      published: {
        date: '2024-09-19',
        precision: 'day',
        basis: 'printed date; the file was created on 2024-09-18 (45780f27)',
      },
    },
    expressions: ['q6-hf'],
    primary: 'q6-hf',
    rule3:
      'Against the 2023 research agreement: the same six changes as between the two Qwen licences (redistribution, the training clause replaced by a display duty). Its own edition.',
    notes:
      'The inventory notes the same metadata name for Qwen-Image-2.1 (2026); that file was not compared (omissions).',
  },
  {
    id: T.comm,
    inventory: ['Q8'],
    family: 'alibaba-qwen-community-licence',
    familyLabel: 'Qwen Community License',
    ...base,
    label: 'Qwen Community License 1.0 (Qwen3.8-Flash-Next, 2026)',
    dates: {
      printed: null,
      published: {
        date: '2026-08-26',
        precision: 'day',
        basis:
          'attested: the commit that uploaded Qwen/Qwen3.8-Flash-Next (34567a47, 2026-08-26) holds the file. The text prints "Copyright (c) 2026 Qwen" (Q01).',
      },
    },
    expressions: ['q8-hf'],
    primary: 'q8-hf',
    notes:
      'The repository is gated with automatic approval; the raw file was served without sign-in on 2026-11-26.',
  },
  {
    id: T.max,
    inventory: ['Q9'],
    family: 'alibaba-qwen-max-licence',
    familyLabel: 'Qwen3.8-Max License',
    ...base,
    label: 'Qwen3.8-Max License (Qwen3.8-2.4T-A95B, 2026)',
    dates: {
      printed: null,
      published: {
        date: '2026-08-12',
        precision: 'day',
        basis:
          'attested: the file was added on 2026-08-12 (1f1e3183, updated the same day in 207bd685), three days after the weights were uploaded (2026-08-09). The text prints "Copyright (c) 2026 Qwen" (Q01).',
      },
    },
    expressions: ['q9-hf', 'q9a-hf'],
    primary: 'q9-hf',
    rule3:
      'Against the Qwen Community License 1.0: a different name and an added revenue condition on the separate-licence requirement (two changed lines), so its own text. The two commits of 2026-08-12 differ only in spacing.',
  },
];
const sources = [
  hf(
    'q1-hf',
    T.tq,
    'Qwen/Qwen-7B',
    'cf1a074dd89dd5f7382fb1f6335acb4515c14fb2',
    'LICENSE',
    'Tongyi Qianwen LICENSE AGREEMENT, Qwen/Qwen-7B LICENSE at cf1a074d',
    '2023-09-24',
  ),
  gh(
    'qgh-ba2d85a1',
    T.tq,
    'ba2d85a13b28ed1ee0dde2d6c3e4d5a55dc5964c',
    'LICENSE',
    'Tongyi Qianwen LICENSE AGREEMENT, QwenLM/Qwen LICENSE at ba2d85a1 (first commit)',
    '2023-08-03',
  ),
  gh(
    'qgh-9c6bd5ca',
    T.tq,
    '9c6bd5cad7d4d5a0106d32742fe99632a02c7960',
    'LICENSE',
    'Tongyi Qianwen LICENSE AGREEMENT, QwenLM/Qwen LICENSE at 9c6bd5ca',
    '2023-08-03',
  ),
  gh(
    'qgh-fc57dea2',
    T.tq,
    'fc57dea277a5c5410d070a4beee8d3952dbe0f06',
    'LICENSE',
    'Tongyi Qianwen LICENSE AGREEMENT, QwenLM/Qwen LICENSE at fc57dea2',
    '2023-09-25',
  ),
  gh(
    'qgh-tq',
    T.tq,
    'e8e15962d897714944773cca57fa2e460a3655e8',
    'Tongyi Qianwen LICENSE AGREEMENT',
    'Tongyi Qianwen LICENSE AGREEMENT, QwenLM/Qwen file of that name at e8e15962',
    '2023-11-30',
  ),
  hf(
    'q3-hf',
    T.tq,
    'Qwen/Qwen1.5-72B',
    'abd290a6bbbaba521b6054bc50f43b3208741efc',
    'LICENSE',
    'Tongyi Qianwen LICENSE AGREEMENT, Qwen/Qwen1.5-72B LICENSE at abd290a6',
    '2024-01-31',
  ),
  hf(
    'q4-hf',
    T.tq,
    'Qwen/Qwen2-72B',
    'f7f622835d21c535b34b16bc96fbb4a6921728e6',
    'LICENSE',
    'Tongyi Qianwen LICENSE AGREEMENT, Qwen/Qwen2-72B LICENSE at f7f62283',
    '2024-05-31',
  ),
  hf(
    'q5-hf',
    T.q25,
    'Qwen/Qwen2.5-72B-Instruct',
    '0df185c2cf66ca6fd745a154e25b8e15975358dd',
    'LICENSE',
    'Qwen LICENSE AGREEMENT, Qwen/Qwen2.5-72B-Instruct LICENSE at 0df185c2',
    '2024-09-18',
  ),
  hf(
    'q5a-hf',
    T.q25,
    'Qwen/Qwen2.5-72B-Instruct',
    '347606f5a6be8834d71d1321440b180e14fb19b0',
    'LICENSE',
    'Qwen LICENSE AGREEMENT, Qwen/Qwen2.5-72B-Instruct LICENSE at 347606f5 (file created)',
    '2024-09-18',
  ),
  hf(
    'q2-hf',
    T.tqr,
    'Qwen/Qwen-1_8B',
    '82c8589f34c8de7007e9fb502391dee168522492',
    'LICENSE',
    'Tongyi Qianwen RESEARCH LICENSE AGREEMENT, Qwen/Qwen-1_8B LICENSE at 82c8589f',
    '2023-11-30',
  ),
  gh(
    'qgh-research',
    T.tqr,
    'e8e15962d897714944773cca57fa2e460a3655e8',
    'Tongyi Qianwen RESEARCH LICENSE AGREEMENT',
    'Tongyi Qianwen RESEARCH LICENSE AGREEMENT, QwenLM/Qwen file of that name at e8e15962',
    '2023-11-30',
  ),
  hf(
    'q6-hf',
    T.q25r,
    'Qwen/Qwen2.5-3B-Instruct',
    '45780f2787e9d59650ea83d99e1bc7f04a23a70f',
    'LICENSE',
    'Qwen RESEARCH LICENSE AGREEMENT, Qwen/Qwen2.5-3B-Instruct LICENSE at 45780f27',
    '2024-09-18',
  ),
  hf(
    'q8-hf',
    T.comm,
    'Qwen/Qwen3.8-Flash-Next',
    '34567a4712bc9766c4449e2e98e4468bfa24d915',
    'LICENSE',
    'Qwen Community License 1.0, Qwen/Qwen3.8-Flash-Next LICENSE at 34567a47',
    '2026-08-26',
  ),
  hf(
    'q9-hf',
    T.max,
    'Qwen/Qwen3.8-2.4T-A95B',
    '207bd685a7e3696cfaff12ded7c6a7ea0f88c996',
    'LICENSE',
    'Qwen3.8-Max License, Qwen/Qwen3.8-2.4T-A95B LICENSE at 207bd685',
    '2026-08-12',
  ),
  hf(
    'q9a-hf',
    T.max,
    'Qwen/Qwen3.8-2.4T-A95B',
    '1f1e3183c519099f24a29b1e90f6d04d887b3a67',
    'LICENSE',
    'Qwen3.8-Max License, Qwen/Qwen3.8-2.4T-A95B LICENSE at 1f1e3183 (file added)',
    '2026-08-12',
  ),
];

const cells = [];
// The four agreements of 2023–2024 share one structure (Sections 1–9; the
// research agreements renumber from Section 4 and add "Other Terms").
function agreement(id, s, { research, y2024, date }) {
  const read = `Whole agreement (Sections 1–9${research ? ', Section 9 being "Other Terms and Conditions"' : ''}).`;
  const brand = y2024 ? 'Qwen' : 'Tongyi Qianwen';
  const secRules = research ? 'Section 4' : 'Section 5';
  const secTerm = research ? 'Section 7' : 'Section 8';
  const secLaw = research ? 'Section 8' : 'Section 9';
  const secIP = research ? 'Section 5' : 'Section 6';
  cells.push(
    st(id, 'Q01', [q(s, 'Line under the title', date)], 'A release date.'),
    st(id, 'Q02', [
      q(
        s,
        'Section 2',
        'non-exclusive, worldwide, non-transferable and royalty-free limited license',
      ),
      p(
        s,
        'Section 2',
        `The licence is granted under Alibaba Cloud’s intellectual property or other rights in the Materials, to use, reproduce, distribute, copy, create derivative works of and modify them${research ? ', for non-commercial purposes only' : ''}.`,
      ),
    ]),
    research
      ? st(
          id,
          'Q03',
          [
            p(
              s,
              'Section 1.i; Section 2.a–b; Section 9',
              'The grant is for non-commercial purposes only, defined as research or evaluation purposes; a licensee using the Materials commercially must request a licence from Alibaba Cloud, as must one using them in ways the agreement does not expressly allow.',
            ),
          ],
          'Forbids commercial use without a separate licence.',
        )
      : st(
          id,
          'Q03',
          [
            p(
              s,
              'Section 2; Section 4',
              'The grant is not limited to non-commercial use; a licensee using the Materials commercially whose product or service has more than 100 million monthly active users must request a licence and may not exercise its rights without express authorisation.',
            ),
          ],
          'Permitted, with the threshold of Q04.',
        ),
    research
      ? nf(id, 'Q04', read, [
          sa(
            'Section 2',
            'Any commercial use needs a licence; no threshold is set.',
          ),
        ])
      : st(
          id,
          'Q04',
          [
            q(
              s,
              'Section 4',
              'your product or service has more than 100 million monthly active users',
            ),
          ],
          'Applies to commercial use; the text names no measuring date or period. Above it the licensee must request a licence and may not exercise its rights without Alibaba Cloud’s express authorisation.',
        ),
    st(
      id,
      'Q05',
      [
        p(
          s,
          'Section 3.b–c' + (y2024 ? `; ${secRules}.b` : ''),
          `Modified files must carry prominent notices of the change, and copies must keep a "Notice" text file with a fixed sentence naming the ${brand} ${research ? 'RESEARCH ' : ''}LICENSE AGREEMENT and Alibaba Cloud as copyright holder.` +
            (y2024
              ? ' A distributed model created, trained, fine-tuned or improved with the Materials or their outputs must display "Built with Qwen" or "Improved using Qwen" in its product documentation.'
              : ''),
        ),
      ],
      y2024
        ? 'A fixed notice and a displayed phrase; no naming rule for derived models.'
        : 'A fixed notice; no display or naming rule.',
    ),
    st(id, 'Q06', [
      p(
        s,
        'Section 3.a',
        'A distributor must give any other recipients of the Materials or derivative works a copy of the agreement.',
      ),
    ]),
    st(id, 'Q07', [
      p(
        s,
        `Section 3.d; ${secIP}.a`,
        'Derivatives may be distributed with or without modifications, and the licensee may put its own copyright statement and different licence terms on its modifications or derivative works, provided its use otherwise complies with the agreement; as between the parties, the licensee owns the derivatives it makes.',
      ),
    ]),
    y2024
      ? st(
          id,
          'Q08',
          [
            p(
              s,
              `${secRules}.b`,
              'A licensee who uses the Materials or their outputs or results to create, train, fine-tune or improve an AI model that is distributed or made available must display "Built with Qwen" or "Improved using Qwen" in the related product documentation.',
            ),
          ],
          'Permits training or improving other AI models with the Materials and outputs, on a display condition; the 2023 ban on improving other large language models is not in this text.',
        )
      : st(
          id,
          'Q08',
          [
            q(
              s,
              `${secRules}.b`,
              'You can not use the Materials or any output therefrom to improve any other large language model (excluding Tongyi Qianwen or derivative works thereof).',
            ),
          ],
          'Forbids using the Materials or outputs to improve another large language model, except Tongyi Qianwen and its derivatives.',
        ),
    nf(id, 'Q09', read, [
      sa(
        `${secIP}.c; Section ${research ? '6' : '7'}.b–c`,
        'Outputs are named in the litigation clause and the disclaimers; no statement of who holds rights in them.',
      ),
    ]),
    nf(id, 'Q10', read),
    nf(id, 'Q11', read),
    nf(id, 'Q12', read),
    nf(id, 'Q13', read),
    nf(id, 'Q14', read, [
      sa(
        `${secLaw}.a`,
        'The UN Convention on Contracts for the International Sale of Goods is excluded; not terms for government users.',
      ),
    ]),
    pt(
      id,
      'Q15',
      [
        p(
          s,
          `${secRules}.a`,
          'The Materials may be subject to export controls or restrictions in China, the United States or other countries or regions; the licensee must comply with applicable laws in using them.',
        ),
      ],
      'Names China and the United States as places whose export controls may apply, with a duty to comply with law; it withholds no rights in a place and names no list.',
    ),
    st(id, 'Q16', [
      p(
        s,
        `${secTerm}.b; ${secIP}.c`,
        'Alibaba Cloud may terminate the agreement if the licensee breaches any term; the licensee must then delete and stop using the Materials, and named sections survive. Licences end when the licensee sues over the Materials or their outputs for intellectual-property infringement.',
      ),
    ]),
    nf(
      id,
      'Q17',
      read,
      [
        sa(
          'Section 3.b; Section ' + (research ? '6' : '7') + '.a',
          'A distributor must mark files it "changed", and Alibaba Cloud need not "update" the Materials; neither concerns changes to the agreement.',
        ),
      ].concat(
        research
          ? [
              sa(
                'Other Terms and Conditions',
                'Alibaba Cloud is not bound by additional or different terms communicated by the licensee unless expressly agreed; this concerns the licensee’s terms, not changes to the agreement.',
              ),
            ]
          : [],
      ),
    ),
    st(id, 'Q18', [
      p(
        s,
        `${secLaw}.a–b`,
        'Governed by the laws of China (the UN Convention on Contracts for the International Sale of Goods excluded); the People’s Courts in Hangzhou City have exclusive jurisdiction.',
      ),
    ]),
    nf(id, 'Q19', read, [
      sa(
        `Section 1 (definition of the model); Section ${research ? '6' : '7'}.a`,
        '"Training-enabling code" is among the Materials, and Alibaba Cloud need not "provide training for" them; nothing on training data.',
      ),
    ]),
  );
  fill(cells, id, read);
}
agreement(T.tq, 'q1-hf', {
  research: false,
  y2024: false,
  date: 'Tongyi Qianwen Release Date: August 3, 2023',
});
agreement(T.q25, 'q5-hf', {
  research: false,
  y2024: true,
  date: 'Qwen LICENSE AGREEMENT Release Date: September 19, 2024',
});
agreement(T.tqr, 'q2-hf', {
  research: true,
  y2024: false,
  date: 'Tongyi Qianwen Release Date: November 30, 2023',
});
agreement(T.q25r, 'q6-hf', {
  research: true,
  y2024: true,
  date: 'Qwen RESEARCH LICENSE AGREEMENT Release Date: September 19, 2024',
});

// Qwen Community License 1.0 and Qwen3.8-Max License (MIT-style).
for (const which of ['comm', 'max']) {
  const id = T[which],
    s = which === 'comm' ? 'q8-hf' : 'q9-hf';
  const max = which === 'max';
  const read =
    'Whole licence (title, copyright line, permission paragraph, conditions 1 and 2 with the definitions of "Model as a Service" and "AI Work Assistant", disclaimer, contact line).';
  const mau = q(
    s,
    'Condition 1',
    'more than 100,000,000 monthly active users or US$ 20,000,000 (or equivalent in other currencies) monthly revenue',
  );
  cells.push(
    nf(id, 'Q01', read, [
      sa(
        'Copyright line',
        '"Copyright (c) 2026 Qwen" is a copyright year, not labelled as the date of the licence (open question 3).',
      ),
    ]),
    st(
      id,
      'Q02',
      [
        p(
          s,
          'Permission paragraph',
          'Permission is granted free of charge to deal in the Software (weights, parameters, configuration files, inference code and documentation) without restriction, including to use, copy, modify, merge, publish, distribute, sublicense, sell, deploy, host, fine-tune and create derivative works, and to permit others to do so, subject to the conditions.',
        ),
      ],
      'MIT-style permission wording.',
    ),
    st(
      id,
      'Q03',
      [
        p(
          s,
          'Condition 2',
          max
            ? 'A licensee that, with its affiliates, conducts a Model-as-a-Service or AI Work Assistant business and exceeds the revenue threshold of Q04 must obtain a separate licence before using the Software or derivatives for any commercial purpose; internal use that makes nothing available to third parties is excepted.'
            : 'A licensee that, with its affiliates, conducts a Model-as-a-Service or AI Work Assistant business must obtain a separate licence before using the Software or derivatives for any commercial purpose; internal use that makes nothing available to third parties is excepted.',
        ),
      ],
      'Commercial use is otherwise permitted (the rights include selling).',
    ),
    max
      ? st(
          id,
          'Q04',
          [
            q(
              s,
              'Condition 2',
              'the aggregate revenue of the licensee and its affiliates exceeds US$50,000,000 (or the equivalent amount in any other currencies) during any consecutive twelve (12) months',
            ),
            mau,
          ],
          'Two thresholds. The revenue threshold applies to Model-as-a-Service and AI Work Assistant businesses, which then need a separate licence for commercial use. The users-or-revenue threshold of condition 1 requires the model name to be displayed, not a licence.',
        )
      : pt(
          id,
          'Q04',
          [mau],
          'A threshold for commercial products and services, measured monthly; passing it requires the model name to be displayed prominently on the user interface (Q05), not a further licence. The separate licence of condition 2 turns on the kind of business, not on a measure.',
        ),
    st(id, 'Q05', [
      p(
        s,
        'Condition 1',
        'The copyright notice and permission notice must be included in all copies or substantial portions; a commercial product or service above the users-or-revenue threshold must prominently display the respective model name on its user interface.',
      ),
    ]),
    st(id, 'Q06', [
      p(
        s,
        'Condition 1',
        'The permission notice, which carries the conditions, must be included in all copies or substantial portions of the Software.',
      ),
    ]),
    st(id, 'Q07', [
      p(
        s,
        'Permission paragraph; conditions 1 and 2',
        'The rights include fine-tuning and creating derivative works; both conditions apply to derivative works too.',
      ),
    ]),
    nf(id, 'Q08', read, [
      sa(
        'Permission paragraph',
        'Permits fine-tuning the Software itself; does not address training another model with it or its outputs.',
      ),
    ]),
    nf(id, 'Q09', read, [
      sa(
        'Disclaimer',
        'The Software "and any output and results therefrom" are provided as is; no statement of who holds rights in outputs.',
      ),
    ]),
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
    nf(id, 'Q15', read, [
      sa(
        'Disclaimer, last sentence',
        'Use must comply with applicable laws; names no place.',
      ),
    ]),
    nf(id, 'Q16', read, [
      sa(
        'Condition 2, "Model as a Service"',
        '"Access to" describes a kind of business; no condition on which rights end.',
      ),
    ]),
    nf(id, 'Q17', read, [
      sa(
        'Permission paragraph',
        '"Modify" concerns the Software; the licence states no right to change its own terms.',
      ),
    ]),
    nf(id, 'Q18', read),
    nf(id, 'Q19', read, [
      sa(
        'Condition 2, "Model as a Service"',
        'Names third parties’ control over "training data" for fine-tuning; nothing on the data the model was trained on.',
      ),
    ]),
  );
}

writeDraft({
  group: 'alibaba',
  drafter: 'Claude (Opus 5.5), pack session of 2026-11-26',
  texts,
  sources,
  cells,
  published: texts.map((t) => ({
    text: t.id,
    by: 'alibaba',
    date: t.dates.published.date,
    precision: 'day',
    basis: t.dates.published.basis,
  })),
  supersedes: [],
  changes: [
    {
      id: 'chg-alibaba-qwen-licence-2024-09',
      from: T.tq,
      to: T.q25,
      basis: 'document_comparison',
      derivation: 'inferred',
      questions: ['Q05', 'Q08'],
      summary:
        'The Qwen LICENSE AGREEMENT of 2024 replaces the ban on using the Materials or outputs to improve other large language models with a duty to display "Built with Qwen" or "Improved using Qwen" for a distributed model created, trained, fine-tuned or improved with them, and extends redistribution to products and services containing the Materials. The 100 million monthly-active-user threshold, the export-control notice, and Chinese law with Hangzhou courts are unchanged.',
      premises: [
        'tools.mjs cmp of q1-hf and q5-hf after masking names and dates: six changed lines.',
        'The 2023 agreement stays in force for the models released under it; the 2024 agreement is a new licence for new models, not a revision.',
      ],
      evidence: [],
    },
    {
      id: 'chg-alibaba-qwen-research-licence-2024-09',
      from: T.tqr,
      to: T.q25r,
      basis: 'document_comparison',
      derivation: 'inferred',
      questions: ['Q05', 'Q08'],
      summary:
        'The 2024 research agreement makes the same two changes as the Qwen licence of 2024: the training ban becomes a display duty, and redistribution extends to products and services. The non-commercial grant is unchanged.',
      premises: [
        'tools.mjs cmp of q2-hf and q6-hf after masking names and dates: six changed lines.',
      ],
      evidence: [],
    },
  ],
  editions: [
    {
      inventory: 'Q1, Q3, Q4',
      decision:
        'one edition: the Qwen1.5-72B and Qwen2-72B files are byte-identical to Qwen-7B’s',
      text: T.tq,
      note: 'The inventory listed Q3 and Q4 as editions to confirm.',
    },
    { inventory: 'Q2', decision: 'confirmed', text: T.tqr, note: '' },
    { inventory: 'Q5', decision: 'confirmed', text: T.q25, note: '' },
    { inventory: 'Q6', decision: 'confirmed', text: T.q25r, note: '' },
    {
      inventory: 'Q7',
      decision: 'release statements under Apache 2.0 (shared group)',
      text: '—',
      note: '',
    },
    { inventory: 'Q8', decision: 'confirmed', text: T.comm, note: '' },
    { inventory: 'Q9', decision: 'confirmed', text: T.max, note: '' },
  ],
  omissions: [
    'The Qwen-Image-2.1 licence file (2026), which the inventory says carries the research licence’s metadata name, was not compared.',
    'Qwen releases under the licences were not listed model by model; the texts are read from one representative repository each (and, for the 2023 agreement, two more copies).',
  ],
  retrievalFailures: [],
  openQuestions: [],
});
