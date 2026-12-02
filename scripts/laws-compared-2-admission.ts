// Admits the second-round laws-compared candidate pack
// (research/laws-compared/round-2) into the dataset, using the authored map
// review/laws-compared-admission-3-map-2026-11-20.json and the maintainer's
// decisions of 2026-11-20 (review/decisions/answers-2026-11-20.md, decisions
// 1-14 of review/laws-compared-2-adjudication-2026-11-20.md). Adapted from
// scripts/laws-compared-admission.ts (part 2); no schema change.
//
// It adds the six compared texts as versioned documents, their three
// legislatures as publishers, the thirteen sources the pack read, and one
// record per answered cell of "Laws compared" (src/reading/laws-compared.ts):
// stated or partly cells on verified pack passages, with the translation in
// the evidence's own field; not-found cells with their search. Each column's
// standing is shown by its own Q10 and Q11 cells, so no further record is made.
//
//   pnpm tsx scripts/laws-compared-2-admission.ts              write the records and the before-snapshot
//   pnpm tsx scripts/laws-compared-2-admission.ts --check      compare with the stored records
//   pnpm tsx scripts/laws-compared-2-admission.ts --base <commit>
//                                         rebuild on a new base: the snapshot names that base commit
//
// Every passage admitted is a passage of the pack that its own verification
// matched in both retrievals; nothing is retrieved again here.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { maxQuotedWords } from '../src/domain/schema';
import { lawFacetById, lawFacetKey } from '../src/domain/law-questions';
import { lawStandingText } from '../src/domain/law-comparison-view';
import { lawsCompared } from '../src/reading/laws-compared';

const names = ['entities', 'claims', 'sources', 'evidence'] as const;
type Name = (typeof names)[number];
type Row = Record<string, unknown> & { id: string };
type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

const read = (path: string) => JSON.parse(readFileSync(path, 'utf8'));
const args = process.argv.slice(2);
const check = args.includes('--check');
const map: Json = read('review/laws-compared-admission-3-map-2026-11-20.json');
const date: string = map.admissionDate;
const dir = 'research/laws-compared/round-2';
const pack: Json = read(map.files.pack);
const verification: Json = read(map.files.verification);
const crossCheck: Json = read(map.files.check);
const snapshotPath = `review/laws-compared-admission-3-before-${date}.json`;

// ---------------------------------------------------------------- helpers
const words = (s: string) => s.trim().split(/\s+/).length;
const sha = (value: unknown) =>
  createHash('sha256').update(JSON.stringify(value)).digest('hex');
const cjk = /[぀-ヿ㐀-鿿]/;
const size = (quote: string) =>
  cjk.test(quote)
    ? `${[...quote.replace(/\s/g, '')].length} characters`
    : `${words(quote)} words`;

// ---------------------------------------------------------------- base
const stored = {
  meta: read('data/meta.json'),
  ...Object.fromEntries(names.map((n) => [n, read(`data/${n}.json`)])),
} as { meta: Json } & Record<Name, Row[]>;
const storedSnapshot: Json | null = existsSync(snapshotPath)
  ? read(snapshotPath)
  : null;
const snapshot: Json | null =
  storedSnapshot &&
  names.every((n) =>
    ((storedSnapshot.added?.[n] ?? []) as string[]).every((id) =>
      stored[n].some((r) => r.id === id),
    ),
  ) &&
  names.some((n) => (storedSnapshot.added?.[n] ?? []).length)
    ? storedSnapshot
    : null;
const base = {
  meta: snapshot ? snapshot.meta : stored.meta,
  ...Object.fromEntries(
    names.map((n) => {
      const added = new Set<string>(snapshot?.added[n] ?? []);
      const before = new Map<string, Row>(
        (snapshot?.before[n] ?? []).map((r: Row) => [r.id, r]),
      );
      return [
        n,
        stored[n]
          .filter((r) => !added.has(r.id))
          .map((r) => structuredClone(before.get(r.id) ?? r)),
      ];
    }),
  ),
} as { meta: Json } & Record<Name, Row[]>;
// A snapshot that applies must describe the stored data: after a merge of
// main, rows the snapshot restores may have changed there, and the
// admission is then regenerated from the new base, never patched.
if (snapshot) {
  const stale = names.filter(
    (n) =>
      sha(
        stored[n]
          .filter(
            (r) => !((snapshot.added[n] ?? []) as string[]).includes(r.id),
          )
          .map(
            (r) =>
              (snapshot.before[n] as Row[]).find((b) => b.id === r.id) ?? r,
          ),
      ) !== snapshot.sha256[n],
  );
  if (stale.length)
    throw new Error(
      `The stored data no longer matches the snapshot's base (${stale.join(', ')}); regenerate from the new base.`,
    );
}
const baseIndex = Object.fromEntries(
  names.map((n) => [n, new Map(base[n].map((r) => [r.id, r]))]),
) as Record<Name, Map<string, Row>>;
const existing = (n: Name, id: string) => baseIndex[n].get(id);
const baseArg = args.includes('--base')
  ? args[args.indexOf('--base') + 1]
  : undefined;
const baseCommit = execFileSync('git', ['rev-parse', baseArg ?? 'HEAD'], {
  encoding: 'utf8',
}).trim();

// ---------------------------------------------------------------- rows
const added: Record<Name, Row[]> = {
  entities: [],
  claims: [],
  sources: [],
  evidence: [],
};
const changed: Record<Name, Map<string, Row>> = {
  entities: new Map(),
  claims: new Map(),
  sources: new Map(),
  evidence: new Map(),
};
const addOnce = (n: Name, row: Row) => {
  if (added[n].some((r) => r.id === row.id) || existing(n, row.id))
    throw new Error(`Duplicate ${n} id: ${row.id}`);
  added[n].push(row);
};
const find = (n: Name, id: string) =>
  added[n].find((r) => r.id === id) ?? existing(n, id);

// ---------------------------------------------------------------- pack
if (pack.cells.length !== 90) throw new Error('Not the 90-cell pack');
if (verification.problems.length || verification.budgetOverruns.length)
  throw new Error('The pack’s verification reports problems');
const packSources = new Map<string, Json>(
  (pack.sources as Json[]).map((s) => [s.key, s]),
);
const verified = new Map<string, Json>(
  (verification.quotes as Json[]).map((q) => [q.id, q]),
);
/** Each map entry records here what it did, so an entry that did nothing stops the script. */
const done = new Map<string, string>();
const sourceIdOf = (key: string): string => {
  const s = map.sources[key];
  if (!s) throw new Error('No dataset source for pack source ' + key);
  return s.id;
};

// ---------------------------------------------------------------- entities and sources
/** The legislatures and the six texts, as authored in the map. */
function admitEntities() {
  for (const e of map.entities as Json[]) {
    if (e.description.length > 600)
      throw new Error('Description over 600 characters: ' + e.id);
    addOnce('entities', structuredClone(e) as Row);
    done.set(`entity:${e.id}`, 'added');
  }
}

/**
 * The thirteen sources the pack read, with the pack's title, address,
 * publisher text, length and both retrievals; the map adds the dataset ID,
 * the document each expresses, the authors and the kind.
 */
function admitSources() {
  const keys = [...packSources.keys()].sort();
  if (JSON.stringify(Object.keys(map.sources).sort()) !== JSON.stringify(keys))
    throw new Error('The map’s sources are not the pack’s');
  for (const [key, plan] of Object.entries(
    map.sources as Record<string, Json>,
  )) {
    const s = packSources.get(key)!;
    const second = s.secondRetrieval;
    if (second?.httpStatus !== 200 || s.httpStatus !== 200)
      throw new Error('Not retrieved twice: ' + key);
    const archive = s.archive?.capture
      ? String(s.archive.capture).replace(/^http:/, 'https:')
      : null;
    const retrieval = second.sameBytes
      ? `Retrieved twice by direct HTTP on ${s.retrievedAt} for the second laws-compared candidate pack (${dir}), with the same bytes both times (SHA-256 ${s.sha256}); the pack’s quotations were matched in both.`
      : `Retrieved twice by direct HTTP on ${s.retrievedAt} for the second laws-compared candidate pack (${dir}); the page served different bytes each time (SHA-256 ${s.sha256}, then ${second.sha256}), and the pack’s quotations were matched in both.`;
    const capture = archive
      ? ` The Internet Archive lists a capture of ${s.archive.capturedAt}; it was not opened.`
      : '';
    const row: Row = {
      id: plan.id,
      ...(plan.documentId ? { documentId: plan.documentId } : {}),
      title: s.title,
      authors: plan.authors,
      publisher: s.publisher,
      ...(plan.publisherId ? { publisherId: plan.publisherId } : {}),
      publicationDate: plan.publicationDate ?? null,
      version: `${s.version} ${retrieval}${capture}`,
      canonicalUrl: encodeURI(s.officialUrl ?? s.url),
      evidenceUrl: s.url,
      language: s.language,
      ...(archive
        ? { archivedUrl: archive, archivedAt: s.archive.capturedAt }
        : {}),
      documentWords: s.documentWords,
      kind: plan.kind,
      accessedAt: s.retrievedAt,
      reuse: {
        attribution: `${plan.authors.join('; ')}, ${s.title}.`,
        licence: 'Official government text; no redistribution licence asserted',
        note: 'Selekoa practice: metadata, attributed paraphrases and short attributed quotations under the editorial policy (at most 50 words each, and at most 5% of a document over about 2,000 words). Documents are linked externally, not redistributed.',
      },
    };
    if (plan.documentId && !find('entities', plan.documentId))
      throw new Error('Unknown document: ' + plan.documentId);
    addOnce('sources', row);
    done.set(`source:${key}`, 'added');
  }
  // Every entity's sources exist.
  for (const e of added.entities)
    for (const id of e.sourceIds as string[])
      if (!find('sources', id)) throw new Error(`${e.id}: no source ${id}`);
}

// ---------------------------------------------------------------- cross-family notes
const itemsOf = (cellId: string): Json[] =>
  (crossCheck.items as Json[]).filter((x) => x.cell === cellId);
const comparisonOf = (cellId: string): Json | undefined =>
  (crossCheck.comparison as Json[]).find((x) => x.cell === cellId);
const checker = `A cross-family machine check (OpenAI Codex, ${crossCheck.date}`;
const crossNote = (cellId: string) =>
  itemsOf(cellId)
    .map((item) => {
      if (item.part === 'B')
        return `${checker}, item ${item.key}) checked this cell’s passages directly${item.verdict === 'verified' ? ' and verified them' : '; it qualified the cell, and the adjudication of 2026-11-20 settled each point'}.`;
      const verdict = comparisonOf(cellId)?.verdict;
      return `${checker}, item ${item.key}) answered this cell blind${
        verdict === 'agree'
          ? ' and agreed with the pack'
          : verdict === 'disagree'
            ? '; it disagreed with the pack, and its status was applied at the adjudication of 2026-11-20'
            : '; it agreed in part, and the adjudication of 2026-11-20 settled the differences'
      }.`;
    })
    .join(' ');

// ---------------------------------------------------------------- cells
const questions = new Map<string, Json>(
  (read(map.files.questions).questions as Json[]).map((q) => [q.id, q]),
);

/**
 * One record per answered cell (schema 2.31). The collection definition must
 * list exactly the pack's not-applicable cells and the six texts.
 */
function admitCells() {
  const rows: Record<string, string> = map.rows;
  const packRows = (pack.instruments as Json[]).map((i) => i.id);
  if (
    JSON.stringify(Object.keys(rows).sort()) !==
    JSON.stringify([...packRows].sort())
  )
    throw new Error('The map’s rows are not the pack’s');
  const texts = lawsCompared.columns.flatMap((c) => c.texts);
  for (const [r, t] of Object.entries(rows)) {
    if (!texts.includes(t)) throw new Error('Not in the collection: ' + t);
    if (find('entities', t)?.type !== 'document')
      throw new Error('Not a document: ' + t);
    done.set(`row:${r}`, 'mapped');
  }
  const ours = new Set(Object.values(rows));
  const notApplicable = new Set(
    lawsCompared.notApplicable
      .filter((n) => ours.has(n.textId))
      .flatMap((n) => n.facetIds.map((f) => `${n.textId} ${f}`)),
  );
  for (const packCell of pack.cells as Json[]) {
    const cellId: string = packCell.id;
    // Exact replacements in the cell's note, each of which must apply.
    let serial = JSON.stringify(packCell);
    for (const [from, to] of (map.textEdits[cellId] ?? []) as string[][]) {
      const f = JSON.stringify(from).slice(1, -1);
      if (!serial.includes(f))
        throw new Error(`Text edit does not apply: ${cellId}: ${from}`);
      serial = serial.replace(f, JSON.stringify(to).slice(1, -1));
      done.set(`edit:${cellId}`, 'applied');
    }
    const cell: Json = JSON.parse(serial);
    const decided = map.decided[cellId];
    if (cell.held) {
      if (!decided || decided.status !== cell.held.preparerStatus)
        throw new Error('A held cell without a decision: ' + cellId);
      cell.status = decided.status;
      delete cell.held;
      done.set(`decided:${cellId}`, 'applied');
    } else if (decided) throw new Error('Not a held cell: ' + cellId);
    for (const word of [
      'first round',
      'held record',
      'the pack',
      'decision 7',
      'open questions',
    ])
      if (JSON.stringify([cell.note, cell.search]).includes(word))
        throw new Error(`Internal wording left in ${cellId}: ${word}`);
    const row: string = cell.instrument;
    const textId = rows[row];
    const facetId = 'L.' + cell.question;
    const facet = lawFacetById(facetId);
    const q = questions.get(cell.question);
    if (!facet || !q) throw new Error('Unknown question: ' + cell.question);
    const defined = lawsCompared.questions[facet.id];
    if (defined.criterion !== q.criterion || defined.question !== q.question)
      throw new Error(
        'The collection’s question differs from the pack: ' + q.id,
      );
    if (q.short !== facet.label)
      throw new Error('The question’s label differs from the pack: ' + q.id);
    const at = `${textId} ${facetId}`;
    if (cell.status === 'not-applicable') {
      if (!notApplicable.delete(at))
        throw new Error('Not listed as not applicable: ' + cellId);
      continue;
    }
    const text = find('entities', textId)!;
    const version = text.documentVersion as Json;
    const name = (text.shortName ?? text.name) as string;
    const when = map.cellTime[textId];
    if (!version[when.field]) throw new Error('No version date: ' + textId);
    const time: Json = {
      kind: 'event',
      date: version[when.field],
      basis: when.basis,
      note: when.note,
    };
    const id = `lc-cell-${row}-${cell.question.toLowerCase()}`;
    const search: Json | undefined = cell.search;
    const setAside = (search?.setAside ?? []) as Json[];
    const searchText = search
      ? `${String(search.read).replace(/([^.])$/, '$1.')} Terms searched: ${(search.terms as string[]).map((t) => `“${t}”`).join(', ')}.${setAside.length ? ' Passages read and not counted: ' + setAside.map((x) => `${x.locator}: ${x.reason}`).join(' ') : ''}`
      : '';
    const cross = crossNote(cellId);
    const decision = decided ? decided.decision : '';
    const attributes = (status?: string, para?: boolean) => ({
      provision: {
        kind: facet.kind,
        key: lawFacetKey(facetId),
        facet: {
          id: facetId,
          ...(status ? { status } : {}),
          ...(para ? { paraphrased: true } : {}),
        },
      },
    });
    const passageRow = (p: Json, i: number, support: string): Row => {
      const key = `${cellId}#${i}`;
      const sourceId = sourceIdOf(p.source);
      const s = packSources.get(p.source)!;
      const second = s.secondRetrieval;
      const twice = second.sameBytes
        ? `both of two separate retrievals of the source on ${s.retrievedAt} (SHA-256 ${s.sha256}, the same bytes both times)`
        : `both of two separate retrievals of the source on ${s.retrievedAt}, which served different bytes (SHA-256 ${s.sha256} and ${second.sha256})`;
      let note: string;
      let passage: string;
      if (p.paraphrase) {
        const reason = map.paraphraseReasons[key];
        if (!reason) throw new Error('A paraphrase without its reason: ' + key);
        done.set(`paraphrase:${key}`, 'applied');
        if (words(p.paraphrase) > 50)
          throw new Error('Paraphrase over 50 words: ' + key);
        passage = p.paraphrase;
        note = `Candidate pack passage, laws compared, second round (${dir}), cell ${cellId}. Paraphrase of fields read in ${twice}. Not quoted: ${reason}.`;
      } else {
        if (!verified.get(key)?.first || !verified.get(key)?.second)
          throw new Error('Pack passage not verified in both: ' + key);
        if (words(p.quote) > 50) throw new Error('Quote over 50 words: ' + key);
        if (cjk.test(p.quote) && [...p.quote.replace(/\s/g, '')].length > 100)
          throw new Error('Quote over 100 characters: ' + key);
        if (cjk.test(p.quote) || /[가-힯]/.test(p.quote)) {
          if (!p.translation) throw new Error('No translation: ' + key);
        }
        passage = p.quote;
        note = [
          `Candidate pack passage, laws compared, second round (${dir}), cell ${cellId}.`,
          `The quotation (${size(p.quote)}) matched ${twice}.`,
          'Matching ignored differences of whitespace, quotation marks, dashes and Unicode compatibility forms, so the source’s typography can differ.',
          /…/.test(p.quote)
            ? 'Abridged quotation: the ellipsis marks omitted words, so it is not one continuous string.'
            : '',
        ]
          .filter(Boolean)
          .join(' ');
      }
      if (support === 'context')
        note += ' Context for the absence, not an answer to the question.';
      return {
        id: `lc-ev-${row}-${cell.question.toLowerCase()}-${i}`,
        claimId: id,
        sourceId,
        sourceRole: 'primary',
        support,
        locator: p.locator,
        passage,
        passageType: p.paraphrase ? 'paraphrase' : 'quote',
        ...(p.translation && !p.paraphrase
          ? { translation: p.translation }
          : {}),
        verification: 'machine_checked',
        checkedAt: verification.checkedAt,
        note: `${note} No human editorial review.`,
        retrievalRoute: 'direct',
      };
    };
    if (cell.status === 'stated' || cell.status === 'partly') {
      const evidence = (cell.passages as Json[]).map((p, i) =>
        passageRow(p, i + 1, 'supports'),
      );
      if (!evidence.length)
        throw new Error('A stated cell without passages: ' + cellId);
      evidence.forEach((e) => addOnce('evidence', e));
      const para = evidence.some((e) => e.passageType === 'paraphrase');
      const paraReason = para
        ? `One passage is a paraphrase with its locator: ${map.paraphraseReasons[`${cellId}#${evidence.findIndex((e) => e.passageType === 'paraphrase') + 1}`]}.`
        : '';
      addOnce('claims', {
        id,
        subject: textId,
        predicate: 'states_provision',
        object: { kind: 'literal', value: facet.label },
        topic: 'governance',
        statement:
          cell.status === 'stated'
            ? `${name} states what the law question “${facet.label}” asks.`
            : `${name} states in part what the law question “${facet.label}” asks.`,
        time,
        derivation: 'explicit',
        resolution: 'supported',
        editorialState: 'seed',
        qualification: [
          cell.note,
          search && cell.status === 'partly'
            ? `Search for the rest of the criterion: ${searchText}`
            : '',
          decision,
          paraReason,
          cell.status === 'partly' ? lawStandingText.partly : '',
          lawStandingText.stated,
        ]
          .filter(Boolean)
          .join(' '),
        evidenceIds: evidence.map((e) => e.id),
        recordedAt: date,
        attributes: attributes(cell.status, para),
      });
      // Cross-family coverage, on the first evidence row.
      if (cross)
        evidence[0].note = String(evidence[0].note).replace(
          'No human editorial review.',
          `${cross} No human editorial review.`,
        );
    } else if (cell.status === 'not-found') {
      if (!search?.read || !(search.terms as string[])?.length)
        throw new Error('A recorded absence without its search: ' + cellId);
      const scopeSource: string = map.scopeSources[textId];
      if (find('sources', scopeSource)?.documentId !== textId)
        throw new Error('Not an expression of the text: ' + scopeSource);
      done.set(`scope:${textId}`, 'used');
      const scope: Row = {
        id: `lc-ev-${row}-${cell.question.toLowerCase()}`,
        claimId: id,
        sourceId: scopeSource,
        sourceRole: 'primary',
        support: 'supports',
        locator: `${name}: ${search.read}`,
        passage: `Within the inspected scope, no passage meeting the law question “${facet.label}” was found.`,
        passageType: 'paraphrase',
        verification: 'machine_checked',
        checkedAt: verification.checkedAt,
        note: `Absence recorded for the second laws-compared candidate pack (${dir}) on ${pack.prepared} by an automated research assistant (Claude). ${cross || 'Not in the cross-family check.'} No human editorial review.`,
        retrievalRoute: 'direct',
      };
      const context = ((cell.passages ?? []) as Json[]).map((p, i) =>
        passageRow(p, i + 1, 'context'),
      );
      [scope, ...context].forEach((e) => addOnce('evidence', e));
      addOnce('claims', {
        id,
        subject: textId,
        predicate: 'provision_not_found',
        object: { kind: 'literal', value: facet.label },
        topic: 'governance',
        statement: `No passage meeting the law question “${facet.label}” was found in ${name} within the inspected scope.`,
        time,
        derivation: 'inferred',
        inferenceRationale: `Premises: the law question asks for the following. ${q.criterion} The inspected scope of ${name} was: ${searchText} The conclusion is bounded by that scope and method.`,
        resolution: 'supported',
        editorialState: 'seed',
        qualification: [cell.note, decision, lawStandingText.absent]
          .filter(Boolean)
          .join(' '),
        evidenceIds: [scope.id, ...context.map((e) => e.id)],
        recordedAt: date,
        attributes: attributes(),
      });
    } else throw new Error(`Unknown status ${cell.status}: ${cellId}`);
  }
  if (notApplicable.size)
    throw new Error(
      'Collection cells the pack does not have: ' +
        [...notApplicable].join(', '),
    );
  for (const t of ours) {
    const n = added.claims.filter((c) => c.subject === t).length;
    const other = lawsCompared.notApplicable
      .filter((x) => x.textId === t)
      .reduce((k, x) => k + x.facetIds.length, 0);
    if (n + other !== 15) throw new Error(`${t}: ${n + other} cells, not 15`);
  }
  // Each new column's standing records are its own Q10 and Q11 cells.
  for (const col of lawsCompared.columns)
    if (col.texts.some((t) => ours.has(t)))
      for (const sid of col.standingClaimIds) {
        const c = added.claims.find((x) => x.id === sid);
        const f = (c?.attributes as Json)?.provision?.facet?.id;
        if (
          !c ||
          !['L.Q10', 'L.Q11'].includes(f) ||
          !col.texts.includes(c.subject as string)
        )
          throw new Error(
            `Standing record of ${col.id} is not its Q10 or Q11 cell: ${sid}`,
          );
      }
}

admitEntities();
admitSources();
admitCells();

// Every map entry changed or checked a record (operating guide, recurring pitfalls).
const entries = [
  ...(map.entities as Json[]).map((e) => `entity:${e.id}`),
  ...Object.keys(map.sources).map((k) => `source:${k}`),
  ...Object.keys(map.rows).map((r) => `row:${r}`),
  ...Object.keys(map.decided).map((c) => `decided:${c}`),
  ...Object.keys(map.paraphraseReasons).map((c) => `paraphrase:${c}`),
  ...Object.keys(map.textEdits).map((c) => `edit:${c}`),
  ...Object.keys(map.scopeSources).map((t) => `scope:${t}`),
];
const idle = entries.filter((e) => !done.has(e));
if (idle.length) throw new Error('Map entries that did nothing: ' + idle);

// ---------------------------------------------------------------- limits
const overLimit: string[] = [];
const quotedSources = new Set(
  added.evidence
    .filter((e) => e.passageType === 'quote')
    .map((e) => e.sourceId as string),
);
for (const id of quotedSources) {
  const row = find('sources', id);
  const length = (row?.documentWords as Json)?.count;
  const all = new Set<string>();
  for (const e of [...base.evidence, ...added.evidence])
    if (e.sourceId === id && e.passageType === 'quote')
      all.add(e.passage as string);
  const total = [...all].reduce((n, p) => n + words(p), 0);
  if (!length || total > maxQuotedWords(length))
    overLimit.push(
      `${id}: ${total} quoted words, limit ${length ? maxQuotedWords(length) : '?'}`,
    );
}
if (overLimit.length)
  throw new Error('Over the quotation limit:\n' + overLimit.join('\n'));

// ---------------------------------------------------------------- output
const meta = {
  ...base.meta,
  updatedAt: date > base.meta.updatedAt ? date : base.meta.updatedAt,
  scope: `${base.meta.scope} ${map.scope}`,
};
const result = {
  meta,
  ...Object.fromEntries(names.map((n) => [n, [...base[n], ...added[n]]])),
} as unknown as { meta: Json } & Record<Name, Row[]>;
const newSnapshot = {
  description: map.snapshotDescription,
  baseCommit: baseArg ? baseCommit : (snapshot?.baseCommit ?? baseCommit),
  meta: base.meta,
  added: Object.fromEntries(names.map((n) => [n, added[n].map((r) => r.id)])),
  before: Object.fromEntries(names.map((n) => [n, [...changed[n].values()]])),
  sha256: {
    meta: sha(base.meta),
    ...Object.fromEntries(
      names.map((n) => [n, sha(base[n].map((r) => changed[n].get(r.id) ?? r))]),
    ),
  },
};
const outputs: Record<string, unknown> = {
  'data/meta.json': result.meta,
  ...Object.fromEntries(names.map((n) => [`data/${n}.json`, result[n]])),
  [snapshotPath]: newSnapshot,
};
if (check) {
  const differing = Object.entries(outputs).filter(
    ([path, value]) =>
      !existsSync(path) ||
      JSON.stringify(read(path)) !==
        JSON.stringify(JSON.parse(JSON.stringify(value))),
  );
  if (differing.length) {
    console.error(
      'Differs from stored: ' + differing.map(([p]) => p).join(', '),
    );
    process.exitCode = 1;
  } else console.log('Stored records match the pack and the map.');
} else {
  for (const [path, value] of Object.entries(outputs))
    writeFileSync(path, JSON.stringify(value, null, 2) + '\n');
  execFileSync('pnpm', ['prettier', '--write', ...Object.keys(outputs)], {
    stdio: 'ignore',
    shell: true,
  });
  const status = (s: string) =>
    added.claims.filter(
      (c) =>
        (c.attributes as Json).provision.facet.status === s ||
        (s === 'not-found' && c.predicate === 'provision_not_found'),
    ).length;
  console.log(
    `Added ${names.map((n) => `${added[n].length} ${n}`).join(', ')}; changed ${names.map((n) => `${changed[n].size} ${n}`).join(', ')}. Cells: ${status('stated')} stated, ${status('partly')} partly, ${status('not-found')} not found.`,
  );
}
