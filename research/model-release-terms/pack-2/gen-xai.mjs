// Writes the first draft of drafts/xai.json (run once, from the repository
// root, on 2026-11-26). Later corrections go in the draft.
import { q, p, sa, st, nf, withPolicy, fill, writeDraft } from './lib.mjs';

const HF = 'https://huggingface.co/xai-org/grok-2/raw';
const POLICY = 'xai-aup-2025-01';
const fam = {
  family: 'xai-community-licence',
  familyLabel: 'xAI Grok and Community License',
  developer: 'xai',
  kind: 'licence',
  subtype: 'Licence',
  status: 'confirmed',
  readWith: [POLICY],
  pairing:
    'Section 5 requires compliance with xAI’s Acceptable Use Policy, and Section 2.a names it with its address; the edition in force at each licence date (August and November 2025) is the one effective January 2, 2025 (`xai-aup-2025-01` in Pack 1; the next edition is effective June 26, 2026).',
};
const hf = (key, text, sha, title, date) => ({
  key,
  text,
  title,
  publisher: 'xAI',
  url: `${HF}/${sha}/LICENSE`,
  commit: { repo: 'huggingface.co/xai-org/grok-2', sha, path: 'LICENSE', date },
  archive: null,
  language: 'en',
});
const T = {
  a: 'xai-grok-2-licence-2025-08-23',
  b: 'xai-grok-2-licence-2025-08-24',
  c: 'xai-community-licence-2025-11',
};
const texts = [
  {
    id: T.a,
    inventory: ['XA2'],
    ...fam,
    label:
      'Grok 2 Community License Agreement (Last Updated: August 23, 2025), first wording',
    dates: {
      printed: { date: '2025-08-23', label: 'Last Updated' },
      published: {
        date: '2025-08-23',
        precision: 'day',
        basis: 'printed date; the file was created on 2025-08-23 (15248a41)',
      },
    },
    expressions: ['xa2-15248a41', 'xa2-0533f67c'],
    primary: 'xa2-15248a41',
    rule3:
      'The two commits of 2025-08-23 differ only in spacing (0 changed lines).',
  },
  {
    id: T.b,
    inventory: ['XA2'],
    ...fam,
    label:
      'Grok 2 Community License Agreement (Last Updated: August 23, 2025), wording of August 24, 2025',
    dates: {
      printed: { date: '2025-08-23', label: 'Last Updated' },
      published: {
        date: '2025-08-24',
        precision: 'day',
        basis:
          'attested: commit d60cbe26 of 2025-08-24 changes the commercial-use condition under the unchanged printed date "August 23, 2025"',
      },
    },
    expressions: ['xa2-d60cbe26'],
    primary: 'xa2-d60cbe26',
    silentEdits:
      'One day after release, under the same printed date, the condition on commercial use changes from annual revenue under one million U.S. dollars to abiding by the guardrails of xAI’s Acceptable Use Policy. This bears on Q03 and Q04, so the later wording is its own edition (rule 4). The termination clause still refers to "the permitted commercial threshold".',
  },
  {
    id: T.c,
    inventory: ['XA2'],
    ...fam,
    label:
      'xAI Community License Agreement (Last Updated: November 4, 2025), as issued for Grok 2',
    dates: {
      printed: { date: '2025-11-04', label: 'Last Updated' },
      published: {
        date: '2025-11-04',
        precision: 'day',
        basis:
          'printed date; committed to the Grok 2 repository on 2025-11-05 (daf4395a)',
      },
    },
    expressions: ['xa2-daf4395a'],
    primary: 'xa2-daf4395a',
    notes:
      'Renamed from "Grok 2 Community License Agreement" to "xAI Community License Agreement"; it now covers materials "that xAI designates" and says that the Grok 2 materials are so designated.',
  },
];
const sources = [
  hf(
    'xa2-15248a41',
    T.a,
    '15248a41a1d989c8b43ff6fddef6c2abcef261e7',
    'Grok 2 Community License Agreement, xai-org/grok-2 LICENSE at 15248a41 (file created)',
    '2025-08-23',
  ),
  hf(
    'xa2-0533f67c',
    T.a,
    '0533f67c37c21df05df948777975f8551fa62d48',
    'Grok 2 Community License Agreement, xai-org/grok-2 LICENSE at 0533f67c',
    '2025-08-23',
  ),
  hf(
    'xa2-d60cbe26',
    T.b,
    'd60cbe267db8bb43be676bc80e200c64268ea8ec',
    'Grok 2 Community License Agreement, xai-org/grok-2 LICENSE at d60cbe26',
    '2025-08-24',
  ),
  hf(
    'xa2-daf4395a',
    T.c,
    'daf4395a80ad177386cfe39641b64fc12b1d70ed',
    'xAI Community License Agreement, xai-org/grok-2 LICENSE at daf4395a',
    '2025-11-05',
  ),
];

const cells = [];
for (const [i, t] of texts.entries()) {
  const id = t.id,
    s = t.primary,
    first = i === 0,
    nov = i === 2;
  const read = 'Whole agreement (Sections 1–9).';
  cells.push(
    st(
      id,
      'Q01',
      [
        q(
          s,
          'Under the title',
          nov
            ? 'Last Updated: November 4, 2025'
            : 'Last Updated: August 23, 2025',
        ),
      ],
      'A last-updated date.' +
        (i === 1
          ? ' The wording of August 24, 2025 keeps the date of August 23.'
          : ''),
    ),
    st(
      id,
      'Q02',
      [
        q(
          s,
          'Section 2.a',
          'non-exclusive, worldwide, revocable license to use, reproduce, distribute, and modify the Materials',
        ),
      ],
      'For non-commercial and research purposes, and for commercial use on the condition of Q03.',
    ),
    st(
      id,
      'Q03',
      first
        ? [
            q(
              s,
              'Section 2.a, second item',
              'For commercial use solely if you and your affiliates generate less than one million U.S. dollars ($1,000,000) in annual revenue.',
            ),
          ]
        : [
            p(
              s,
              'Section 2.a, second item',
              'Commercial use is permitted solely if the licensee and its affiliates abide by all the guardrails of xAI’s Acceptable Use Policy, listed as complying with the law, not harming people or property, and respecting guardrails and not misleading.',
            ),
          ],
      first
        ? 'Commercial use above the threshold needs a separate licence from xAI (Q04).'
        : 'The condition is compliance with the incorporated policy, not a measure.',
    ),
    first
      ? st(
          id,
          'Q04',
          [
            q(
              s,
              'Section 2.a, second item',
              'less than one million U.S. dollars ($1,000,000) in annual revenue',
            ),
          ],
          'Measured as the annual revenue of the licensee and its affiliates; above it commercial use requires a separate licence from xAI, and the licence terminates if the licensee exceeds the threshold (Section 7).',
        )
      : nf(id, 'Q04', read, [
          sa(
            'Section 7',
            i === 1
              ? 'Termination still refers to exceeding "the permitted commercial threshold", but Section 2.a no longer states a threshold.'
              : 'Termination if the licensee exceeds "the permitted uses"; no threshold is stated.',
          ),
        ]),
    st(
      id,
      'Q05',
      [
        q(
          s,
          'Section 3, second item',
          'Prominently display “Powered by xAI” in related materials or interfaces.',
        ),
        p(
          s,
          'Section 3, first item',
          'A distributor must include the agreement and a fixed notice that the product includes materials licensed under the xAI Community License, with xAI’s copyright.',
        ),
      ],
      'A displayed phrase and a fixed notice; no naming rule for derivatives.',
    ),
    st(id, 'Q06', [
      p(
        s,
        'Section 3, first item',
        'Whoever distributes the Materials, derivatives, or products or services incorporating them must include the agreement.',
      ),
    ]),
    st(id, 'Q07', [
      p(
        s,
        'Section 2.a; Section 2.b, first item',
        `The licence covers modifying the Materials; modifications and fine-tuning of ${nov ? 'xAI Materials' : 'Grok 2'} are permitted under the agreement, and derivatives are named in the distribution and termination terms.`,
      ),
    ]),
    st(
      id,
      'Q08',
      [
        q(
          s,
          'Section 2.b, first item',
          'You may not use the Materials, derivatives, or outputs (including generated data) to train, create, or improve any foundational, large language, or general-purpose AI models',
        ),
      ],
      `Forbids, except for modifications or fine-tuning of ${nov ? 'xAI Materials' : 'Grok 2'} permitted by the agreement.`,
    ),
    st(
      id,
      'Q09',
      [
        p(
          s,
          'Section 4',
          'xAI retains all rights in the Materials; the agreement imposes no restriction or obligation on any use, modification or sharing of outputs generated with them.',
        ),
      ],
      'Leaves outputs unrestricted by the agreement; it claims no rights in them in so many words. Section 2.b still forbids using outputs to train other general-purpose models (Q08).',
    ),
    st(
      id,
      'Q10',
      [
        p(
          s,
          'Section 5',
          'The licensee must comply with xAI’s Acceptable Use Policy and all applicable laws, and implement safety measures suitable for its use case.',
        ),
        ...(first
          ? []
          : [
              p(
                s,
                'Section 2.a, second item',
                'The policy is named with its address as the condition of commercial use.',
              ),
            ]),
      ],
      `Makes use subject to the policy (here \`${POLICY}\`) without saying "incorporated by reference"; the licence says nothing on changes to the policy, which itself says xAI’s policies "will evolve over time" (its Q17 cell is stated).`,
    ),
    withPolicy(id, 'Q11', POLICY, { read }),
    withPolicy(id, 'Q12', POLICY, { read }),
    withPolicy(id, 'Q13', POLICY, { read }),
    withPolicy(id, 'Q14', POLICY, {
      read,
      setAside: [
        sa(
          'Section 6',
          '"An action of contract" names a legal theory; not terms for government users.',
        ),
      ],
    }),
    withPolicy(id, 'Q15', POLICY, {
      read,
      setAside: [
        sa(
          'Section 9',
          'A duty to comply with export-control, trade-compliance and sanctions laws; names no place or list.',
        ),
      ],
    }),
    st(id, 'Q16', [
      p(
        s,
        'Section 7',
        `The licence terminates immediately on breach or if the licensee ${nov ? 'at any point exceeds the permitted uses' : 'exceeds the permitted commercial threshold'}; all use must then cease and copies of the Materials and derivatives be deleted. It also terminates if the licensee sues alleging that the Materials infringe ${nov ? 'a patent or copyright or violate intellectual property' : 'a patent'}, unless in response to a suit filed first against it.`,
      ),
    ]),
    nf(id, 'Q17', read, [
      sa(
        'Section 9',
        'xAI may assign the agreement; not a right to change it.',
      ),
    ]),
    st(id, 'Q18', [
      p(
        s,
        'Section 8',
        'Governed by the laws of Texas; disputes go exclusively to the courts in Tarrant County, Texas.',
      ),
    ]),
    nf(id, 'Q19', read, [
      sa(
        'Section 1',
        'The Materials include "associated data"; nothing is said about the data the model was trained on.',
      ),
    ]),
  );
  fill(cells, id, read);
}

writeDraft({
  group: 'xai',
  drafter: 'Claude (Opus 5.5), pack session of 2026-11-26',
  texts,
  sources,
  cells,
  published: texts.map((t) => ({
    text: t.id,
    by: 'xai',
    date: t.dates.published.date,
    precision: 'day',
    basis: t.dates.published.basis,
  })),
  supersedes: [
    {
      newer: T.b,
      older: T.a,
      basis:
        'The Grok 2 repository’s licence file was replaced in place (commit d60cbe26).',
    },
    {
      newer: T.c,
      older: T.b,
      basis:
        'The Grok 2 repository’s licence file was replaced in place (commit daf4395a).',
    },
  ],
  changes: [
    {
      id: 'chg-xai-grok-2-licence-2025-08-24',
      from: T.a,
      to: T.b,
      basis: 'document_comparison',
      derivation: 'inferred',
      questions: ['Q03', 'Q04'],
      summary:
        'The condition on commercial use changes from annual revenue under one million U.S. dollars, above which a separate licence was required, to abiding by the guardrails of xAI’s Acceptable Use Policy; the printed date stays August 23, 2025.',
      premises: [
        'tools.mjs cmp of xa2-0533f67c and xa2-d60cbe26: three changed lines, all in Section 2.a.',
        'No statement by xAI of the change was located.',
      ],
      evidence: [],
    },
    {
      id: 'chg-xai-community-licence-2025-11',
      from: T.b,
      to: T.c,
      basis: 'document_comparison',
      derivation: 'inferred',
      questions: ['Q16'],
      summary:
        'The agreement is renamed the xAI Community License Agreement and applies to materials xAI designates (Grok 2 among them); termination on exceeding "the permitted commercial threshold" becomes termination on exceeding "the permitted uses", and the litigation clause extends from patents to copyright and other intellectual property.',
      premises: [
        'tools.mjs cmp of xa2-d60cbe26 and xa2-daf4395a: ten changed lines.',
      ],
      evidence: [],
    },
  ],
  editions: [
    {
      inventory: 'XA1',
      decision: 'release statement under Apache 2.0 (shared group)',
      text: '—',
      note: '',
    },
    {
      inventory: 'XA2',
      decision:
        'three editions: the first wording of August 23, 2025, the wording of August 24 under the same printed date (rule 4), and the xAI Community License Agreement of November 4, 2025',
      text: `${T.a}, ${T.b}, ${T.c}`,
      note: 'Four commits; the first two are one wording.',
    },
  ],
  omissions: [
    'Whether other xAI releases are designated under the xAI Community License was not looked for; only xai-org/grok-1 and xai-org/grok-2 are on Hugging Face.',
  ],
  retrievalFailures: [],
  openQuestions: [],
});
