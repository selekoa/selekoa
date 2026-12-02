// Admits the held persons candidate pack (research/held-persons) in three
// parts, each a patch release, under the maintainer's answer of 2026-11-27 to
// the adjudication's decisions 1–13 (“All as rec.”;
// review/held-persons-adjudication-2026-11-27.md). The authored map is
// review/held-persons-admission-map-2026-11-27.json; the record is
// review/held-persons-admission-2026-11-27.md.
//
//   pnpm tsx scripts/held-persons-admission.ts --part 1     persons and authorship
//   pnpm tsx scripts/held-persons-admission.ts --part 2     roles and executives
//   pnpm tsx scripts/held-persons-admission.ts --part 3     the FSF split and the twelve admitted persons
//   pnpm tsx scripts/held-persons-admission.ts --part N --check
//                          compare with the stored records (later parts are reverted first)
//   pnpm tsx scripts/held-persons-admission.ts --part N --base <commit>
//                          rebuild on a new base: the snapshot names that commit
//   pnpm tsx scripts/held-persons-admission.ts --verify
//                          re-match every quotation against the ignored retrieval
//                          cache (.local/held-persons/doc) and write the
//                          admission's verification file
//
// Run the parts in order. A part is idempotent while it is the latest part
// applied: it removes the rows its before-snapshot lists as added, restores
// the rows it changed, then rebuilds them. The pack is never changed; nothing
// is retrieved except by --verify, which reads the cache only. Every quotation
// must be matched either by the pack's mechanical check
// (research/held-persons/verification.json) or by the admission's
// (review/held-persons-admission-verification-2026-11-27.json).
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';

const names = ['entities', 'claims', 'sources', 'evidence'] as const;
type Name = (typeof names)[number];
type Row = Record<string, unknown> & { id: string };
type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
type Snapshot = {
  description: string;
  baseCommit: string;
  meta: Json;
  added: Record<Name, string[]>;
  before: Record<Name, Row[]>;
  sha256: Record<string, string>;
};

const dir = 'research/held-persons';
const read = (path: string) => JSON.parse(readFileSync(path, 'utf8'));
const args = process.argv.slice(2);
const check = args.includes('--check');
const map: Json = read('review/held-persons-admission-map-2026-11-27.json');
const pack: Json = read(`${dir}/pack.json`);
const verification: Json = read(`${dir}/verification.json`);
const verdicts: Json = read(`${dir}/cross-family-verdicts-2026-11-27.json`);
const crossCheck: Json = read(`${dir}/cross-family-check-2026-11-27.json`);
const date: string = map.admissionDate;
const checkDate: string = map.checkDate;
const admissionChecksPath =
  'review/held-persons-admission-verification-2026-11-27.json';
const snapshotPath = (p: string) =>
  `review/held-persons-admission-${p}-before-2026-11-27.json`;
const sha = (value: unknown) =>
  createHash('sha256').update(JSON.stringify(value)).digest('hex');
const words = (s: string) =>
  s.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

const packSources = new Map<string, Json>(
  pack.sources.map((s: Json) => [s.key, s]),
);
const packPersons = new Map<string, Json>(
  pack.persons.map((p: Json) => [p.id, p]),
);
const packClaims: Json[] = pack.claims;

// ---------------------------------------------------------------- passages
/** Quotations the pack's mechanical check matched, by pack source key. */
const matched = new Set<string>(
  (verification.checks as Json[])
    .filter((c) => c.ok)
    .map((c) => `${c.source}|${c.passage}`),
);
const admissionChecks: Json = existsSync(admissionChecksPath)
  ? read(admissionChecksPath)
  : { checks: [] };
for (const c of admissionChecks.checks as Json[])
  if (c.found) matched.add(`${c.source}|${c.passage}`);
/** Every quotation the admission writes, for --verify. */
const quotations: { source: string; passage: string; where: string }[] = [];
function requireMatch(key: string, passage: string, where: string) {
  quotations.push({ source: key, passage, where });
  if (args.includes('--verify')) return;
  if (!matched.has(`${key}|${passage}`))
    throw new Error(`Quotation not machine-matched (${where}): ${passage}`);
}

// ---------------------------------------------------------------- check items
const verdictWord: Record<string, string> = {
  agree: 'agreed',
  partly: 'agreed in part',
  disagree: 'disagreed',
};
const partWhat: Record<string, string> = {
  A: 'answered the identity question blind',
  B: 're-read the admitted credits blind',
  C: 'read the filing blind',
  D: 'read the team pages blind',
  E: 'read the identifying passage blind (seeded sample of single-credit persons)',
  F: 'read the post and its byline blind',
};
/** Check items naming each person or record ID, by ID. */
const itemsOf = new Map<string, string[]>();
for (const [itemId, item] of Object.entries(verdicts.items as Json)) {
  const text = JSON.stringify(item);
  for (const m of text.matchAll(/"([a-z0-9]+(?:-[a-z0-9]+)+)"/g))
    if (packPersons.has(m[1]) || packClaims.some((c) => c.id === m[1]))
      itemsOf.set(m[1], [...new Set([...(itemsOf.get(m[1]) ?? []), itemId])]);
}
// Items about names the sealed pack held carry no person ID: their title is
// the name as printed.
for (const [itemId, item] of Object.entries(verdicts.items as Json))
  for (const person of pack.persons as Json[]) {
    const title: string = (item as Json).title ?? '';
    if (title === person.name || title.startsWith(`${person.name} (`))
      itemsOf.set(person.id, [
        ...new Set([...(itemsOf.get(person.id) ?? []), itemId]),
      ]);
  }
for (const a of pack.admitted as Json[])
  for (const [itemId, item] of Object.entries(verdicts.items as Json))
    if ((item as Json).title?.includes(`(stored person ${a.id})`))
      itemsOf.set(a.id, [...new Set([...(itemsOf.get(a.id) ?? []), itemId])]);
// Items read for a stored person (Part D) are titled with the name.
const itemsByTitle = new Map<string, string[]>();
for (const [itemId, item] of Object.entries(verdicts.items as Json))
  itemsByTitle.set((item as Json).title, [
    ...(itemsByTitle.get((item as Json).title) ?? []),
    itemId,
  ]);
function checkSentence(...ids: string[]) {
  const items = [
    ...new Set(
      ids.flatMap((id) => itemsOf.get(id) ?? itemsByTitle.get(id) ?? []),
    ),
  ];
  if (!items.length)
    return 'The person was not among the cross-family check’s 150 items or its seeded sample: this passage was read by the preparer only.';
  return items
    .map((id) => {
      const c = crossCheck.items[id];
      const part = id.replace(/^HP-([A-F]).*$/, '$1');
      return `A cross-family machine check (2026-11-27, item ${id}) ${partWhat[part]} and ${verdictWord[c.verdict]}${c.verdict === 'agree' ? '' : '; the adjudication of 2026-11-27 decided the point, and its outcome is applied here'}.`;
    })
    .join(' ');
}

// ---------------------------------------------------------------- base
const stored = {
  meta: read('data/meta.json'),
  ...Object.fromEntries(names.map((n) => [n, read(`data/${n}.json`)])),
} as { meta: Json } & Record<Name, Row[]>;
type Data = typeof stored;
const applies = (data: Data, s: Snapshot) =>
  names.every((n) => {
    const ids = new Set(data[n].map((r) => r.id));
    return s.added[n].every((id) => ids.has(id));
  });
function revert(data: Data, s: Snapshot): Data {
  return {
    meta: structuredClone(s.meta),
    ...Object.fromEntries(
      names.map((n) => {
        const added = new Set(s.added[n]);
        const before = new Map(s.before[n].map((r) => [r.id, r]));
        return [
          n,
          data[n]
            .filter((r) => !added.has(r.id))
            .map((r) => structuredClone(before.get(r.id) ?? r)),
        ];
      }),
    ),
  } as Data;
}

const part = args.includes('--part') ? args[args.indexOf('--part') + 1] : '';
const verifyOnly = args.includes('--verify') && !part;
if (!verifyOnly && !map.parts[part])
  throw new Error('Usage: --part 1|2|3 [--check] [--base <commit>] | --verify');

/** The stored data with the parts after `p` reverted, newest first. */
function upTo(p: string): { data: Data; later: string[] } {
  let data = stored;
  const later: string[] = [];
  for (const q of ['3', '2', '1'].filter((q) => q > p)) {
    if (!existsSync(snapshotPath(q))) continue;
    const s: Snapshot = read(snapshotPath(q));
    if (!applies(data, s)) continue;
    data = revert(data, s);
    later.push(q);
  }
  return { data, later };
}

// ================================================================= run
function run(p: string) {
  const { data: current, later } = upTo(p);
  if (later.length && !check && !args.includes('--verify'))
    throw new Error(
      `Part ${later.join(', ')} is applied after part ${p}: rerun the parts from ${p} in order, or use --check.`,
    );
  const own: Snapshot | null = existsSync(snapshotPath(p))
    ? read(snapshotPath(p))
    : null;
  const ownApplies = own && applies(current, own);
  const base: Data = ownApplies ? revert(current, own!) : current;
  if (ownApplies && names.some((n) => sha(base[n]) !== own!.sha256[n]))
    throw new Error(
      `${snapshotPath(p)} does not describe the stored data. To rebuild on a new base, restore the base data and delete the snapshot first.`,
    );
  const baseArg = args.includes('--base')
    ? args[args.indexOf('--base') + 1]
    : undefined;
  const baseCommit =
    !baseArg && own && ownApplies
      ? own.baseCommit
      : execFileSync('git', ['rev-parse', baseArg ?? 'HEAD'], {
          encoding: 'utf8',
        }).trim();

  const index = Object.fromEntries(
    names.map((n) => [n, new Map(base[n].map((r) => [r.id, r]))]),
  ) as Record<Name, Map<string, Row>>;
  const existing = (n: Name, id: string) => index[n].get(id);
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
  const isAdded = (n: Name, id: string) => added[n].some((r) => r.id === id);
  const addOnce = (n: Name, row: Row) => {
    if (isAdded(n, row.id) || existing(n, row.id))
      throw new Error(`Duplicate ${n} id: ${row.id}`);
    added[n].push(row);
  };
  function changeRow(n: Name, id: string, edit: (row: Row) => void) {
    const row = existing(n, id);
    if (!row) throw new Error(`No stored ${n} row: ${id}`);
    const was = structuredClone(row);
    edit(row);
    if (isDeepStrictEqual(was, row))
      throw new Error(`A change that changes nothing: ${n} ${id}`);
    if (!changed[n].has(id)) changed[n].set(id, was);
  }
  const idToken = /\b[a-z][a-z0-9]*(?:-[a-z0-9]+){2,}\b/g;
  /** Reader-facing text never names a record ID. */
  function noIds(text: string, where: string) {
    const left = (text.match(idToken) ?? []).find(
      (t) =>
        index.entities.has(t) ||
        index.claims.has(t) ||
        packClaims.some((c) => c.id === t),
    );
    if (left) throw new Error(`Record ID left in ${where}: ${left}`);
    return text;
  }

  // -------------------------------------------------------------- sources
  /** Lengths the pack counted, by pack key (the quotation budget's basis). */
  const counted = new Map<string, Json>(
    (verification.budget as Json[]).map((b) => [b.source, b]),
  );
  const quoted = new Set<string>();
  /** The dataset source a pack (or admission) source key stands for. */
  function sourceFor(key: string): string {
    const s = packSources.get(key);
    const extra: Json | undefined = map.admissionSources[key];
    if (!s && !extra) throw new Error('Unknown source key: ' + key);
    if (s?.datasetSource) {
      if (!existing('sources', s.datasetSource))
        throw new Error('Dataset source not stored: ' + s.datasetSource);
      return s.datasetSource;
    }
    const id = `source-hp-${key}`;
    if (existing('sources', id) || isAdded('sources', id)) return id;
    const spec: Json =
      map.sources[key] ??
      (key.startsWith('miri-team-') ? map.sources['miri-team-*'] : null) ??
      {};
    let row: Row;
    if (extra) {
      const m = {
        sha256: extra.sha256,
        finalUrl: extra.url,
        requestedUrl: extra.url,
      };
      row = {
        id,
        title: extra.title,
        authors: extra.authors,
        publisher: extra.publisher,
        publisherId: extra.publisherId,
        publicationDate: extra.publicationDate,
        version: `${extra.publicationDate ? 'Dated document' : 'Undated page'}, retrieved directly from the publisher at admission on ${checkDate} (SHA-256 ${m.sha256}). ${extra.note}${extra.publicationDate ? '' : ' Its wording can change; earlier wording is not authenticated.'}`,
        canonicalUrl: m.finalUrl ?? m.requestedUrl,
        evidenceUrl: m.finalUrl ?? m.requestedUrl,
        language: extra.language,
        kind: extra.kind,
        accessedAt: checkDate,
        reuse: reuse(extra.authors, extra.title, extra.publicationDate),
      };
      if (!row.publisherId) delete row.publisherId;
    } else {
      const capture = s!.capturedAt as string | null;
      const url: string = s!.finalUrl ?? s!.url;
      const plain = (u: string) => u.replace(/\/web\/(\d+)id_\//, '/web/$1/');
      const kind: string =
        spec.kind ?? map.sourceKinds[s!.kind] ?? (s!.kind as string);
      const title: string = s!.title;
      const authors: string[] = spec.authors ?? [s!.publisher];
      const dated = s!.publicationDate as string | null;
      row = {
        id,
        title,
        authors,
        publisher: spec.publisher ?? s!.publisher,
        ...(spec.publisherId ? { publisherId: spec.publisherId } : {}),
        publicationDate: dated,
        version: [
          capture
            ? `Internet Archive capture of ${capture}, retrieved for the held persons pack on ${s!.retrievedAt} (SHA-256 ${s!.sha256}). A capture authenticates only the bytes the archive held on its date.`
            : `${dated ? 'Dated document' : 'Undated page'}, retrieved directly from the publisher for the held persons pack on ${s!.retrievedAt} (SHA-256 ${s!.sha256}).${dated ? '' : ' Its wording can change; earlier wording is not authenticated.'}`,
          s!.note ?? '',
        ]
          .filter(Boolean)
          .join(' '),
        canonicalUrl: spec.canonicalUrl ?? (capture ? plain(url) : url),
        evidenceUrl: capture ? plain(url) : url,
        language: s!.language,
        ...(capture
          ? { archivedUrl: plain(url), archivedAt: capture.slice(0, 10) }
          : {}),
        kind,
        accessedAt: s!.retrievedAt,
        reuse: reuse(authors, title, dated),
      };
      // An Internet Archive capture's address is the capture; the page it
      // captured is the canonical address.
      if (capture && !spec.canonicalUrl)
        row.canonicalUrl = url.replace(/^.*?\/web\/\d+(?:id_)?\//, '');
    }
    row.version = noIds(row.version as string, id);
    addOnce('sources', row);
    return id;
  }
  function reuse(authors: string[], title: string, d: string | null) {
    return {
      attribution: `${authors.length > 10 ? `${authors[0]} and others` : authors.join(', ')}, “${title}”${d ? `, ${d}` : ''}.`,
      licence: 'No open redistribution licence asserted',
      note: 'Bibliographic metadata, editorial paraphrases and short attributed quotations (at most 50 words each). Recheck terms before wider redistribution.',
    };
  }
  /** A source that carries a quotation needs a length (schema 2.8). */
  function lengthFor(key: string, sid: string) {
    quoted.add(sid);
    const row =
      added.sources.find((r) => r.id === sid) ?? existing('sources', sid);
    if (!row) throw new Error('No source row: ' + sid);
    if ((row.documentWords as Json)?.count) return;
    const b = counted.get(key);
    const s = packSources.get(key);
    const x: Json | undefined = map.admissionSources[key];
    const count: number | undefined =
      b?.documentWords ?? s?.words?.count ?? x?.words?.count;
    const basis: string | undefined = s?.words?.basis ?? x?.words?.basis;
    if (!count) throw new Error('No length for quoted source: ' + sid);
    const documentWords = {
      count,
      basis: `Approximate: ${(basis ?? 'words in the retrieved text layer').replace(/\.$/, '').replace(/^W/, 'w')}; counted for the held persons pack on 2026-11-27.`,
    };
    if (isAdded('sources', sid)) row.documentWords = documentWords;
    else
      changeRow('sources', sid, (r) => {
        r.documentWords = documentWords;
      });
  }

  // -------------------------------------------------------------- evidence
  const basisText: Record<string, string> = {
    'affiliation line':
      'the affiliation printed with the name in the text’s own author block ties the printed name to the person; it is not a role',
    'institutional e-mail address':
      'the text’s own author block prints an institutional e-mail address under the name, which is not recorded here; a weak identifying basis, recorded as weak (adjudication decision 2)',
    'own page':
      'a page the person controls, headed with the name, lists the work (the person’s own statement)',
    'institutional profile':
      'an institutional page headed with the person’s name ties the name to the work or to the institution at the text’s date',
    'official page of the appointing body':
      'the appointing body’s own page names the person, with the same role and an affiliation (adjudication decision 3; it supports this credit only)',
    'institutional document (bridge)':
      'a document of the awarding body cites works that the person’s own page lists, which joins the award to them',
  };
  const matchNote =
    'Matching ignored differences of whitespace, case, quotation marks, dashes and line-break hyphens; “…” separates fragments found in order.';
  function evidenceRow(
    claimId: string,
    n: number,
    e: Json,
    note: string,
    extra: Json = {},
  ): Row {
    const sid = sourceFor(e.source);
    if (e.passageType === 'quote') {
      if (words(e.passage) > 50)
        throw new Error('Quote over 50 words: ' + claimId);
      requireMatch(e.source, e.passage, claimId);
      lengthFor(e.source, sid);
    }
    return {
      id: `evidence-${claimId}-${n}`,
      claimId,
      sourceId: sid,
      sourceRole: e.sourceRole ?? 'primary',
      support: e.support ?? 'supports',
      locator: e.locator,
      passage: e.passage,
      passageType: e.passageType,
      verification: 'machine_checked',
      checkedAt: checkDate,
      note: noIds(note, `evidence of ${claimId}`),
      retrievalRoute: 'direct',
      ...(e.translation ? { translation: e.translation } : {}),
      ...extra,
    };
  }
  const found = (what: string) =>
    `${what} was found in the text retrieved for the held persons pack on 2026-11-27 and matched mechanically (research/held-persons/verification.json). ${matchNote}`;
  function addClaim(row: Row, evidence: Row[]) {
    if (!evidence.length) throw new Error('No evidence: ' + row.id);
    for (const e of evidence) addOnce('evidence', e);
    addOnce('claims', {
      ...row,
      statement: noIds(row.statement as string, row.id),
      qualification: noIds(row.qualification as string, row.id),
      evidenceIds: evidence.map((e) => e.id),
      editorialState: 'seed',
      recordedAt: date,
    });
  }

  // -------------------------------------------------------------- authorship
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  const inWords = (d: string) => {
    const [y, m, day] = d.split('-');
    if (!m) return y;
    return day
      ? `${Number(day)} ${months[Number(m) - 1]} ${y}`
      : `${months[Number(m) - 1]} ${y}`;
  };
  /** Authorship is dated as the dataset dates the work's other credits. */
  function authoredTime(doc: string): Json {
    const same = base.claims.find(
      (c) => c.predicate === 'authored' && (c.object as Json).entityId === doc,
    );
    if (same) return structuredClone(same.time as Json);
    const entity =
      existing('entities', doc) ?? added.entities.find((e) => e.id === doc);
    if (!entity) throw new Error('No document: ' + doc);
    const ids = new Set<string>(entity.sourceIds as string[]);
    const dates = base.sources
      .filter((s) => s.documentId === doc || ids.has(s.id))
      .map((s) => s.publicationDate as string | null)
      .filter(Boolean) as string[];
    if (!dates.length)
      return {
        kind: 'unknown',
        note: 'No dated version of the work is recorded; the authorship is that of the version read.',
      };
    const d = [...dates].sort(
      (a, b) =>
        (a + '-01-01')
          .slice(0, 10)
          .localeCompare((b + '-01-01').slice(0, 10)) || b.length - a.length,
    )[0];
    return {
      kind: 'event',
      date: d,
      basis: 'publication',
      note: `Date of the work’s earliest recorded version (${inWords(d)}), at the precision its source gives.`,
    };
  }
  function admitAuthored(c: Json) {
    const person = packPersons.get(c.subject);
    const doc: string = c.object.entityId;
    const byline: Json = c.evidence[0];
    if (c.evidence.length !== 1)
      throw new Error('One byline expected: ' + c.id);
    const identity: Json[] = (person?.identity ?? []).filter(
      (i: Json) => i.document === doc,
    );
    if (map.bridges[c.subject] === doc)
      identity.push(
        ...(person!.identity as Json[]).filter((i) => i.document === null),
      );
    const check = checkSentence(c.subject, c.id);
    const rows: Row[] = [];
    let merged = false;
    const extraNotes: string[] = [];
    const contexts: Json[] = [];
    for (const i of identity) {
      const noteKey = `${c.subject}|${doc}`;
      const itemNote: string | null =
        noteKey in map.identityNotes ? map.identityNotes[noteKey] : i.note;
      if (
        !merged &&
        i.source === byline.source &&
        (i.passage as string).includes(byline.passage)
      ) {
        merged = true;
        rows.push(
          evidenceRow(
            c.id,
            1,
            {
              ...byline,
              passage: i.passage,
              locator: i.locator,
            },
            [
              'Held persons pack (research/held-persons).',
              found(
                'The printed name, with what the author block prints beside it,',
              ),
              `Identity (basis: ${i.basis}): ${basisText[i.basis]}.`,
              itemNote ?? '',
              check,
              'No human editorial review.',
            ]
              .filter(Boolean)
              .join(' '),
          ),
        );
      } else if (
        i.source === byline.source &&
        (byline.passage as string).includes(i.passage)
      ) {
        extraNotes.push(
          `Identity (basis: ${i.basis}): ${basisText[i.basis]}.`,
          itemNote ?? '',
        );
      } else contexts.push({ ...i, note: itemNote });
    }
    if (!merged)
      rows.unshift(
        evidenceRow(
          c.id,
          1,
          byline,
          [
            'Held persons pack (research/held-persons).',
            byline.passageType === 'quote'
              ? found('The printed name')
              : 'The paraphrase is Selekoa’s, written from the text retrieved for the held persons pack on 2026-11-27.',
            ...extraNotes,
            byline.note ?? '',
            check,
            'No human editorial review.',
          ]
            .filter(Boolean)
            .join(' '),
        ),
      );
    for (const i of contexts)
      rows.push(
        evidenceRow(
          c.id,
          rows.length + 1,
          {
            source: i.source,
            locator: i.locator,
            passage: i.passage,
            passageType: 'quote',
            sourceRole: 'primary',
            support: 'context',
          },
          [
            `Supports the identity mapping only (basis: ${i.basis}): ${basisText[i.basis] ?? i.basis}.`,
            i.note ?? '',
            found('The passage'),
            check,
            'No human editorial review.',
          ]
            .filter(Boolean)
            .join(' '),
        ),
      );
    addClaim(
      {
        id: c.id,
        subject: c.subject,
        predicate: 'authored',
        object: { kind: 'entity', entityId: doc },
        topic: 'ideas',
        // The pack's sentence counts the byline; a single author is its author.
        statement: (c.statement as string).replace(
          'as one of its 1 authors',
          'as its author',
        ),
        time: authoredTime(doc),
        derivation: c.derivation,
        resolution: c.resolution,
        qualification: map.fsf.qualifications?.[c.id] ?? c.qualification,
      },
      rows,
    );
  }

  // -------------------------------------------------------------- persons
  function addPerson(p: Json, description: string) {
    const sourceIds = [
      ...new Set<string>([
        ...(p.identity as Json[]).map((i) => sourceFor(i.source)),
        ...packClaims
          .filter((c) => c.subject === p.id && c.predicate === 'authored')
          .filter(
            (c) =>
              existing('entities', c.object.entityId) ||
              isAdded('entities', c.object.entityId),
          )
          .flatMap((c) =>
            (c.evidence as Json[]).map((e) => sourceFor(e.source)),
          ),
      ]),
    ];
    addOnce('entities', {
      id: p.id,
      name: p.name,
      sortName: p.sortName,
      type: 'person',
      subtype: p.subtype,
      aliases: p.aliases,
      description: noIds(description, p.id),
      sourceIds,
    });
  }

  // ============================================================== part 1
  if (p === '1') {
    for (const person of pack.persons as Json[]) {
      if (person.subtype !== 'Writer') continue;
      // Held at admission: a stored person bears the same printed name.
      if (map.holdPersons[person.id]) continue;
      if (existing('entities', person.id))
        throw new Error('Person exists: ' + person.id);
      addPerson(person, map.descriptions['1'][person.id] ?? person.description);
    }
    for (const id of Object.keys(map.holdPersons))
      if (!packPersons.has(id))
        throw new Error('Held person not in pack: ' + id);
    for (const c of packClaims)
      if (
        c.predicate === 'authored' &&
        c.object.entityId !== map.fsf.document.id &&
        !map.holdPersons[c.subject]
      )
        admitAuthored(c);
  }

  // ============================================================== part 2
  if (p === '2') {
    for (const person of pack.persons as Json[]) {
      if (person.subtype !== 'Executive') continue;
      const zh: Json | undefined = map.chineseForms[person.id];
      const aliases = [...person.aliases];
      let description: string = person.description;
      if (zh) {
        if (!aliases.includes(zh.alias)) aliases.push(zh.alias);
        description = `${description} ${zh.sentence}`;
      }
      addPerson({ ...person, aliases }, description);
      if (zh) {
        const row = added.entities.find((e) => e.id === person.id)!;
        (row.sourceIds as string[]).push(sourceFor(zh.source));
      }
    }
    for (const c of packClaims) {
      if (c.predicate === 'authored') continue;
      const evidence = (c.evidence as Json[]).map((e, i) =>
        evidenceRow(
          c.id,
          i + 1,
          e,
          [
            'Held persons pack (research/held-persons).',
            e.passageType === 'quote'
              ? found('The quotation')
              : 'The paraphrase is Selekoa’s, written from the text retrieved for the held persons pack on 2026-11-27.',
            e.note ?? '',
            checkSentence(
              c.id,
              c.subject,
              (existing('entities', c.subject)?.name as string) ?? '',
            ),
            'No human editorial review.',
          ]
            .filter(Boolean)
            .join(' '),
        ),
      );
      // The schema's event bases name a document's own date; a year a filing
      // states for an earlier event (the pack's “stated”) has none.
      const time: Json = { ...c.time };
      if (time.basis === 'stated') delete time.basis;
      addClaim(
        {
          id: c.id,
          subject: c.subject,
          predicate: c.predicate,
          object: c.object,
          topic: 'people',
          statement: c.statement,
          time,
          derivation: c.derivation,
          resolution: c.resolution,
          qualification: c.qualification,
          ...(c.attributes ? { attributes: c.attributes } : {}),
        },
        evidence,
      );
    }
    const r: Json = map.robinLi;
    changeRow('entities', r.id, (row) => {
      row.name = r.name;
      row.aliases = r.aliases;
      row.description = r.description;
      row.sourceIds = [
        ...new Set([
          ...(row.sourceIds as string[]),
          ...(r.addSources as string[]).map(sourceFor),
        ]),
      ];
    });
    for (const [id, description] of Object.entries(
      map.descriptions['2'] as Record<string, string>,
    ))
      changeRow('entities', id, (row) => {
        row.description = description;
        // The pages the new description names.
        row.sourceIds = [
          ...new Set([
            ...(row.sourceIds as string[]),
            ...packClaims
              .filter((c) => c.subject === id && c.predicate !== 'authored')
              .flatMap((c) =>
                (c.evidence as Json[]).map((e) => sourceFor(e.source)),
              ),
          ]),
        ];
      });
  }

  // ============================================================== part 3
  if (p === '3') admitTwelve();
  if (p === '3') {
    const f: Json = map.fsf;
    addOnce('entities', structuredClone(f.document));
    changeRow('sources', f.source, (row) => {
      row.documentId = f.document.id;
    });
    changeRow('entities', f.framework, (row) => {
      row.sourceIds = (row.sourceIds as string[]).filter((s) => s !== f.source);
    });
    for (const c of packClaims)
      if (c.predicate === 'authored' && c.object.entityId === f.document.id)
        admitAuthored(c);
    changeRow('entities', 'allan-dafoe', (row) => {
      row.description = f.dafoeDescription;
    });
  }

  /** The twelve persons admitted on 2026-10-31. */
  function admitTwelve() {
    const a: Json = map.admitted;
    const storedQ = a.qualifications as Record<string, string>;
    for (const person of pack.admitted as Json[]) {
      const over: Json = a.persons[person.id];
      if (!over)
        throw new Error('No map entry for admitted person ' + person.id);
      const addSources: string[] = [];
      for (const cr of person.credits as Json[]) {
        const claim = base.claims.find(
          (c) =>
            c.subject === person.id &&
            c.predicate === 'authored' &&
            (c.object as Json).entityId === cr.document,
        );
        if (!claim)
          throw new Error(`No admitted claim: ${person.id} ${cr.document}`);
        const co: Json = a.claims[claim.id] ?? {};
        const special: Json | null = co.henighan
          ? a.henighan
          : co.rewon
            ? a.rewon
            : null;
        const evidence: Row[] = [];
        const n0 = (claim.evidenceIds as string[]).length;
        const check = checkSentence(person.id);
        let qualification: string = claim.qualification as string;
        const kind =
          qualification === storedQ.kp
            ? 'kp'
            : qualification === storedQ.pp
              ? 'pp'
              : null;
        if (!kind) throw new Error('Unexpected qualification: ' + claim.id);
        const lead =
          kind === 'kp'
            ? 'Authorship as credited in the byline of the text read; it implies neither sole authorship nor a role.'
            : 'Credited co-authorship; it does not allocate parts of the text between authors or imply agreement with every passage.';
        if (cr.status === 'affiliation') {
          const key: string = cr.key;
          const passage = (cr.fragments as string[]).join(' … ');
          evidence.push(
            evidenceRow(
              claim.id,
              n0 + 1,
              {
                source: key,
                locator:
                  'Byline and affiliations (first page, or the page’s author list)',
                passage,
                passageType: 'quote',
                sourceRole: 'primary',
                support: 'context',
              },
              [
                `Supports the identity mapping only (basis: affiliation line): ${basisText['affiliation line']}. Recorded at the held persons admission of ${date} (adjudication decision 6).`,
                `The passage was found in the text retrieved for the held persons pack on 2026-11-27 and matched again at admission against the same retrieval (${admissionChecksPath}). ${matchNote}`,
                check,
                'No human editorial review.',
              ].join(' '),
            ),
          );
          const printed = (cr.affiliation as string).replace(
            /^Affiliation: /,
            '',
          );
          qualification = `${lead} The affiliation printed with the name (“${printed}”) ties the credit to the person; it is not a role.`;
        }
        if (cr.status === 'institutional profile' && cr.page) {
          evidence.push(
            evidenceRow(
              claim.id,
              n0 + 1,
              {
                source: cr.page.source,
                locator: `Page headed “${cr.page.heading}”; list of publications`,
                passage: cr.page.passage,
                passageType: 'quote',
                sourceRole: 'primary',
                support: 'context',
              },
              [
                `Supports the identity mapping only (basis: institutional profile): ${basisText['institutional profile']}.`,
                cr.page.note ?? '',
                found('The passage'),
                check,
                'No human editorial review.',
              ]
                .filter(Boolean)
                .join(' '),
            ),
          );
          addSources.push(cr.page.source);
        }
        if (special) {
          const e: Json = special.evidence;
          evidence.push(
            evidenceRow(
              claim.id,
              n0 + evidence.length + 1,
              { ...e, sourceRole: 'primary', support: 'context' },
              [
                'Supports the identity mapping only (basis: own page): a page the person controls, headed with the name, states the work or the institutions.',
                map.admissionSources[e.source].note,
                e.passageType === 'quote'
                  ? `The quotation was matched at admission against the page retrieved on ${checkDate} (${admissionChecksPath}). ${matchNote}`
                  : `The paraphrase is Selekoa’s, written from the page retrieved at admission on ${checkDate}.`,
                'No human editorial review.',
              ].join(' '),
            ),
          );
          qualification = special.qualification;
        }
        if (co.qualification) qualification = co.qualification;
        if (co.qualificationAppend)
          qualification = `${qualification} ${co.qualificationAppend}`;
        for (const e of evidence) addOnce('evidence', e);
        changeRow('claims', claim.id, (row) => {
          row.qualification = noIds(qualification, claim.id);
          row.evidenceIds = [
            ...(row.evidenceIds as string[]),
            ...evidence.map((e) => e.id),
          ];
        });
      }
      changeRow('entities', person.id, (row) => {
        row.description = noIds(over.description, person.id);
        row.sourceIds = [
          ...new Set([
            ...(row.sourceIds as string[]),
            ...(person.credits as Json[])
              .filter((c) => c.status === 'affiliation')
              .map((c) => sourceFor(c.key)),
            ...[...addSources, ...(over.addSources ?? [])].map(sourceFor),
          ]),
        ];
      });
    }
  }

  // -------------------------------------------------------------- integrity
  const has = (id: string) =>
    Boolean(existing('entities', id) || isAdded('entities', id));
  for (const c of added.claims)
    for (const id of [c.subject, (c.object as Json).entityId].filter(Boolean))
      if (!has(id as string))
        throw new Error(`Entity without a row: ${id} (${c.id})`);
  for (const e of added.entities)
    for (const s of e.sourceIds as string[])
      if (!existing('sources', s) && !isAdded('sources', s))
        throw new Error(`Source without a row: ${s} (${e.id})`);

  // -------------------------------------------------------------- output
  const meta = {
    ...base.meta,
    updatedAt: date,
    scope: `${base.meta.scope} ${map.parts[p].scope}`,
  };
  const result = {
    meta,
    ...Object.fromEntries(names.map((n) => [n, [...base[n], ...added[n]]])),
  } as unknown as Data;
  const snapshot: Snapshot = {
    description: map.parts[p].snapshotDescription,
    baseCommit,
    meta: base.meta,
    added: Object.fromEntries(
      names.map((n) => [n, added[n].map((r) => r.id)]),
    ) as Record<Name, string[]>,
    before: Object.fromEntries(
      names.map((n) => [n, [...changed[n].values()]]),
    ) as Record<Name, Row[]>,
    sha256: {
      meta: sha(base.meta),
      ...Object.fromEntries(
        names.map((n) => [
          n,
          sha(base[n].map((r) => changed[n].get(r.id) ?? r)),
        ]),
      ),
    },
  };
  const counts = `Part ${p}: added ${names.map((n) => `${added[n].length} ${n}`).join(', ')}; changed ${names.map((n) => `${changed[n].size} ${n}`).join(', ')}.`;
  return { current, result, snapshot, counts };
}

// ================================================================= verify
if (args.includes('--verify')) {
  // Collect every quotation the three parts write, on the stored base of part
  // 1, without writing data.
  for (const p of ['1', '2', '3']) {
    try {
      run(p);
    } catch (e) {
      // Parts after the first need the earlier parts' rows; their quotations
      // are collected as far as the run reaches.
      console.log(`(part ${p} stopped: ${(e as Error).message})`);
    }
  }
  // Untyped research tooling, read only by --verify.
  const tools = '../research/held-persons/tools.mjs';
  const { cachedText, quoteFound } = (await import(tools)) as {
    cachedText: (key: string) => string;
    quoteFound: (quote: string, text: string) => unknown;
  };
  const seen = new Set<string>();
  const checks: Json[] = [];
  for (const q of quotations) {
    const k = `${q.source}|${q.passage}`;
    if (seen.has(k)) continue;
    seen.add(k);
    const s = packSources.get(q.source);
    const key: string = s?.cacheKey ?? q.source;
    let text: string;
    try {
      text = cachedText(key);
    } catch {
      text = '';
    }
    checks.push({
      source: q.source,
      passage: q.passage,
      where: q.where,
      found: text ? Boolean(quoteFound(q.passage, text)) : false,
      inPackCheck:
        matched.has(k) &&
        !admissionChecks.checks.some(
          (c: Json) => `${c.source}|${c.passage}` === k,
        ),
    });
  }
  const out = {
    checkedAt: checkDate,
    method:
      'research/held-persons/tools.mjs quoteFound against the ignored retrieval cache (.local/held-persons/doc), the same normalisation as the pack’s check; passages the pack’s check already matched are matched again here.',
    passages: checks.length,
    notFound: checks.filter((c) => !c.found).length,
    checks: checks
      .filter((c) => !c.inPackCheck)
      .map(({ inPackCheck, ...c }) => (void inPackCheck, c)),
    pack: {
      passages: checks.filter((c) => c.inPackCheck).length,
      foundAgain: checks.filter((c) => c.inPackCheck && c.found).length,
    },
  };
  writeFileSync(admissionChecksPath, JSON.stringify(out, null, 2) + '\n');
  execFileSync('pnpm', ['prettier', '--write', admissionChecksPath], {
    stdio: 'ignore',
    shell: true,
  });
  console.log(
    `${checks.length} passages; ${out.notFound} not found. Wrote ${admissionChecksPath}.`,
  );
  for (const c of checks.filter((c) => !c.found))
    console.log(`  not found: ${c.source}: ${c.passage}`);
} else {
  const { current, result, snapshot, counts } = run(part);
  const outputs: Record<string, unknown> = {
    'data/meta.json': result.meta,
    ...Object.fromEntries(names.map((n) => [`data/${n}.json`, result[n]])),
    [snapshotPath(part)]: snapshot,
  };
  if (check) {
    const expected: Record<string, unknown> = {
      'data/meta.json': current.meta,
      ...Object.fromEntries(names.map((n) => [`data/${n}.json`, current[n]])),
      [snapshotPath(part)]: existsSync(snapshotPath(part))
        ? read(snapshotPath(part))
        : null,
    };
    const differing = Object.keys(outputs).filter(
      (path) =>
        !isDeepStrictEqual(
          JSON.parse(JSON.stringify(outputs[path])),
          expected[path],
        ),
    );
    if (differing.length) {
      console.error('Differs from stored: ' + differing.join(', '));
      process.exitCode = 1;
    } else console.log(`Stored records match the pack and the map. ${counts}`);
  } else {
    for (const [path, value] of Object.entries(outputs))
      writeFileSync(path, JSON.stringify(value, null, 2) + '\n');
    execFileSync('pnpm', ['prettier', '--write', ...Object.keys(outputs)], {
      stdio: 'ignore',
      shell: true,
    });
    console.log(counts);
  }
}
