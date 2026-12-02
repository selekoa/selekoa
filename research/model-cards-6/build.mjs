import fs from 'node:fs';
import path from 'node:path';
import { dir, root, read, save, verify } from './tools.mjs';

const draftDir = path.join(dir, 'drafts');
const groups = ['anthropic', 'google', 'meta', 'microsoft', 'openai', 'xai'];
const questions = read(
  path.join(root, 'research/model-cards/questions.json'),
).questions;
const pop = read(path.join(dir, 'population-update.json'));
const eligible = pop.rows.filter((r) => r.status === 'remaining');
const target = new Set(eligible.map((r) => r.id));
const order = new Map(eligible.map((r, i) => [r.id, i]));
const open = (name) =>
  fs.existsSync(path.join(draftDir, name + '.json'))
    ? read(path.join(draftDir, name + '.json'))
    : null;
const drafts = groups.map(open).filter(Boolean);
const inventory = groups.map((g) => open('inventory-' + g)).filter(Boolean);
const sources = groups.flatMap((g) => open('sources-' + g) ?? []);
const cards = drafts
  .flatMap((d) => d.cards)
  .sort((a, b) => order.get(a.id) - order.get(b.id));
const used = new Set(cards.map((c) => c.source));
const sourceBy = new Map(sources.map((s) => [s.key, s]));
const cardIds = new Set(cards.map((c) => c.id));
const cells = drafts
  .flatMap((d) => d.cells)
  .sort(
    (a, b) =>
      order.get(a.card) - order.get(b.card) ||
      a.question.localeCompare(b.question),
  );
function must(value, msg) {
  if (!value) throw Error(msg);
}
// Corrections after the cross-family check and the maintainer's answers
// (corrections.json); the drafts stay as Codex wrote them.
const corrections = read(path.join(dir, 'corrections.json'));
const correctionKeys = [
  'basis',
  'status',
  'passages',
  'addPassages',
  'note',
  'appendNote',
  'addSetAside',
  'dropSearch',
];
// Codex's regex-hit lists for some HTML cards end lines with a carriage
// return; releases refuse them, so they are removed here.
for (const cell of cells)
  if (cell.search?.read) cell.search.read = cell.search.read.replace(/\r/g, '');
for (const [id, fix] of Object.entries(corrections.cells)) {
  const cell = cells.find((x) => x.card + ':' + x.question === id);
  must(cell, 'Correction for an unknown cell ' + id);
  must(fix.basis, 'Correction without a basis ' + id);
  for (const k of Object.keys(fix))
    must(correctionKeys.includes(k), 'Unknown correction key ' + k + ' ' + id);
  const card = cards.find((c) => c.id === cell.card);
  const withSource = (ps) => ps.map((p) => ({ source: card.source, ...p }));
  if (fix.status) {
    must(fix.status !== cell.status, 'Correction changes no status ' + id);
    cell.draftStatus = cell.status;
    cell.status = fix.status;
  }
  if (fix.passages) cell.passages = withSource(fix.passages);
  if (fix.addPassages)
    cell.passages = [...(cell.passages ?? []), ...withSource(fix.addPassages)];
  if (fix.status === 'not-applicable') delete cell.passages;
  if (fix.note) cell.note = fix.note;
  if (fix.appendNote) cell.note = (cell.note ?? '') + ' ' + fix.appendNote;
  if (fix.addSetAside) {
    must(cell.search, 'Set-aside without a search ' + id);
    cell.search.setAside = [
      ...(cell.search.setAside ?? []),
      ...fix.addSetAside,
    ];
  }
  if (fix.dropSearch) delete cell.search;
  cell.correction = fix.basis;
}
must(
  cards.length === cardIds.size &&
    sources.length === sourceBy.size &&
    sources.length === used.size,
  'Duplicate or unused source/card',
);
for (const c of cards) {
  must(
    target.has(c.id) && sourceBy.has(c.source),
    'Out-of-population or unsourced row ' + c.id,
  );
  for (const q of questions) {
    const cs = cells.filter((x) => x.card === c.id && x.question === q.id);
    must(cs.length === 1, 'Expected one cell for ' + c.id + ':' + q.id);
    const cell = cs[0];
    must(
      ['stated', 'partly', 'not-found', 'not-applicable'].includes(cell.status),
      'Bad status ' + c.id + ':' + q.id,
    );
    must(
      cell.status === 'not-applicable'
        ? !cell.passages?.length && cell.note
        : cell.status === 'not-found'
          ? !cell.passages?.length &&
            cell.search?.read &&
            cell.search?.terms?.length
          : cell.passages?.length,
      'Missing answer basis ' + c.id + ':' + q.id,
    );
    must(
      (cell.passages ?? []).every((p) => p.source === c.source),
      'Passage must come from this card ' + c.id + ':' + q.id,
    );
  }
}
must(cells.length === cards.length * questions.length, 'Unexpected cells');
const pending = eligible
  .filter((r) => !cardIds.has(r.id))
  .map((r) => ({ id: r.id, developer: r.developer, card: r.card }));
must(
  !process.argv.includes('--complete') || !pending.length,
  'Population has incomplete cards: ' + pending.length,
);
const pack = {
  title: 'Model cards compared, pack 6: remaining cards',
  status:
    'Candidate research prepared by Codex (GPT family) under H9, checked by Claude (cross-family check of 2026-11-16) and corrected after the check and the maintainer’s answers of 2026-11-16 (corrections.json). No human review.',
  checkDate: '2026-11-16',
  corrected: corrections.corrected,
  prepared: '2026-11-16',
  questionSet: '../model-cards/questions.json',
  selectionRule:
    'Decision 1a with decisions 2a, 3a and P1–P5; see population-update.',
  cellRules:
    'The questions are unchanged. Decision 4a allows edition-specific annotations; 5a forbids invented identifiers; 8a separates printed card dates from repository dates; 6a and 13a distinguish release decisions from availability and capability designations. Pre-framework Q03–Q05 are not applicable (check correction 1). Decisions D1a–D5 of 2026-11-16 apply.',
  cards,
  cells,
  sources,
  inventory,
  pending,
  retrievalFailures: drafts.flatMap((d) => d.retrievalFailures ?? []),
  omissions: drafts.flatMap((d) => d.omissions ?? []),
  openQuestions: drafts.flatMap((d) => d.openQuestions ?? []),
};
const checked = verify(pack);
const lines = [
  '# ' + pack.title,
  '',
  pack.status,
  '',
  pack.selectionRule,
  '',
  pack.cellRules,
  '',
  cards.length +
    ' of ' +
    eligible.length +
    ' remaining cards drafted; ' +
    cells.length +
    ' cells; ' +
    checked.perQuote.length +
    ' quotations rematched.',
  '',
  '## Questions',
  '',
];
for (const q of questions)
  lines.push('- **' + q.id + ' ' + q.short + '.** ' + q.question);
const symbol = {
  stated: '●',
  partly: '◐',
  'not-found': '○',
  'not-applicable': '–',
};
const grid = new Map(cells.map((c) => [c.card + ':' + c.question, c.status]));
lines.push(
  '',
  '## Comparison grid',
  '',
  '● Stated · ◐ Partly · ○ Not found in the expression searched · – Not applicable. See the individual cells for the exact passages and search limits.',
  '',
  '| Developer | Card | ' + questions.map((q) => q.id).join(' | ') + ' |',
  '| --- | --- | ' + questions.map(() => ':---:').join(' | ') + ' |',
);
for (const c of cards) {
  const marks = questions.map((q) => symbol[grid.get(c.id + ':' + q.id)]);
  lines.push(
    '| ' +
      [c.developer, sourceBy.get(c.source).title, ...marks].join(' | ') +
      ' |',
  );
}
if (pending.length)
  lines.push(
    '',
    '## Pending in this checkpoint',
    '',
    ...pending.map((r) => '- ' + r.developer + ': ' + r.card),
  );
for (const c of cards) {
  const s = sourceBy.get(c.source);
  lines.push(
    '',
    '## ' + c.developer + ' — ' + s.title,
    '',
    '- Card: [developer address](' +
      s.url +
      ')' +
      (s.archive.url ? ' · [archive capture](' + s.archive.url + ')' : '') +
      '. Kind: ' +
      s.kind +
      '.',
    '- Earliest located: ' +
      (c.earliestLocated ?? 'unknown') +
      ' (' +
      (c.dateKind ?? 'unknown') +
      ').',
    '- Printed date(s) in expression read: ' +
      (s.printedDates.length
        ? s.printedDates.map((d) => d.date + ' (' + d.kind + ')').join('; ')
        : 'none located') +
      '.',
    '- Retrieved ' + s.retrievedAt + '; SHA-256: ' + s.sha256 + '.',
    ...(c.frameworkEditionNote
      ? ['- Framework edition: ' + c.frameworkEditionNote]
      : []),
  );
  if (c.expressionNote) lines.push('- Expression: ' + c.expressionNote);
  for (const cell of cells.filter((x) => x.card === c.id)) {
    const q = questions.find((y) => y.id === cell.question);
    lines.push(
      '',
      '### ' + q.id + ' ' + q.short + ': ' + cell.status.replace('-', ' '),
    );
    for (const p of cell.passages ?? [])
      lines.push('', '> ' + p.quote, '', '(' + p.locator + ')');
    if (cell.note) lines.push('', cell.note);
    if (cell.correction)
      lines.push(
        '',
        '_Corrected:_ ' +
          cell.correction +
          (cell.draftStatus
            ? ' (draft: ' + cell.draftStatus.replace('-', ' ') + ')'
            : '') +
          '.',
      );
    if (cell.search)
      lines.push(
        '',
        '_Searched:_ ' +
          cell.search.read +
          '. Terms: ' +
          cell.search.terms.join(', ') +
          '.',
        ...(cell.search.setAside ?? []).map(
          (x) => '- Set aside: ' + x.locator + ': ' + x.reason,
        ),
      );
  }
}
save(path.join(dir, 'pack.json'), pack);
save(path.join(dir, 'verification.json'), checked);
fs.writeFileSync(path.join(dir, 'pack.md'), lines.join('\n') + '\n');
fs.writeFileSync(
  path.join(dir, 'README.md'),
  [
    '# Model cards compared, pack 6',
    '',
    pack.status,
    '',
    'The [population update](population-update.md) reconciles the November 4 population with the admitted collection and records the November search.',
    '',
    '- [Pack](pack.md) ([JSON](pack.json)); [drafts](drafts/); [quotation verification](verification.json).',
    '- [Codex notes](codex-notes.md) records retrieval and scope questions for the checker and maintainer.',
    '',
    cards.length +
      ' of ' +
      eligible.length +
      ' remaining cards drafted; ' +
      pending.length +
      ' pending in this checkout. The card cells refer to the expressions read.',
    '',
    'From the worktree, run **node research/model-cards-6/build.mjs --complete** to rebuild and verify the complete pack. The ignored cache holds the saved bodies and extraction layers. Set **MODEL_CARDS_CACHE** if it lives elsewhere. To refresh text from the saved bodies, run **python research/model-cards-6/extract.py <cache-directory>** (PyMuPDF and lxml).',
    '',
    'To regenerate the input drafts, run the Node scripts in this order: **population.mjs**, **archive-xai.mjs**, **google-reports.mjs**, **meta.mjs**, **anthropic-b.mjs**, **openai-e.mjs**. Run the build after editing the draft inputs. The shorter lettered scripts reproduce intermediate checkpoints.',
    '',
  ].join('\n'),
);
console.log(
  cards.length +
    ' cards; ' +
    cells.length +
    ' cells; ' +
    checked.perQuote.length +
    ' checked passages; ' +
    pending.length +
    ' pending',
);
