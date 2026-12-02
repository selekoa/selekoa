// Applies the adjudication of the cross-family check of 2026-11-27 to the
// drafts of research/model-release-terms/pack-2 (review note:
// review/model-release-terms-pack-2-adjudication-2026-11-27.md).
// Usage (from the repository root):
//   node research/model-release-terms/pack-2/adjudication-apply-2026-11-27.mjs
//   node research/model-release-terms/pack-2/build.mjs all
// Every change checks the value it replaces, so a second run stops with an
// error instead of applying anything twice. The Codex report files, the
// sealed verdicts file and the brief are not touched.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = dirname(fileURLToPath(import.meta.url));
const drafts = {};
const load = (g) =>
  (drafts[g] ??= JSON.parse(
    readFileSync(join(DIR, 'drafts', `${g}.json`), 'utf8'),
  ));
const fail = (m) => {
  throw new Error(m);
};
const cell = (g, text, q) =>
  load(g).cells.find((c) => c.text === text && c.question === q) ??
  fail(`no cell ${text}:${q}`);
const text = (g, id) =>
  load(g).texts.find((t) => t.id === id) ?? fail(`no text ${id}`);
const change = (g, id) =>
  load(g).changes.find((c) => c.id === id) ?? fail(`no change ${id}`);
const expect = (got, want, what) => {
  if (got !== want) fail(`${what}: expected ${want}, found ${got}`);
};
const readOf = (g, t) =>
  load(g).cells.find((c) => c.text === t && c.search?.read)?.search.read ??
  fail(`no search record for ${t}`);
const CHECK = 'cross-family check of 2026-11-27';
const ADJ = 'adjudication of 2026-11-27';

// 1. LLaMA (February 2023) Q15: stated -> partly (third reading).
{
  const c = cell('meta', 'meta-llama-licence-2023-02', 'Q15');
  expect(c.status, 'stated', c.text + ':Q15');
  c.status = 'partly';
  c.note =
    'Forbids, as an example of use that violates applicable law, accessing the Software Products from a country under U.S. embargo: a restriction by place that names no country and no list, so partly, as Pack 1 read Anthropic’s "unsupported locations". The same item names the EU General Data Protection Regulation and the California Consumer Privacy Act as laws not to violate, which is a duty to comply with law. ' +
    `The preparer read stated and the checker not found (${CHECK}, RT2-001); partly is the ${ADJ}.`;
}

// 2. Export-control notices naming China and the United States, Q15:
// partly -> not found (the checker's reading).
const exportNotice = [
  [
    'alibaba',
    'alibaba-tongyi-qianwen-licence-2023-08',
    'Section 5.a',
    'RT2-015',
  ],
  ['alibaba', 'alibaba-qwen-licence-2024-09', 'Section 5.a', 'RT2-016'],
  [
    'alibaba',
    'alibaba-tongyi-qianwen-research-licence-2023-11',
    'Section 4.a',
    'RT2-017',
  ],
  [
    'alibaba',
    'alibaba-qwen-research-licence-2024-09',
    'Section 4.a',
    'RT2-018',
  ],
  ['iflytek', 'iflytekspark-13b-licence', '八.1', 'RT2-042'],
];
for (const [g, t, locator, item] of exportNotice) {
  const c = cell(g, t, 'Q15');
  expect(c.status, 'partly', t + ':Q15');
  c.status = 'not-found';
  delete c.passages;
  c.search = {
    read: readOf(g, t),
    setAside: [
      {
        locator,
        reason:
          (g === 'iflytek'
            ? 'The model "may be subject to export controls or restrictions of China, the United States or other countries and regions" (the pack’s translation), and the user must comply with applicable laws: '
            : 'The Materials may be subject to export controls or restrictions in China, the United States or other countries or regions, and the licensee must comply with applicable laws: ') +
          'the passage names places whose law may apply, forbids no use in a place and names no list. That is the general duty to comply with law that the criterion excludes.',
      },
    ],
  };
  c.note = `The preparer read partly and the checker not found (${CHECK}, ${item}); not found is the ${ADJ}, as for the general export-law clauses of the Llama, Grok, Phi and StepFun texts.`;
}

// 3. Thresholds whose consequence is a displayed name, Q04: partly -> not
// found (the checker's reading).
const displayThreshold = [
  [
    'alibaba',
    'alibaba-qwen-community-licence-1-0-2026-08',
    'Condition 1',
    'Commercial products or services with more than 100,000,000 monthly active users or US$20,000,000 monthly revenue must display the model name prominently on their user interface (Q05): the consequence is a display duty, not a further licence or permission. The separate licence of condition 2 turns on the kind of business, not on a measure.',
    'RT2-019',
  ],
  [
    'minimax',
    'minimax-m2-licence-2025-11',
    'Modification paragraph',
    'Commercial products or services with more than 100 million monthly active users or more than 30 million US dollars annual recurring revenue must display "MiniMax M2" prominently on their user interface (Q05): the consequence is a display duty, not a further licence or permission.',
    'RT2-038',
  ],
  [
    'moonshot',
    'kimi-k2-licence',
    'LICENSE, final paragraph',
    'Commercial products or services with more than 100 million monthly active users or 20 million US dollars monthly revenue must display "Kimi K2" prominently on their user interface (Q05, which cites the dataset claim): the consequence is a display duty, not a further licence or permission.',
    'RT2-040',
  ],
];
for (const [g, t, locator, reason, item] of displayThreshold) {
  const c = cell(g, t, 'Q04');
  expect(c.status, 'partly', t + ':Q04');
  c.status = 'not-found';
  delete c.passages;
  delete c.cites;
  c.search = { read: readOf(g, t), setAside: [{ locator, reason }] };
  c.note = `The preparer read partly and the checker not found (${CHECK}, ${item}); not found is the ${ADJ}: the criterion asks for a further licence or permission.`;
}

// 4. Phi-2 research licence Q07: stated -> partly (the checker's reading).
{
  const c = cell(
    'microsoft',
    'microsoft-phi-2-research-licence-2023-12',
    'Q07',
  );
  expect(c.status, 'stated', c.text + ':Q07');
  c.status = 'partly';
  c.passages = [
    {
      source: 'ms1-hf',
      locator: 'Sections 1.a, 1.c, 1.d and 4',
      paraphrase:
        'Source code and data may be used and modified, and models used, for non-commercial research purposes only, and none may be distributed. Section 4 lets the licensee distribute its modifications of the Materials back to Microsoft, which then receives a perpetual, irrevocable, royalty-free licence to them and to derivatives for any purpose.',
    },
  ];
  c.note = `The text conditions modifications and derivatives (they may go only to Microsoft), but grants no express right to modify the models or to make or distribute derivative models: Section 1.c grants their use only, and Section 2 reserves all other rights. The preparer read stated and the checker partly (${CHECK}, RT2-077); partly is the ${ADJ}.`;
}

// 5. Grok 2 and xAI Community licences Q08: status unchanged (stated); the
// output clause of Section 4 is recorded beside the training ban.
for (const [t, src, item, scope] of [
  ['xai-grok-2-licence-2025-08-23', 'xa2-15248a41', 'RT2-022', 'Grok 2'],
  ['xai-grok-2-licence-2025-08-24', 'xa2-d60cbe26', 'RT2-023', 'Grok 2'],
  ['xai-community-licence-2025-11', 'xa2-daf4395a', 'RT2-024', 'xAI Materials'],
]) {
  const c = cell('xai', t, 'Q08');
  expect(c.status, 'stated', t + ':Q08');
  expect(c.passages.length, 1, t + ':Q08 passages');
  c.passages.push({
    source: src,
    locator: 'Section 4',
    paraphrase:
      t === 'xai-community-licence-2025-11'
        ? 'The agreement imposes no restrictions or obligations on any use, modification or sharing of outputs generated by using applicable model-related Materials.'
        : 'The agreement imposes no restrictions or obligations on any use, modification or sharing of outputs generated by using the Materials.',
  });
  c.note = `Forbids, except for modifications or fine-tuning of ${scope} permitted by the agreement. Section 4 says the agreement imposes no restrictions or obligations on the use of outputs, while Section 2.b names outputs in the training ban; the text does not reconcile the two, and the cell records both without resolving them (${CHECK}, ${item}).`;
}

// 6. Gemma: the April 2026 edition as published, the live copy's
// addresses as a later edit, and the March 2025 edition's Appendix.
{
  const t = text('google', 'google-gemma-terms-2026-04');
  expect(t.primary, 'g3-md', 'Gemma 2026-04 primary');
  t.primary = 'cap-g-20260402164009';
  t.expressions = [
    'cap-g-20260402164009',
    'cap-g-20261103151902',
    'g3-md',
    'g3-html',
  ];
  t.notes =
    'As published (captures of 2026-04-02 and 2026-11-03), it differs from the March 2025 edition’s latest wording (capture of 2025-12-10) in its date, a line above the date saying the terms apply to the models in the Appendix and that Gemma 4 has its own licence, and three more models in the Appendix (FunctionGemma, listed twice, T5Gemma 2 and TranslateGemma). Kept as a separate edition because Google dates it separately (Pack 1 decision 2). The cells are read from the capture of 2026-04-02.';
  t.silentEdits = `The copy served at gemma.ai on 2026-11-26 (g3-md, g3-html) gives the addresses of the terms and the policy as gemma.ai/resources/terms and gemma.ai/resources/prohibited_use_policy, where the captures of 2026-04-02 and 2026-11-03 give ai.google.dev addresses, under the same date. The edit is attested only after 2026-11-03 and is not dated; it bears on no question’s status (rule 4). Corrected at the ${ADJ} (checker, RT2-010 and RT2-049); the pack had dated the new addresses to April 2026.`;
  for (const c of load('google').cells.filter((c) => c.text === t.id))
    for (const p of c.passages ?? [])
      if (p.source === 'g3-md') p.source = 'cap-g-20260402164009';
  const ch = change('google', 'chg-google-gemma-terms-2026-04');
  expect(ch.summary.startsWith('The April 2026 edition moves'), true, ch.id);
  ch.summary =
    'The April 2026 edition says the terms apply to the models in the Appendix and that Gemma 4 has its own licence, and lists three more models. No question’s answer changes. The gemma.ai addresses of the live copy are a later, undated edit of this edition (its silent edits), not part of the April wording.';
  ch.premises = [
    'tools.mjs cmp of cap-g-20251210213937 and cap-g-20260402164009, from the date line to the archive note: the date and the Appendix entries differ; the Gemma 4 line stands above the date line in the April capture and is absent from the December one.',
    `tools.mjs cmp of cap-g-20260402164009 and g3-md: the two addresses and spacing differ. Corrected at the ${ADJ}: the pack’s premise compared the December 2025 capture with the live copy.`,
  ];
  const t25 = text('google', 'google-gemma-terms-2025-03');
  expect(
    t25.notes.endsWith(
      'The captures of 2025-03-27 and 2025-12-10 hold the same text.',
    ),
    true,
    t25.id + ' notes',
  );
  t25.notes = t25.notes.replace(
    'The captures of 2025-03-27 and 2025-12-10 hold the same text.',
    'The capture of 2025-12-10 holds the same terms with four more models in the Appendix (see its silent edits).',
  );
  t25.silentEdits = `Between the captures of 2025-03-27 and 2025-12-10 the Appendix gained Gemma 3n, EmbeddingGemma, T5Gemma and VaultGemma under the same date (16 entries, then 20). The edit bears on no question’s status (rule 4). Found at the ${ADJ}, after the checker noted Appendix changes under the March 2025 date (RT2-048); the pack had read the two captures as the same text.`;
  const ch25 = change('google', 'chg-google-gemma-terms-2025-03');
  ch25.premises.push(
    'The Appendix lists 16 models in the capture of 2025-03-27 and 20 in that of 2025-12-10, a silent edit of this edition.',
  );
  const om = load('google').omissions;
  const i = om.findIndex((o) => o.startsWith('Captures between 2024-05-10'));
  if (i < 0) fail('Gemma capture omission');
  om[i] +=
    ' The sampled captures show that the Appendix changed under an unchanged date (silent edits of the March 2025 edition), so further unrecorded Appendix states are possible.';
}

// 7. Change records and notes that asserted legal succession.
{
  const ch = change('meta', 'chg-meta-llama-3-1-licence-2024-07');
  expect(ch.summary.endsWith('"Built with Llama" and "Llama".'), true, ch.id);
  ch.summary = ch.summary.replace(
    /\.$/,
    '. The duty to pass on the agreement and display the phrase now attaches to a product or service "that contains" the materials, where the Llama 3 licence said one "that uses" them.',
  );
  ch.premises.push(
    `The narrower product wording of Section 1.b.i was added at the ${ADJ} (checker, RT2-045).`,
  );
  const succession = [
    [
      'meta',
      'chg-meta-llama-3-licence-2024-04',
      'Each generation’s licence governs its own models; the later licence does not replace the earlier one.',
      'Each generation’s licence ships with its own models; no statement by Meta that the later licence replaces the earlier one for earlier models was located, and whether grants under the earlier licence were withdrawn is not established.',
    ],
    [
      'alibaba',
      'chg-alibaba-qwen-licence-2024-09',
      'The 2023 agreement stays in force for the models released under it; the 2024 agreement is a new licence for new models, not a revision.',
      'Each agreement ships with the models released under it (separate model-release copies); no statement by Alibaba that the 2024 agreement replaces the 2023 one for earlier models was located, and whether grants under the earlier agreement were withdrawn is not established.',
    ],
    [
      'tencent',
      'chg-tencent-hunyuan-video-2024-12',
      'Each Tencent release carries its own copy for its own model; the later text does not replace the earlier one.',
      'Each Tencent release carries its own copy for its own model; no statement by Tencent that the later text replaces the earlier one was located, and whether grants under the earlier text were withdrawn is not established.',
    ],
  ];
  for (const [g, id, from, to] of succession) {
    const c = load(g).changes.find((x) => x.premises?.includes(from));
    const k = c?.premises.indexOf(from) ?? -1;
    if (k < 0) fail(`premise not found in ${g}: ${from}`);
    if (c.id !== id) console.log(`note: premise found in ${c.id}, not ${id}`);
    c.premises[k] = to;
  }
  const q24 = text('alibaba', 'alibaba-qwen-licence-2024-09');
  expect(
    q24.notes,
    'Each Qwen generation’s licence governs that generation’s models; the 2024 text does not replace the 2023 one, so there is no supersession.',
    q24.id + ' notes',
  );
  q24.notes =
    'Each Qwen generation’s licence ships with that generation’s models; no statement that the 2024 text replaces the 2023 one was located, so no supersession is recorded.';
  const m32 = text('meta', 'meta-llama-3-2-licence-2024-09');
  expect(
    m32.notes,
    'Copies are not successive and none replaces another: each generation’s licence governs that generation’s models.',
    m32.id + ' notes',
  );
  m32.notes =
    'Copies are not successive: each ships with its own generation’s models, and no statement by Meta that a later copy replaces an earlier one was located.';
  const x = change('xai', 'chg-xai-grok-2-licence-2025-08-24');
  x.summary +=
    ' Section 7 still terminates the licence on exceeding "the permitted commercial threshold", which the text no longer states.';
}

// 8. Qwen-Image-2.1: the research agreement of 20 September 2026, a new
// edition (checker's Part D).
{
  const d = load('alibaba');
  const ID = 'alibaba-qwen-research-licence-2026-09';
  if (d.texts.some((t) => t.id === ID)) fail(`${ID} exists`);
  const basis =
    'printed date; the file was created on 2026-09-18 (f52e6a52), two days before the printed date, and is unchanged at d26bb612 (2026-09-30)';
  d.texts.push({
    id: ID,
    inventory: ['Qwen-Image-2.1'],
    family: 'alibaba-qwen-research-licence',
    familyLabel: 'Qwen research licence',
    developer: 'alibaba',
    kind: 'licence',
    subtype: 'Licence',
    status: 'confirmed',
    readWith: [],
    label: 'Qwen RESEARCH LICENSE AGREEMENT (Qwen-Image-2.1, 2026)',
    dates: {
      printed: {
        date: '2026-09-20',
        label: 'Qwen RESEARCH LICENSE AGREEMENT Release Date',
      },
      published: { date: '2026-09-20', precision: 'day', basis },
    },
    expressions: ['qi21-hf-f52e6a52', 'qi21-hf'],
    primary: 'qi21-hf-f52e6a52',
    rule3:
      'Against the 2024 research agreement (q6-hf), eleven changed lines: the licensor becomes Hangzhou Tongyi Laboratory Technology Co., Ltd. instead of Alibaba Cloud; "Qwen" adds diffusion models; Section 2.b forbids commercial use without a separate commercial licence and gives an address for requests; redistribution is made subject to Section 2; the notice names the new licensor and the year 2026; a new Section 4.c forbids "Qwen" as the primary name of derivative works or products. Its own edition. The files at f52e6a52 and d26bb612 are byte-identical.',
    notes: `Released with the Qwen-Image-2.1 image model; the repository metadata names the licence qwen-research, as for the 2024 text. Each text ships with its own models; no statement that it replaces the 2024 text was located, so no supersession is recorded. Found by the checker (${CHECK}, Part D) and answered at the ${ADJ}.`,
  });
  const src = (key, sha, date) => ({
    key,
    text: ID,
    title: `Qwen RESEARCH LICENSE AGREEMENT (Release Date: September 20, 2026), Qwen/Qwen-Image-2.1 LICENSE at ${sha.slice(0, 8)}`,
    publisher: 'Hangzhou Tongyi Laboratory Technology Co., Ltd. (Qwen)',
    url: `https://huggingface.co/Qwen/Qwen-Image-2.1/raw/${sha}/LICENSE`,
    commit: {
      repo: 'huggingface.co/Qwen/Qwen-Image-2.1',
      sha,
      path: 'LICENSE',
      date,
    },
    archive: null,
    language: 'en',
  });
  d.sources.push(
    src(
      'qi21-hf-f52e6a52',
      'f52e6a529129fff6a994469561673ea45a84043d',
      '2026-09-18',
    ),
    src('qi21-hf', 'd26bb61231c349cf6b7896fa83353113880e1ba3', '2026-09-30'),
  );
  const S = 'qi21-hf-f52e6a52';
  const READ =
    'Whole agreement (Sections 1–9, Section 9 being "Other Terms and Conditions").';
  const nf = (q, setAside = [], note) => ({
    text: ID,
    question: q,
    status: 'not-found',
    search: { read: READ, setAside },
    ...(note ? { note } : {}),
  });
  const st = (q, passages, note) => ({
    text: ID,
    question: q,
    status: 'stated',
    passages: passages.map((p) => ({ source: S, ...p })),
    ...(note ? { note } : {}),
  });
  d.cells.push(
    st(
      'Q01',
      [
        {
          locator: 'Line under the title',
          quote:
            'Qwen RESEARCH LICENSE AGREEMENT Release Date: September 20, 2026',
        },
      ],
      'A release date.',
    ),
    st('Q02', [
      {
        locator: 'Section 2.a',
        quote:
          'non-exclusive, worldwide, non-transferable and royalty-free limited license',
      },
      {
        locator: 'Section 2.a',
        paraphrase:
          'The licence is granted under the licensor’s intellectual property or other rights embodied in the Materials, to use, reproduce, distribute, copy, create derivative works of and modify them, for non-commercial purposes only.',
      },
    ]),
    st(
      'Q03',
      [
        {
          locator: 'Section 1.i; Section 2.a–b; Section 9.a',
          paraphrase:
            'The grant is for non-commercial purposes only, defined as research or evaluation purposes; the Materials may not be used for any commercial purpose without a separate commercial licence, to be requested at a named address, and use in ways the agreement does not expressly allow also needs a separate licence.',
        },
      ],
      'Forbids commercial use without a separate licence.',
    ),
    nf('Q04', [
      {
        locator: 'Section 2.b',
        reason:
          'Any commercial use needs a separate licence; no threshold is set.',
      },
    ]),
    st(
      'Q05',
      [
        {
          locator: 'Section 3.b–c; Section 4.b–c',
          paraphrase:
            'Modified files must carry prominent notices of the change, and copies must keep a "Notice" text file with a fixed sentence naming the Qwen RESEARCH LICENSE AGREEMENT and Hangzhou Tongyi Laboratory Technology Co., Ltd. as copyright holder. A distributed model created, trained, fine-tuned or improved with the Materials or their outputs must display "Built with Qwen" or "Improved using Qwen" in its product documentation. "Qwen" may not be the primary name or identifier of any derivative work or product; reasonable descriptive use is permitted.',
        },
      ],
      'A fixed notice, a displayed phrase and a naming rule: unlike the 2024 text, a derivative work or product may not take "Qwen" as its primary name.',
    ),
    st('Q06', [
      {
        locator: 'Section 3.a',
        paraphrase:
          'A distributor must give any other recipients of the Materials or derivative works a copy of the agreement.',
      },
    ]),
    st('Q07', [
      {
        locator: 'Section 3, opening and 3.d; Section 5.a',
        paraphrase:
          'Subject to the non-commercial grant, derivatives may be distributed with or without modifications, and the licensee may put its own copyright statement and different licence terms on its modifications or derivative works, provided its use otherwise complies with the agreement; as between the parties, the licensee owns the derivatives it makes.',
      },
    ]),
    st(
      'Q08',
      [
        {
          locator: 'Section 4.b',
          paraphrase:
            'A licensee who uses the Materials or their outputs or results to create, train, fine-tune or improve an AI model that is distributed or made available must display "Built with Qwen" or "Improved using Qwen" in the related product documentation.',
        },
      ],
      'Permits training or improving other AI models with the Materials and outputs, on a display condition, as the 2024 text does.',
    ),
    nf('Q09', [
      {
        locator: 'Section 5.c; Section 6.b–c',
        reason:
          'Outputs are named in the litigation clause and the disclaimers; no statement of who holds rights in them.',
      },
    ]),
    nf('Q10'),
    nf('Q11'),
    nf('Q12', [
      {
        locator: 'Section 6.d',
        reason:
          'The licensee must "defend, indemnify and hold harmless" the licensor: an indemnity, not defence use.',
      },
    ]),
    nf('Q13', [
      {
        locator: 'Section 4.c',
        reason:
          '"Qwen" may not be the primary name or "identifier" of a derivative work or product: a naming rule, not identification of people as a use.',
      },
    ]),
    nf('Q14', [
      {
        locator: 'Section 8.a',
        reason:
          'The UN Convention on Contracts for the International Sale of Goods is excluded; not terms for government users.',
      },
    ]),
    nf('Q15', [
      {
        locator: 'Section 4.a',
        reason:
          'The Materials may be subject to export controls or restrictions in China, the United States or other countries or regions, and the licensee must comply with applicable laws: the passage names places whose law may apply, forbids no use in a place and names no list. That is the general duty to comply with law that the criterion excludes.',
      },
    ]),
    st('Q16', [
      {
        locator: 'Section 7.b; Section 5.c',
        paraphrase:
          'The licensor may terminate the agreement if the licensee breaches any term; the licensee must then delete and stop using the Materials, and Sections 6 and 8 survive. Licences end when the licensee sues over the Materials or their outputs for intellectual-property infringement.',
      },
    ]),
    nf('Q17', [
      {
        locator: 'Section 3.b; Section 6.a',
        reason:
          'A distributor must mark files it "changed", and the licensor need not "update" the Materials; neither concerns changes to the agreement.',
      },
      {
        locator: 'Section 9.b',
        reason:
          'The licensor is not bound by additional or different terms communicated by the licensee unless expressly agreed; this concerns the licensee’s terms, not changes to the agreement.',
      },
    ]),
    st('Q18', [
      {
        locator: 'Section 8.a–b',
        paraphrase:
          'Governed by the laws of China (the UN Convention on Contracts for the International Sale of Goods excluded); the People’s Courts in Hangzhou City have exclusive jurisdiction.',
      },
    ]),
    nf('Q19', [
      {
        locator: 'Section 1.e (definition of the model); Section 6.a',
        reason:
          '"Training-enabling code" is among the Materials, and the licensor need not "provide training for" them; nothing on training data.',
      },
    ]),
  );
  d.published.push({
    text: ID,
    by: 'alibaba',
    date: '2026-09-20',
    precision: 'day',
    basis,
  });
  d.changes.push({
    id: 'chg-alibaba-qwen-research-licence-2026-09',
    from: 'alibaba-qwen-research-licence-2024-09',
    to: ID,
    basis: 'document_comparison',
    derivation: 'inferred',
    questions: ['Q03', 'Q05'],
    summary:
      'The research agreement of September 2026 names Hangzhou Tongyi Laboratory Technology Co., Ltd. as licensor instead of Alibaba Cloud, extends "Qwen" to diffusion models, states that commercial use needs a separate commercial licence (with an address for requests), makes redistribution subject to the non-commercial grant, and adds a rule that "Qwen" may not be the primary name of a derivative work or product. Q03 and Q05 stay stated; their passages change.',
    premises: [
      'tools.mjs cmp of q6-hf and qi21-hf: eleven changed lines.',
      'Each text ships with its own models (Qwen2.5-3B-Instruct, Qwen-Image-2.1); no statement that the 2026 text replaces the 2024 one was located.',
    ],
    evidence: [],
  });
  d.editions.push({
    inventory: 'Qwen-Image-2.1',
    decision: 'added at the adjudication: its own edition',
    text: ID,
    note: `Found by the checker (${CHECK}, Part D); reread and answered on all nineteen questions at the ${ADJ}.`,
  });
  const i = d.omissions.findIndex((o) =>
    o.startsWith('The Qwen-Image-2.1 licence file'),
  );
  if (i < 0) fail('Qwen-Image omission');
  d.omissions.splice(i, 1);
  const k = d.omissions.findIndex((o) =>
    o.startsWith('Qwen releases under the licences were not listed'),
  );
  d.omissions[k] +=
    ' The checker’s Part D found one more edition this way (Qwen-Image-2.1, added at the adjudication); other per-release files may differ.';
  const q6 = text('alibaba', 'alibaba-qwen-research-licence-2024-09');
  expect(
    q6.notes.includes('that file was not compared'),
    true,
    q6.id + ' notes',
  );
  q6.notes =
    'The Qwen-Image-2.1 file (2026), which carries the same metadata name, is a later text: `alibaba-qwen-research-licence-2026-09`.';
}

// 9. Plain CC BY-NC 4.0 as a shared licence, with Voxtral TTS as its
// release statement (checker's Part D).
{
  const d = load('shared');
  const ID = 'shared-cc-by-nc-4-0';
  if (d.texts.some((t) => t.id === ID)) fail(`${ID} exists`);
  d.texts.push({
    id: ID,
    inventory: ['shared'],
    family: 'cc-by-nc-4-0',
    familyLabel: 'Creative Commons Attribution-NonCommercial 4.0',
    developer: 'creative-commons',
    kind: 'licence',
    subtype: 'Licence',
    label:
      'Creative Commons Attribution-NonCommercial 4.0 International Public License (legal code without addendum)',
    dates: { printed: null, published: null },
    expressions: ['ccnc-txt', 'cap-ccnc-20260526082452'],
    primary: 'ccnc-txt',
    readWith: [],
    status: 'confirmed',
    notes: `One shared text, answered once: the legal code as Creative Commons publishes it, from the title of the public licence to the end of Section 8; the preamble ("Using Creative Commons Public Licenses") and the closing notice are not part of the licence and are not read. Undated: the legal code prints no date, and the pack records no edition date for it (as for MIT). Cohere’s licence (\`cohere-cc-by-nc-addendum-2024-03\`) prints the same legal code with an Acceptable Use Addendum, which is why its Q10 and its policy-read cells differ. Added at the ${ADJ} (checker, Part D).`,
  });
  const base = {
    text: ID,
    publisher: 'Creative Commons',
    language: 'en',
    slice: [
      'Creative Commons Attribution-NonCommercial 4.0 International Public',
      '(?<=legal processes of any jurisdiction or authority\\.)',
    ],
  };
  d.sources.push(
    {
      key: 'ccnc-txt',
      ...base,
      title:
        'Creative Commons Attribution-NonCommercial 4.0 International, legal code (plain text) as served on 2026-11-27',
      url: 'https://creativecommons.org/licenses/by-nc/4.0/legalcode.txt',
      archive: null,
    },
    {
      key: 'cap-ccnc-20260526082452',
      ...base,
      title:
        'Creative Commons Attribution-NonCommercial 4.0 International, legal code (plain text), Internet Archive capture of 2026-05-26',
      url: 'https://web.archive.org/web/20260526082452/https://creativecommons.org/licenses/by-nc/4.0/legalcode.txt',
      officialUrl:
        'https://creativecommons.org/licenses/by-nc/4.0/legalcode.txt',
      archive: {
        capture:
          'https://web.archive.org/web/20260526082452/https://creativecommons.org/licenses/by-nc/4.0/legalcode.txt',
        capturedAt: '2026-05-26',
        checked: true,
      },
    },
    {
      key: 'rel-voxtral-tts-readme',
      text: null,
      title: 'mistralai/Voxtral-4B-TTS-2603 model card (README.md) at b81be46c',
      publisher: 'Mistral AI',
      url: 'https://huggingface.co/mistralai/Voxtral-4B-TTS-2603/raw/b81be46c3777f88621676791b512bb01dc1cb970/README.md',
      commit: {
        repo: 'huggingface.co/mistralai/Voxtral-4B-TTS-2603',
        sha: 'b81be46c3777f88621676791b512bb01dc1cb970',
        path: 'README.md',
      },
      archive: null,
      language: 'en',
    },
  );
  const S = 'ccnc-txt';
  const READ = 'Whole licence (Sections 1–8 of the legal code).';
  const nf = (q, setAside = []) => ({
    text: ID,
    question: q,
    status: 'not-found',
    search: { read: READ, setAside },
  });
  const st = (q, passages, note) => ({
    text: ID,
    question: q,
    status: 'stated',
    passages: passages.map((p) => ({ source: S, ...p })),
    ...(note ? { note } : {}),
  });
  d.cells.push(
    nf('Q01', [
      {
        locator: 'Title; Section 1, "Effective Technological Measures"',
        reason:
          '"4.0" is the version of the Creative Commons licence and "December 20, 1996" the date of the WIPO Copyright Treaty; neither dates this text.',
      },
    ]),
    st('Q02', [
      {
        locator: 'Section 2.a.1',
        quote:
          'worldwide, royalty-free, non-sublicensable, non-exclusive, irrevocable license to exercise the Licensed Rights in the Licensed Material',
      },
      {
        locator: 'Section 2.a.1',
        paraphrase:
          'The licence covers reproducing and sharing the Licensed Material and producing, reproducing and sharing Adapted Material, for NonCommercial purposes only.',
      },
    ]),
    st(
      'Q03',
      [
        {
          locator: 'Section 1, "NonCommercial"',
          quote:
            'not primarily intended for or directed towards commercial advantage or monetary compensation',
        },
        {
          locator: 'Section 2.a.1',
          paraphrase: 'Every right is granted for NonCommercial purposes only.',
        },
      ],
      'Forbids commercial use under this licence; the licence names no separate commercial route.',
    ),
    nf('Q04', [
      {
        locator: 'Section 1, "NonCommercial"',
        reason: 'Commercial use is outside the grant; no threshold.',
      },
    ]),
    st(
      'Q05',
      [
        {
          locator: 'Section 3.a.1–2',
          paraphrase:
            'A licensee sharing the material, modified or not, must keep the creator identification, copyright notice, licence notice, disclaimer notice and link supplied with it, say whether it modified the material, and indicate the licence; it may do so in any reasonable manner.',
        },
      ],
      'Attribution in a reasonable manner; no fixed phrase and no naming rule.',
    ),
    st(
      'Q06',
      [
        {
          locator: 'Section 3.a.1(C); Section 2.a.5',
          paraphrase:
            'Shared material must include the text of, or a link to, the licence; every recipient automatically receives an offer from the licensor on the same terms, and no additional terms or technological measures may restrict a recipient’s exercise of the rights.',
        },
      ],
      'Recipients take the licence from the licensor directly.',
    ),
    st('Q07', [
      {
        locator:
          'Section 1, "Adapted Material"; Section 2.a.1(B); Section 3.a.4',
        paraphrase:
          'Adapted Material may be produced and shared for NonCommercial purposes; the licensee may apply its own Adapter’s License to its contributions, which must not prevent recipients from complying with this licence.',
      },
    ]),
    nf('Q08'),
    nf('Q09', [
      {
        locator: 'Section 2.b',
        reason:
          'Moral, patent and trademark rights are not licensed; nothing on outputs of the model.',
      },
    ]),
    nf('Q10'),
    nf('Q11'),
    nf('Q12'),
    nf('Q13', [
      {
        locator: 'Section 3.a.1',
        reason:
          '"Identification of the creator(s)" is an attribution duty; not identification of people as a use.',
      },
    ]),
    nf('Q14', [
      {
        locator: 'Section 8.d',
        reason:
          'Nothing limits privileges and immunities of the Licensor or the licensee, "including from the legal processes of any jurisdiction or authority"; not terms for government users.',
      },
    ]),
    nf('Q15', [
      {
        locator: 'Section 1, "Sui Generis Database Rights"',
        reason:
          'Names the EU database directive to define a kind of right; not an exclusion of a place.',
      },
    ]),
    st('Q16', [
      {
        locator: 'Section 6.a–c',
        paraphrase:
          'The rights terminate automatically if the licensee fails to comply; they are reinstated if the failure is cured within 30 days of discovering it, or by the licensor’s express reinstatement. The licensor may also offer the material on other terms or stop distributing it.',
      },
    ]),
    nf('Q17', [
      {
        locator: 'Section 7.a–b',
        reason:
          'The licensor is not bound by additional terms the licensee communicates; the licence states no right to change its own terms.',
      },
    ]),
    nf('Q18', [
      {
        locator: 'Section 8.d',
        reason:
          'Privileges and immunities of any jurisdiction are preserved; no choice of law or forum.',
      },
    ]),
    nf('Q19', [
      {
        locator: 'Section 1, "Sui Generis Database Rights"; Section 4',
        reason:
          'Database rights in the Licensed Material; nothing on the data the model was trained on.',
      },
    ]),
  );
  d.releases.push({
    id: 'rel-mistral-voxtral-tts',
    developer: 'mistral',
    release: 'Voxtral TTS (mistralai/Voxtral-4B-TTS-2603, 2026)',
    licence: ID,
    statement:
      'Model-card metadata gives "license: cc-by-nc-4.0"; the card says the reference voices are licensed under CC BY-NC 4 and that the model inherits that licence.',
    evidence: [
      {
        source: 'rel-voxtral-tts-readme',
        locator: 'Model-card metadata; "License" section',
        quote: 'Thus, this model inherits the same license.',
      },
    ],
    note: 'The repository holds no LICENSE file at b81be46c (HTTP 404 for the checker); the card links the Creative Commons deed, not the legal code, and adds a sentence of its own forbidding use that violates third parties’ rights. Added at the adjudication of 2026-11-27 (checker, Part D).',
  });
  const e =
    d.editions.find((x) => x.inventory === 'Shared open licences') ??
    fail('shared editions');
  e.decision =
    'Apache 2.0, MIT and (from the adjudication of 2026-11-27) the plain CC BY-NC 4.0 answered once each; releases recorded as release statements';
  e.text = 'shared-apache-2-0, shared-mit, shared-cc-by-nc-4-0';
  const j = d.omissions.findIndex((o) =>
    o.startsWith(
      'The Creative Commons Attribution-NonCommercial 4.0 licence without',
    ),
  );
  if (j < 0) fail('shared CC omission');
  d.omissions.splice(j, 1);
}

// 10. Omissions and notes of Mistral and Cohere.
{
  const m = load('mistral').omissions;
  const i = m.findIndex((o) =>
    o.startsWith('Other Mistral releases under per-release licence files'),
  );
  if (i < 0) fail('Mistral omission');
  m[i] =
    'Other Mistral releases under per-release licence files were not compared beyond the three listed in the inventory, except Voxtral TTS, whose model card applies the plain CC BY-NC 4.0 licence (release statement `rel-mistral-voxtral-tts`, added at the adjudication of 2026-11-27).';
  const k = m.findIndex((o) =>
    o.startsWith('Mistral’s Usage Policy is not read'),
  );
  m[k] +=
    ' Reread at the adjudication of 2026-11-27 in Pack 1’s source x8-251128: the policy "does not apply to … our open-source AI models and products"; the capture of the May 2025 edition (2025-06-04) has no such sentence.';
  const c = load('cohere').omissions;
  const a = c.findIndex((o) =>
    o.startsWith('Model cards of the Command R and Aya'),
  );
  if (a < 0) fail('Cohere omission');
  c[a] =
    'Model cards of the Command R releases that name this licence were not read; the Hugging Face repositories are gated. Not every Aya release uses it: the checker found Aya-101’s public card naming Apache 2.0 (2026-11-27); which Aya releases use this licence was not established.';
  const b = c.findIndex((o) =>
    o.startsWith(
      'The plain Creative Commons Attribution-NonCommercial 4.0 licence',
    ),
  );
  if (b < 0) fail('Cohere CC omission');
  c.splice(b, 1);
  const t = text('cohere', 'cohere-cc-by-nc-addendum-2024-03');
  t.notes +=
    ' The plain legal code without the addendum is the shared text `shared-cc-by-nc-4-0` (added at the adjudication of 2026-11-27).';
}

for (const [g, d] of Object.entries(drafts))
  writeFileSync(
    join(DIR, 'drafts', `${g}.json`),
    JSON.stringify(d, null, 2) + '\n',
  );
console.log(`updated drafts: ${Object.keys(drafts).join(', ')}`);
