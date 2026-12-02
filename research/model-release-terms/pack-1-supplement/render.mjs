// Merge, verification record and readable pack for research/model-release-terms/pack-1-supplement
// (Pack 1's render.mjs with the supplement's title, status and date).
// Called by build.mjs all.
process.argv.splice(2, 0, 'none');
const T = await import('../pack-1/tools.mjs');
process.argv.splice(2, 1);

const CHECK_DATE = '2026-11-25';
const GROUP_LABEL = {
  meta: 'Meta',
  google: 'Google',
  mistral: 'Mistral AI',
  openai: 'OpenAI',
  anthropic: 'Anthropic',
  xai: 'xAI',
  cohere: 'Cohere',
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
    title:
      'Model release terms, Pack 1 supplement: three texts found by the cross-family check',
    status:
      'Candidate research pack outside application data. Machine-prepared by Claude (Opus 5.5) on 2026-11-25; same-family audit recorded in audit.md; cross-family check (Codex) on a sealed brief, adjudicated; maintainer decisions of 2026-11-25 applied (adjudication-apply-2026-11-25.py). Not editorially accepted; no human review.',
    prepared: CHECK_DATE,
    checkDate: CHECK_DATE,
    scope: '../scope.md',
    questionSet: '../questions.json',
    rulesApplied: [
      "Pack 1's rules 1, 3 and 4, unchanged (see ../pack-1/pack.json rulesApplied).",
      'Rule 1 (edition date): the printed date first; otherwise a version-history or announcement date with its basis; otherwise the earliest capture as an attested date.',
      "Rule 3 (one edition or two): Anthropic's version history lists three versions of its supported-regions page; each is one edition. Changes to the place lists under one version-history date are silent edits of that edition.",
      "Rule 4 (silent edits): an edit under an unchanged date is one edition with a later attested wording unless it bears on a question's status. None of the edits found here changes a status; each is recorded on its text.",
    ],
    texts,
    sources,
    cells,
    published: drafts.flatMap((d) => tag(d, 'published')),
    supersedes: drafts.flatMap((d) => tag(d, 'supersedes')),
    changes: drafts.flatMap((d) => tag(d, 'changes')),
    editions: drafts.flatMap((d) => tag(d, 'editions')),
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
      policyTexts: pack.texts.filter((t) => t.kind === 'policy').length,
      statementTexts: pack.texts.filter((t) => t.kind !== 'policy').length,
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
    'Generated by `build.mjs all` from `drafts/`; corrections go in the drafts. Symbols: ● stated, ◐ partly, ○ not found, – not applicable. The grid compares and does not rank; symbols are not to be summed.',
    '',
  );
  out.push(
    '## Overview: weapons, military, surveillance, government users and places',
    '',
  );
  out.push(
    '| Developer | Text | Kind | Date | Q11 | Q12 | Q13 | Q14 | Q15 |',
    '| --- | --- | --- | --- | --- | --- | --- | --- | --- |',
  );
  const cellBy = new Map(pack.cells.map((c) => [c.id, c]));
  for (const t of pack.texts) {
    const d =
      t.dates?.printed?.date ??
      t.dates?.effective?.date ??
      t.dates?.published?.date ??
      '';
    out.push(
      `| ${GROUP_LABEL[t.group]} | ${esc(t.label)} | ${t.kind} | ${d} | ${['Q11', 'Q12', 'Q13', 'Q14', 'Q15'].map((q) => SYM[cellBy.get(`${t.id}:${q}`)?.status] ?? '–').join(' | ')} |`,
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
        const search =
          c.status === 'not-found'
            ? `Read: ${c.search.read}${c.search.setAside?.length ? ' Set aside: ' + c.search.setAside.map((s) => `${s.locator}: ${s.reason}`).join(' ') : ''}${c.search.matchesNote ? ' ' + c.search.matchesNote : ''}`
            : '';
        out.push(
          `| ${qq.id} | ${qq.short} | ${SYM[c.status]} ${c.status} | ${esc(pass)} | ${esc([c.note, search].filter(Boolean).join(' '))} |`,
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
