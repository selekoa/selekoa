// Admits the fourth Chinese frontier-AI institutions collection
// (research/china-labs-4) into the dataset, using the authored map in
// review/china-labs-4-admission-map-2026-11-19.json and the maintainer's
// answers of 2026-11-19 to decisions 1–16 of the adjudication
// (review/china-labs-4-adjudication-2026-11-19.md;
// review/decisions/answers-2026-11-19.md).
//
//   pnpm tsx scripts/china-labs-4-admission.ts            write the records and the before-snapshot
//   pnpm tsx scripts/china-labs-4-admission.ts --check    compare with the stored records
//   pnpm tsx scripts/china-labs-4-admission.ts --base <commit>
//                                         rebuild on a new base: the snapshot names that base commit
//
// Adapted from scripts/china-labs-3-admission.ts (record text, sources and
// evidence notes) and scripts/philosophy-of-ai-extension-admission.ts (one
// part, rerun on any base). It reads pack.json, verification.json and the
// cross-family check, never the ignored retrieval cache, and adds no
// quotation of its own: every passage is the pack's, matched twice.
//
// The script is idempotent. Where the stored data holds every row its
// before-snapshot lists as added, it first removes those rows, restores the
// rows it changed and removed and the earlier evidence order; otherwise it
// builds on the stored data as it is. The five evidence rows that decision 8
// replaces are removed, with their reasons in release/removals.json, and
// restored by the historical view. The pack is never changed.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { maxQuotedWords, withinQuotationLimit } from '../src/domain/schema';

const names = ['entities', 'claims', 'sources', 'evidence'] as const;
type Name = (typeof names)[number];
type Row = Record<string, unknown> & { id: string };
type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
type Data = { meta: Json } & Record<Name, Row[]>;

const read = (path: string) => JSON.parse(readFileSync(path, 'utf8'));
const args = process.argv.slice(2);
const check = args.includes('--check');
const map: Json = read('review/china-labs-4-admission-map-2026-11-19.json');
const date: string = map.admissionDate;
const dir = 'research/china-labs-4';
const pack: Json = read(map.files.pack);
const verification: Json = read(map.files.verification);
const crossCheck: Json = read(map.files.check);
const snapshotPath = `review/china-labs-4-admission-before-${date}.json`;
const removalsPath = 'release/removals.json';
if (verification.problems.length || verification.fresh.problems.length)
  throw new Error('The pack’s verification reports problems');

// ---------------------------------------------------------------- base
const stored = {
  meta: read('data/meta.json'),
  ...Object.fromEntries(names.map((n) => [n, read(`data/${n}.json`)])),
} as Data;
const storedSnapshot: Json | null = existsSync(snapshotPath)
  ? read(snapshotPath)
  : null;
const snapshotApplies = (s: Json) =>
  names.some((n) => ((s.added?.[n] ?? []) as string[]).length) &&
  names.every((n) => {
    const ids = new Set(stored[n].map((r) => r.id));
    return ((s.added?.[n] ?? []) as string[]).every((id) => ids.has(id));
  });
const snapshot: Json | null =
  storedSnapshot && snapshotApplies(storedSnapshot) ? storedSnapshot : null;
const base = {
  meta: snapshot ? snapshot.meta : stored.meta,
  ...Object.fromEntries(
    names.map((n) => {
      const added = new Set<string>(snapshot?.added[n] ?? []);
      const before = new Map<string, Row>(
        (snapshot?.before[n] ?? []).map((r: Row) => [r.id, r]),
      );
      const rows = stored[n]
        .filter((r) => !added.has(r.id))
        .map((r) => structuredClone(before.get(r.id) ?? r))
        .concat(
          ((snapshot?.removed?.[n] ?? []) as Row[]).map((r) =>
            structuredClone(r),
          ),
        );
      const order: string[] | null = snapshot?.order?.[n] ?? null;
      if (order) {
        const at = new Map(order.map((id, i) => [id, i]));
        rows.sort((a, b) => at.get(a.id)! - at.get(b.id)!);
      }
      return [n, rows];
    }),
  ),
} as Data;
const baseIndex = Object.fromEntries(
  names.map((n) => [n, new Map(base[n].map((r) => [r.id, r]))]),
) as Record<Name, Map<string, Row>>;
const existing = (n: Name, id: string) => baseIndex[n].get(id);
const sha = (value: unknown) =>
  createHash('sha256').update(JSON.stringify(value)).digest('hex');
const baseArg = args.includes('--base')
  ? args[args.indexOf('--base') + 1]
  : undefined;
const baseCommit = execFileSync('git', ['rev-parse', baseArg ?? 'HEAD'], {
  encoding: 'utf8',
}).trim();

// ---------------------------------------------------------------- pack
const holds: Record<string, string> = map.holds;
const packSources = new Map<string, Json>(
  pack.sources.map((s: Json) => [s.id, s]),
);
const packEntities = new Map<string, Json>(
  pack.entities.map((e: Json) => [e.id, e]),
);
const include = (pack.claims as Json[]).filter((c) => !holds[c.id]);
for (const id of Object.keys(holds))
  if (!pack.claims.some((c: Json) => c.id === id))
    throw new Error('Not a pack record: ' + id);
for (const id of Object.keys(map.claims))
  if (!include.some((c) => c.id === id))
    throw new Error('Map entry for a record not admitted: ' + id);
const checkOf = new Map<string, Json>(
  (crossCheck.items as Json[]).map((i) => [i.record, i]),
);

// ---------------------------------------------------------------- text
const cjk = /[぀-ヿ㐀-鿿豈-﫿]/g;
/** The pack's stricter count: each CJK character is one word. */
const packWords = (s: string) =>
  (s.match(cjk) ?? []).length +
  s
    .replace(cjk, ' ')
    .split(/\s+/)
    .filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
const hasCjk = (s: string) => /[㐀-鿿]/.test(s);
const loaded =
  /\b(poach(ed|ing)?|ousted?|defect(ed|ion)?|exodus|rivals?|betray\w*|purge\w*|landmark|pioneer\w*|first to)\b/i;
const entityName = (id: string): string | undefined => {
  const row = existing('entities', id);
  const raw = row ?? packEntities.get(id);
  if (!raw || (raw as Json).existing) return undefined;
  return (((raw as Json).shortName as string) ?? (raw.name as string)).split(
    ' / ',
  )[0];
};
const allIds = new Set<string>([
  ...base.claims.map((c) => c.id),
  ...base.entities.map((e) => e.id),
  ...base.sources.map((s) => s.id),
  ...base.evidence.map((e) => e.id),
  ...(pack.claims as Json[]).map((c) => c.id),
  ...(pack.entities as Json[]).map((e) => e.id),
  ...(pack.sources as Json[]).map((s) => s.id),
]);
const claimIds = new Set<string>([
  ...base.claims.map((c) => c.id),
  ...(pack.claims as Json[]).map((c) => c.id),
]);
/** Reader-facing text never names a record ID, a pack file or the pack. */
function prose(text: string, where: string) {
  let out = text;
  for (const [from, to] of map.textReplacements as [string, string][])
    out = out.split(from).join(to);
  out = out
    .replace(/\bthe dataset record ([a-z0-9][a-z0-9-]*)/g, (m, id) =>
      entityName(id) ? `the dataset’s record of ${entityName(id)}` : m,
    )
    .replace(/\b([Mm]apped to) ([a-z0-9][a-z0-9-]*)\b/g, (m, verb, id) =>
      entityName(id) ? `${verb} the dataset’s record of ${entityName(id)}` : m,
    )
    .replace(/ \(`?([a-z0-9][a-z0-9-]*)`?\)/g, (m, id) =>
      claimIds.has(id) ? ' (recorded separately)' : m,
    );
  const left = (out.match(/[A-Za-z0-9][A-Za-z0-9._-]*[A-Za-z0-9]/g) ?? []).find(
    (t) => allIds.has(t) && /^[a-z0-9-]+$/.test(t),
  );
  if (left) throw new Error(`Record ID left in ${where}: ${left}`);
  if (
    /scope\.md|\.mjs|\.py\b|\bthe pack\b|\bthis pack\b|maintainer may|maintainer decision/i.test(
      out,
    )
  )
    throw new Error(`Pack wording left in ${where}: ${out}`);
  return out;
}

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
const removed: Record<Name, Row[]> = {
  entities: [],
  claims: [],
  sources: [],
  evidence: [],
};
const addOnce = (n: Name, row: Row) => {
  if (added[n].some((r) => r.id === row.id) || existing(n, row.id))
    throw new Error(`Duplicate ${n} id: ${row.id}`);
  added[n].push(row);
};
function changeRow(n: Name, id: string, edit: (row: Json) => void) {
  const row = existing(n, id);
  if (!row) throw new Error(`No stored ${n} row: ${id}`);
  if (!changed[n].has(id)) changed[n].set(id, structuredClone(row));
  edit(row);
}
const replaceIn = (text: string, pairs: [string, string][], where: string) => {
  let out = text;
  for (const [from, to] of pairs) {
    if (!out.includes(from))
      throw new Error(`Text not found in ${where}: ${from}`);
    out = out.replace(from, to);
  }
  return out;
};

// ------------------------------------------------------------ sources
const usedSources = new Set<string>();
/** The dataset ID a pack source becomes: the stored source it re-reads, or its own. */
const sourceId = (key: string): string => {
  const s = packSources.get(key);
  if (!s) throw new Error('Unknown source: ' + key);
  if (s.datasetSourceId) {
    if (!existing('sources', s.datasetSourceId))
      throw new Error('No stored dataset source: ' + s.datasetSourceId);
    return s.datasetSourceId;
  }
  const url = s.canonicalUrl ?? s.url;
  const same = base.sources.find(
    (r) =>
      r.canonicalUrl === s.url || (r.canonicalUrl === url && !s.archivedAt),
  );
  if (same)
    throw new Error(`Pack source ${key} has the address of stored ${same.id}`);
  return key;
};

// ------------------------------------------------------------ evidence
const quoted = new Map<string, Set<string>>();
const quote = (sid: string, passage: string) => {
  if (packWords(passage) > 50)
    throw new Error('Quote over 50 words: ' + passage);
  quoted.set(sid, (quoted.get(sid) ?? new Set()).add(passage));
};
function checkSentence(recordId: string) {
  const item = checkOf.get(recordId);
  if (!item) throw new Error('No cross-family check item for ' + recordId);
  const subject = recordId.includes('-ev-') ? 'passage' : 'record';
  const corrected =
    item.verdict === 'partly'
      ? `agreed in part; the ${subject} was corrected at adjudication (2026-11-19)`
      : `agreed with the ${subject}`;
  if (item.part === 'B')
    return `A cross-family machine check (2026-11-19, item ${item.key}) re-read the ${subject}’s sources directly and ${corrected}.`;
  return `A cross-family machine check (2026-11-19, item ${item.key}) answered the ${subject}’s question blind from fresh retrievals and ${corrected}.`;
}
function evidenceRow(
  claimId: string,
  e: Json,
  checkId: string,
  extra = '',
): Row {
  usedSources.add(e.sourceId);
  const s = packSources.get(e.sourceId)!;
  const sid = sourceId(e.sourceId);
  const drafting = verification.passagesChecked[e.id];
  const fresh = verification.fresh.passagesChecked[e.id];
  if (drafting?.match !== 'match' || fresh?.match !== 'match')
    throw new Error('Passage not matched twice: ' + e.id);
  const isQuote = e.passageType === 'quote';
  if (isQuote) quote(sid, e.passage);
  const plan: Json = map.evidence[e.id] ?? {};
  const archive = s.route === 'archive';
  const translation: string | undefined = e.translation?.text;
  if (
    e.translation &&
    (e.translation.method !== 'machine' || e.translation.humanVerified)
  )
    throw new Error('Translation not marked as machine: ' + e.id);
  const note = [
    `Candidate pack passage, Chinese frontier-AI institutions, fourth collection (${dir}).`,
    `${
      isQuote
        ? `The quotation (${packWords(e.passage)} words${hasCjk(e.passage) ? ', each CJK character counted as one' : ''})`
        : 'The paraphrase’s verbatim anchor'
    } matched the text retrieved for the candidate pack on ${s.retrieval.retrievedAt} and again in a fresh retrieval the same day, ${
      archive
        ? `read from the Internet Archive capture of ${s.archivedAt}`
        : 'read directly from the publisher'
    }.`,
    'Matching ignored differences of whitespace, case, quotation marks, dashes and Unicode compatibility forms, so the source’s typography can differ.',
    isQuote && /…|\.\.\./.test(e.passage)
      ? 'Elided quotation: an ellipsis marks omitted words or table cells, so the passage is not continuous in the source.'
      : '',
    isQuote
      ? ''
      : 'The paraphrase is Selekoa’s; only the anchor is the source’s wording.',
    plan.locator
      ? 'Locator completed at admission from the cross-family check’s reading.'
      : '',
    translation
      ? isQuote
        ? `Selekoa’s machine translation, not verified by a person: “${translation}”.`
        : `Selekoa’s machine translation of the anchor (${e.anchor}), not verified by a person: “${translation}”.`
      : '',
    extra ? prose(extra, e.id + ':note') : '',
    checkSentence(checkId),
    'No human editorial review.',
  ]
    .filter(Boolean)
    .join(' ');
  return {
    id: e.id,
    claimId,
    sourceId: sid,
    sourceRole: e.sourceRole,
    support: e.support,
    locator: prose(plan.locator ?? e.locator, e.id + ':locator'),
    passage: isQuote ? e.passage : prose(e.passage, e.id + ':passage'),
    passageType: e.passageType,
    ...(isQuote && translation ? { translation } : {}),
    verification: 'machine_checked',
    checkedAt: date,
    note,
    ...(archive ? {} : { retrievalRoute: 'direct' }),
  };
}

// ------------------------------------------------------------ claims
const dropAttributes = [
  'legalEntityName',
  'algorithmName',
  'filingNumber',
  'modelName',
  'countNote',
  'stageBasis',
  'amountText',
  'participationRole',
];
for (const raw of include) {
  const plan: Json = map.claims[raw.id] ?? {};
  const c: Json = structuredClone(raw);
  if (plan.qualificationReplace)
    c.qualification = replaceIn(
      c.qualification,
      plan.qualificationReplace,
      c.id,
    );
  if (plan.time) c.time = plan.time;

  // Attributes: the schema's fields only. Row fields, count notes, stage
  // bases and worded amounts stay in the statement, object and qualification.
  const attributes: Json = structuredClone(c.attributes ?? {});
  if (attributes.participationRole)
    attributes.role = `${attributes.participationRole.replace(/^lead\b/, 'lead investor')}`;
  else if (c.predicate === 'lists_participants' && attributes.listedEntity)
    delete attributes.role;
  for (const k of dropAttributes) delete attributes[k];
  if (attributes.amountText !== undefined) delete attributes.amountText;
  if (attributes.listedEntity)
    attributes.listing = { count: 1, countBasis: 'counted' };
  // Funding records: the investors and the reported rounds are outside the
  // company, as in the earlier Chinese collections.
  if (attributes.transactionType && !attributes.relationshipContext)
    attributes.relationshipContext = 'external';
  if (c.predicate === 'references_commitment') {
    const link = map.commitmentLinks[c.id];
    if (!link) throw new Error('No commitment link kind: ' + c.id);
    attributes.commitment = { link };
  }
  if (c.predicate === 'states_provision') {
    const key = map.provisionKeys[c.id];
    if (!key) throw new Error('No provision key: ' + c.id);
    attributes.provision = { kind: 'statement', key };
  }

  const time: Json = { kind: c.time.kind };
  for (const key of ['date', 'from', 'until', 'basis', 'note'])
    if (c.time[key] !== undefined && c.time[key] !== null)
      time[key] = c.time[key];
  if (time.kind !== 'event') delete time.basis;
  time.note = prose(time.note, c.id + ':time');

  const statement = prose(c.statement, c.id);
  const qualification = prose(c.qualification, c.id + ':q');
  if (loaded.test(statement) || loaded.test(qualification))
    throw new Error('Loaded wording: ' + c.id);

  const evidenceIds: string[] = [];
  for (const e of c.evidence as Json[]) {
    const row = evidenceRow(c.id, e, c.id);
    addOnce('evidence', row);
    evidenceIds.push(row.id);
  }
  if (c.derivation !== 'explicit') throw new Error('Not explicit: ' + c.id);
  addOnce('claims', {
    id: c.id,
    subject: c.subject,
    predicate: c.predicate,
    object: c.object,
    topic: c.topic,
    statement,
    time,
    derivation: c.derivation,
    resolution: c.resolution,
    editorialState: 'seed',
    qualification,
    evidenceIds,
    recordedAt: date,
    ...(Object.keys(attributes).length ? { attributes } : {}),
  });
}

// ------------------------------------- evidence for stored records
const removals: Record<string, string> = map.removals;
for (const a of pack.evidenceAdditions as Json[]) {
  if (!existing('claims', a.claimId))
    throw new Error('Evidence for a record not stored: ' + a.claimId);
  const row = evidenceRow(a.claimId, a, a.id, a.note);
  addOnce('evidence', row);
  changeRow('claims', a.claimId, (claim) => {
    if (a.replaces) {
      const at = (claim.evidenceIds as string[]).indexOf(a.replaces);
      if (at < 0) throw new Error(`${a.replaces} not on ${a.claimId}`);
      if (!removals[a.replaces])
        throw new Error('No removal reason: ' + a.replaces);
      claim.evidenceIds.splice(at, 1, row.id);
    } else claim.evidenceIds.push(row.id);
  });
  if (a.replaces) {
    const old = existing('evidence', a.replaces);
    if (!old) throw new Error('No stored evidence: ' + a.replaces);
    removed.evidence.push(structuredClone(old));
  }
}
for (const id of Object.keys(removals))
  if (!removed.evidence.some((r) => r.id === id))
    throw new Error('A removal the pack does not make: ' + id);
for (const [id, edit] of Object.entries(
  map.storedClaimEdits as Record<string, Json>,
))
  changeRow('claims', id, (claim) => {
    if (edit.qualificationReplace)
      claim.qualification = replaceIn(
        claim.qualification,
        edit.qualificationReplace,
        id,
      );
    if (edit.qualificationAppend)
      claim.qualification = `${claim.qualification} ${edit.qualificationAppend}`;
    if (edit.timeNoteReplace)
      claim.time = {
        ...claim.time,
        note: replaceIn(claim.time.note, edit.timeNoteReplace, id + ':time'),
      };
  });
for (const id of (pack.evidenceAdditions as Json[]).map((a) => a.claimId))
  if (!map.storedClaimEdits[id])
    throw new Error(
      'A stored record gains evidence without a qualification review: ' + id,
    );

// ------------------------------------------------------------ entities
for (const [id, plan] of Object.entries(map.aliases as Record<string, Json>)) {
  const row = existing('entities', id);
  if (!row) throw new Error('No stored entity: ' + id);
  const missing = (plan.add as string[]).filter(
    (a) => !(row.aliases as string[]).includes(a),
  );
  if (missing.length)
    changeRow('entities', id, (r) => {
      r.aliases = [...r.aliases, ...missing];
    });
}
for (const [id, plan] of Object.entries(
  map.storedEntityEdits as Record<string, Json>,
))
  changeRow('entities', id, (r) => {
    r.description = replaceIn(r.description, [plan.descriptionReplace], id);
    for (const s of plan.addSourceIds as string[]) {
      usedSources.add(s);
      const sid = sourceId(s);
      if (!r.sourceIds.includes(sid)) r.sourceIds = [...r.sourceIds, sid];
    }
  });
const referenced = new Set<string>();
for (const c of added.claims) {
  referenced.add(c.subject as string);
  if ((c.object as Json).kind === 'entity')
    referenced.add((c.object as Json).entityId);
  const listed = (c.attributes as Json | undefined)?.listedEntity;
  if (listed) referenced.add(listed);
}
const documentOfSource = new Map<string, string>();
for (const id of referenced) {
  if (existing('entities', id)) continue;
  const raw = packEntities.get(id);
  if (!raw || raw.existing) throw new Error('Entity without a row: ' + id);
  const subtype =
    map.entitySubtypes[id] ?? map.entitySubtypes[raw.subtype] ?? undefined;
  if (!subtype) throw new Error('No subtype for ' + id);
  for (const s of raw.sourceIds as string[]) usedSources.add(s);
  if (raw.type === 'document') {
    // A document's first source is its expression, unless the pack says
    // which; a source that only mentions the document names none.
    const first = (raw.sourceIds as string[])[0];
    const sid = sourceId(first);
    documentOfSource.set(sid, id);
  }
  addOnce('entities', {
    id,
    name: raw.name,
    ...(raw.shortName ? { shortName: raw.shortName } : {}),
    type: raw.type,
    subtype,
    aliases: raw.aliases ?? [],
    description: prose(raw.description, id),
    sourceIds: [...new Set((raw.sourceIds as string[]).map(sourceId))],
  });
}
for (const id of packEntities.keys())
  if (!packEntities.get(id)!.existing && !referenced.has(id))
    console.warn(`Entity not admitted (no admitted record names it): ${id}`);

// ------------------------------------------------------------ sources
const version = (s: Json) => {
  const archive = s.route === 'archive';
  const replace: [string, string] | undefined = map.sourceVersionReplace[s.id];
  const note: string = replace
    ? replaceIn(s.version?.note ?? '', [replace], s.id)
    : (s.version?.note ?? '');
  const english =
    s.originalTitle && s.originalTitle !== s.title ? s.title : undefined;
  return prose(
    [
      `${s.publicationDate ? 'Dated' : 'Undated'} ${['report', 'filing'].includes(s.kind) ? 'document' : 'page'}, retrieved on ${s.retrieval.retrievedAt} (SHA-256 ${s.retrieval.sha256}) ${archive ? `from the Internet Archive capture of ${s.archivedAt} linked here` : 'directly from the publisher'}.`,
      s.version?.id && !archive ? `Version: ${s.version.id}.` : '',
      note,
      s.version?.kind === 'mutable-page' && !archive
        ? 'Its wording can change; earlier wording is not authenticated.'
        : '',
      archive && !/capture authenticates/i.test(note)
        ? 'A capture authenticates the wording only as the archive retrieved it that day.'
        : '',
      // The pack's English titles translate the title and some add the
      // outlet or the capture, so they are Selekoa's rendering.
      english ? `English title (Selekoa’s rendering): “${english}”.` : '',
      s.sourceClass === 'reporting'
        ? 'A reporting outlet, cited for what it reports.'
        : '',
    ]
      .filter(Boolean)
      .join(' '),
    s.id + ':version',
  );
};
const documentWordsOf = (s: Json) => {
  const count: number | undefined =
    s.documentWords?.count ??
    verification.quotedWordsPerSource[s.id]?.documentWords;
  if (!count) throw new Error('No document length: ' + s.id);
  return {
    count,
    basis: `${(s.documentWords.basis as string).replace(/\.$/, '')}${/CJK/.test(s.documentWords.basis) ? '' : ', each CJK character counted as one word'}; counted for the candidate pack on ${s.retrieval.retrievedAt}.`,
  };
};
const reuseNote =
  'Bibliographic metadata, editorial paraphrases and short attributed quotations (at most 50 words each). Recheck terms before wider redistribution.';
const strip = (u: string) => u.replace(/\/web\/(\d+)id_\//, '/web/$1/');
for (const key of usedSources) {
  const s = packSources.get(key)!;
  const id = sourceId(key);
  if (existing('sources', id)) continue;
  if (added.sources.some((r) => r.id === id)) continue;
  const archive = s.route === 'archive';
  const authors: string[] = (s.authors as string[])?.length
    ? s.authors
    : [s.publisher];
  const title: string = s.originalTitle ?? s.title;
  const documentId = documentOfSource.get(id) ?? s.documentId;
  if (
    documentId &&
    !existing('entities', documentId) &&
    !added.entities.some((e) => e.id === documentId)
  )
    throw new Error('Source names a document not admitted: ' + id);
  addOnce('sources', {
    id,
    ...(documentId ? { documentId } : {}),
    title,
    authors,
    publisher: s.publisher,
    publicationDate: s.publicationDate ?? null,
    version: version(s),
    canonicalUrl: archive ? s.canonicalUrl : s.url,
    evidenceUrl: archive ? strip(s.url) : s.url,
    language: s.language,
    ...(archive ? { archivedUrl: strip(s.url), archivedAt: s.archivedAt } : {}),
    documentWords: documentWordsOf(s),
    kind: s.kind,
    accessedAt: s.retrieval.retrievedAt,
    reuse: {
      attribution: `${authors.join(', ')}, “${title}”${s.publicationDate ? `, ${s.publicationDate}` : ''}.`,
      licence: 'No open redistribution licence asserted',
      note: reuseNote,
    },
  });
}
for (const [id, plan] of Object.entries(
  map.storedSourceEdits as Record<string, Json>,
)) {
  const s = packSources.get(plan.pack)!;
  if (s.datasetSourceId !== id)
    throw new Error(`${plan.pack} does not re-read ${id}`);
  if (!usedSources.has(plan.pack))
    throw new Error('Edit of a source not used: ' + id);
  changeRow('sources', id, (r) => {
    r.version = replaceIn(
      r.version,
      [
        [
          plan.versionReplace[0],
          plan.versionReplace[1].replace('{sha256}', s.retrieval.sha256),
        ],
      ],
      id,
    );
    if (plan.documentId) r.documentId = plan.documentId;
    r.documentWords = documentWordsOf(s);
    r.accessedAt = s.retrieval.retrievedAt;
    r.reuse = { ...r.reuse, note: reuseNote };
  });
}
// Stored sources the pack re-reads and quotes must carry a length.
for (const [sid] of quoted)
  if (
    existing('sources', sid) &&
    !(existing('sources', sid)!.documentWords as Json)?.count
  )
    throw new Error('A quoted stored source without a length: ' + sid);
// Key order of a changed source as the schema lists it.
for (const [id] of changed.sources) {
  const row = existing('sources', id)!;
  const order = [
    'id',
    'documentId',
    'title',
    'authors',
    'authorNames',
    'publisher',
    'publisherId',
    'publicationDate',
    'version',
    'versionDate',
    'canonicalUrl',
    'evidenceUrl',
    'language',
    'archivedUrl',
    'archivedAt',
    'documentWords',
    'kind',
    'accessedAt',
    'reuse',
    'upstream',
  ];
  const copy = { ...row };
  for (const k of Object.keys(row)) delete row[k];
  for (const k of order) if (k in copy) row[k] = copy[k];
  for (const k of Object.keys(copy)) if (!(k in row)) row[k] = copy[k];
}

// ---------------------------------------------------------------- limits
const norm = (p: string) =>
  p
    .toLowerCase()
    .replace(/[‘’'“”"]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
const overLimit: string[] = [];
const removedIds = new Set(removed.evidence.map((r) => r.id));
for (const id of quoted.keys()) {
  const row = added.sources.find((s) => s.id === id) ?? existing('sources', id);
  const length = (row?.documentWords as Json)?.count;
  const passages = [...quoted.get(id)!];
  for (const e of base.evidence)
    if (e.sourceId === id && e.passageType === 'quote' && !removedIds.has(e.id))
      passages.push(e.passage as string);
  const unique = [...new Set(passages.map(norm))];
  const strict = unique
    .filter((p) => !unique.some((q) => q !== p && q.includes(p)))
    .reduce((n, p) => n + packWords(p), 0);
  if (
    !length ||
    !withinQuotationLimit(length, passages) ||
    strict > maxQuotedWords(length)
  )
    overLimit.push(
      `${id}: ${strict} quoted words, limit ${length ? maxQuotedWords(length) : '?'}`,
    );
}
if (overLimit.length)
  throw new Error('Over the quotation limit:\n' + overLimit.join('\n'));

// ---------------------------------------------------------------- removals
const releaseRemovals: Json = read(removalsPath);
for (const [id, reason] of Object.entries(removals))
  if (releaseRemovals.evidence?.[id] !== reason)
    throw new Error(`release/removals.json lacks the reason for ${id}`);

// ---------------------------------------------------------------- output
const removedSet = new Set(removed.evidence.map((r) => r.id));
const meta = {
  ...base.meta,
  updatedAt: date > base.meta.updatedAt ? date : base.meta.updatedAt,
  scope: `${base.meta.scope} ${map.scope}`,
};
const result = {
  meta,
  ...Object.fromEntries(
    names.map((n) => [
      n,
      [
        ...base[n].filter((r) => !(n === 'evidence' && removedSet.has(r.id))),
        ...added[n],
      ],
    ]),
  ),
} as unknown as Data;
const newSnapshot = {
  description: map.snapshotDescription,
  baseCommit: baseArg ? baseCommit : (snapshot?.baseCommit ?? baseCommit),
  meta: base.meta,
  added: Object.fromEntries(names.map((n) => [n, added[n].map((r) => r.id)])),
  before: Object.fromEntries(names.map((n) => [n, [...changed[n].values()]])),
  removed: Object.fromEntries(names.map((n) => [n, removed[n]])),
  order: Object.fromEntries(
    names.map((n) => [n, removed[n].length ? base[n].map((r) => r.id) : null]),
  ),
  held: holds,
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
    shell: process.platform === 'win32',
  });
  for (const [id, reason] of Object.entries(holds))
    console.log(`Held ${id}: ${reason}`);
  console.log(
    `Added ${names.map((n) => `${added[n].length} ${n}`).join(', ')}; changed ${names.map((n) => `${changed[n].size} ${n}`).join(', ')}; removed ${names.map((n) => `${removed[n].length} ${n}`).join(', ')}.`,
  );
}
