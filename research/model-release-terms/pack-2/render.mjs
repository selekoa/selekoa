// Merge, verification record and readable pack for research/model-release-terms/pack-2
// (adapted from Pack 1's render.mjs).
// Called by build.mjs all.
process.argv.splice(2, 0, 'none');
const T = await import('../pack-1/tools.mjs');
process.argv.splice(2, 1);

const CHECK_DATE = '2026-11-26';
export const GROUP_LABEL = {
  meta: 'Meta',
  google: 'Google',
  mistral: 'Mistral AI',
  alibaba: 'Alibaba (Qwen)',
  deepseek: 'DeepSeek',
  openai: 'OpenAI',
  xai: 'xAI',
  cohere: 'Cohere',
  microsoft: 'Microsoft',
  shared: 'Shared open licences',
  tencent: 'Tencent',
  '01ai': '01.AI',
  stepfun: 'StepFun',
  minimax: 'MiniMax',
  moonshot: 'Moonshot AI',
  iflytek: 'iFlytek',
  shlab: 'Shanghai AI Laboratory',
};

function sliceWords(src) {
  let t = T.cachedText(src.key);
  if (t == null) return null;
  if (src.slice?.[0]) {
    const a = t.search(new RegExp(src.slice[0], 'i'));
    if (a >= 0) t = t.slice(a);
  }
  if (src.slice?.[1]) {
    const b = t.search(new RegExp(src.slice[1], 'i'));
    if (b >= 0) t = t.slice(0, b);
  }
  return T.words(t);
}

export function merge(drafts, Q) {
  const texts = drafts.flatMap((d) =>
    d.texts.map((t) => ({ group: d.group, ...t })),
  );
  const sources = drafts
    .flatMap((d) => d.sources)
    .map((s) => {
      const m = T.meta(s.key) ?? {};
      const n = sliceWords(s);
      return {
        ...s,
        finalUrl: m.finalUrl ?? null,
        httpStatus: m.httpStatus ?? null,
        sha256: m.sha256 ?? null,
        bytes: m.bytes ?? null,
        retrievedAt: (m.retrievedAt ?? '').slice(0, 10) || null,
        documentWords: {
          count: n,
          basis:
            s.slice?.[0] || s.slice?.[1]
              ? "words of the cached text between the source's slice markers (policy text without site navigation)"
              : 'words of the whole cached text',
        },
      };
    });
  const qOrder = Q.questions.map((q) => q.id);
  const tOrder = texts.map((t) => t.id);
  const cells = drafts
    .flatMap((d) => d.cells)
    .map((c) => ({ id: `${c.text}:${c.question}`, ...c }))
    .sort(
      (a, b) =>
        tOrder.indexOf(a.text) - tOrder.indexOf(b.text) ||
        qOrder.indexOf(a.question) - qOrder.indexOf(b.question),
    );
  const tag = (d, k) => (d[k] ?? []).map((x) => ({ group: d.group, ...x }));
  return {
    title: 'Model release terms, Pack 2: licences',
    status:
      'Candidate research pack outside application data. Machine-prepared by Claude (Opus 5.5) on 2026-11-26; cross-family check (Codex) on a sealed brief, 2026-11-27; adjudicated 2026-11-27, with its outcomes applied and two texts added. Not editorially accepted; no human review.',
    prepared: CHECK_DATE,
    checkDate: CHECK_DATE,
    scope: '../scope.md',
    questionSet: '../questions.json',
    rulesApplied: [
      'Rule 1 (edition date): the printed date first; otherwise a change-log, version-history or announcement date with its basis; otherwise the earliest commit or capture as an attested date.',
      'Rule 3 (one edition or two): texts re-issued for different models that differ only in model names, dates, link targets, reporting addresses, list markers and markdown are one edition with several copies (Meta). Successive versions that a publisher dates separately are separate editions even where the wording barely differs (Mistral 2025-02/05, xAI 2026-06/08).',
      "Rule 4 (silent edits): an edit under an unchanged printed date is one edition with a later attested wording unless it bears on a question's status; where it does (Anthropic 2024-06-26, Cohere C4AI April 2024), the later wording is its own edition with an attested or version-history date and a change record.",
      'Rule 2 (pairing): a licence cell that rests on the usage policy the licence incorporates names that admitted policy edition (`readWith`) and repeats a passage of the policy edition’s own cell (`policyCell`); the pairing is the policy edition served with the licence at its release (the same commit for Llama).',
      'Shared open licences (Apache 2.0, MIT, CC BY-NC 4.0) are one text each; a release under them is a release statement (`releases`), not a column of its own.',
      'Licences already in the dataset (R17c): a cell whose proposition an existing claim already records cites that claim (`cites`) and reuses its evidence passage, so nothing is recorded twice.',
    ],
    texts,
    sources,
    cells,
    published: drafts.flatMap((d) => tag(d, 'published')),
    supersedes: drafts.flatMap((d) => tag(d, 'supersedes')),
    changes: drafts.flatMap((d) => tag(d, 'changes')),
    editions: drafts.flatMap((d) => tag(d, 'editions')),
    releases: drafts.flatMap((d) => tag(d, 'releases')),
    omissions: drafts.flatMap((d) =>
      (d.omissions ?? []).map((text) => ({ group: d.group, text })),
    ),
    retrievalFailures: drafts.flatMap((d) =>
      (d.retrievalFailures ?? []).map((text) => ({ group: d.group, text })),
    ),
    draftersOpenQuestions: drafts.flatMap((d) =>
      (d.openQuestions ?? []).map((text) => ({ group: d.group, text })),
    ),
  };
}

export function verify(pack, r, absences) {
  const statuses = {};
  for (const c of pack.cells)
    statuses[c.status] = (statuses[c.status] ?? 0) + 1;
  return {
    checked: CHECK_DATE,
    method:
      "build.mjs check: every quotation matched against the cached text of its source between the source's slice markers after normalisation (Unicode compatibility forms, quotes, dashes, markdown emphasis, whitespace, case); at most 50 words per quote; per-edition budgets under the editorial policy (copies of one edition share its budget; a quote contained in another quote of the same edition counts once); structure (one cell per text and applicable question, passages on stated and partly cells, a search on not-found cells, passages only from the text's own expressions, loaded words); and, for each not-found cell, the matches of the standard search terms (terms.mjs) in the primary source with the number of passages set aside.",
    problems: r.problems,
    counts: {
      texts: pack.texts.length,
      licenceTexts: pack.texts.filter((t) => t.kind === 'licence').length,
      releases: pack.releases.length,
      cells: pack.cells.length,
      statuses,
      sources: pack.sources.length,
      published: pack.published.length,
      supersedes: pack.supersedes.length,
      changes: pack.changes.length,
      quotes: r.perQuote.length,
    },
    budgets: r.budgets,
    quotes: r.perQuote,
    absences,
  };
}

const SYM = {
  stated: '●',
  partly: '◐',
  'not-found': '○',
  'not-applicable': '–',
  'not-retrieved': '?',
};
const esc = (s) =>
  String(s ?? '')
    .replace(/\|/g, '\\|')
    .replace(/\n/g, ' ');

export function render(pack, Q, r) {
  const qs = Q.questions;
  const out = [];
  out.push(`# ${pack.title}`, '', pack.status, '');
  out.push(
    'Generated by `build.mjs all` from `drafts/`; corrections go in the drafts. Symbols: ● stated, ◐ partly, ○ not found, – not applicable, ? not retrieved; ᴾ the cell rests on the incorporated policy edition (`readWith`). The grid compares and does not rank; symbols are not to be summed.',
    '',
  );
  out.push(
    '## Overview: commercial use, threshold, training, policy, weapons, military, surveillance, government users, places',
    '',
  );
  const OV = ['Q03', 'Q04', 'Q08', 'Q10', 'Q11', 'Q12', 'Q13', 'Q14', 'Q15'];
  out.push(
    `| Developer | Text | Date | ${OV.join(' | ')} |`,
    `| --- | --- | --- | ${OV.map(() => '---').join(' | ')} |`,
  );
  const cellBy = new Map(pack.cells.map((c) => [c.id, c]));
  for (const t of pack.texts) {
    const d =
      t.dates?.printed?.date ??
      t.dates?.effective?.date ??
      t.dates?.published?.date ??
      '';
    out.push(
      `| ${GROUP_LABEL[t.group]} | ${esc(t.label)} | ${d} | ${OV.map((q) => (SYM[cellBy.get(`${t.id}:${q}`)?.status] ?? '–') + (cellBy.get(`${t.id}:${q}`)?.readWith ? 'ᴾ' : '')).join(' | ')} |`,
    );
  }
  out.push('');
  for (const g of Object.keys(GROUP_LABEL)) {
    const ts = pack.texts.filter((t) => t.group === g);
    if (!ts.length) continue;
    out.push(`## ${GROUP_LABEL[g]}`, '');
    for (const t of ts) {
      out.push(`### ${t.label}`, '');
      out.push(
        `- ID \`${t.id}\`; column \`${t.family}\` (${t.familyLabel}); ${t.kind}; inventory ${t.inventory.join(', ')}; ${t.status}.`,
      );
      const dd = t.dates ?? {};
      if (dd.printed)
        out.push(`- Printed date: ${dd.printed.date} (${dd.printed.label}).`);
      else out.push('- Printed date: none.');
      if (dd.effective)
        out.push(`- Effective: ${dd.effective.date} (${dd.effective.basis}).`);
      if (dd.published)
        out.push(`- Issued: ${dd.published.date} (${dd.published.basis}).`);
      out.push(
        `- Expressions: ${t.expressions.map((e) => `\`${e}\``).join(', ')}; primary \`${t.primary}\`.`,
      );
      if (t.readWith?.length)
        out.push(
          `- Read with: ${t.readWith.map((x) => `\`${x}\``).join(', ')}. ${t.pairing ?? ''}`,
        );
      if (t.datasetDocument)
        out.push(`- In the dataset as \`${t.datasetDocument}\`.`);
      if (t.rule3) out.push(`- Rule 3: ${t.rule3}`);
      if (t.silentEdits) out.push(`- Silent edits: ${t.silentEdits}`);
      if (t.notes) out.push(`- Note: ${t.notes}`);
      const b = r.budgets[t.id];
      if (b)
        out.push(
          `- Quotation: ${b.used} of ${b.limit} words (primary text ${b.documentWords} words).`,
        );
      out.push(
        '',
        '| Q | Question | Status | Passage | Note |',
        '| --- | --- | --- | --- | --- |',
      );
      for (const qq of qs) {
        const c = cellBy.get(`${t.id}:${qq.id}`);
        if (!c) continue;
        const pass = (c.passages ?? [])
          .map((p) =>
            p.quote
              ? `“${p.quote}” (${p.locator}; \`${p.source}\`)`
              : `[paraphrase] ${p.paraphrase} (${p.locator})`,
          )
          .join(' / ');
        const via = [
          c.readWith
            ? `Read with \`${c.readWith}\` (cell \`${c.policyCell}\`).`
            : '',
          c.cites?.length
            ? `Cites ${c.cites.map((x) => `\`${x.claim}\``).join(', ')}.`
            : '',
        ]
          .filter(Boolean)
          .join(' ');
        const search =
          c.status === 'not-found'
            ? `Read: ${c.search.read}${c.search.setAside?.length ? ' Set aside: ' + c.search.setAside.map((s) => `${s.locator}: ${s.reason}`).join(' ') : ''}`
            : '';
        out.push(
          `| ${qq.id} | ${qq.short} | ${SYM[c.status]} ${c.status} | ${esc(pass)} | ${esc([c.note, via, search].filter(Boolean).join(' '))} |`,
        );
      }
      out.push('');
    }
  }
  out.push(
    '## Change records',
    '',
    '| ID | From | To | Basis | Questions | Summary |',
    '| --- | --- | --- | --- | --- | --- |',
  );
  for (const c of pack.changes)
    out.push(
      `| \`${c.id}\` | \`${c.from}\` | \`${c.to}\` | ${c.basis} (${c.derivation}) | ${c.questions.join(', ') || '—'} | ${esc(c.summary)} |`,
    );
  out.push(
    '',
    '## Supersession',
    '',
    '| Newer | Older | Basis |',
    '| --- | --- | --- |',
  );
  for (const s of pack.supersedes)
    out.push(`| \`${s.newer}\` | \`${s.older}\` | ${esc(s.basis)} |`);
  out.push(
    '',
    '## Inventory decisions',
    '',
    '| Group | Inventory | Decision | Texts | Note |',
    '| --- | --- | --- | --- | --- |',
  );
  for (const e of pack.editions)
    out.push(
      `| ${e.group} | ${esc(e.inventory)} | ${esc(e.decision)} | ${esc(e.text ?? '—')} | ${esc(e.note)} |`,
    );
  out.push(
    '',
    '## Release statements (shared licences)',
    '',
    '| ID | Developer | Release | Licence | Statement | Note |',
    '| --- | --- | --- | --- | --- | --- |',
  );
  for (const r of pack.releases)
    out.push(
      `| \`${r.id}\` | ${GROUP_LABEL[r.developer] ?? r.developer} | ${esc(r.release)} | \`${r.licence}\` | ${esc(r.statement)} | ${esc(r.note ?? '')} |`,
    );
  out.push('', '## Omissions', '');
  for (const o of pack.omissions) out.push(`- (${o.group}) ${o.text}`);
  out.push('', '## Retrieval failures', '');
  for (const o of pack.retrievalFailures) out.push(`- (${o.group}) ${o.text}`);
  out.push('', "## Drafters' open questions", '');
  for (const o of pack.draftersOpenQuestions)
    out.push(`- (${o.group}) ${o.text}`);
  out.push(
    '',
    '## Sources',
    '',
    '| Key | Text | Title | Address | HTTP | SHA-256 | Words | Retrieved |',
    '| --- | --- | --- | --- | --- | --- | --- | --- |',
  );
  for (const s of pack.sources)
    out.push(
      `| \`${s.key}\` | ${s.text ? `\`${s.text}\`` : '—'} | ${esc(s.title)} | ${s.url} | ${s.httpStatus} | \`${(s.sha256 ?? '').slice(0, 16)}…\` | ${s.documentWords.count} | ${s.retrievedAt} |`,
    );
  out.push('');
  return out.join('\n');
}
