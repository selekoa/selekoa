// Admits the candidate pack research/philosophy-of-ai-extension into the
// dataset: Q13–Q15 and the pack's records join the collection Philosophy and
// AI, and Land's "Machine Lock" bears on W06 of machine succession. It uses
// the authored map in review/philosophy-of-ai-extension-admission-map-2026-11-18.json
// and the maintainer's answers of 2026-11-18 to decisions 1–20
// (review/decisions/answers-2026-11-18.md), and applies backlog D32: six
// source bylines stored as a publication description become author lists.
//
//   pnpm tsx scripts/philosophy-of-ai-extension-admission.ts            write the records and the before-snapshot
//   pnpm tsx scripts/philosophy-of-ai-extension-admission.ts --check    compare with the stored records
//   pnpm tsx scripts/philosophy-of-ai-extension-admission.ts --base <commit>
//                                         rebuild on a new base: the snapshot names that base commit
//
// Adapted from scripts/philosophy-of-ai-admission.ts. Every correction the check
// and the maintainer's answers called for was applied in the pack's drafts
// before admission, so this script adds no quotation of its own and needs no
// fresh retrieval: it reads pack.json and verification.json, never the
// ignored retrieval cache. It runs on whatever base it finds: where the
// stored data holds every row its before-snapshot lists as added, it first
// removes those rows and restores the rows it changed; otherwise it builds on
// the stored data as it is. A pack document or source that the base already
// holds (the pack's `datasetSource`, or a source with the same address) is
// reused, never duplicated.
//
// The earliest located roles are the pack's, as the maintainer decided them.
// The script checks that they follow the dating rule (the date of the
// wording decides) and stops if they do not; it never moves a role.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { maxQuotedWords, withinQuotationLimit } from '../src/domain/schema';

const names = ['entities', 'claims', 'sources', 'evidence'] as const;
type Name = (typeof names)[number];
type Row = Record<string, unknown> & { id: string };
type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

const read = (path: string) => JSON.parse(readFileSync(path, 'utf8'));
const args = process.argv.slice(2);
const check = args.includes('--check');
const map: Json = read(
  'review/philosophy-of-ai-extension-admission-map-2026-11-18.json',
);
const date: string = map.admissionDate;
const pack: Json = read(map.files.pack);
const verification: Json = read(map.files.verification);
const words = (s: string) =>
  s.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
const collectionName: string = map.collectionName;
const snapshotPath = `review/philosophy-of-ai-extension-admission-before-${date}.json`;
const packLabel =
  'Candidate pack passage, Philosophy and AI extension (research/philosophy-of-ai-extension).';

const packSources = new Map<string, Json>(
  pack.sources.map((s: Json) => [s.key, s]),
);
const packDocuments = new Map<string, Json>(
  pack.documents.map((d: Json) => [d.id, d]),
);
const packRecords = new Map<string, Json>(
  pack.records.map((r: Json) => [r.id, r]),
);
if (verification.problems.length || verification.mergeProblems.length)
  throw new Error('The pack’s verification reports problems');

// ---------------------------------------------------------------- base
const stored = {
  meta: read('data/meta.json'),
  ...Object.fromEntries(names.map((n) => [n, read(`data/${n}.json`)])),
} as { meta: Json } & Record<Name, Row[]>;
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
      return [
        n,
        stored[n]
          .filter((r) => !added.has(r.id))
          .map((r) => structuredClone(before.get(r.id) ?? r)),
      ];
    }),
  ),
} as { meta: Json } & Record<Name, Row[]>;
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

// ------------------------------------------------- reuse of base records
const urlKey = (u: string) =>
  u
    .toLowerCase()
    .split('#')[0]
    .split('?')[0]
    .replace(/^https?:\/\/(www\.)?/, '')
    .replace(/\/$/, '');
const baseByUrl = new Map<string, Row[]>();
for (const s of base.sources)
  for (const u of new Set([s.canonicalUrl, s.evidenceUrl] as string[]))
    if (u) baseByUrl.set(urlKey(u), [...(baseByUrl.get(urlKey(u)) ?? []), s]);
function baseSourceFor(s: Json): Row | undefined {
  if (s.datasetSource) {
    const row = existing('sources', s.datasetSource);
    if (!row) throw new Error('No stored dataset source: ' + s.datasetSource);
    return row;
  }
  const exact = baseByUrl.get(urlKey(s.url));
  return exact?.find((r) => r.documentId) ?? exact?.[0];
}
const reused = {
  documents: new Map<string, string>(),
  sources: new Map<string, string>(),
};
const sourceId = (key: string): string => {
  const s = packSources.get(key);
  if (!s) throw new Error('Unknown source: ' + key);
  const b = baseSourceFor(s);
  if (b) {
    reused.sources.set(key, b.id);
    return b.id;
  }
  return `source-pa-${key}`;
};
const documentId = (id: string): string => {
  const d = packDocuments.get(id);
  if (!d) throw new Error('Unknown document: ' + id);
  if (d.existingEntity) {
    if (!existing('entities', id))
      throw new Error('A dataset document the base lacks: ' + id);
    reused.documents.set(id, id);
    return id;
  }
  if (existing('entities', id))
    throw new Error('A new document whose ID the base already holds: ' + id);
  return id;
};

// ------------------------------------------------- propositions and IDs
const conceptId = (code: string): string => {
  const p = map.propositions[code];
  if (!p) throw new Error('No proposition mapping: ' + code);
  return p.id;
};
/** Stance-neutral IDs where no other record of the text and proposition takes them. */
const claimIdOf = new Map<string, string>();
{
  const taken = new Set<string>();
  for (const r of pack.records as Json[]) {
    let id = r.id as string;
    const neutral = id.replace(/-(contests|context)$/, '');
    const twin = (pack.records as Json[]).some(
      (o) => o !== r && o.id.replace(/-(contests|context)$/, '') === neutral,
    );
    if (!twin) id = neutral;
    if (taken.has(id)) throw new Error('Duplicate admitted ID: ' + id);
    taken.add(id);
    claimIdOf.set(r.id, id);
  }
}

const admittedIds = new Set<string>([
  ...base.claims.map((c) => c.id),
  ...base.entities.map((e) => e.id),
  ...claimIdOf.values(),
  ...claimIdOf.keys(),
]);
const idToken = /\b[a-z][a-z0-9]*(?:-[a-z0-9]+){2,}\b/g;
function prose(text: string) {
  let out = text;
  for (const [from, to] of (map.textRegexReplacements ?? []) as [
    string,
    string,
  ][])
    out = out.replace(new RegExp(from, 'g'), to);
  for (const [from, to] of map.textReplacements as [string, string][])
    out = out.split(from).join(to);
  return out;
}
function noIds(text: string, where: string) {
  const left = (text.match(idToken) ?? []).find((t) => admittedIds.has(t));
  if (left) throw new Error(`Record ID left in ${where}: ${left}`);
  if (
    /\b(review note|the pack|pack's|maintainer decision \d|adjudicat\w*|decision \d|GPT family|search log)/i.test(
      text,
    )
  )
    throw new Error(`Pack-internal wording left in ${where}: ${text}`);
  return text;
}
/** Words that would characterise texts, people or traditions in Selekoa's own voice. */
/** Tested outside quoted words, which are the text’s own. */
const loadedRe =
  /\b(analytic|continental|humanist|heterodox|speculative|fringe|reactionary|extremis\w*|doomers?|admits|concedes|debunks|dismisses|refutes|warns|notorious|controversial|famous|seminal|landmark)\b/i;
const loaded = {
  test: (text: string) =>
    loadedRe.test(text.replace(/“[^”]*”/g, '').replace(/"[^"]*"/g, '')),
};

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
function changeRow(n: Name, id: string, edit: (row: Row) => void) {
  const row = existing(n, id);
  if (!row) throw new Error(`No stored ${n} row: ${id}`);
  if (!changed[n].has(id)) changed[n].set(id, structuredClone(row));
  edit(row);
}
const usedSources = new Set<string>();
const quoted = new Map<string, Set<string>>();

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
const boundary = (d: string, end: boolean) =>
  d.length === 4
    ? `${d}-${end ? '12-31' : '01-01'}`
    : d.length === 7
      ? `${d}-${end ? '31' : '01'}`
      : d;

// ----------------------------------------------------------- the check
// What the cross-family check of 2026-11-18 did with each record, by pack
// record ID: A2 classified a record's passages blind (the verdicts file names
// the record; the check's comparison table says whether it agreed), B1 re-read
// each link, and A1 located the three texts named in `locatedByCheck`.
type CheckRead = { item: string; part: 'A2' | 'B-link'; agrees: boolean };
const reads = new Map<string, CheckRead[]>();
const renamed = (id: string) => map.verdictIdRenames[id] ?? id;
{
  const verdicts: Json = read(map.files.verdicts);
  const check: Json = read(map.files.check);
  const same = new Map<string, boolean>(
    (check.comparisonTable as Json[]).map((r) => [r.id, r.sameStance]),
  );
  for (const [item, v] of Object.entries(verdicts.A2 as Record<string, Json>)) {
    if (!same.has(item)) throw new Error('No comparison row: ' + item);
    const id = renamed(v.id);
    reads.set(id, [
      ...(reads.get(id) ?? []),
      { item, part: 'A2', agrees: same.get(item)! },
    ]);
  }
  for (const i of check.items as Json[])
    if (/^B1-/.test(i.id))
      reads.set(i.record, [{ item: i.id, part: 'B-link', agrees: true }]);
  for (const id of reads.keys())
    if (
      !packRecords.has(id) &&
      !(pack.links as Json[]).some((l) => l.id === id)
    )
      throw new Error('A check read names no pack record: ' + id);
}
function checkSentences(packId: string): string[] {
  const out: string[] = [];
  const located = map.locatedByCheck[packId];
  if (located) out.push(located);
  const items = reads.get(packId) ?? [];
  if (!items.length) return out;
  const numbers = items.map((r) => r.item);
  const lead = `${map.checkName}, ${numbers.length > 1 ? `items ${numbers.slice(0, -1).join(', ')} and ${numbers.at(-1)}` : `item ${numbers[0]}`})`;
  if (items.some((r) => !r.agrees)) {
    const kept = map.checkDisagreements[packId];
    if (!kept) throw new Error('A disagreement without a note: ' + packId);
    out.push(`${lead} ${kept}`);
    return out;
  }
  const clauses = items.map((r) => {
    const fix = map.checkCorrections[r.item] ?? '';
    return r.part === 'A2'
      ? `classified the record’s passage blind and reached the same stance${fix}`
      : `re-read the source and agreed that the passage names the earlier text${fix}`;
  });
  out.push(`${lead} ${clauses.join(', and ')}.`);
  return out;
}
const checked = new Set<string>();

function packQuoteNote(packId: string, index: number, e: Json) {
  const v = (verification.quotes as Json[]).find(
    (q) => q.claim === packId && q.evidence === index + 1,
  );
  if (!v?.found)
    throw new Error(`Quotation not matched by the pack: ${packId}:${index}`);
  const s = packSources.get(e.source)!;
  return `The quotation (${words(e.passage)} words) matched the text retrieved for the candidate pack on ${s.retrievedAt}. Matching ignored differences of whitespace, case, quotation marks, dashes and Unicode compatibility forms, so the source’s typography can differ.`;
}

function evidenceRow(claimId: string, eid: string, e: Json, text: string): Row {
  const sid = sourceId(e.source);
  usedSources.add(e.source);
  if (e.passageType === 'quote') {
    if (words(e.passage) > 50) throw new Error('Quote over 50 words: ' + eid);
    quoted.set(sid, (quoted.get(sid) ?? new Set()).add(e.passage));
  }
  return {
    id: eid,
    claimId,
    sourceId: sid,
    sourceRole: e.sourceRole ?? 'primary',
    support: e.support ?? 'supports',
    locator: e.locator,
    passage:
      e.passageType === 'quote'
        ? e.passage
        : noIds(prose(e.passage.replace(/^Paraphrase:\s*/, '')), eid),
    passageType: e.passageType,
    // Decision 10: a quotation in another language keeps Selekoa's translation.
    ...(e.translation ? { translation: e.translation } : {}),
    verification: 'machine_checked',
    checkedAt: date,
    note: noIds(prose(text), eid),
    retrievalRoute: 'direct',
  };
}

const basisNote: Record<string, string> = {
  posting: 'Date of posting.',
  delivery: 'Date the talk was given.',
  publication: 'Date of publication, as the source gives it.',
};
const sentence = (s: string) => s.trim().replace(/([^.!?])$/, '$1.');
const attestationMoves: string[] = [];
const supportMoves = new Set<string>();

/** Builds one admitted proposition record from a pack record. */
function buildRecord(r: Json) {
  const id = claimIdOf.get(r.id)!;
  const predicate: string = r.predicate;
  const stance = predicate.replace('_proposition', '');
  // The pack marks a most developed articulation with both roles; the
  // dataset's "most developed" is itself the articulation role.
  const roles: string[] = r.roles.includes('most-developed')
    ? r.roles.filter((x: string) => x !== 'articulation')
    : [...r.roles];
  const thought: Json = { roles, register: r.register };
  if (r.term) thought.term = r.term;
  if (stance === 'bears_on') thought.missing = noIds(prose(r.missing), id);
  if (r.claimed)
    thought.claimed = {
      date: r.claimed.date,
      note: noIds(prose(r.claimed.note), id),
    };
  const basis = r.time.basis as string;
  const time: Json = {
    kind: 'event',
    date: r.time.date,
    ...(basis === 'delivery' ? {} : { basis: 'publication' }),
    note: prose(r.time.note ?? basisNote[basis] ?? basisNote.publication),
  };
  if (r.attested) {
    const att = r.attested as Json;
    if (
      att.date &&
      boundary(att.date, true) < boundary(time.date as string, false)
    ) {
      // The wording is read in a version earlier than the work's own date
      // (decision 8 dates the work by its printing); an attested date cannot
      // precede the work, so the note moves into the date note.
      time.note = `${sentence(String(time.note))} ${sentence(prose(att.note))}`;
      attestationMoves.push(
        `${id}: wording read in a version of ${att.date}, before the work’s date ${time.date}; stated in the date note`,
      );
    } else
      thought.attested = {
        ...(att.date ? { date: att.date } : {}),
        note: noIds(prose(att.note), id),
      };
  }
  time.note = noIds(String(time.note), id);
  if (stance === 'contests') {
    if (!r.engagement)
      throw new Error('A contesting record without engagement: ' + id);
    thought.engagement = {
      kind: r.engagement.kind,
      rationale: noIds(prose(r.engagement.rationale), id),
    };
  }

  let qualification = prose(r.qualification);
  if (r.hazardNote) qualification = `${qualification} ${prose(r.hazardNote)}`;
  const statement = noIds(prose(r.statement), id);
  qualification = noIds(qualification, id);
  for (const text of [
    statement,
    qualification,
    time.note,
    thought.attested?.note,
    thought.missing,
    thought.engagement?.rationale,
  ])
    if (text && loaded.test(text)) throw new Error('Loaded wording: ' + id);

  const sentences = checkSentences(r.id);
  if (sentences.length) checked.add(r.id);
  const evidenceIds: string[] = [];
  (r.evidence as Json[]).forEach((packEvidence, index) => {
    const eid = `evidence-${id}-${index + 1}`;
    // A quotation shortened to fit the validator's limit: a part of the
    // matched passage, never new words.
    const trim = map.passageTrims?.[`${r.id}:${index + 1}`];
    if (trim && !String(packEvidence.passage).includes(trim.passage))
      throw new Error('A trimmed passage not in the matched passage: ' + eid);
    // The pack marks every passage of a bearing-on record as context. The
    // record's statement reports those passages, so they support it, as in
    // the dataset's other bearing-on records; a record that already has a
    // supporting passage keeps its context passages as they are.
    const allContext = (r.evidence as Json[]).every(
      (x) => x.support === 'context',
    );
    const support = allContext ? 'supports' : packEvidence.support;
    if (allContext) supportMoves.add(id);
    const e = { ...packEvidence, ...(trim ?? {}), support };
    const text =
      e.passageType === 'quote'
        ? packQuoteNote(r.id, index, e)
        : 'The paraphrase is Selekoa’s, written from the text retrieved for the candidate pack; it is not a quotation and was not machine-matched.';
    const evidenceNote = [
      packLabel,
      text,
      // The claim panel shows the note, not the translation field, so the
      // translation is given in the note as well (as for Zhao Tingyang).
      e.translation ? `Selekoa’s translation: “${e.translation}”` : '',
      e.note
        ? sentence(
            e.translation
              ? String(e.note).replace(/^Selekoa's translation\.\s*/, '')
              : e.note,
          )
        : '',
      ...sentences,
      'No human editorial review.',
    ]
      .filter(Boolean)
      .join(' ');
    addOnce('evidence', evidenceRow(id, eid, e, evidenceNote));
    evidenceIds.push(eid);
  });

  addOnce('claims', {
    id,
    subject: documentId(r.document),
    predicate,
    object: { kind: 'entity', entityId: conceptId(r.proposition) },
    topic: 'ideas',
    statement,
    time,
    derivation: 'explicit',
    resolution: 'supported',
    editorialState: 'seed',
    qualification,
    evidenceIds,
    recordedAt: date,
    attributes: { thought },
  });
}

// ---------------------------------------------------------------- claims
for (const id of Object.keys(map.locatedByCheck))
  if (!packRecords.has(id)) throw new Error('No pack record: ' + id);
for (const id of Object.keys(map.checkDisagreements))
  if (!packRecords.has(id)) throw new Error('No pack record: ' + id);
for (const r of pack.records as Json[]) buildRecord(r);

// ------------------------------------------- earliest located: a check only
// Decision 8: the role goes to the articulation (and, separately, the
// contesting record) whose wording is dated earliest; a relay never holds it.
const wordingOf = (c: Row): string => {
  const t = (c.attributes as Json).thought;
  return (t.attested?.date ?? (c.time as Json).date) as string;
};
const roleProblems: string[] = [];
for (const [code, p] of Object.entries(
  map.propositions as Record<string, Json>,
)) {
  // The admitted records and the base records on the same proposition.
  const records = [...base.claims, ...added.claims].filter(
    (c) =>
      (c.object as Json)?.entityId === p.id && (c.attributes as Json)?.thought,
  );
  if (!added.claims.some((c) => (c.object as Json).entityId === p.id))
    throw new Error('A proposition without records: ' + code);
  for (const predicate of ['articulates_proposition', 'contests_proposition']) {
    const group = records.filter(
      (c) =>
        c.predicate === predicate &&
        (c.attributes as Json).thought.register !== 'relay',
    );
    const holders = records.filter(
      (c) =>
        c.predicate === predicate &&
        (c.attributes as Json).thought.roles.includes('earliest-located'),
    );
    if (holders.length > 1)
      roleProblems.push(`${code} ${predicate}: more than one holder`);
    const holder = holders[0];
    if (!holder) {
      if (predicate === 'articulates_proposition' && group.length)
        roleProblems.push(`${code}: no earliest located articulation`);
      continue;
    }
    const start = boundary(wordingOf(holder), false);
    for (const c of group)
      if (c !== holder && boundary(wordingOf(c), true) < start)
        roleProblems.push(
          `${code} ${predicate}: ${c.id} (${wordingOf(c)}) is worded before the holder ${holder.id} (${wordingOf(holder)})`,
        );
  }
}
if (roleProblems.length)
  throw new Error('Roles against the dating rule:\n' + roleProblems.join('\n'));

// ---------------------------------------------------------------- links
// Decision 15: links whose target would be a new entity only for that link
// are held; links between documents the dataset will hold are admitted.
const heldLinks: { id: string; target: string; reason: string }[] = [];
for (const l of pack.links as Json[]) {
  const id = l.id as string;
  if (map.holdLinks?.[l.to]) {
    heldLinks.push({ id, target: l.to, reason: map.holdLinks[l.to] });
    continue;
  }
  if (l.predicate !== 'cites') throw new Error('Unexpected link: ' + id);
  if (!packDocuments.has(l.to))
    throw new Error(`Link target without a row: ${id} → ${l.to}`);
  const sentences = checkSentences(id);
  if (sentences.length) checked.add(id);
  const evidenceIds: string[] = [];
  (l.evidence as Json[]).forEach((e, index) => {
    const eid = `evidence-${id}-${index + 1}`;
    const text = [
      packLabel,
      e.passageType === 'quote'
        ? packQuoteNote(id, index, e)
        : 'The paraphrase is Selekoa’s; it is not a quotation and was not machine-matched.',
      e.note ? sentence(e.note) : '',
      ...sentences,
      'No human editorial review.',
    ]
      .filter(Boolean)
      .join(' ');
    addOnce('evidence', evidenceRow(id, eid, e, text));
    evidenceIds.push(eid);
  });
  const d = packDocuments.get(l.from)!;
  const statement = noIds(prose(l.statement), id);
  if (loaded.test(statement)) throw new Error('Loaded wording: ' + id);
  addOnce('claims', {
    id,
    subject: documentId(l.from),
    predicate: 'cites',
    object: { kind: 'entity', entityId: documentId(l.to) },
    topic: 'ideas',
    statement,
    time: {
      kind: 'event',
      date: d.date,
      ...(d.dateBasis === 'delivery' ? {} : { basis: 'publication' }),
      note: noIds(
        prose(d.dateNote ?? basisNote[d.dateBasis] ?? basisNote.publication),
        id,
      ),
    },
    derivation: 'explicit',
    resolution: 'supported',
    editorialState: 'seed',
    qualification: noIds(prose(l.qualification ?? map.linkQualification), id),
    evidenceIds,
    recordedAt: date,
  });
}

// ---------------------------------------------------------------- entities
const referenced = new Set<string>();
for (const c of added.claims) {
  referenced.add(c.subject as string);
  referenced.add((c.object as Json).entityId);
}
const etAl: string = map.authorsEtAl;
const authorsOf = (list: string[]) => {
  const named = list.filter((a) => a !== etAl);
  const more = named.length < list.length;
  if (more) return `${named.join(', ')} and others`;
  return named.length <= 2
    ? named.join(' and ')
    : `${named.slice(0, -1).join(', ')} and ${named.at(-1)}`;
};
const subtypeOf = (d: Json) => {
  const fixed = map.documentSubtypes[d.id];
  if (fixed) return fixed as string;
  const t = map.subtypes[d.subtype];
  if (!t) throw new Error('No subtype mapping: ' + d.subtype);
  return t as string;
};
const article = (s: string) => (/^[AEIOU]/i.test(s) ? 'An' : 'A');
for (const id of [...referenced].sort()) {
  if (existing('entities', id)) continue;
  const d = packDocuments.get(id);
  if (d) {
    const sources = (pack.sources as Json[]).filter((s) => s.documentId === id);
    const subtype = subtypeOf(d);
    const issuer = sources[0]?.publisher
      ? String(sources[0].publisher)
          .replace(/\s*\(.*$/, '')
          .replace(/[;,].*$/, '')
      : '';
    // An author who is also the publisher is named once.
    const publisher =
      issuer && !(d.authors as string[]).includes(issuer) ? `, ${issuer}` : '';
    const lead = `${article(subtype)} ${subtype.toLowerCase()} by ${authorsOf(d.authors)}${publisher}, dated ${inWords(d.date)}.`;
    const full = d.dateNote ? `${lead} ${sentence(prose(d.dateNote))}` : lead;
    const description = noIds(
      map.documentDescriptions[id] ?? (full.length <= 600 ? full : lead),
      id,
    );
    if (loaded.test(description)) throw new Error('Loaded wording: ' + id);
    addOnce('entities', {
      id,
      name: d.title,
      ...(d.shortName ? { shortName: d.shortName } : {}),
      type: 'document',
      subtype,
      aliases: [],
      description,
      sourceIds: sources.map((s) => sourceId(s.key)),
    });
    for (const s of sources) usedSources.add(s.key);
    continue;
  }
  const code = Object.keys(map.propositions).find(
    (k) => map.propositions[k].id === id,
  );
  if (code) {
    const p = (pack.propositions as Json[]).find((x) => x.code === code)!;
    if (p.id !== id) throw new Error('Proposition ID differs: ' + code);
    const ids = new Set<string>();
    for (const c of added.claims)
      if ((c.object as Json).entityId === id)
        for (const eid of c.evidenceIds as string[])
          ids.add(added.evidence.find((e) => e.id === eid)!.sourceId as string);
    addOnce('entities', {
      id,
      name: p.label,
      type: 'concept',
      subtype: 'Proposition',
      aliases: [],
      description: `A proposition about machine intelligence, recorded with one criterion so that texts can be classified against it (code ${code} in ${collectionName}). A record says what a text states, not whether the proposition is true.`,
      sourceIds: [...ids].sort().slice(0, 3),
      proposition: { code, criterion: p.criterion, terms: p.terms },
    });
    continue;
  }
  throw new Error('Entity without a row: ' + id);
}
for (const e of added.entities)
  if (!(e.sourceIds as string[]).length)
    throw new Error('An entity without an identity source: ' + e.id);

// ---------------------------------------------------------------- sources
const kindOf = (s: Json) =>
  map.sourceKindOverrides[s.documentId] ??
  map.sourceKinds[s.kind] ??
  (() => {
    throw new Error('No source kind: ' + s.kind);
  })();
const reuseNote =
  'Bibliographic metadata, editorial paraphrases and short attributed quotations (at most 50 words each). Recheck terms before wider redistribution.';
for (const key of [...usedSources].sort()) {
  const id = sourceId(key);
  if (existing('sources', id) || added.sources.some((s) => s.id === id))
    continue;
  const s = packSources.get(key)!;
  const doc = packDocuments.get(s.documentId);
  if (!doc) throw new Error('A source without its document: ' + key);
  // The dataset writes a list cut short as “and others”, never “et al.”.
  const authors: string[] = (
    s.authors.length ? s.authors : [String(s.publisher).replace(/\s*\(.*$/, '')]
  ).map((a: string) => (a === etAl ? 'and others' : a));
  const version = `Retrieved for the candidate pack on ${s.retrievedAt} (SHA-256 ${s.sha256}). ${sentence(prose(s.version))}`;
  addOnce('sources', {
    id,
    documentId: documentId(s.documentId),
    title: s.title,
    authors,
    publisher: s.publisher,
    publicationDate: doc.date,
    version: noIds(version, id),
    canonicalUrl: s.url,
    evidenceUrl: s.url,
    language: s.language,
    ...(s.documentWords?.count
      ? {
          documentWords: {
            count: s.documentWords.count,
            basis: `${String(s.documentWords.basis).replace(/\.$/, '')}; counted for the candidate pack`,
          },
        }
      : {}),
    kind: kindOf(s),
    accessedAt: s.retrievedAt,
    reuse: {
      attribution: `${authors.join(', ')}, “${s.title}”, ${doc.date}.`,
      licence: 'No open redistribution licence asserted',
      note: reuseNote,
    },
  });
}

// A base source that had no length before gains the pack's count where the
// admission quotes it, so that the quotation limit can be checked.
for (const key of usedSources) {
  const s = packSources.get(key)!;
  const id = sourceId(key);
  const row = existing('sources', id);
  if (!row || row.documentWords || !quoted.has(id)) continue;
  if (!s.documentWords?.count)
    throw new Error('No length for the quoted source ' + key);
  changeRow('sources', id, (r) => {
    r.documentWords = {
      count: s.documentWords.count,
      basis: `${String(s.documentWords.basis).replace(/\.$/, '')}; counted for the candidate pack extending philosophy and AI`,
    };
  });
}

// ------------------------------------------------------- D32 bylines
// Six sources held a whole publication description as their one author. The
// map gives the names each PDF prints (first three and "and others" where a
// list is longer than five); the publisher stays as it was, and the reuse
// attribution follows the new authors.
for (const [id, authors] of Object.entries(
  map.sourceAuthorFixes as Record<string, string[]>,
)) {
  const row = existing('sources', id);
  if (!row) throw new Error('No stored source for D32: ' + id);
  const old = row.authors as string[];
  if (old.length !== 1 || !/^arXiv \(preprint[,;]/.test(old[0]))
    throw new Error('Not a description byline: ' + id);
  changeRow('sources', id, (r) => {
    r.authors = authors;
    const reuse = r.reuse as Json;
    if (!String(reuse.attribution).startsWith(`${old[0]}, `))
      throw new Error('Unexpected attribution: ' + id);
    reuse.attribution = `${authors.join(', ')}${String(reuse.attribution).slice(old[0].length)}`;
  });
}

// ---------------------------------------------------------------- limits
const norm = (p: string) =>
  p
    .toLowerCase()
    .replace(/[‘’'“”"]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
const overLimit: string[] = [];
for (const id of quoted.keys()) {
  const row = added.sources.find((s) => s.id === id) ?? existing('sources', id);
  const length = (row?.documentWords as Json)?.count;
  const passages = [...quoted.get(id)!];
  for (const e of base.evidence)
    if (e.sourceId === id && e.passageType === 'quote')
      passages.push(e.passage as string);
  // As the validator counts, with its one-sentence allowance for short texts.
  const total = [...new Set(passages.map(norm))].reduce(
    (n, p) => n + words(p),
    0,
  );
  if (!length || !withinQuotationLimit(length, passages))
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
  reused: {
    documents: Object.fromEntries([...reused.documents].sort()),
    sources: Object.fromEntries([...reused.sources].sort()),
  },
  heldLinks,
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
  for (const m of attestationMoves) console.log('Attestation: ' + m);
  for (const m of supportMoves)
    console.log('Context passages as supporting: ' + m);
  for (const h of heldLinks) console.log(`Held link: ${h.id} (${h.target})`);
  const unchecked = [
    ...(pack.records as Json[]).map((r) => r.id),
    ...(pack.links as Json[])
      .filter((l) => !map.holdLinks?.[l.to])
      .map((l) => l.id),
  ].filter((id) => !checked.has(id));
  console.log(
    `Records and links the check did not read: ${unchecked.length ? unchecked.join(', ') : 'none'}`,
  );
  console.log(
    `Added ${names.map((n) => `${added[n].length} ${n}`).join(', ')}; changed ${names.map((n) => `${changed[n].size} ${n}`).join(', ')}; reused ${reused.documents.size} documents and ${reused.sources.size} sources of the base; held ${heldLinks.length} links.`,
  );
}
