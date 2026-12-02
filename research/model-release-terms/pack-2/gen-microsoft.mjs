// Writes the first draft of drafts/microsoft.json (run once, from the
// repository root, on 2026-11-26). Later corrections go in the draft.
import { q, p, sa, st, pt, nf, fill, writeDraft } from './lib.mjs';

const id = 'microsoft-phi-2-research-licence-2023-12';
const texts = [
  {
    id,
    inventory: ['MS1'],
    family: 'microsoft-research-licence',
    familyLabel: 'Microsoft Research License Terms (Phi)',
    developer: 'microsoft',
    kind: 'licence',
    subtype: 'Licence',
    label: 'MICROSOFT RESEARCH LICENSE TERMS, as issued with Phi-2',
    dates: {
      printed: null,
      published: {
        date: '2023-12-13',
        precision: 'day',
        basis:
          'attested: commit b800bab5 of microsoft/phi-2 (2023-12-13, "Uploading license and readme files"); the text prints no date.',
      },
    },
    expressions: ['ms1-hf'],
    primary: 'ms1-hf',
    readWith: [],
    status: 'confirmed',
    notes:
      'In force for Phi-2 from 2023-12-13 until commit 7e10f3ea of 2024-01-05 replaced the file with the MIT License (the inventory had 2024-02-06, the date of a later edit to the MIT file’s first line). Phi-1 and Phi-1.5 received MIT files on 2024-01-09 and 2024-01-10, with no earlier licence file in their repositories.',
  },
];
const sources = [
  {
    key: 'ms1-hf',
    text: id,
    title:
      'MICROSOFT RESEARCH LICENSE TERMS, microsoft/phi-2 LICENSE at b800bab5',
    publisher: 'Microsoft',
    url: 'https://huggingface.co/microsoft/phi-2/raw/b800bab52164b4bc153f686a4b674e041e617a9b/LICENSE',
    commit: {
      repo: 'huggingface.co/microsoft/phi-2',
      sha: 'b800bab52164b4bc153f686a4b674e041e617a9b',
      path: 'LICENSE',
      date: '2023-12-13',
    },
    archive: null,
    language: 'en',
  },
];
const s = 'ms1-hf';
const read = 'Whole licence (preamble, Sections 1–14).';
const cells = [
  nf(id, 'Q01', read),
  st(
    id,
    'Q02',
    [
      p(
        s,
        'Section 1',
        'The licensee may use the Materials (source code, object code, models, data) solely for non-commercial, non-revenue-generating research: it may use and modify source code and data and use object code and models, but may distribute none of them.',
      ),
      p(
        s,
        'Section 2',
        'The Materials are licensed, not sold; Microsoft reserves all other rights.',
      ),
    ],
    'The text states no exclusivity, territory or royalty.',
  ),
  st(
    id,
    'Q03',
    [
      q(
        s,
        'Section 1',
        'solely for non-commercial, non-revenue generating, research purposes',
      ),
    ],
    'Forbids commercial use; no separate commercial route is named.',
  ),
  nf(id, 'Q04', read, [
    sa(
      'Section 1',
      '"Non-revenue generating" describes the permitted purpose; no threshold.',
    ),
  ]),
  pt(
    id,
    'Q05',
    [
      p(
        s,
        'Section 2.c',
        'The licensee may not remove, minimise, block or modify any notices of Microsoft or its suppliers in the Materials.',
      ),
    ],
    'A duty not to remove existing notices; no fixed phrase, display or naming rule, and no distribution in which to keep them.',
  ),
  nf(id, 'Q06', read, [
    sa(
      'Section 1; Section 2.e',
      'The licensee may not share, publish, distribute or lend the Materials, host them for others or transfer the agreement, so there are no recipients to pass terms to.',
    ),
  ]),
  st(
    id,
    'Q07',
    [
      p(
        s,
        'Sections 1 and 4',
        'Source code and data may be modified, models only used; modifications may be distributed only back to Microsoft, which then receives a perpetual, irrevocable, royalty-free licence to them and to derivatives for any purpose.',
      ),
    ],
    'The model may not be modified or distributed under this text.',
  ),
  nf(id, 'Q08', read, [
    sa(
      'Section 1',
      'Permits use of the models for research; says nothing about training other models.',
    ),
  ]),
  nf(id, 'Q09', read, [
    sa(
      'Section 5',
      'The licensee may publish its results if no substantial portion of the Materials is included; this does not say who holds rights in outputs.',
    ),
  ]),
  nf(id, 'Q10', read),
  nf(id, 'Q11', read),
  nf(id, 'Q12', read),
  nf(id, 'Q13', read, [
    sa(
      'Section 3',
      'Personal Data in accompanying data, defined as data that can identify an individual, may be used only as consented and must be destroyed after the research; not identification of people as a use.',
    ),
  ]),
  nf(id, 'Q14', read, [
    sa(
      'Sections 9 and 14',
      '"Private attorney-general actions" are excluded from arbitration and "contract" names a claim; neither concerns government users.',
    ),
  ]),
  nf(id, 'Q15', read, [
    sa(
      'Section 7',
      'The licensee must comply with domestic and international export laws, "which include restrictions on destinations, end users, and end use"; names no place or list.',
    ),
    sa(
      'Sections 11 and 12',
      'Choice of law by where the Materials were acquired, and consumer rights in Australia, Canada, Germany and Austria; not exclusions.',
    ),
  ]),
  nf(id, 'Q16', read, [
    sa(
      'Section 2',
      'Limits the rights; no condition on which the licence ends.',
    ),
  ]),
  nf(id, 'Q17', read, [
    sa(
      'Section 10',
      'The entire agreement includes "any other terms Microsoft may provide for supplements, updates"; not a right to change these terms or a statement of how a change binds.',
    ),
  ]),
  st(id, 'Q18', [
    p(
      s,
      'Sections 9 and 11',
      'For the United States and Canada, the law of the licensee’s state or province governs, otherwise the law of the country of acquisition; the Federal Arbitration Act governs arbitration. Court disputes go to the federal court or the Superior Court of King County, Washington; licensees in the United States agree to binding individual arbitration before the American Arbitration Association.',
    ),
  ]),
  nf(id, 'Q19', read, [
    sa(
      'Sections 1.d and 3',
      'Terms for data accompanying the Materials, including personal data and the consent under which it was gathered; not a statement about the model’s training data.',
    ),
  ]),
];
fill(cells, id, read);

writeDraft({
  group: 'microsoft',
  drafter: 'Claude (Opus 5.5), pack session of 2026-11-26',
  texts,
  sources,
  cells,
  published: [
    {
      text: id,
      by: 'microsoft',
      date: '2023-12-13',
      precision: 'day',
      basis: texts[0].dates.published.basis,
    },
  ],
  supersedes: [],
  changes: [],
  editions: [
    {
      inventory: 'MS1',
      decision:
        'confirmed; the research licence is one text (2023-12-13); the MIT file of 2024-01-05 is a release statement under the shared MIT text',
      text: id,
      note: 'The inventory dated the switch to MIT 2024-02-06; the repository shows 2024-01-05.',
    },
  ],
  omissions: [
    'Whether the same Microsoft Research License text accompanied Phi-1 and Phi-1.5 before their MIT files of January 2024 was not established; their repositories hold no earlier licence file.',
  ],
  retrievalFailures: [],
  openQuestions: [],
});
