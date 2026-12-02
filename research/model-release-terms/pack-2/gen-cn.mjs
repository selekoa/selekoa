// Writes the first drafts of the R17c groups (tencent, 01ai, stepfun, minimax,
// moonshot, iflytek): licences of Chinese developers already in the dataset.
// Run once, from the repository root, on 2026-11-26. Later corrections go in
// the drafts.
//
// Each text is an existing dataset document (`datasetDocument`), read from
// its pinned dataset source (`datasetSource`; the bytes re-fetched on
// 2026-11-26 match the dataset's SHA-256). A cell whose proposition an
// existing claim already records cites that claim (`cites`) and reuses the
// claim's evidence passage verbatim (`evidence`), so nothing is recorded twice.
import { readFileSync } from 'node:fs';
import { q, p, sa, st, pt, nf, fill, writeDraft } from './lib.mjs';

const arr = (f) => {
  const x = JSON.parse(readFileSync(`data/${f}`, 'utf8'));
  return Array.isArray(x) ? x : Object.values(x).find(Array.isArray);
};
const DS = new Map(arr('sources.json').map((s) => [s.id, s]));
const EV = new Map(arr('evidence.json').map((e) => [e.id, e]));
const CL = arr('claims.json');
// A passage reusing dataset evidence.
const ev = (id) => {
  const e = EV.get(id);
  if (!e) throw new Error(`no evidence ${id}`);
  return e.passageType === 'quote'
    ? { source: e.sourceId, locator: e.locator, quote: e.passage, evidence: id }
    : {
        source: e.sourceId,
        locator: e.locator,
        paraphrase: e.passage,
        evidence: id,
      };
};
const cite =
  (claim, evIds, note, status = 'stated') =>
  (text, question) => ({
    text,
    question,
    status,
    passages: evIds.map(ev),
    cites: [{ claim }],
    note,
  });
// A Chinese quotation with the pack's translation, marked as such.
const zh = (source, locator, quote, translation) => ({
  source,
  locator,
  quote,
  translation,
  translationBy:
    'Selekoa candidate pack (machine translation, not the publisher’s)',
});
const src = (id, text, extra = {}) => {
  const s = DS.get(id);
  return {
    key: id,
    text,
    datasetSource: id,
    title: s.title,
    publisher: s.publisher,
    url: s.evidenceUrl ?? s.canonicalUrl,
    officialUrl: s.canonicalUrl,
    archive: s.archivedUrl
      ? { capture: s.archivedUrl, capturedAt: s.archivedAt, checked: true }
      : null,
    language: s.language,
    ...extra,
  };
};
const publishedClaim = (doc) =>
  CL.find(
    (c) =>
      c.predicate === 'published' &&
      (c.object?.entityId === doc || c.object?.id === doc),
  )?.id ?? null;
const base = (developer, family, familyLabel) => ({
  developer,
  family,
  familyLabel,
  kind: 'licence',
  subtype: 'Licence',
  readWith: [],
  status: 'confirmed',
  inventory: ['already in the dataset'],
});
const text = (o) => ({ ...o, datasetDocument: o.datasetDocument ?? o.id });
// Passages set aside where the standard search terms match (build.mjs check).
const CONTRACT = sa(
  'Disclaimer or liability clause',
  '"Contract" names a legal theory of liability; not terms for government users.',
);
const MODIFY = sa(
  'Permission or grant clause',
  '"Modify" concerns modifying the model; the licence states no right to change its own terms.',
);
const SA = {
  'yi-licence-v1-0:Q04': [
    sa(
      'Section 1, "Commercial Purposes"',
      '"Revenue generation" defines commercial purposes; no threshold.',
    ),
  ],
  'yi-community-licence-v2-1:Q04': [
    sa(
      'Section 1, "Commercial Purposes"',
      '"Revenue generation" defines commercial purposes; no threshold.',
    ),
  ],
  'yi-commercial-licence-v1-0:Q04': [
    sa(
      'English text, Section 1, "Commercial Purposes"',
      '"Revenue generation" defines commercial purposes; no threshold.',
    ),
  ],
  'yi-licence-v1-0:Q14': [
    sa(
      'Section 2, restrictions 1 and 2',
      '"Harming national security" is a forbidden purpose and military use is forbidden (Q12); no terms for government users.',
    ),
  ],
  'yi-community-licence-v2-1:Q14': [
    sa(
      'Section 2, restrictions 1 and 2',
      '"Harming national security" is a forbidden purpose and military use is forbidden (Q12); no terms for government users.',
    ),
  ],
  'yi-community-licence-v2-1:Q10': [
    sa(
      'Section 2, final paragraph',
      '"Attachment 1" is the registration form of the Commercial License Agreement; no use policy is named.',
    ),
  ],
  'yi-commercial-licence-v1-0:Q10': [
    sa(
      'English text, Section 2 and Attachment 1',
      'Attachment 1 is the registration form; no use policy is named.',
    ),
  ],
  'stepfun-model-licence-1-0:Q13': [
    sa(
      'Section 1; Section 2(a)',
      '"Identified in the model card" and "identify Your modifications"; not identification of people.',
    ),
  ],
  'stepfun-model-licence-1-0:Q14': [CONTRACT],
  'stepfun-model-licence-1-0:Q17': [
    sa(
      'Sections 1, 2(a) and 2(c)',
      '"Modify" concerns the Model, notices "do not modify this License", and "update" names a way of delivering device features; no right to change the licence.',
    ),
  ],
  'minimax-model-licence-2025:Q14': [
    CONTRACT,
    sa(
      'Prohibited uses, item 2',
      'Military use is forbidden (Q12); no terms for government users.',
    ),
  ],
  'minimax-m2-licence-2025-11:Q14': [CONTRACT],
  'minimax-m2-licence-2025-11:Q17': [MODIFY],
  'minimax-community-licence-m3:Q14': [
    CONTRACT,
    sa(
      'Appendix, item 2',
      'Military use is forbidden (Q12); no terms for government users.',
    ),
  ],
  'minimax-community-licence-m3:Q17': [MODIFY],
  'kimi-k2-licence:Q14': [CONTRACT],
  'kimi-k2-licence:Q17': [MODIFY],
  'kimi-k3-licence:Q14': [CONTRACT],
  'kimi-k3-licence:Q16': [
    sa(
      'Section 2, "Model as a Service"',
      '"Access to" describes a kind of business; no condition on which rights end.',
    ),
  ],
  'kimi-k3-licence:Q17': [MODIFY],
};
const draft = (group, texts, sources, cells, extra = {}) => {
  for (const c of cells) {
    const extraSa = SA[`${c.text}:${c.question}`];
    if (extraSa && c.status === 'not-found') c.search.setAside.push(...extraSa);
  }
  return writeDraft({
    group,
    drafter: 'Claude (Opus 5.5), pack session of 2026-11-26',
    texts,
    sources,
    cells,
    published: texts.map((t) => ({
      text: t.id,
      by: t.developer,
      date: t.dates.published?.date ?? null,
      precision: t.dates.published?.precision ?? null,
      basis: t.dates.published?.basis ?? null,
      existingClaim: publishedClaim(t.datasetDocument),
    })),
    supersedes: [],
    changes: [],
    editions: [],
    omissions: [],
    retrievalFailures: [],
    openQuestions: [],
    ...extra,
  });
};
const withCells = (cells, t, read, specs) => {
  for (const [qid, f] of Object.entries(specs))
    cells.push(typeof f === 'function' ? f(t, qid) : f);
  fill(cells, t, read);
};

// ================= Tencent =================
{
  const H = 'tencent-hunyuan-community-licence';
  const L = 'Tencent Hunyuan (Hy) Community License Agreement';
  const T4 = [
    {
      id: 'hunyuan-community-licence-large-2024',
      s: 'c3-src-hunyuan-large-hf-license',
      date: '2024-11-05',
      printed: 'Tencent-Hunyuan-Large Release Date: November 5, 2024',
      rev: 'revision 023bb217 (last modified 2025-01-19)',
      label:
        'Tencent Hunyuan Community License Agreement (Tencent-Hunyuan-Large, 2024)',
      eu: 'EU',
    },
    {
      id: 'hunyuan-community-licence-video-2024',
      s: 'c3-src-hunyuanvideo-hf-license',
      date: '2024-12-03',
      printed: 'Tencent HunyuanVideo Release Date: December 3, 2024',
      rev: 'revision 6204ad6a (2025-03-06)',
      label: 'Tencent Hunyuan Community License Agreement (HunyuanVideo, 2024)',
      eu: 'EU+',
    },
    {
      id: 'hunyuan-community-licence-a13b-2025',
      s: 'c3-src-hunyuan-a13b-hf-license',
      date: '2025-06-27',
      printed: 'Tencent Hunyuan A13B Release Date: June 27, 2025',
      rev: 'revision 290ddb9a (2025-08-21)',
      label: 'Tencent Hunyuan Community License Agreement (Hunyuan-A13B, 2025)',
      eu: 'EU+',
    },
    {
      id: 'hy-community-licence-hy3-preview-2026',
      s: 'c3-src-hy3-preview-hf-license',
      date: '2026-04-23',
      printed: 'Tencent Hy3 preview Release Date: April 23, 2026',
      rev: 'revision 549c2b3a',
      label: 'Tencent Hy Community License Agreement (Hy3 preview, 2026)',
      eu: 'EU+',
    },
  ];
  const texts = T4.map((x, i) =>
    text({
      id: x.id,
      ...base('tencent', H, L),
      label: x.label,
      dates: {
        printed: { date: x.date, label: 'Release Date' },
        published: {
          date: x.date,
          precision: 'day',
          basis: `printed date; read at ${x.rev}, as in the dataset; earlier revisions not compared`,
        },
      },
      expressions: [x.s],
      primary: x.s,
      rule3: [
        'Each release prints its own release date and model name; the dataset holds each as its own document.',
        'Against the Large edition (tools.mjs cmp, names and dates masked), the HunyuanVideo edition adds the United Kingdom and South Korea to the excluded territory and widens the training ban from large language models to AI models (5 changed lines).',
        'Against HunyuanVideo, the A13B edition defines the licensor as the Tencent entities owning the rights instead of THL A29 Limited and updates the copyright year (4 changed lines).',
        'Against A13B, the Hy3 preview edition is renamed "Tencent Hy", adds a duty to disclose the actual provider to end users and to state that Tencent is not affiliated, and dates its Acceptable Use Policy December 30, 2025 (8 changed lines).',
      ][i],
      notes:
        'The Acceptable Use Policy is Exhibit A of the same file; the dataset’s existing claims on this text are cited where a cell states the same proposition.',
    }),
  );
  const sources = T4.map((x) => src(x.s, x.id));
  const cells = [];
  const read =
    'Whole agreement (preamble, Sections 1–9) and Exhibit A, Acceptable Use Policy (20 items).';
  for (const [i, x] of T4.entries()) {
    const id = x.id,
      s = x.s,
      large = i === 0,
      video = i === 1,
      hy3 = i === 3;
    withCells(cells, id, read, {
      Q01: st(
        id,
        'Q01',
        [q(s, 'Line under the title', x.printed)],
        `A release date. Exhibit A prints "Last modified: ${hy3 ? 'December 30, 2025' : 'November 5, 2024'}" for the policy.`,
      ),
      Q02: st(id, 'Q02', [
        p(
          s,
          'Section 2',
          'For the Territory only, a non-exclusive, non-transferable, royalty-free limited licence under Tencent’s intellectual property to use, reproduce, distribute, create derivative works of (including Model Derivatives) and modify the Materials, only in accordance with the agreement and the Acceptable Use Policy.',
        ),
      ]),
      Q03: st(
        id,
        'Q03',
        [
          p(
            s,
            'Section 2; Section 4',
            'The grant is not limited to non-commercial use; Section 4, "Additional Commercial Terms", requires a licence from Tencent, at its discretion, above a monthly-active-user threshold.',
          ),
        ],
        'Permitted in the Territory, with the threshold of Q04.',
      ),
      Q04: large
        ? cite(
            'c3-tencent-large-licence-mau',
            ['c3-ev-tencent-large-licence-mau'],
            'Measured on the version release date for all products or services of the licensee; above it Tencent may grant a licence in its sole discretion, and the rights may not be exercised until it does.',
          )
        : st(
            id,
            'Q04',
            [
              p(
                s,
                'Section 4',
                'A licensee whose products or services had more than 100 million monthly active users in the calendar month before the version release date must request a licence, which Tencent may grant at its sole discretion.',
              ),
            ],
            'The same clause as in the Large edition, where the dataset records it (c3-tencent-large-licence-mau).',
          ),
      Q05: st(
        id,
        'Q05',
        [
          p(
            s,
            'Section 3(b)–(d)',
            'Modified files must carry notices of the change, and distributions other than through a Hosted Service must carry a "Notice" file with a fixed sentence naming the licence and Tencent’s copyright and trademark; licensees are encouraged, not required, to mark products "Powered by Tencent Hunyuan".',
          ),
          ...(hy3
            ? [
                p(
                  s,
                  'Section 3, final paragraphs',
                  'A licensee deploying the works to serve third parties must disclose to end users the full legal name of the actual provider and state conspicuously that Tencent is not affiliated with or endorsing the service.',
                ),
              ]
            : []),
        ],
        hy3
          ? 'A fixed notice and a provider disclosure; no naming rule for derivatives.'
          : 'A fixed notice; the displayed phrase is encouraged only.',
      ),
      Q06: st(id, 'Q06', [
        p(
          s,
          'Section 3(a); Section 5(a)',
          'Recipients of the works, or of products or services using them, must receive a copy of the agreement; the use restrictions of Sections 5(a) and 5(b) must be included as an enforceable provision in any agreement governing use or distribution, with notice to subsequent users.',
        ),
      ]),
      Q07: st(id, 'Q07', [
        p(
          s,
          'Section 1(g); Section 3, final paragraph; Section 6(a)',
          'Model Derivatives include modifications, works based on the model and models trained to perform similarly to it; the licensee owns those it makes and may license its modifications on other terms if its use otherwise complies with the agreement, including the Territory.',
        ),
      ]),
      Q08: large
        ? cite(
            'c3-tencent-large-licence-no-improve',
            ['c3-ev-tencent-large-licence-no-improve'],
            'Forbids, except for Tencent Hunyuan and its Model Derivatives. Section 1(g) also brings models trained by distillation or on synthetic Outputs within Model Derivatives.',
          )
        : video
          ? cite(
              'c3-tencent-video-licence-no-improve',
              ['c3-ev-tencent-video-licence-no-improve'],
              'Forbids improving any other AI model (the Large edition says large language model), except Tencent Hunyuan and its Model Derivatives.',
            )
          : st(
              id,
              'Q08',
              [
                p(
                  s,
                  'Section 5(b); Section 1(g)',
                  'The works and their outputs may not be used to improve any other AI model except Tencent Hunyuan and its Model Derivatives; models trained by distillation or on synthetic Outputs are Model Derivatives.',
                ),
              ],
              'As in the HunyuanVideo edition (c3-tencent-video-licence-no-improve).',
            ),
      Q09: st(
        id,
        'Q09',
        [
          q(
            s,
            'Section 6(d)',
            'Tencent claims no rights in Outputs You generate.',
          ),
        ],
        'The licensee and its users are responsible for Outputs.',
      ),
      Q10: st(
        id,
        'Q10',
        [
          p(
            s,
            'Section 1(a); Section 5(a); Exhibit A',
            'Use must adhere to the Acceptable Use Policy set out in Exhibit A, incorporated by reference; the policy says Tencent reserves the right to update it from time to time.',
          ),
        ],
        'The policy is attached to the agreement as an exhibit and named as a policy; it may be updated (Q17).',
      ),
      Q11: nf(id, 'Q11', read, [
        sa(
          'Exhibit A, items 10 and 16',
          'Malware and violent extremism or terrorism; no weapons are named.',
        ),
      ]),
      Q12: large
        ? cite(
            'c3-tencent-large-licence-military',
            [
              'c3-ev-tencent-large-licence-military',
              'c3-ev-tencent-large-licence-military-2',
            ],
            'Forbids; one item of twenty. No exception is stated.',
          )
        : st(
            id,
            'Q12',
            [q(s, 'Exhibit A, item 19', 'For military purposes;')],
            'Forbids, as in the Large edition (c3-tencent-large-licence-military). No exception is stated.',
          ),
      Q13: st(
        id,
        'Q13',
        [
          q(
            s,
            'Exhibit A, item 14',
            'To make high-stakes automated decisions in domains that affect an individual’s safety, rights or wellbeing (e.g., law enforcement, migration',
          ),
        ],
        'Restricts automated high-stakes decisions in domains including law enforcement and migration; names no surveillance or identification as such.',
      ),
      Q14: nf(id, 'Q14', read, [
        sa(
          'Section 7(c)',
          '"Contract" names a theory of liability; not terms for government users.',
        ),
      ]),
      Q15: large
        ? cite(
            'c3-tencent-large-licence-territory',
            [
              'c3-ev-tencent-large-licence-territory',
              'c3-ev-tencent-large-licence-territory-2',
              'c3-ev-tencent-large-licence-territory-3',
            ],
            'Withholds the licence from the European Union; Exhibit A item 1 also forbids use outside the Territory.',
          )
        : video
          ? cite(
              'c3-tencent-video-licence-territory',
              [
                'c3-ev-tencent-video-licence-territory',
                'c3-ev-tencent-video-licence-territory-2',
              ],
              'Withholds the licence from the European Union, the United Kingdom and South Korea; Section 5(c) and Exhibit A item 1 forbid use outside the Territory.',
            )
          : st(
              id,
              'Q15',
              [
                p(
                  s,
                  'Preamble; Section 1(l); Section 5(c)',
                  'The agreement does not apply in the European Union, the United Kingdom and South Korea; the Territory excludes them, and use outside it is unlicensed.',
                ),
              ],
              'As in the HunyuanVideo edition (c3-tencent-video-licence-territory).',
            ),
      Q16: st(id, 'Q16', [
        p(
          s,
          'Section 8(b); Section 6(c)',
          'Tencent may terminate the agreement on breach; the licensee must then delete and stop using the works, and named sections survive. Licences end when the licensee sues alleging that the Materials or Outputs infringe its rights.',
        ),
      ]),
      Q17: pt(
        id,
        'Q17',
        [
          p(
            s,
            'Exhibit A, first line',
            'Tencent reserves the right to update the Acceptable Use Policy from time to time.',
          ),
        ],
        'Covers the exhibit only; the agreement states no right to change its own terms and does not say how an update binds.',
      ),
      Q18: st(id, 'Q18', [
        p(
          s,
          'Section 9(a)–(b)',
          'Governed by the laws of the Hong Kong Special Administrative Region of the People’s Republic of China (the UN Convention on Contracts for the International Sale of Goods excluded); a court of competent jurisdiction there has exclusive jurisdiction.',
        ),
      ]),
      Q19: nf(id, 'Q19', read, [
        sa(
          'Section 1(j); Section 7(a)',
          '"Training-enabling code" and "provide training for"; nothing on training data.',
        ),
      ]),
    });
  }
  draft('tencent', texts, sources, cells, {
    editions: T4.map((x) => ({
      inventory: 'Already in the dataset',
      decision: 'one text per dataset document; compared by tools.mjs cmp',
      text: x.id,
      note: '',
    })),
    changes: [
      {
        id: 'chg-tencent-hunyuan-video-2024-12',
        from: T4[0].id,
        to: T4[1].id,
        basis: 'document_comparison',
        derivation: 'inferred',
        questions: ['Q08', 'Q15'],
        summary:
          'The HunyuanVideo edition excludes the United Kingdom and South Korea as well as the European Union from the Territory, and forbids using the works to improve any other AI model rather than any other large language model.',
        premises: [
          'tools.mjs cmp of the two dataset sources, model names and dates masked: five changed lines.',
          'Each Tencent release carries its own copy for its own model; the later text does not replace the earlier one.',
        ],
        evidence: [],
      },
      {
        id: 'chg-tencent-hy3-preview-2026-04',
        from: T4[2].id,
        to: T4[3].id,
        basis: 'document_comparison',
        derivation: 'inferred',
        questions: ['Q05'],
        summary:
          'The Hy3 preview edition is renamed "Tencent Hy Community License Agreement" and adds a duty to disclose the actual provider to end users and to state that Tencent is not affiliated; the Acceptable Use Policy is dated December 30, 2025 with the same items.',
        premises: [
          'tools.mjs cmp of the A13B and Hy3 preview sources, names and dates masked: eight changed lines.',
        ],
        evidence: [],
      },
    ],
  });
}

// ================= 01.AI (Yi) =================
{
  const sV1 = 'c3-src-yi34b-license-v10',
    sV21 = 'c3-src-yi34b-license-v21',
    sC = 'c3-src-yi-commercial-licence-archive';
  const texts = [
    text({
      id: 'yi-licence-v1-0',
      ...base('01ai', 'yi-licence', 'Yi Series Models License Agreement'),
      label: 'Yi Series Models License Agreement, Version 1.0',
      dates: {
        printed: { date: '2023-11-01', label: 'Date of Release' },
        published: {
          date: '2023-11-01',
          precision: 'day',
          basis: 'printed date; Yi-34B LICENSE at e055d548, as in the dataset',
        },
      },
      expressions: [sV1],
      primary: sV1,
      notes:
        'Bilingual file: the English text is followed by a Chinese text (Yi系列模型许可协议, 版本【1.0】). Cells quote the English, as the dataset’s claims do.',
    }),
    text({
      id: 'yi-community-licence-v2-1',
      ...base('01ai', 'yi-licence', 'Yi Series Models License Agreement'),
      label: 'Yi Series Models Community License Agreement, Version 2.1',
      dates: {
        printed: { date: '2023-11-23', label: 'Date of Release' },
        published: {
          date: '2023-11-23',
          precision: 'day',
          basis: 'printed date; Yi-34B LICENSE at 3ace5f03, as in the dataset',
        },
      },
      expressions: [sV21],
      primary: sV21,
      rule3:
        'Against Version 1.0 (tools.mjs cmp): renamed "Community", the non-commercial limit removed, and commercial use obtained by registration under the Commercial License Agreement (23 changed lines, mostly numbering).',
      notes:
        'Bilingual file (Yi系列模型社区许可协议). Replaces Version 1.0 in the Yi-34B repository.',
    }),
    text({
      id: 'yi-commercial-licence-v1-0',
      ...base(
        '01ai',
        'yi-commercial-licence',
        'Yi Series Models Commercial License Agreement',
      ),
      label:
        'Yi Series Models Commercial License Agreement, V1.0 (零一万物 Yi 系列模型商用许可协议)',
      dates: {
        printed: { date: '2023-11-23', label: 'Release Date' },
        published: {
          date: '2023-11-23',
          precision: 'day',
          basis:
            'printed date; Internet Archive capture of 2023-12-05, as in the dataset',
        },
      },
      expressions: [sC],
      primary: sC,
      notes:
        'Bilingual page with an application form: English text, then Chinese. The dataset’s claims quote the Chinese; new cells paraphrase the English and quote the Chinese with a marked translation where they quote.',
    }),
  ];
  const sources = [
    src(sV1, texts[0].id),
    src(sV21, texts[1].id),
    src(sC, texts[2].id),
  ];
  const cells = [];
  for (const [i, t] of texts.slice(0, 2).entries()) {
    const id = t.id,
      s = t.primary,
      v1 = i === 0;
    const read =
      'Whole agreement in English (Sections 1–7); the Chinese text compared for the cited items.';
    withCells(cells, id, read, {
      Q01: st(
        id,
        'Q01',
        [
          q(
            s,
            'Under the title',
            v1
              ? 'Date of Release [November 1, 2023]'
              : 'Date of Release: November 23, 2023',
          ),
        ],
        `A release date, with "Version ${v1 ? '[1.0]' : '2.1'}".`,
      ),
      Q02: st(id, 'Q02', [
        q(
          s,
          'Section 2',
          'non-exclusive, global, non-transferable, non-sub-licensable, revocable, and royalty-free copyright license',
        ),
      ]),
      Q03: v1
        ? cite(
            'c3-01ai-yi-licence-v1-noncommercial',
            [
              'c3-ev-01ai-yi-licence-v1-noncommercial',
              'c3-ev-01ai-yi-licence-v1-noncommercial-2',
            ],
            'Forbids commercial use without the licensor’s prior written authorisation.',
          )
        : cite(
            'c3-01ai-yi-licence-v21-registration',
            [
              'c3-ev-01ai-yi-licence-v21-registration',
              'c3-ev-01ai-yi-licence-v21-registration-2',
            ],
            'Commercial use is licensed by registering under the Commercial License Agreement; the non-commercial limit of Version 1.0 is not in this text.',
          ),
      Q04: nf(id, 'Q04', read),
      Q05: st(
        id,
        'Q05',
        [
          p(
            s,
            'Section 2, restrictions 4 and 5',
            'The licensee must clearly attribute the source of the Yi models to the licensor, and indicate the substantial modifications made in derivatives.',
          ),
        ],
        'No fixed phrase or naming rule.',
      ),
      Q06: st(id, 'Q06', [
        p(
          s,
          'Section 2, restrictions 4 and 5',
          'A copy of the agreement must go to any third-party users of the models and derivatives, and the licensee may not enable third parties to violate the restrictions.',
        ),
      ]),
      Q07: st(id, 'Q07', [
        p(
          s,
          'Section 1, "Derivatives"; Section 2, restrictions 2 and 5',
          'Derivatives may be created, except for military or unlawful purposes; modifications must be indicated and may not breach the restrictions.',
        ),
      ]),
      Q08: v1
        ? cite(
            'c3-01ai-yi-licence-v1-derivatives',
            ['c3-ev-01ai-yi-licence-v1-derivatives'],
            'Brings models trained on synthetic data generated from the Yi models within Derivatives, which carry the restrictions; it does not forbid training other models.',
          )
        : st(
            id,
            'Q08',
            [
              p(
                s,
                'Section 1, "Derivatives"',
                'Derivatives include models created by transferring the Yi models’ weights or output patterns, including by generating synthetic data to train other models.',
              ),
            ],
            'As in Version 1.0 (c3-01ai-yi-licence-v1-derivatives).',
          ),
      Q09: nf(id, 'Q09', read, [
        sa(
          'Section 2, restriction 3; Section 4',
          'Use of output must not infringe third-party rights, and the licensor is not liable for risks of output results; no statement of who holds rights in outputs.',
        ),
      ]),
      Q10: nf(id, 'Q10', read),
      Q11: nf(id, 'Q11', read),
      Q12: v1
        ? cite(
            'c3-01ai-yi-licence-v1-laws',
            ['c3-ev-01ai-yi-licence-v1-laws-2'],
            'Forbids using, copying or distributing the models, or creating derivatives, for military purposes.',
          )
        : st(
            id,
            'Q12',
            [
              q(
                s,
                'Section 2, restriction 2',
                'You shall not, for military or unlawful purposes',
              ),
            ],
            'Forbids, as in Version 1.0 (c3-01ai-yi-licence-v1-laws).',
          ),
      Q13: nf(id, 'Q13', read, [
        sa(
          'Section 1, "Personal Information"; Section 4',
          'Personal information the models may contain; not surveillance or identification as a use.',
        ),
      ]),
      Q14: nf(id, 'Q14', read),
      Q15: nf(id, 'Q15', read, [
        sa(
          'Section 1, "Laws and Regulations"; Section 2, restriction 1',
          'Use must comply with the laws of mainland China and of other countries; names China as the source of law, not as a place excluded.',
        ),
      ]),
      Q16: st(id, 'Q16', [
        p(
          s,
          'Section 6',
          'The licensor may terminate the agreement if the licensee violates any term; the licensee must then stop using the models; Sections 4 and 5 survive.',
        ),
      ]),
      Q17: st(
        id,
        'Q17',
        [
          p(
            s,
            'Section 7',
            'The licensor reserves the right to update the agreement from time to time and will post the latest version at 01.ai.',
          ),
        ],
        'Does not say when an update binds.',
      ),
      Q18: st(id, 'Q18', [
        p(
          s,
          'Section 5',
          'Governed by the laws of mainland China (excluding Hong Kong, Macau and Taiwan); disputes go, after negotiation, to the People’s Court where the licensor is located.',
        ),
      ]),
      Q19: st(
        id,
        'Q19',
        [
          p(
            s,
            'Section 4',
            'The licensor complies with the law at all stages of model training, keeping data and algorithms lawful, authentic, accurate, objective and diverse; the models may contain personal information.',
          ),
        ],
        'A statement about training practice and personal data; names no source or cut-off.',
      ),
    });
  }
  {
    const t = texts[2],
      id = t.id,
      s = sC;
    const read =
      'Whole agreement in English (Sections 1–9 and Attachment 1) and the Chinese text for quoted items.';
    withCells(cells, id, read, {
      Q01: st(
        id,
        'Q01',
        [
          q(
            s,
            'English text, under the title',
            'Release Date: November 23, 2023',
          ),
        ],
        'A release date, with version "V1.0".',
      ),
      Q02: st(id, 'Q02', [
        p(
          s,
          'English text, Section 2',
          'A non-exclusive, global, non-transferable, non-sub-licensable licence, during the validity period in Attachment 1, to develop and provide services or products and develop derivatives for commercial purposes.',
        ),
      ]),
      Q03: st(
        id,
        'Q03',
        [
          p(
            s,
            'English text, Sections 2 and 3; Attachment 1',
            'The agreement licenses commercial use by a licensee who registers with the form; services built on the models must add substantial functionality and meet the restrictions of Section 3.',
          ),
        ],
        'A licence for commercial use, conditioned on registration and the restrictions.',
      ),
      Q04: nf(id, 'Q04', read),
      Q05: st(id, 'Q05', [
        p(
          s,
          'English text, Sections 3.8 and 9.5',
          'The licensee must indicate modifications in derivatives and attribute the model to 01.AI prominently; it is encouraged to mark products "Powered by Yi Series Models".',
        ),
      ]),
      Q06: nf(id, 'Q06', read, [
        sa(
          'English text, Section 9.1',
          'The licensee may not assign or transfer the agreement; the agreement has no terms for passing the models to recipients.',
        ),
      ]),
      Q07: st(id, 'Q07', [
        p(
          s,
          'English text, Sections 2.2, 3.8 and 6.3',
          'The licensee may develop derivatives for commercial purposes, must indicate its modifications, and owns the intellectual property in the derivatives within the licence’s scope.',
        ),
      ]),
      Q08: cite(
        'c4-quotations-yi-commercial-no-competing',
        ['c4-ev-quotations-yi-commercial-no-competing'],
        'Forbids developing competing products or technologies with substantially similar functions (Chinese text quoted; English text: "shall not develop competitive products or technologies with substantial similarity"). The definition of Derivatives also covers models trained on synthetic data from the Yi models.',
      ),
      Q09: nf(id, 'Q09', read, [
        sa(
          'English text, Sections 6.2 and 7.1',
          'The licensee owns the services and products it develops, and output results carry no warranty; no statement of who holds rights in outputs.',
        ),
      ]),
      Q10: nf(id, 'Q10', read),
      Q11: nf(id, 'Q11', read),
      Q12: cite(
        'c4-quotations-yi-commercial-no-military',
        ['c4-ev-quotations-yi-commercial-no-military'],
        'The licensee undertakes that services, products and derivatives are not used for military purposes (Chinese text quoted; English text: "shall not be used for military purposes").',
      ),
      Q13: nf(id, 'Q13', read, [
        sa(
          'English text, Section 7.4',
          '01.AI may report violations to the relevant authorities; this concerns 01.AI’s conduct, not a use of the model.',
        ),
      ]),
      Q14: nf(id, 'Q14', read, [
        sa(
          'English text, Sections 3.6 and 7.4',
          'National secrets and national-security data must not be shared with 01.AI, and 01.AI may report to authorities; neither sets terms for government users.',
        ),
      ]),
      Q15: nf(id, 'Q15', read, [
        sa(
          'English text, Section 3.6 (c4-quotations-yi-commercial-china-data)',
          'Data and content collected from China may not be shared with 01.AI; names China as the origin of data, not as a place where use is withheld.',
        ),
      ]),
      Q16: st(id, 'Q16', [
        p(
          s,
          'English text, Sections 5.1–5.3',
          '01.AI may terminate by written notice if use violates the agreement, others’ rights or the law, if the licensee takes legal action against 01.AI over the models, or to comply with law; the licensee must then stop using and destroy all copies.',
        ),
      ]),
      Q17: st(id, 'Q17', [
        p(
          s,
          'English text, Section 9.6',
          '01.AI reserves the right to update the agreement and the registration form periodically and will notify the licensee by email; rights already granted are not affected by an update.',
        ),
      ]),
      Q18: st(id, 'Q18', [
        p(
          s,
          'English text, Sections 8.1 and 8.2',
          'Governed by the laws of the People’s Republic of China (excluding Hong Kong, Macau and Taiwan); disputes go, after negotiation, to the People’s Court where 01.AI is located.',
        ),
      ]),
      Q19: st(id, 'Q19', [
        p(
          s,
          'English text, Sections 7.1 and 7.2',
          '01.AI complies with the law at all stages of model training, keeping data lawful and accurate; the model parameters are examples, and a licensee needing other models must train its own and comply with the datasets’ licences.',
        ),
      ]),
    });
  }
  draft('01ai', texts, sources, cells, {
    supersedes: [
      {
        newer: 'yi-community-licence-v2-1',
        older: 'yi-licence-v1-0',
        basis:
          'The Yi-34B repository’s LICENSE file was replaced by Version 2.1 (commit 3ace5f03).',
      },
    ],
    changes: [
      {
        id: 'chg-yi-community-licence-v2-1',
        from: 'yi-licence-v1-0',
        to: 'yi-community-licence-v2-1',
        basis: 'document_comparison',
        derivation: 'inferred',
        questions: ['Q03'],
        summary:
          'Version 2.1, renamed the Community License Agreement, drops the limit to non-commercial purposes and the requirement of prior written authorisation; commercial use is obtained by registering under the Commercial License Agreement. The military and unlawful-use restriction and the update clause are unchanged.',
        premises: [
          'tools.mjs cmp of the two dataset sources: 23 changed lines, most of them numbering.',
        ],
        evidence: [],
      },
    ],
  });
}

// ================= StepFun =================
{
  const s = 'c3-src-step5-license',
    id = 'stepfun-model-licence-1-0';
  const texts = [
    text({
      id,
      ...base('stepfun', 'stepfun-model-licence', 'StepFun Model License'),
      label: 'StepFun Model License 1.0 (Step-5-Preview, 2026)',
      dates: {
        printed: null,
        published: {
          date: '2026-10-13',
          precision: 'day',
          basis:
            'attested: Step-5-Preview LICENSE.txt at f3112587, as in the dataset; the text prints "Copyright (c) 2026 StepFun AI" (Q01)',
        },
      },
      expressions: [s],
      primary: s,
    }),
  ];
  const read = 'Whole licence (Sections 1–6).';
  const cells = [];
  withCells(cells, id, read, {
    Q01: nf(id, 'Q01', read, [
      sa(
        'Copyright line',
        '"Copyright (c) 2026 StepFun AI" is a copyright year, not labelled as the date of the licence (open question 3).',
      ),
    ]),
    Q02: st(id, 'Q02', [
      p(
        s,
        'Section 1',
        'A perpetual (subject to Section 5), worldwide, non-exclusive, no-charge, royalty-free licence to use, copy, distribute, sublicense and modify the Model and create derivative works, and a patent licence of the same qualities.',
      ),
    ]),
    Q03: cite(
      'c3-stepfun-licence-commercial',
      [
        'c3-ev-stepfun-licence-commercial',
        'c3-ev-stepfun-licence-commercial-2',
      ],
      'Commercial use is permitted except that hardware makers and brand owners shipping the model as a device feature, and operators of a Model-as-a-Service business above the revenue threshold, need a separate commercial licence.',
    ),
    Q04: (t, qq) => ({
      text: t,
      question: qq,
      status: 'stated',
      passages: [
        ev('c3-ev-stepfun-licence-commercial-2'),
        ev('c3-ev-stepfun-licence-attribution'),
      ],
      cites: [
        { claim: 'c3-stepfun-licence-commercial' },
        { claim: 'c3-stepfun-licence-attribution' },
      ],
      note: 'Two thresholds: combined revenue above US$20 million over twelve months, for a Model-as-a-Service operator, requires a separate commercial licence; more than 100 million active users or US$20 million revenue in a month, for a commercial product, requires a displayed attribution (Q05).',
    }),
    Q05: (t, qq) => ({
      text: t,
      question: qq,
      status: 'stated',
      passages: [
        ev('c3-ev-stepfun-licence-attribution-2'),
        p(
          s,
          'Section 2(a)',
          'Distributors must keep copyright, patent, trademark and attribution notices, mark their modifications and include any NOTICE file and the model card or a link to it.',
        ),
      ],
      cites: [{ claim: 'c3-stepfun-licence-attribution' }],
      note: 'A displayed phrase above the threshold of Q04, and notices on redistribution.',
    }),
    Q06: st(id, 'Q06', [
      p(
        s,
        'Section 2(a)',
        'Whoever distributes the Model or a Derivative Work must provide a copy of the licence.',
      ),
    ]),
    Q07: st(id, 'Q07', [
      p(
        s,
        'Section 1, "Derivative Work"',
        'Derivative Works (fine-tuned, distilled, merged, quantised, pruned, further pre-trained or otherwise modified models containing a substantial part of the Model) may be created and distributed under the licence.',
      ),
    ]),
    Q08: cite(
      'c3-stepfun-licence-outputs',
      ['c3-ev-stepfun-licence-outputs'],
      'Does not forbid training other models; a model trained to a material extent on the Model’s outputs is deemed a Derivative Work, so the conditions apply to it.',
    ),
    Q09: nf(id, 'Q09', read, [
      sa(
        'Section 2(c)',
        '"Outputs" appear only in the internal-use exception; no statement of who holds rights in them.',
      ),
    ]),
    Q10: nf(id, 'Q10', read),
    Q11: nf(id, 'Q11', read),
    Q12: nf(id, 'Q12', read),
    Q13: nf(id, 'Q13', read),
    Q14: nf(id, 'Q14', read),
    Q15: nf(id, 'Q15', read, [
      sa(
        'Section 3',
        'The licensee must comply with laws including export control and sanctions; names no place or list.',
      ),
    ]),
    Q16: st(id, 'Q16', [
      p(
        s,
        'Section 5; Section 1',
        'Any material breach terminates the rights, which are reinstated if the breach is cured within 30 days of written notice or StepFun AI confirms reinstatement; the patent licence ends on patent litigation. Recipients who acquired copies lawfully before termination keep their rights.',
      ),
    ]),
    Q17: nf(id, 'Q17', read),
    Q18: nf(id, 'Q18', read, [
      sa(
        'Section 6',
        'The English version prevails over translations; no choice of law or forum.',
      ),
    ]),
    Q19: nf(id, 'Q19', read, [
      sa(
        'Section 2(c), "Model as a Service"',
        'Names a third party’s control over "training data"; nothing on the Model’s training data.',
      ),
    ]),
  });
  draft('stepfun', texts, [src(s, id)], cells);
}

// ================= MiniMax =================
{
  const s01 = 'c2-src-minimax-01-license',
    sM3 = 'c2-src-minimax-m3-license',
    sM2 = 'c2-src-minimax-m2-license-1113';
  const texts = [
    text({
      id: 'minimax-model-licence-2025',
      ...base(
        'minimax',
        'minimax-model-licence',
        'MiniMax Model License Agreement',
      ),
      label: 'MINIMAX MODEL LICENSE AGREEMENT (MiniMax-01, 2025)',
      dates: {
        printed: null,
        published: {
          date: '2025-01-15',
          precision: 'day',
          basis:
            'attested: MiniMax-01 LICENSE at d9539f73, as in the dataset; the text prints no date',
        },
      },
      expressions: [s01],
      primary: s01,
      notes:
        'The prohibited-uses list follows Section 8 without a heading; Section 2.b.iii names it the "Prohibited Uses Policy". Sections 4 and 5 (warranty and liability) were read and bear on no question.',
    }),
    text({
      id: 'minimax-m2-licence-2025-11',
      ...base(
        'minimax',
        'minimax-modified-mit',
        'MiniMax modified MIT License',
      ),
      label:
        'MIT License with MiniMax’s modification (MiniMax-M2, 13 November 2025)',
      dates: {
        printed: null,
        published: {
          date: '2025-11-13',
          precision: 'day',
          basis:
            'attested: MiniMax-M2 LICENSE at a01f06af (13 November 2025), as in the dataset; the text prints "Copyright 2025 MiniMax AI."',
        },
      },
      expressions: [sM2],
      primary: sM2,
      notes:
        'The same repository’s LICENSE of 27 October 2025 was the plain MIT License (a release statement under the shared MIT text).',
    }),
    text({
      id: 'minimax-community-licence-m3',
      ...base(
        'minimax',
        'minimax-community-licence',
        'MiniMax Community License',
      ),
      label: 'MINIMAX COMMUNITY LICENSE (MiniMax-M3, 2026)',
      dates: {
        printed: null,
        published: {
          date: '2026-06-13',
          precision: 'day',
          basis:
            'attested: MiniMax-M3 LICENSE at 81b23f9a, as in the dataset; the text prints "Copyright (c) 2026 MiniMax"',
        },
      },
      expressions: [sM3],
      primary: sM3,
    }),
  ];
  const cells = [];
  {
    const id = texts[0].id,
      s = s01,
      read =
        'Whole agreement (Sections 1–8) and the list of prohibited uses that follows.';
    withCells(cells, id, read, {
      Q01: nf(id, 'Q01', read),
      Q02: st(id, 'Q02', [
        p(
          s,
          'Section 2.a',
          'A non-exclusive, worldwide, non-transferable, royalty-free limited licence under MiniMax’s intellectual property to use, reproduce, distribute, copy, create derivative works of and modify the materials.',
        ),
      ]),
      Q03: st(
        id,
        'Q03',
        [
          p(
            s,
            'Section 2.a; Section 3',
            'The grant is not limited to non-commercial use; Section 3, "Additional Commercial Terms", requires a licence above a monthly-active-user threshold.',
          ),
        ],
        'Permitted, with the threshold of Q04.',
      ),
      Q04: cite(
        'c2-minimax-01-licence-mau',
        ['c2-ev-minimax-01-licence-mau'],
        'Measured on the release date for the products or services of the licensee or its affiliates; MiniMax may grant a licence in its sole discretion.',
      ),
      Q05: st(id, 'Q05', [
        p(
          s,
          'Section 2.b.i–ii',
          'Distributors must display "Built with MiniMax AI", put "MiniMax" at the beginning of the name of a distributed model trained or improved with the materials, and keep a fixed notice in a "Notice" file.',
        ),
      ]),
      Q06: st(id, 'Q06', [
        p(
          s,
          'Section 2.b.i',
          'Whoever distributes the materials, derivatives, or a product or service using them must provide a copy of the agreement.',
        ),
      ]),
      Q07: st(id, 'Q07', [
        p(
          s,
          'Section 2.a; Section 6.b',
          'Derivative works and modifications may be made; the licensee owns those it makes, subject to MiniMax’s ownership of the materials.',
        ),
      ]),
      Q08: cite(
        'c2-minimax-01-licence-no-improve',
        ['c2-ev-minimax-01-licence-no-improve'],
        'Forbids; no exception is stated for MiniMax’s own models. Section 2.b.i also sets a naming rule for distributed models trained with the materials.',
      ),
      Q09: nf(id, 'Q09', read, [
        sa(
          'Section 6.c',
          'Outputs are named in the litigation clause; no statement of who holds rights in them.',
        ),
      ]),
      Q10: st(
        id,
        'Q10',
        [
          p(
            s,
            'Section 2.b.iii',
            'Use must comply with applicable laws and adhere to the Prohibited Uses Policy for the materials, incorporated by reference; the list follows the agreement.',
          ),
        ],
        'Says nothing on changes to the policy.',
      ),
      Q11: nf(id, 'Q11', read),
      Q12: cite(
        'c2-minimax-01-licence-military',
        ['c2-ev-minimax-01-licence-military'],
        'Forbids. No exception is stated.',
      ),
      Q13: nf(id, 'Q13', read, [
        sa(
          'Prohibited uses, items 6 and 8',
          'Personally identifiable information and fully automated decisions affecting legal rights; not surveillance, identification or policing as named in the criterion.',
        ),
      ]),
      Q14: nf(id, 'Q14', read),
      Q15: nf(id, 'Q15', read, [
        sa(
          'Section 2.b.iii',
          'A duty to comply with trade-compliance laws; names no place or list.',
        ),
      ]),
      Q16: st(id, 'Q16', [
        p(
          s,
          'Section 7; Section 6.c',
          'MiniMax may terminate on breach; the licensee must then delete and stop using the materials, and Sections 2, 3 and 6 survive. Licences end if the licensee sues over the materials or outputs for infringement.',
        ),
      ]),
      Q17: nf(id, 'Q17', read),
      Q18: st(id, 'Q18', [
        p(
          s,
          'Section 8',
          'Governed by the laws of Singapore (the UN Convention on Contracts for the International Sale of Goods excluded); disputes go to arbitration administered by the Singapore International Arbitration Centre.',
        ),
      ]),
      Q19: nf(id, 'Q19', read),
    });
  }
  {
    const id = texts[1].id,
      s = sM2,
      read = 'Whole licence (MIT text and the modification paragraph).';
    withCells(cells, id, read, {
      Q01: nf(id, 'Q01', read, [
        sa(
          'Copyright line',
          '"Copyright 2025 MiniMax AI." is a copyright year (open question 3).',
        ),
      ]),
      Q02: st(id, 'Q02', [
        p(
          s,
          'Permission paragraph',
          'The MIT permission to deal in the Software without restriction, including to use, copy, modify, merge, publish, distribute, sublicense and sell copies.',
        ),
      ]),
      Q03: st(
        id,
        'Q03',
        [
          p(
            s,
            'Permission paragraph; modification',
            'Selling is permitted; commercial products above the threshold must display the model name.',
          ),
        ],
        'Permitted; no separate licence is required.',
      ),
      Q04: pt(
        id,
        'Q04',
        [
          q(
            s,
            'Modification paragraph',
            'more than 100 million monthly active users, or more than 30 million US dollars (or equivalent in other currencies) in annual recurring revenue',
          ),
        ],
        'A threshold for commercial products and services; passing it requires displaying "MiniMax M2" on the user interface, not a further licence.',
      ),
      Q05: st(id, 'Q05', [
        p(
          s,
          'Condition; modification paragraph',
          'The copyright and permission notices must be kept in copies, and commercial products above the threshold must prominently display "MiniMax M2" on their user interface.',
        ),
      ]),
      Q06: st(id, 'Q06', [
        p(
          s,
          'Condition',
          'The permission notice must be included in all copies or substantial portions.',
        ),
      ]),
      Q07: st(id, 'Q07', [
        p(
          s,
          'Permission paragraph; modification paragraph',
          'Modifying and merging are permitted; the display duty applies to derivative works too.',
        ),
      ]),
    });
  }
  {
    const id = texts[2].id,
      s = sM3,
      read =
        'Whole licence (permission paragraph, conditions 1–3, Appendix: Prohibited Uses, disclaimer).';
    withCells(cells, id, read, {
      Q01: nf(id, 'Q01', read, [
        sa(
          'Copyright line',
          '"Copyright (c) 2026 MiniMax" is a copyright year (open question 3).',
        ),
      ]),
      Q02: st(id, 'Q02', [
        p(
          s,
          'Permission paragraph',
          'Permission free of charge to deal in the Software for non-commercial purposes, including to use, copy, modify, merge, publish, distribute, sublicense and provide copies, subject to the conditions; commercial use is governed by condition 2.',
        ),
      ]),
      Q03: cite(
        'c2-minimax-m3-licence-commercial',
        ['c2-ev-minimax-m3-licence-commercial'],
        'Commercial use requires the displayed phrase and, above the revenue threshold, MiniMax’s prior written authorisation; below it, a one-time notice. "Commercial Use" is defined in condition 3.',
      ),
      Q04: (t, qq) => ({
        text: t,
        question: qq,
        status: 'stated',
        passages: [
          p(
            s,
            'Condition 2.2',
            'Products and services generating more than 20 million US dollars (or the equivalent) in yearly revenue need a separate prior written authorisation from MiniMax; others send a one-time notice.',
          ),
        ],
        cites: [{ claim: 'c2-minimax-m3-licence-commercial' }],
        note: 'The claim cited records the same condition.',
      }),
      Q05: cite(
        'c2-minimax-m3-licence-commercial',
        ['c2-ev-minimax-m3-licence-commercial'],
        'Commercial use requires displaying "Built with MiniMax M3"; copies keep the copyright and permission notices (condition 1).',
      ),
      Q06: st(id, 'Q06', [
        p(
          s,
          'Condition 1',
          'The copyright and permission notices must be included in all copies or substantial portions.',
        ),
      ]),
      Q07: st(id, 'Q07', [
        p(
          s,
          'Permission paragraph; condition 3(iii)',
          'Modifying and merging are permitted; deploying post-trained, fine-tuned or otherwise modified versions for a commercial purpose is Commercial Use under condition 2.',
        ),
      ]),
      Q08: nf(id, 'Q08', read, [
        sa(
          'Condition 3(iii)',
          'Post-training or fine-tuning the Software itself; nothing on training another model with it or its outputs.',
        ),
      ]),
      Q10: nf(id, 'Q10', read, [
        sa(
          'Appendix: Prohibited Uses',
          'The prohibited uses are an appendix of the licence itself, not a separate policy incorporated by reference.',
        ),
      ]),
      Q12: st(
        id,
        'Q12',
        [
          q(
            s,
            'Appendix: Prohibited Uses, item 2',
            'Assist with, engage in or otherwise support any military purpose.',
          ),
        ],
        'Forbids. The MiniMax-01 agreement has a like item (c2-minimax-01-licence-military). No exception is stated.',
      ),
    });
  }
  draft(
    'minimax',
    texts,
    [src(s01, texts[0].id), src(sM2, texts[1].id), src(sM3, texts[2].id)],
    cells,
  );
}

// ================= Moonshot (Kimi) =================
{
  const sK2 = 'c2-src-kimi-k2-license',
    sK2T = 'c2-src-kimi-k2t-license',
    sK3 = 'c2-src-kimi-k3-license';
  const texts = [
    text({
      id: 'kimi-k2-licence',
      ...base('moonshot', 'kimi-licence', 'Kimi licence'),
      label:
        'Modified MIT License (Kimi K2, 2025; reissued for Kimi K2-Thinking)',
      dates: {
        printed: null,
        published: {
          date: '2025-07-11',
          precision: 'day',
          basis:
            'attested: Kimi-K2 initial commit (11 July 2025), as in the dataset; the text prints "Copyright (c) 2025 Moonshot AI"',
        },
      },
      expressions: [sK2, sK2T],
      primary: sK2,
      copies: [
        {
          source: sK2,
          issuedAs: 'Kimi-K2 LICENSE (GitHub)',
          attested: '2025-07-11 (d778e270)',
        },
        {
          source: sK2T,
          issuedAs: 'Kimi-K2-Thinking LICENSE (Hugging Face)',
          attested: '2025-11-06 (357b94ae)',
        },
      ],
      rule3:
        'The Kimi-K2-Thinking file is identical after normalisation, the model name "Kimi K2" included (tools.mjs cmp: 0 changed lines). The dataset holds it as a separate document, `kimi-k2-thinking-licence` (open question 6).',
    }),
    text({
      id: 'kimi-k3-licence',
      ...base('moonshot', 'kimi-licence', 'Kimi licence'),
      label: 'Kimi K3 License (2026)',
      dates: {
        printed: null,
        published: {
          date: '2026-07-27',
          precision: 'day',
          basis:
            'attested: Kimi-K3 LICENSE at 2496450e, as in the dataset; the text prints "Copyright (c) 2026 Moonshot AI"',
        },
      },
      expressions: [sK3],
      primary: sK3,
    }),
  ];
  const cells = [];
  {
    const id = texts[0].id,
      s = sK2,
      read = 'Whole licence (MIT text and the modification paragraph).';
    withCells(cells, id, read, {
      Q01: nf(id, 'Q01', read, [
        sa(
          'Copyright line',
          '"Copyright (c) 2025 Moonshot AI" is a copyright year (open question 3).',
        ),
      ]),
      Q02: st(id, 'Q02', [
        p(
          s,
          'Permission paragraph',
          'The MIT permission to deal in the Software without restriction, including to use, copy, modify, merge, publish, distribute, sublicense and sell copies.',
        ),
      ]),
      Q03: st(
        id,
        'Q03',
        [
          p(
            s,
            'Permission paragraph; modification',
            'Selling is permitted; commercial products above the threshold must display the model name.',
          ),
        ],
        'Permitted; no separate licence is required.',
      ),
      Q04: cite(
        'c2-moonshot-k2-licence-display',
        ['c2-ev-moonshot-k2-licence-display'],
        'A threshold (100 million monthly active users or US$20 million monthly revenue) whose consequence is a displayed name, not a further licence.',
        'partly',
      ),
      Q05: cite(
        'c2-moonshot-k2-licence-display',
        ['c2-ev-moonshot-k2-licence-display'],
        'Commercial products above the threshold must display "Kimi K2" on their user interface; copies keep the MIT notices.',
      ),
      Q06: st(id, 'Q06', [
        p(
          s,
          'Condition',
          'The permission notice must be included in all copies or substantial portions.',
        ),
      ]),
      Q07: st(id, 'Q07', [
        p(
          s,
          'Permission paragraph; modification paragraph',
          'Modifying and merging are permitted; the display duty applies to derivative works too.',
        ),
      ]),
    });
  }
  {
    const id = texts[1].id,
      s = sK3,
      read =
        'Whole licence (permission paragraph, Sections 1–5, contact line).';
    withCells(cells, id, read, {
      Q01: nf(id, 'Q01', read, [
        sa(
          'Copyright line',
          '"Copyright (c) 2026 Moonshot AI" is a copyright year (open question 3).',
        ),
      ]),
      Q02: st(id, 'Q02', [
        p(
          s,
          'Permission paragraph',
          'Permission free of charge to deal in the Software (weights, parameters, configuration files, inference and training code, documentation) without restriction, including to use, copy, modify, merge, publish, distribute, sublicense and sell copies, and to run, deploy, fine-tune and create derivative works.',
        ),
      ]),
      Q03: cite(
        'c2-moonshot-k3-licence-maas',
        [
          'c2-ev-moonshot-k3-licence-maas',
          'c2-ev-moonshot-k3-licence-maas-trigger',
        ],
        'Commercial use is permitted except that a Model-as-a-Service business above the revenue threshold needs a separate agreement; internal use and use through Moonshot AI’s products or certified partners are excepted (Section 4).',
      ),
      Q04: (t, qq) => ({
        text: t,
        question: qq,
        status: 'stated',
        passages: [
          ev('c2-ev-moonshot-k3-licence-maas-trigger'),
          p(
            s,
            'Section 3',
            'Commercial products or services above 100 million monthly active users or 20 million US dollars in monthly revenue must display "Kimi K3".',
          ),
        ],
        cites: [{ claim: 'c2-moonshot-k3-licence-maas' }],
        note: 'Two thresholds: aggregate revenue above 20 million US dollars over any twelve months, for a Model-as-a-Service business, requires a separate agreement; the users-or-revenue threshold of Section 3 requires a displayed name.',
      }),
      Q05: st(id, 'Q05', [
        p(
          s,
          'Sections 1 and 3',
          'Copies keep the copyright and permission notices; commercial products above the threshold must prominently display "Kimi K3" on their user interface.',
        ),
      ]),
      Q06: st(id, 'Q06', [
        p(
          s,
          'Section 1',
          'The copyright and permission notices must be included in all copies or substantial portions.',
        ),
      ]),
      Q07: st(id, 'Q07', [
        p(
          s,
          'Permission paragraph; Sections 2–3',
          'Fine-tuning, modifying and creating derivative works are permitted; both conditions apply to derivative works.',
        ),
      ]),
      Q08: nf(id, 'Q08', read, [
        sa(
          'Permission paragraph',
          'Permits fine-tuning the Software itself; nothing on training another model with it or its outputs.',
        ),
      ]),
      Q09: nf(id, 'Q09', read, [
        sa(
          'Sections 4 and 5',
          'Outputs appear in the internal-use exception and the disclaimer; no statement of who holds rights in them.',
        ),
      ]),
      Q19: nf(id, 'Q19', read, [
        sa(
          'Section 2, "Model as a Service"',
          'Names a third party’s control over "training data"; nothing on the model’s training data.',
        ),
      ]),
    });
  }
  draft(
    'moonshot',
    texts,
    [src(sK2, texts[0].id), src(sK2T, texts[0].id), src(sK3, texts[1].id)],
    cells,
    {
      editions: [
        {
          inventory: 'Already in the dataset',
          decision:
            'Kimi K2 and K2-Thinking: one edition with two copies (rule 3)',
          text: 'kimi-k2-licence',
          note: 'The dataset holds kimi-k2-thinking-licence as a separate document (open question 6).',
        },
      ],
    },
  );
}

// ================= iFlytek =================
{
  const s = 'c3-src-iflytekspark-13b-licence',
    id = 'iflytekspark-13b-licence';
  const texts = [
    text({
      id,
      ...base('iflytek', 'iflytek-spark-licence', 'iFlytek Spark licence'),
      label:
        '讯飞星火认知大模型-13B许可协议 (iFlytek Spark-13B licence agreement, 2024)',
      dates: {
        printed: null,
        published: {
          date: '2024-02-04',
          precision: 'day',
          basis:
            'attested: LICENSE_MODEL.md at a624f7f1 (Gitee), as in the dataset; the text prints no date',
        },
      },
      expressions: [s],
      primary: s,
      notes:
        'Chinese only. Quotations keep the Chinese; translations are the pack’s, marked as such.',
    }),
  ];
  const read = 'Whole agreement (preamble and Sections 一 to 八).';
  const cells = [];
  withCells(cells, id, read, {
    Q01: nf(id, 'Q01', read),
    Q02: cite(
      'c3-iflytek-spark-13b-licence-noncommercial',
      [
        'c3-ev-iflytek-spark-13b-licence-noncommercial',
        'c3-ev-iflytek-spark-13b-licence-noncommercial-2',
      ],
      'A non-exclusive, worldwide, non-transferable, royalty-free, limited copyright licence to copy, distribute, use and modify the model or its derivatives for non-commercial purposes (the dataset’s translation).',
    ),
    Q03: (t, qq) => ({
      text: t,
      question: qq,
      status: 'stated',
      passages: [
        ev('c3-ev-iflytek-spark-13b-licence-noncommercial-2'),
        ev('c3-ev-iflytek-spark-13b-licence-commercial'),
      ],
      cites: [
        { claim: 'c3-iflytek-spark-13b-licence-noncommercial' },
        { claim: 'c3-iflytek-spark-13b-licence-commercial' },
      ],
      note: 'Non-commercial use only; a licensee needing commercial use should contact the licensor in writing.',
    }),
    Q04: nf(id, 'Q04', read),
    Q05: st(id, 'Q05', [
      p(
        s,
        '三, b–d',
        'Modifications must carry prominent notices, copies must keep the licensor’s copyright notice, and the licensee may add its own copyright notice to its modifications (paraphrase of the Chinese).',
      ),
    ]),
    Q06: st(
      id,
      'Q06',
      [
        zh(
          s,
          '三, a',
          '您应向接收者提供本协议的原文副本，不得修改、部分展示本协议内容',
          'You shall provide recipients with a copy of the original text of this Agreement, and may not modify it or show only part of its content.',
        ),
      ],
      'Section 一.7 also says distribution must be accompanied by the full agreement and copyright notice.',
    ),
    Q07: st(id, 'Q07', [
      p(
        s,
        '一.6; 四.1–2',
        'Derivative models (works based on the model, or models created by continued pre-training, SFT, LoRA or other training) may be made; the licensee may claim the intellectual property in its own creative contribution, and the licensor keeps ownership of models it makes (paraphrase of the Chinese).',
      ),
    ]),
    Q08: st(
      id,
      'Q08',
      [
        p(
          s,
          '一.6',
          'Derivative models include models created by transferring the model’s weights, parameters, activations or output patterns to other models, including by generating synthetic data with the model to train other models to perform similarly (paraphrase of the Chinese).',
        ),
      ],
      'Brings models trained on the model’s synthetic data within derivative models, which carry the non-commercial limit; it does not forbid training other models.',
    ),
    Q09: nf(id, 'Q09', read, [
      sa(
        '四.4',
        'Outputs appear in the litigation clause; no statement of who holds rights in them.',
      ),
    ]),
    Q10: nf(id, 'Q10', read),
    Q11: nf(id, 'Q11', read),
    Q12: nf(id, 'Q12', read, [
      sa(
        '二.4 (c3-iflytek-spark-13b-licence-prohibited)',
        'Forbids acts that endanger national security and national unity; names no military, warfare or defence use.',
      ),
    ]),
    Q13: nf(id, 'Q13', read),
    Q14: nf(id, 'Q14', read, [
      sa(
        '二.4',
        '"国家安全" (national security) names a harm the licensee may not cause; not terms for government users.',
      ),
    ]),
    Q15: pt(
      id,
      'Q15',
      [
        zh(
          s,
          '八.1',
          '模型可能受到中国、美国或其他国家和地区的出口管制或限制',
          'The model may be subject to export controls or restrictions of China, the United States or other countries and regions.',
        ),
      ],
      'Names China and the United States as places whose export controls may apply, with a duty to comply with law (as in the Qwen agreements); it withholds no rights in a place.',
    ),
    Q16: st(id, 'Q16', [
      p(
        s,
        '六; 四.4',
        'The licensor may terminate on any breach; the licensee must then delete and stop using the model and derivatives, and the disclaimer and jurisdiction clauses survive. Licences end when the licensee sues claiming the model or its outputs infringe its rights (paraphrase of the Chinese).',
      ),
    ]),
    Q17: st(
      id,
      'Q17',
      [
        zh(
          s,
          '八.2',
          '经修订的协议一经公布后，立即自动生效。用户继续使用将被视为已接受了修改后的协议。',
          'The revised agreement takes effect automatically as soon as it is published. Continued use by the user is deemed acceptance of the modified agreement.',
        ),
        p(
          s,
          '八.2',
          'The licensor may formulate and modify the agreement from time to time, will update it in the model repository and notify users in a reasonable manner; users who disagree should stop using the model (paraphrase of the Chinese).',
        ),
      ],
      'A change binds on publication, and continued use counts as acceptance.',
    ),
    Q18: st(
      id,
      'Q18',
      [
        zh(
          s,
          '七',
          '受中华人民共和国大陆法律法规管辖',
          'governed by the laws and regulations of the mainland of the People’s Republic of China',
        ),
      ],
      'Disputes go to the competent People’s Court at the place of signing (Hefei High-tech Zone).',
    ),
    Q19: nf(id, 'Q19', read, [
      sa(
        '一.5',
        '"数据" is defined as data used for training, testing and generation; the text says nothing about the model’s own training data.',
      ),
    ]),
  });
  draft('iflytek', texts, [src(s, id)], cells);
}
