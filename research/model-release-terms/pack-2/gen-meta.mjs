// Writes the first draft of drafts/meta.json (run once, from the repository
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

const GH = 'https://raw.githubusercontent.com';
const FORM =
  'https://docs.google.com/forms/d/e/1FAIpQLSfqNECQnMkycAp2jP4Z9TFX0cGR4uf7b_fBxjY_OjhJILlKGA/viewform';
const fam = {
  family: 'meta-llama-licence',
  familyLabel: 'Meta Llama licence',
  developer: 'meta',
  kind: 'licence',
  subtype: 'Licence',
};
const SL_FORM = ['LLaMA LICENSE AGREEMENT', 'I accept the above license'];
const ghSrc = (key, text, repo, sha, path, title, attested, slice) => ({
  key,
  text,
  title,
  publisher: 'Meta Platforms, Inc.',
  url: `${GH}/${repo}/${sha}/${path}`,
  commit: { repo, sha, path, date: attested },
  archive: null,
  language: 'en',
  ...(slice ? { slice } : {}),
});
const formSrc = (key, text, ts, title) => ({
  key,
  text,
  title,
  publisher: 'Meta Platforms, Inc.',
  url: capUrl(ts, FORM),
  officialUrl: FORM,
  archive: cap(ts, FORM),
  language: 'en',
  slice: SL_FORM,
  notes:
    'The licence is printed inside the access-request form for the LLaMA weights, which the README of meta-llama/llama at 1076b9c5 (2023-02-24) links as the way to obtain the checkpoints; the repository LICENSE file at that commit is GPL-3.0 for the code.',
});

const texts = [
  {
    id: 'meta-llama-licence-2023-02',
    inventory: ['M1'],
    ...fam,
    label: 'LLaMA License Agreement, February 2023 wording',
    dates: {
      printed: null,
      published: {
        date: '2023-02-24',
        precision: 'day',
        basis:
          'attested: earliest capture of the access-request form holding the text (2023-02-24); the licence prints no date. LLaMA was announced the same day.',
      },
    },
    expressions: [
      'cap-m1-20230224192640',
      'cap-m1-20230301222036',
      'cap-m1-20230305072702',
    ],
    primary: 'cap-m1-20230224192640',
    readWith: [],
    status: 'confirmed',
    rule3:
      'The captures of 2023-02-24, 2023-03-01 and 2023-03-05 hold the same licence text (no export-control section).',
    silentEdits:
      'Between the captures of 2023-03-05 and 2023-03-13 the licence in the form gained an export-control and sanctions item (restriction e) and dropped from restriction a(vi) the example of access from an embargoed country, under no new date. The addition bears on Q11 and Q15, so the later wording is its own edition (rule 4).',
    notes:
      'Not in Meta’s repositories: the inventory listed it as "to locate". The licence calls the licensed material "Software" and "Software Products"; it does not name the model, and the form names LLaMA.',
  },
  {
    id: 'meta-llama-licence-2023-03',
    inventory: ['M1'],
    ...fam,
    label:
      'LLaMA License Agreement, March 2023 wording (with export-control terms)',
    dates: {
      printed: null,
      published: {
        date: '2023-03-13',
        precision: 'day',
        basis:
          'attested: earliest capture holding this wording (2023-03-13); the capture of 2023-03-05 holds the earlier wording. The licence prints no date.',
      },
    },
    expressions: [
      'cap-m1-20230313144345',
      'cap-m1-20230314183058',
      'cap-m1-20230715013632',
      'cap-m1-20240324062204',
    ],
    primary: 'cap-m1-20230313144345',
    readWith: [],
    status: 'confirmed',
    silentEdits:
      'Captures of 2023-03-14, 2023-07-15 and 2024-03-24 hold the same licence text (tools.mjs cmp: 0 changed lines).',
  },
  {
    id: 'meta-llama-2-licence-2023-07',
    inventory: ['M2'],
    ...fam,
    label: 'Llama 2 Community License Agreement',
    dates: {
      printed: { date: '2023-07-18', label: 'Llama 2 Version Release Date' },
      published: {
        date: '2023-07-18',
        precision: 'day',
        basis: 'printed date; first commit 6d4c0c29 the same day',
      },
    },
    expressions: ['m2-gh', 'm2b-gh'],
    primary: 'm2-gh',
    readWith: ['meta-llama-aup-2023-07'],
    pairing:
      'Section 1.b.iv incorporates the Acceptable Use Policy at ai.meta.com/llama/use-policy; the policy file of the same commit (Pack 1 source m3-gh) is the July 2023 wording, `meta-llama-aup-2023-07`.',
    status: 'confirmed',
    silentEdits:
      'Commit 7c0a08ec of 2023-07-21 changes one phrase in Section 5.c ("constitutes infringement" to "constitutes an infringement") under the same printed date; it bears on no question. One edition with an attested later wording (rule 4).',
  },
  {
    id: 'meta-llama-3-licence-2024-04',
    inventory: ['M4'],
    ...fam,
    label: 'Meta Llama 3 Community License Agreement',
    dates: {
      printed: {
        date: '2024-04-18',
        label: 'Meta Llama 3 Version Release Date',
      },
      published: {
        date: '2024-04-18',
        precision: 'day',
        basis:
          'printed date; the file was committed on 2024-04-15 (a5c3a2dd, dab0ae89), before the printed release date',
      },
    },
    expressions: ['m4-gh', 'm4a-gh'],
    primary: 'm4-gh',
    readWith: ['meta-llama-aup-2023-07'],
    pairing:
      'Section 1.b.iv incorporates the policy at llama.meta.com/llama3/use-policy; the same file prints the Meta Llama 3 Acceptable Use Policy after the licence, and the repository’s USE_POLICY.md (Pack 1 source m5-gh) is a copy of the July 2023 wording, `meta-llama-aup-2023-07`.',
    status: 'confirmed',
    rule3:
      'The two commits of 2024-04-15 (a5c3a2dd, dab0ae89) differ only in link targets (0 changed lines after normalisation). The licence differs from Llama 2’s in the redistribution, naming, training and trademark terms (tools.mjs cmp: 13 changed lines), so it is its own edition.',
    notes:
      'The file prints the policy after the licence; the licence text is cut before the heading "Meta Llama 3 Acceptable Use Policy", and the policy is read from its own file in Pack 1.',
  },
  {
    id: 'meta-llama-3-1-licence-2024-07',
    inventory: ['M6'],
    ...fam,
    label: 'Llama 3.1 Community License Agreement',
    dates: {
      printed: { date: '2024-07-23', label: 'Llama 3.1 Version Release Date' },
      published: {
        date: '2024-07-23',
        precision: 'day',
        basis: 'printed date; commit 1f0feb79 the same day',
      },
    },
    expressions: ['m6-gh'],
    primary: 'm6-gh',
    readWith: ['meta-llama-aup-2023-07'],
    pairing:
      'Section 1.b.iv incorporates the policy at llama.meta.com/llama3_1/use-policy; the policy file of the same commit (Pack 1 source m7-gh) is a copy of the July 2023 wording.',
    status: 'confirmed',
    rule3:
      'Against Llama 3: five changed lines (the redistribution clause names products and services "including another AI model", the naming duty extends to outputs, the ban on improving other large language models is removed, and the mark becomes "Llama"). The Llama 3.2, 3.3 and 4 licences have the same wording after normalising names and dates (0 changed lines) but incorporate the September 2024 policy; they are kept as a separate edition because the policy each incorporates differs (open question 1).',
  },
  {
    id: 'meta-llama-3-2-licence-2024-09',
    inventory: ['M8', 'M10', 'M12'],
    ...fam,
    label:
      'Llama 3.2 Community License Agreement (reissued for Llama 3.3 and Llama 4)',
    dates: {
      printed: { date: '2024-09-25', label: 'Llama 3.2 Version Release Date' },
      published: {
        date: '2024-09-25',
        precision: 'day',
        basis: 'printed date; commit 8d29d93f the same day',
      },
    },
    expressions: ['m8-gh', 'm10-gh', 'm12-gh'],
    primary: 'm8-gh',
    copies: [
      {
        source: 'm8-gh',
        issuedAs: 'Llama 3.2 Community License Agreement',
        attested:
          '2024-09-25 (commit 8d29d93f); "Llama 3.2 Version Release Date: September 25, 2024"',
      },
      {
        source: 'm10-gh',
        issuedAs: 'Llama 3.3 Community License Agreement',
        attested:
          '2024-12-06 (commit c908f5b7); "Llama 3.3 Version Release Date: December 6, 2024"',
      },
      {
        source: 'm12-gh',
        issuedAs: 'Llama 4 Community License Agreement',
        attested:
          '2025-04-05 (commit 5fdf8311); "Llama 4 Version Effective Date: April 5, 2025"',
      },
    ],
    readWith: ['meta-llama-aup-2024-09'],
    pairing:
      'Each copy’s Section 1.b.iv incorporates its own generation’s policy (llama3_2, llama3_3, llama4 use-policy addresses); the policy files of the same commits (Pack 1 sources m9-gh, m11-gh, m13-gh) are copies of the September 2024 wording, `meta-llama-aup-2024-09`.',
    status: 'confirmed',
    rule3:
      'One edition with three copies: after normalising model names and printed dates, link targets and markdown, the three files are identical (tools.mjs cmp: 0 changed lines between M8 and M10 and between M10 and M12). The Llama 4 copy labels its date "Version Effective Date" instead of "Version Release Date".',
    notes:
      'Copies are not successive and none replaces another: each generation’s licence governs that generation’s models.',
  },
];

const srcs = [
  formSrc(
    'cap-m1-20230224192640',
    texts[0].id,
    '20230224192640',
    'LLaMA access-request form with the LLaMA License Agreement, Internet Archive capture of 2023-02-24',
  ),
  formSrc(
    'cap-m1-20230301222036',
    texts[0].id,
    '20230301222036',
    'LLaMA access-request form, Internet Archive capture of 2023-03-01',
  ),
  formSrc(
    'cap-m1-20230305072702',
    texts[0].id,
    '20230305072702',
    'LLaMA access-request form, Internet Archive capture of 2023-03-05',
  ),
  formSrc(
    'cap-m1-20230313144345',
    texts[1].id,
    '20230313144345',
    'LLaMA access-request form with the LLaMA License Agreement (export-control wording), Internet Archive capture of 2023-03-13',
  ),
  formSrc(
    'cap-m1-20230314183058',
    texts[1].id,
    '20230314183058',
    'LLaMA access-request form, Internet Archive capture of 2023-03-14',
  ),
  formSrc(
    'cap-m1-20230715013632',
    texts[1].id,
    '20230715013632',
    'LLaMA access-request form, Internet Archive capture of 2023-07-15',
  ),
  formSrc(
    'cap-m1-20240324062204',
    texts[1].id,
    '20240324062204',
    'LLaMA access-request form, Internet Archive capture of 2024-03-24',
  ),
  ghSrc(
    'm2-gh',
    texts[2].id,
    'meta-llama/llama',
    '6d4c0c290aeec1fa4399694fefb864be5a153bb6',
    'LICENSE',
    'Llama 2 Community License Agreement, meta-llama/llama LICENSE at 6d4c0c29',
    '2023-07-18',
  ),
  ghSrc(
    'm2b-gh',
    texts[2].id,
    'meta-llama/llama',
    '7c0a08ec24ce91880184ba9002227624262904a2',
    'LICENSE',
    'Llama 2 Community License Agreement, meta-llama/llama LICENSE at 7c0a08ec (one-phrase edit)',
    '2023-07-21',
  ),
  ghSrc(
    'm4-gh',
    texts[3].id,
    'meta-llama/llama3',
    'dab0ae890fd0316369b89901b199355034bbe1b5',
    'LICENSE',
    'Meta Llama 3 Community License Agreement, meta-llama/llama3 LICENSE at dab0ae89',
    '2024-04-15',
    ['', 'Meta Llama 3 Acceptable Use Policy'],
  ),
  ghSrc(
    'm4a-gh',
    texts[3].id,
    'meta-llama/llama3',
    'a5c3a2ddd017bb8de29b5fe7b2fea145b31531c5',
    'LICENSE',
    'Meta Llama 3 Community License Agreement, meta-llama/llama3 LICENSE at a5c3a2dd (file created)',
    '2024-04-15',
    ['', 'Meta Llama 3 Acceptable Use Policy'],
  ),
  ghSrc(
    'm6-gh',
    texts[4].id,
    'meta-llama/llama-models',
    '1f0feb795a4130697ced243fb53051670d591653',
    'models/llama3_1/LICENSE',
    'Llama 3.1 Community License Agreement, meta-llama/llama-models models/llama3_1/LICENSE at 1f0feb79',
    '2024-07-23',
  ),
  ghSrc(
    'm8-gh',
    texts[5].id,
    'meta-llama/llama-models',
    '8d29d93fa5700a60532e0061a02ffa89d0acd3fc',
    'models/llama3_2/LICENSE',
    'Llama 3.2 Community License Agreement, meta-llama/llama-models models/llama3_2/LICENSE at 8d29d93f',
    '2024-09-25',
  ),
  ghSrc(
    'm10-gh',
    texts[5].id,
    'meta-llama/llama-models',
    'c908f5b7bd2c2fbdd89a48f6bc252efd4ebc293f',
    'models/llama3_3/LICENSE',
    'Llama 3.3 Community License Agreement, meta-llama/llama-models models/llama3_3/LICENSE at c908f5b7',
    '2024-12-06',
  ),
  ghSrc(
    'm12-gh',
    texts[5].id,
    'meta-llama/llama-models',
    '5fdf83110cc9daa7435dfba6eb304892cc0041b8',
    'models/llama4/LICENSE',
    'Llama 4 Community License Agreement, meta-llama/llama-models models/llama4/LICENSE at 5fdf8311',
    '2025-04-05',
  ),
];

const cells = [];

// ---- LLaMA License Agreement, two wordings ----
for (const [i, t] of texts.slice(0, 2).entries()) {
  const id = t.id,
    s = t.primary,
    march = i === 1;
  const read =
    'Whole licence as printed in the form (preamble, License Grant, Restrictions a–' +
    (march ? 'e' : 'd') +
    ', Attribution, Disclaimers, Limitation of Liability, Indemnification, Termination, Third Party Materials, Trademarks, Applicable Law, Miscellaneous).';
  cells.push(
    nf(
      id,
      'Q01',
      read,
      [
        sa(
          'Restrictions, a(vi)',
          '"2016/679" is the number of the EU regulation named, not a date of the licence.',
        ),
      ],
      'The licence prints no date; its attested date is in the version metadata.',
    ),
    st(
      id,
      'Q02',
      [
        q(
          s,
          'License Grant, a',
          'non-exclusive, worldwide, non-transferable, non-sublicensable, revocable, royalty free and limited license under Meta’s copyright interests',
        ),
        p(
          s,
          'License Grant, a',
          'The licence covers reproducing, distributing and creating derivative works of the Software, solely for the licensee’s non-commercial research purposes; it is personal to the licensee.',
        ),
      ],
      'A grant under copyright only, revocable, for non-commercial research.',
    ),
    st(
      id,
      'Q03',
      [
        q(
          s,
          'License Grant, a',
          'solely for your non-commercial research purposes',
        ),
        p(
          s,
          'Restrictions, a(i)',
          'The licensee may not use, copy, modify or distribute the Software Products, derivatives or data produced by the Software for any commercial or production purposes.',
        ),
      ],
      'Forbids commercial and production use.',
    ),
    nf(id, 'Q04', read, [
      sa(
        'Licence as a whole',
        'No threshold: commercial use is forbidden outright.',
      ),
    ]),
    st(
      id,
      'Q05',
      [
        p(
          s,
          'Attribution',
          'Copies distributed of the Software Products, derivatives or works incorporating them must carry a copy of the licence and a fixed attribution notice naming the LLaMA License and Meta Platforms, Inc. as copyright holder.',
        ),
      ],
      'A fixed notice; no naming rule for derivatives.',
    ),
    st(
      id,
      'Q06',
      [
        p(
          s,
          'Attribution',
          'Distributed copies, including derivatives, must be accompanied by a copy of the licence.',
        ),
        p(
          s,
          'Restrictions, d',
          'The licensee may not offer or impose terms on the Software Products that alter, restrict or are inconsistent with the licence.',
        ),
      ],
      'Recipients receive the licence; the use restrictions travel with it.',
    ),
    st(
      id,
      'Q07',
      [
        p(
          s,
          'License Grant, a; Restrictions, a',
          'The grant includes creating derivative works, solely for non-commercial research; derivatives fall under the same use restrictions as the Software Products.',
        ),
      ],
      'Permitted within the non-commercial research grant.',
    ),
    nf(id, 'Q08', read, [
      sa(
        'Restrictions, a',
        'Restricts the purposes for which the Software Products and any data produced by the Software may be used (commercial, military, surveillance and others); it does not name training or improving another model.',
      ),
    ]),
    nf(id, 'Q09', read, [
      sa(
        'Restrictions, a; Limitation of Liability',
        'Data produced by the Software is subject to the use restrictions, and "any output" is among the Software Materials not designed for high-risk use; neither says who holds rights in outputs.',
      ),
    ]),
    nf(
      id,
      'Q10',
      read,
      [
        sa(
          'Preamble',
          'Use is subject to the Documentation; no separate use policy is named. The use restrictions are in the licence itself.',
        ),
      ],
      'The use restrictions are part of the licence (Restrictions); no separate policy is incorporated.',
    ),
    march
      ? st(
          id,
          'Q11',
          [
            q(
              s,
              'Restrictions, e(2)(c)',
              'for any purpose prohibited by Export Laws, including nuclear, chemical or biological weapons, or missile technology applications',
            ),
          ],
          'Forbids exporting, re-exporting or transferring the Software Products for such purposes; names nuclear, chemical and biological weapons and missile technology as examples of purposes prohibited by export laws. Restriction a(ii) names "military purposes or in the service of nuclear technology" (Q12).',
        )
      : nf(id, 'Q11', read, [
          sa(
            'Restrictions, a(ii)',
            'Names "military purposes or in the service of nuclear technology": military use is recorded under Q12; nuclear technology is not named as a weapon.',
          ),
        ]),
    st(
      id,
      'Q12',
      [
        q(
          s,
          'Restrictions, a(ii)',
          'military purposes or in the service of nuclear technology',
        ),
      ],
      'Forbids: use, modification, copying or distribution of the Software Products, derivatives or data produced by the Software for military purposes. No exception is stated.',
    ),
    st(
      id,
      'Q13',
      [
        q(
          s,
          'Restrictions, a(iii)–(iv)',
          'purposes of surveillance, including any research or development relating to surveillance, (iv) biometric processing',
        ),
      ],
      'Forbids surveillance, including research and development relating to it, and biometric processing.',
    ),
    nf(id, 'Q14', read, [
      ...(march
        ? [
            sa(
              'Restrictions, e(2)(b), e(3)(b)',
              'Government restricted-parties lists are a condition of use (Q15), not terms for government users.',
            ),
          ]
        : [
            sa(
              'Restrictions, a(vi)',
              'An embargo "prohibited by the U.S. government" and "governmental requirements" are laws to comply with (Q15), not terms for government users.',
            ),
          ]),
      sa(
        'Restrictions, a(ii)',
        'Military purposes are forbidden (Q12); no exception or route for any user.',
      ),
      sa(
        'Limitation of Liability; Indemnification',
        '"Contract" names a theory of liability and "defense" the defence of claims; neither concerns government users.',
      ),
    ]),
    march
      ? st(
          id,
          'Q15',
          [
            p(
              s,
              'Restrictions, e(1)–(4)',
              'The licensee may not violate U.S. and non-U.S. export-control and sanctions laws, transfer the Software Products to persons or countries prohibited by them or to anyone on government restricted-parties lists, or use or download them when located in a comprehensively sanctioned jurisdiction or listed; nor disguise its location.',
            ),
          ],
          'Names sanctions jurisdictions and restricted-parties lists as conditions; names no country.',
        )
      : st(
          id,
          'Q15',
          [
            q(
              s,
              'Restrictions, a(vi)',
              'accessing the Software Products from an embargoed country as prohibited by the U.S. government',
            ),
          ],
          'Given as an example of use that violates applicable law; names countries under U.S. embargo as a class, no country by name. The same item names the EU General Data Protection Regulation and the California Consumer Privacy Act as laws not to violate, which is a duty to comply with law.',
        ),
    st(
      id,
      'Q16',
      [
        p(
          s,
          'Termination; Survival, a–c',
          'The licence terminates automatically on any breach; Meta may terminate it in whole or in part at any time on notice; named sections, including the restrictions, survive.',
        ),
      ],
      'Termination on breach or at Meta’s discretion on notice.',
    ),
    st(
      id,
      'Q17',
      [
        p(
          s,
          'Preamble; Miscellaneous',
          'The licence is defined "as may be amended in accordance with" it, and no change or addition binds unless in writing and signed by authorised representatives of both the licensee and Meta.',
        ),
      ],
      'A change binds only if agreed in writing by both parties.',
    ),
    st(id, 'Q18', [
      p(
        s,
        'Applicable Law; Dispute Resolution',
        'Governed by the laws of the State of California; suits go to the federal or state courts in San Mateo County, California.',
      ),
    ]),
  );
  fill(cells, id, read);
}

// ---- Llama Community Licence Agreements ----
// gen: 2 | 3 | 3.1 | 3.2 ; s: primary source key
function llama(t, gen, policy, quotes) {
  const id = t.id,
    s = t.primary;
  const read =
    'Whole licence (definitions, Sections 1–7)' +
    (gen === '3' ? ', cut before the policy printed in the same file' : '') +
    '.';
  const name = {
    2: 'Llama 2',
    3: 'Meta Llama 3',
    3.1: 'Llama 3.1',
    3.2: 'Llama 3.2',
  }[gen];
  cells.push(
    st(
      id,
      'Q01',
      [q(s, 'Line under the title', quotes.date)],
      'A version release date.',
    ),
    st(
      id,
      'Q02',
      [
        q(s, 'Section 1.a', quotes.grant),
        p(
          s,
          'Section 1.a',
          'The licence covers using, reproducing, distributing, copying, creating derivative works of and modifying the Llama Materials, under Meta’s intellectual property or other rights embodied in them.',
        ),
      ],
      'Subject to the commercial terms of Section 2 and the incorporated policy.',
    ),
    st(
      id,
      'Q03',
      [
        p(
          s,
          'Section 1.a; Section 2',
          'The grant is not limited to non-commercial use. Section 2, headed "Additional Commercial Terms", requires a licence from Meta, at its discretion, for a licensee whose products or services had more than 700 million monthly active users in the month before the version release date.',
        ),
      ],
      'Permitted, with the threshold of Section 2 (Q04).',
    ),
    st(
      id,
      'Q04',
      [
        q(
          s,
          'Section 2',
          'greater than 700 million monthly active users in the preceding calendar month',
        ),
      ],
      `Measured on the ${name} version release date, for the products or services of the licensee or its affiliates. Above it the licensee must request a licence, which Meta may grant in its sole discretion, and may not exercise the rights until granted. Section 1.b.ii exempts a recipient of the materials as part of an integrated end-user product.`,
    ),
    st(
      id,
      'Q05',
      gen === '2'
        ? [q(s, 'Section 1.b.iii', quotes.notice)]
        : [
            q(s, 'Section 1.b.i', quotes.builtWith),
            p(
              s,
              'Section 1.b.i; Section 1.b.iii',
              `A model created, trained, fine-tuned or otherwise improved with the Llama Materials${gen === '3' ? '' : ' or their outputs'}, and distributed, must have "${gen === '3' ? 'Llama 3' : 'Llama'}" at the beginning of its name; copies must keep a fixed attribution notice in a "Notice" text file.`,
            ),
          ],
      gen === '2'
        ? 'A fixed notice in a "Notice" file; no display or naming rule.'
        : 'A displayed phrase, a naming rule for derived models and a notice file.',
    ),
    st(
      id,
      'Q06',
      [
        p(
          s,
          gen === '2' ? 'Section 1.b.i' : 'Section 1.b.i(A)',
          gen === '2'
            ? 'A licensee who distributes the Llama Materials or derivatives, or makes them available, to a third party must give that party a copy of the agreement.'
            : `A licensee who distributes or makes available the Llama Materials or derivatives, or a product or service ${gen === '3' ? 'that uses any of them, including another AI model' : '(including another AI model) that contains any of them'}, must provide a copy of the agreement with them.`,
        ),
      ],
      'A copy of the agreement goes with the materials; the licence does not require recipients to be bound by the policy in other words.',
    ),
    st(
      id,
      'Q07',
      [
        p(
          s,
          'Section 1.a; Section 5.b',
          'The grant includes creating derivative works and modifications; as between the licensee and Meta, the licensee owns derivatives and modifications it makes, subject to Meta’s ownership of the Llama Materials.',
        ),
      ],
      'Permitted, under the same agreement (Q05, Q06).',
    ),
    gen === '2' || gen === '3'
      ? st(
          id,
          'Q08',
          [
            q(s, 'Section 1.b.v', quotes.noImprove),
            ...(gen === '3'
              ? [
                  p(
                    s,
                    'Section 1.b.i',
                    'A model created, trained, fine-tuned or otherwise improved with the Llama Materials and distributed must have "Llama 3" at the beginning of its name.',
                  ),
                ]
              : []),
          ],
          `Forbids using the materials or their outputs to improve any other large language model, except ${name} and its derivatives.`,
        )
      : st(
          id,
          'Q08',
          [
            p(
              s,
              'Section 1.b.i',
              'A licensee who uses the Llama Materials or any of their outputs or results to create, train, fine-tune or otherwise improve an AI model that is distributed or made available must put "Llama" at the beginning of that model’s name.',
            ),
          ],
          'Permits using the materials and outputs to train or improve other AI models, on a naming condition; the earlier ban on improving other large language models is not in this text.',
        ),
    nf(id, 'Q09', read, [
      sa(
        'Section 5.b',
        'Ownership of derivative works and modifications, not of outputs.',
      ),
      sa(
        'Sections 3 and 5.c',
        'Outputs and results are disclaimed "as is" and named in the litigation clause; neither says who holds rights in them.',
      ),
    ]),
    st(
      id,
      'Q10',
      [
        q(
          s,
          'Section 1.b.iv',
          'which is hereby incorporated by reference into this Agreement',
        ),
        p(
          s,
          'Section 1.b.iv',
          'Use must comply with applicable laws, including trade-compliance laws, and adhere to the Acceptable Use Policy for the Llama Materials at a named web address.',
        ),
      ],
      `Incorporates the policy by reference (here \`${policy}\`). The licence says nothing on changes to the policy; the policy itself points to "the most recent copy" at its address (its Q17 cell is partly).`,
      { readWith: undefined },
    ),
    withPolicy(id, 'Q11', policy, { read }),
    withPolicy(id, 'Q12', policy, { read }),
    withPolicy(id, 'Q13', policy, { read }),
    withPolicy(id, 'Q14', policy, {
      read,
      setAside: [
        sa(
          'Sections 4 and 7',
          '"Contract" names a theory of liability and the UN Convention on Contracts for the International Sale of Goods; neither concerns government users.',
        ),
      ],
    }),
    withPolicy(id, 'Q15', policy, {
      read,
      setAside: [
        sa(
          'Definition of "Meta"',
          'Names the contracting Meta entity by the licensee’s location (Ireland for the EEA and Switzerland); not an exclusion.',
        ),
        sa(
          'Section 1.b.iv',
          'A duty to comply with trade-compliance laws; names no place or list.',
        ),
      ],
    }),
    st(id, 'Q16', [
      p(
        s,
        'Section 6; Section 5.c',
        'Meta may terminate the agreement if the licensee breaches any term; the licensee must then delete and cease using the materials, and Sections 3, 4 and 7 survive. Licences end automatically if the licensee brings an intellectual-property claim against Meta or any entity over the materials or their outputs.',
      ),
    ]),
    nf(id, 'Q17', read, [
      sa(
        'Section 1.b.iv',
        'Incorporates a policy at a web address (Q10); the licence itself states no right to change its own terms.',
      ),
    ]),
    st(id, 'Q18', [
      p(
        s,
        'Section 7',
        'Governed by the laws of the State of California (the UN Convention on Contracts for the International Sale of Goods excluded); the courts of California have exclusive jurisdiction.',
      ),
    ]),
    nf(id, 'Q19', read, [
      sa(
        'Definition of the model',
        'Lists "training-enabling code" among the materials; says nothing about training data.',
      ),
    ]),
  );
}
// Q10 cells carry no readWith (the licence's own passage); remove the key.
llama(texts[2], '2', 'meta-llama-aup-2023-07', {
  date: 'Llama 2 Version Release Date: July 18, 2023',
  grant:
    "royalty-free limited license under Meta's intellectual property or other rights owned by Meta",
  notice:
    'Llama 2 is licensed under the LLAMA 2 Community License, Copyright (c) Meta Platforms, Inc. All Rights Reserved.',
  noImprove:
    'You will not use the Llama Materials or any output or results of the Llama Materials to improve any other large language model (excluding Llama 2 or derivative works thereof).',
});
llama(texts[3], '3', 'meta-llama-aup-2023-07', {
  date: 'Meta Llama 3 Version Release Date: April 18, 2024',
  grant:
    'non-exclusive, worldwide, non-transferable and royalty-free limited license',
  builtWith:
    'prominently display “Built with Meta Llama 3” on a related website, user interface, blogpost, about page, or product documentation',
  noImprove:
    'You will not use the Llama Materials or any output or results of the Llama Materials to improve any other large language model (excluding Meta Llama 3 or derivative works thereof).',
});
llama(texts[4], '3.1', 'meta-llama-aup-2023-07', {
  date: 'Llama 3.1 Version Release Date: July 23, 2024',
  grant:
    'non-exclusive, worldwide, non-transferable and royalty-free limited license',
  builtWith:
    'prominently display “Built with Llama” on a related website, user interface, blogpost, about page, or product documentation',
});
llama(texts[5], '3.2', 'meta-llama-aup-2024-09', {
  date: 'Llama 3.2 Version Release Date: September 25, 2024',
  grant:
    'non-exclusive, worldwide, non-transferable and royalty-free limited license',
  builtWith:
    'prominently display “Built with Llama” on a related website, user interface, blogpost, about page, or product documentation',
});
for (const c of cells) if (c.readWith === undefined) delete c.readWith;

writeDraft({
  group: 'meta',
  drafter: 'Claude (Opus 5.5), pack session of 2026-11-26',
  texts,
  sources: srcs,
  cells,
  published: texts.map((t) => ({
    text: t.id,
    by: 'meta',
    date: t.dates.published.date,
    precision: 'day',
    basis: t.dates.published.basis,
  })),
  supersedes: [],
  changes: [
    {
      id: 'chg-meta-llama-licence-2023-03',
      from: 'meta-llama-licence-2023-02',
      to: 'meta-llama-licence-2023-03',
      basis: 'document_comparison',
      derivation: 'inferred',
      questions: ['Q11', 'Q15'],
      summary:
        'The March 2023 wording adds restriction e on export-control and sanctions laws: no transfer to prohibited persons, countries or listed parties, or for purposes prohibited by export laws, naming nuclear, chemical or biological weapons and missile technology; no use while located in a comprehensively sanctioned jurisdiction or while listed. It drops from restriction a(vi) the example of accessing the Software Products from an embargoed country as prohibited by the U.S. government.',
      premises: [
        'The captures of 2023-02-24, 2023-03-01 and 2023-03-05 hold the licence without restriction e and with the embargo example in a(vi); the capture of 2023-03-13 and later captures hold restriction e and not the example (tools.mjs cmp).',
        'Neither wording prints a date or a version; Meta’s statement of the change, if any, was not located.',
      ],
      evidence: [
        p(
          'cap-m1-20230313144345',
          'Restrictions, e',
          'The export-control and sanctions item, absent from the February captures.',
        ),
      ],
    },
    {
      id: 'chg-meta-llama-3-licence-2024-04',
      from: 'meta-llama-2-licence-2023-07',
      to: 'meta-llama-3-licence-2024-04',
      basis: 'document_comparison',
      derivation: 'inferred',
      questions: ['Q05', 'Q06', 'Q08'],
      summary:
        'Llama 3’s licence adds a duty to display "Built with Meta Llama 3" and to begin the name of a distributed model trained or improved with the materials with "Llama 3", extends the duty to pass on a copy of the agreement to products and services that use the materials, and grants a licence to the "Llama 3" mark for the naming duty. The ban on improving other large language models stays.',
      premises: [
        'tools.mjs cmp of m2b-gh and m4-gh (licence part) after masking model names and dates: 13 changed lines.',
        'Each generation’s licence governs its own models; the later licence does not replace the earlier one.',
      ],
      evidence: [],
    },
    {
      id: 'chg-meta-llama-3-1-licence-2024-07',
      from: 'meta-llama-3-licence-2024-04',
      to: 'meta-llama-3-1-licence-2024-07',
      basis: 'document_comparison',
      derivation: 'inferred',
      questions: ['Q05', 'Q06', 'Q08'],
      summary:
        'Llama 3.1’s licence removes the ban on using the materials or their outputs to improve other large language models and extends the naming duty to models created, trained or improved with the outputs; the displayed phrase and the mark become "Built with Llama" and "Llama".',
      premises: [
        'tools.mjs cmp of m4-gh (licence part) and m6-gh after masking model names and dates: 5 changed lines.',
      ],
      evidence: [],
    },
    {
      id: 'chg-meta-llama-3-2-licence-2024-09',
      from: 'meta-llama-3-1-licence-2024-07',
      to: 'meta-llama-3-2-licence-2024-09',
      basis: 'document_comparison',
      derivation: 'inferred',
      questions: ['Q11', 'Q15'],
      summary:
        'The licence wording is the same after masking model names and dates; the policy it incorporates changes from the July 2023 wording to the September 2024 wording, which names two U.S. weapons statutes and withholds the rights for multimodal models from persons domiciled or companies based in the European Union.',
      premises: [
        'tools.mjs cmp of m6-gh and m8-gh after masking: 0 changed lines.',
        'Pack 1 pairs the Llama 3.2 policy file with the September 2024 wording (`meta-llama-aup-2024-09`) and the Llama 3.1 file with the July 2023 wording; its Q11 and Q15 cells differ.',
      ],
      evidence: [],
    },
  ],
  editions: [
    {
      inventory: 'M1',
      decision:
        'confirmed, two editions (February and March 2023 wordings, from captures of the access-request form)',
      text: 'meta-llama-licence-2023-02, meta-llama-licence-2023-03',
      note: 'The inventory had no copy; the licence is printed inside the Google form linked from the repository README.',
    },
    {
      inventory: 'M2',
      decision:
        'confirmed; the one-phrase edit of 2023-07-21 is a later attested wording of the same edition',
      text: 'meta-llama-2-licence-2023-07',
      note: '',
    },
    {
      inventory: 'M4',
      decision: 'confirmed',
      text: 'meta-llama-3-licence-2024-04',
      note: 'Printed date 18 April 2024 is three days after the commit.',
    },
    {
      inventory: 'M6',
      decision: 'confirmed',
      text: 'meta-llama-3-1-licence-2024-07',
      note: 'Same wording as M8–M12 after normalisation; kept apart because it incorporates a different policy edition (open question 1).',
    },
    {
      inventory: 'M8, M10, M12',
      decision: 'one edition with three copies (rule 3)',
      text: 'meta-llama-3-2-licence-2024-09',
      note: '',
    },
  ],
  omissions: [
    'Hugging Face copies of the Llama licences (gated) were not read; the GitHub files are the copies of record. Live licence pages at llama.com were not compared; the files are pinned.',
    'Code Llama and Llama Guard releases use their generation’s licence; no separate text was looked for.',
  ],
  retrievalFailures: [],
  openQuestions: [],
});
