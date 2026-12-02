// Admits Pack 1 of "Model release terms, edition by edition"
// (research/model-release-terms/pack-1) into the dataset, using the authored
// map review/model-release-terms-1-map-2026-11-24.json and the maintainer's
// decisions of 2026-11-24 (review/model-release-terms-pack-1-2026-11-24.md,
// "Maintainer decisions": all as recommended), which the pack already
// carries (adjudication-apply-2026-11-24.py). Adapted from
// scripts/laws-compared-2-admission.ts.
//
// Two parts, as the operating guide requires for a pack that needs a schema
// change:
//   --part 1  existing predicates: the 42 texts as versioned documents, the
//             81 sources the pack read, 42 `published`, 22
//             `supersedes_document` and 29 `changes_from` records;
//   --part 2  schema 2.36: one release-terms cell per text and applicable
//             question (src/domain/release-terms-questions.ts).
//
//   pnpm tsx scripts/model-release-terms-admission.ts --part 1           write the records and the part's before-snapshot
//   pnpm tsx scripts/model-release-terms-admission.ts --part 1 --check   compare with the stored records
//   pnpm tsx scripts/model-release-terms-admission.ts --part 1 --base <commit>
//                                         rebuild on a new base: the snapshot names that base commit
//
// Every passage admitted is a passage of the pack that its own verification
// matched; nothing is retrieved again here.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { maxQuotedWords } from '../src/domain/schema';
import {
  releaseTermsFacetById,
  releaseTermsFacetKey,
  releaseTermsFacets,
} from '../src/domain/release-terms-questions';
import { releaseTermsStandingText } from '../src/domain/release-terms-view';
import { releaseTerms } from '../src/reading/release-terms';

const names = ['entities', 'claims', 'sources', 'evidence'] as const;
type Name = (typeof names)[number];
type Row = Record<string, unknown> & { id: string };
type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

const read = (path: string) => JSON.parse(readFileSync(path, 'utf8'));
const args = process.argv.slice(2);
const check = args.includes('--check');
// The packs this script admits. Pack 1 in two parts (a schema change); the
// supplement of 2026-11-25 in one run on the existing predicates, with the
// note-only correction of four admitted cells (its adjudication, decision 5).
// A later admission's snapshot is reverted before an earlier one is checked,
// so each admission's --check still reproduces its own records.
const packs = {
  '1': {
    map: 'review/model-release-terms-1-map-2026-11-24.json',
    dir: 'research/model-release-terms/pack-1',
    label: 'Pack 1',
    checked: '2026-11-24',
    decided: '2026-11-24',
    expected: { texts: 42, cells: 476, stated: 185, partly: 12, absent: 279 },
    snapshot: (p: number) =>
      p === 1
        ? 'review/model-release-terms-1-before-2026-11-24.json'
        : 'review/model-release-terms-1-part-2-before-2026-11-24.json',
    later: (p: number) => [
      'review/model-release-terms-2-before-2026-11-27.json',
      'review/model-release-terms-supplement-before-2026-11-25.json',
      ...(p === 1
        ? ['review/model-release-terms-1-part-2-before-2026-11-24.json']
        : []),
    ],
    otherPacks: ['research/model-release-terms/pack-1-supplement/pack.json'],
  },
  supplement: {
    map: 'review/model-release-terms-supplement-map-2026-11-25.json',
    dir: 'research/model-release-terms/pack-1-supplement',
    label: 'Pack 1 supplement',
    checked: '2026-11-25',
    decided: '2026-11-25',
    expected: { texts: 5, cells: 51, stated: 8, partly: 2, absent: 41 },
    snapshot: () =>
      'review/model-release-terms-supplement-before-2026-11-25.json',
    later: () => ['review/model-release-terms-2-before-2026-11-27.json'],
    otherPacks: ['research/model-release-terms/pack-1/pack.json'],
  },
  // Pack 2, licences (R17b and R17c), admitted 2026-11-27 on existing
  // predicates with the maintainer's decisions of 2026-11-27 ("All as rec.").
  // Its licences already in the dataset gain version metadata; its cells that
  // state what an existing claim records cite that claim in the collection
  // instead of a second record (src/reading/release-terms-frame.ts, `cited`).
  '2': {
    map: 'review/model-release-terms-2-map-2026-11-27.json',
    dir: 'research/model-release-terms/pack-2',
    label: 'Pack 2',
    checked: '2026-11-27',
    decided: '2026-11-27',
    expected: { texts: 44, cells: 836, stated: 427, partly: 7, absent: 402 },
    snapshot: () => 'review/model-release-terms-2-before-2026-11-27.json',
    later: () => [] as string[],
    otherPacks: [
      'research/model-release-terms/pack-1/pack.json',
      'research/model-release-terms/pack-1-supplement/pack.json',
    ],
  },
} as const;
const packName = (
  args.includes('--pack') ? args[args.indexOf('--pack') + 1] : '1'
) as keyof typeof packs;
const config = packs[packName];
if (!config)
  throw new Error('Name the pack: --pack 1, --pack supplement or --pack 2');
const supplement = packName === 'supplement';
/** Pack 2: licences, with texts and claims already in the dataset. */
const pack2 = packName === '2';
/** Every pack after Pack 1 is admitted in one run on existing predicates. */
const oneRun = packName !== '1';
const parts = oneRun ? [1, 2] : [Number(args[args.indexOf('--part') + 1])];
if (!oneRun && (!args.includes('--part') || ![1, 2].includes(parts[0])))
  throw new Error('Name the part: --part 1 or --part 2');
/** The part being admitted; the supplement runs both in one pass. */
let part = parts[0];
const map: Json = read(config.map);
const date: string = map.admissionDate;
const dir = config.dir;
const pack: Json = read(map.files.pack);
// Pack 2 names developers by short keys; the map gives their entity IDs
// where they differ (`mistral` is `mistral-ai`; the publishers of the shared
// licences are new organisations).
const developerId = (key: string) =>
  ((map.developers ?? {}) as Record<string, string>)[key] ?? key;
if (pack2) {
  for (const t of pack.texts as Json[]) t.developer = developerId(t.developer);
  for (const r of pack.published as Json[]) r.by = developerId(r.by);
  for (const r of pack.releases as Json[])
    r.developer = developerId(r.developer);
}
const verification: Json = read(map.files.verification);
const crossCheck: Json = read(map.files.check);
const verdicts: Json = read(map.files.verdicts);
const snapshotPath = config.snapshot(part);

// ---------------------------------------------------------------- helpers
const words = (s: string) => s.trim().split(/\s+/).length;
const sha = (value: unknown) =>
  createHash('sha256').update(JSON.stringify(value)).digest('hex');

// ---------------------------------------------------------------- base
const stored = {
  meta: read('data/meta.json'),
  ...Object.fromEntries(names.map((n) => [n, read(`data/${n}.json`)])),
} as { meta: Json } & Record<Name, Row[]>;
// An admission reads the data as it was before the later ones: each later
// snapshot, newest first, is reverted (its rows set aside, the rows it
// changed restored). Writing an earlier admission then drops the later
// ones, and they are regenerated after it.
for (const laterPath of config.later(part)) {
  const later: Json | null = existsSync(laterPath) ? read(laterPath) : null;
  if (
    !later ||
    !names.some((n) =>
      ((later.added[n] ?? []) as string[]).some((id) =>
        stored[n].some((r) => r.id === id),
      ),
    )
  )
    continue;
  stored.meta = later.meta;
  for (const n of names) {
    const dropped = new Set<string>(later.added[n] ?? []);
    const before = new Map<string, Row>(
      ((later.before[n] ?? []) as Row[]).map((r) => [r.id, r]),
    );
    stored[n] = stored[n]
      .filter((r) => !dropped.has(r.id))
      .map((r) => before.get(r.id) ?? r);
  }
  if (!check)
    console.warn(
      `The rows of ${laterPath} are set aside; regenerate that admission after this.`,
    );
}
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
const counts = verification.counts;
const expected = config.expected;
if (
  pack.texts.length !== expected.texts ||
  pack.cells.length !== expected.cells ||
  counts.statuses.stated !== expected.stated ||
  counts.statuses.partly !== expected.partly ||
  counts.statuses['not-found'] !== expected.absent
)
  throw new Error(
    `Not the adjudicated pack (${expected.texts} texts, ${expected.cells} cells)`,
  );
if (verification.problems.length)
  throw new Error('The pack’s verification reports problems');
const texts = new Map<string, Json>(
  (pack.texts as Json[]).map((t) => [t.id, t]),
);
const packSources = new Map<string, Json>(
  (pack.sources as Json[]).map((s) => [s.key, s]),
);
/** Each map entry records here what it did, so an entry that did nothing stops the script. */
const done = new Map<string, string>();
const rtSourceId = (key: string) =>
  `rt-src-${key.toLowerCase().replace(/_/g, '-')}`;
const sourceId = (key: string) => {
  const s = packSources.get(key);
  // Pack 2: a licence already in the dataset is read from its dataset
  // source; a licence cell read with an admitted policy repeats a passage of
  // that policy's own source (Pack 1).
  if (s?.datasetSource) {
    if (!existing('sources', s.datasetSource))
      throw new Error('No dataset source ' + s.datasetSource);
    return s.datasetSource as string;
  }
  if (!s && pack2 && existing('sources', rtSourceId(key)))
    return rtSourceId(key);
  if (!s) throw new Error('No pack source ' + key);
  return rtSourceId(key);
};
const publisherName = (developer: string) => {
  const e = find('entities', developer);
  if (!e || e.type !== 'organisation')
    throw new Error('No publisher entity: ' + developer);
  return e.name as string;
};
/** A publisher's name in a sentence: without the name in its own script. */
const publisherShort = (developer: string) =>
  publisherName(developer).split(' / ')[0];
/**
 * Pack 2's reader text, made general: a record ID in backticks becomes the
 * text's short name; a policy cell's ID in brackets is dropped; the
 * preparer's and the checker's readings are named as Pack 1's admission
 * names them; tool and item names are removed.
 */
const readerText = (serial: string) =>
  serial
    .replace(/`([a-z0-9-]+)`/g, (whole, id: string) => {
      const e = find('entities', id) ?? texts.get(id);
      if (!e) return whole;
      const name = (map.texts?.[id]?.shortName ??
        e.shortName ??
        map.texts?.[id]?.name ??
        e.name) as string;
      return `“${name}”`;
    })
    .replace(/ \([a-z0-9-]+:Q\d\d\)/g, '')
    // A dataset claim's ID in brackets: the text says what it records.
    .replace(/ \(([a-z0-9]+(?:-[a-z0-9]+)+)\)/g, (whole, id: string) =>
      existing('claims', id) ? '' : whole,
    )
    .replace(/ cell is not-found/g, ' cell is not found')
    .replace(
      /The preparer read ([a-z -]+?) and the checker ([a-z -]+?) \(cross-family check of 2026-11-27, RT2-\d+\); ([a-z -]+?) is the adjudication of 2026-11-27/g,
      'The first reading had $1 and the cross-family check $2; the maintainer accepted $3 on 2026-11-27',
    )
    .replace(
      / \(cross-family check of 2026-11-27, RT2-\d+\)/g,
      ' (cross-family check of 2026-11-27)',
    )
    .replace(
      /tools\.mjs cmp of \S+(?: \([^)]*\))? and \S+?(?=[ :;,)])/g,
      'A line-by-line comparison of the two files',
    )
    .replace(/ \(tools\.mjs cmp\)/g, '')
    .replace(/\(tools\.mjs cmp with /g, '(compared with ')
    .replace(/tools\.mjs cmp: /g, 'A line-by-line comparison: ');
/** Exact replacements of internal wording in a pack record, each of which must apply. */
const edited = <T>(id: string, record: T): T => {
  let serial = JSON.stringify(record);
  for (const [from, to] of (map.textEdits[id] ?? []) as string[][]) {
    const f = JSON.stringify(from).slice(1, -1);
    if (!serial.includes(f))
      throw new Error(`Text edit does not apply: ${id}: ${from}`);
    serial = serial.split(f).join(JSON.stringify(to).slice(1, -1));
    done.set(`edit:${id}`, 'applied');
  }
  return JSON.parse(pack2 ? readerText(serial) : serial);
};
/** Internal wording that must not reach reader-facing text. */
const internal = [
  /\bthe pack\b/i,
  /\bthis pack\b/i,
  /\bPack 2\b/,
  /\bthe supplement\b/i,
  /\b[\w-]+\.(mjs|py)\b/,
  /\bRT1-\d/,
  /\bRTS-\d/,
  /\bRT2-\d/,
  /…-[a-z]/,
  ...(pack2
    ? [
        /`/,
        /\bPack 1\b/,
        /\bchecker\b/i,
        /\binventory\b/i,
        /\bpreparer\b/i,
        /\badjudication\b/i,
        /\b[a-z0-9]+(-[a-z0-9]+)+:Q\d\d\b/,
      ]
    : []),
  ...[...texts.keys(), ...(pack.changes as Json[]).map((c) => c.id)].map(
    (id) => new RegExp(`\\b${id}\\b`),
  ),
  ...[...packSources.keys()]
    .filter((k) => k.includes('-'))
    .map((k) => new RegExp(`\\(${k}\\)`)),
];
/** With `--list-wording`, every leftover is listed before the script stops. */
const leftovers: string[] = [];
const assertReaderText = (id: string, value: unknown) => {
  const s = JSON.stringify(value);
  for (const re of internal)
    if (re.test(s)) {
      const m = s.match(re)!;
      const at = `Internal wording left in ${id}: ${re} …${s.slice(Math.max(0, m.index! - 60), m.index! + 60)}…`;
      if (!args.includes('--list-wording')) throw new Error(at);
      leftovers.push(at);
    }
};

// ---------------------------------------------------------------- cross-family notes
const checkItems = crossCheck.items as Record<string, Json>;
const verdictItems = verdicts.items as Record<string, Json>;
// Pack 1's check report gives one comparison per item and a list of status
// differences; the supplement's gives an agreement per item, per change and
// per cell (with the blind and the pack's status).
const decided: string = config.decided;
const checker = `The cross-family machine check (OpenAI Codex, ${config.checked}`;
const itemFor = (test: (v: Json) => boolean) =>
  Object.entries(verdictItems).find(([, v]) => test(v))?.[0];
const verdictWords = (c: string | undefined) => {
  if (!c) throw new Error('No comparison');
  return c === 'agree'
    ? 'and agreed'
    : c === 'partly'
      ? `and agreed in part; the maintainer’s decisions of ${decided} settled the differences`
      : `and disagreed; the maintainer’s decisions of ${decided} settled the difference`;
};
/** Texts and changes the adjudication added after the check (Pack 2, decisions 7 and 8). */
const addedAfterCheck = new Set<string>(map.addedAfterCheck ?? []);
const changeCheck = (changeId: string) => {
  if (pack2) {
    const item = itemFor(
      (v) => v.kind === 'change' && v.change?.id === changeId,
    );
    if (!item) {
      if (!addedAfterCheck.has(changeId))
        throw new Error('No check item for ' + changeId);
      return `Recorded at the adjudication of ${decided} with a text the cross-family check found missing; the change was not independently checked.`;
    }
    return `${checker}) compared the two texts blind ${verdictWords(checkItems[item].verdict)}.`;
  }
  const item = itemFor(
    (v) =>
      v.kind === 'change' &&
      (v.change?.id === changeId ||
        ((v.changes ?? []) as Json[]).some((c) => c.id === changeId)),
  );
  if (!item && supplement) throw new Error('No check item for ' + changeId);
  const c = item ? checkItems[item] : undefined;
  return item
    ? `${checker}) compared the two texts blind ${verdictWords(
        c?.comparison ??
          ((c?.changes ?? []) as Json[]).find(
            (x) => (x.id ?? x.changeId) === changeId,
          )?.agreement,
      )}.`
    : 'Recorded at the adjudication of 2026-11-24 (maintainer decision 6), after the cross-family check, from the passages that check read.';
};
const datesCheck = (textId: string) => {
  if (pack2) {
    const item = itemFor((v) => v.kind === 'text' && v.text === textId);
    if (!item) {
      if (!addedAfterCheck.has(textId))
        throw new Error('No text item for ' + textId);
      return 'Added at the adjudication of the cross-family check, which found the text missing; its dates were not independently checked.';
    }
    return ((map.dateDisputes ?? []) as string[]).includes(textId)
      ? `${checker}) read this text’s dates blind and read one of them differently; the maintainer decided it on ${decided}.`
      : `${checker}) read this text’s dates blind and disputed none.`;
  }
  const item = itemFor((v) => v.kind === 'text' && v.text === textId);
  if (!item) throw new Error('No text item for ' + textId);
  const agreement = checkItems[item]?.dates?.agreement;
  return !agreement || agreement === 'agree'
    ? `${checker}) read this text’s dates blind and disputed none.`
    : `${checker}) read this text’s dates blind and disputed the kind of date; the maintainer decided it on ${decided}.`;
};

// ---------------------------------------------------------------- dates
const datedBy = (t: Json) => {
  const d = t.dates;
  if (d.effective) return { date: d.effective.date, basis: 'effective' };
  if (d.published) return { date: d.published.date, basis: 'publication' };
  throw new Error('An undated text: ' + t.id);
};
/** Pack 2's shared MIT and CC BY-NC texts print no date and have none. */
const undated = (t: Json) =>
  pack2 && !t.dates.effective && !t.dates.published && !t.dates.printed;
const dateNote = (t: Json) => {
  const d = t.dates;
  return [
    d.printed
      ? `The text prints ${d.printed.date} (${d.printed.label}).`
      : 'The text prints no date of its own.',
    d.effective
      ? `Effective ${d.effective.date}: ${String(d.effective.basis).replace(/\.$/, '')}.`
      : '',
    d.published
      ? `Issued ${d.published.date}: ${String(d.published.basis).replace(/\.$/, '')}.`
      : '',
  ]
    .filter(Boolean)
    .join(' ');
};

// ---------------------------------------------------------------- part 1
/** The 42 texts, as versioned documents. */
function admitDocuments() {
  const authored = map.texts as Record<string, Json>;
  if (
    JSON.stringify(Object.keys(authored).sort()) !==
    JSON.stringify([...texts.keys()].sort())
  )
    throw new Error('The map’s texts are not the pack’s');
  for (const raw of texts.values()) {
    const t = edited(`text:${raw.id}`, raw);
    const a = authored[t.id];
    if (t.datasetDocument) {
      versionExisting(t, a);
      continue;
    }
    const subtype: string = map.subtypes[t.id] ?? t.subtype;
    if (map.subtypes[t.id]) done.set(`subtype:${t.id}`, 'applied');
    const publisher = publisherName(t.developer);
    const kindOverride = map.kinds?.[t.id] as string | undefined;
    if (kindOverride) done.set(`kind:${t.id}`, 'applied');
    const descriptionNote = map.descriptionNotes?.[t.id] as string | undefined;
    if (descriptionNote) done.set(`descriptionNote:${t.id}`, 'applied');
    const kind = kindOverride
      ? kindOverride
      : t.kind === 'policy'
        ? `${publisher}’s usage policy: it lists permitted or forbidden uses of the developer’s models and services and grants no rights in model weights.`
        : t.kind === 'licence'
          ? `${publisherShort(t.developer)}’s licence for the weights of its models: it grants rights in them on the conditions it states.`
          : `${publisher}’s published statement on government, national-security or defence users of its models; it is the developer’s account, not evidence of a contract or deployment.`;
    const copies = (t.copies ?? []) as Json[];
    // Pack 2's copies are often files, not names: they are listed, and the
    // map gives any alias.
    const copyText =
      copies.length > 1
        ? pack2
          ? ` One wording, found in ${copies.length} copies (${copies.map((c) => `“${c.issuedAs}”`).join(', ')}) that differ only in model names, dates, addresses and formatting.`
          : ` One wording issued under ${copies.length} names (${copies.map((c) => `“${c.issuedAs}”`).join(', ')}), differing only in model names, dates, addresses and formatting.`
        : '';
    const description = `${kind}${copyText}${descriptionNote ? ' ' + descriptionNote : ''} Records state what the text says, not that it was enforced or followed.`;
    if (description.length > 600)
      throw new Error('Description over 600 characters: ' + t.id);
    const at = undated(t) ? { date: 'none' } : datedBy(t);
    const row: Row = {
      id: t.id,
      name: a.name,
      shortName: a.shortName,
      type: 'document',
      subtype,
      aliases: [
        ...new Set([
          ...(pack2 ? [] : copies)
            .map((c) => c.issuedAs as string)
            .filter((n) => n !== a.name),
          ...((map.aliases?.[t.id] ?? []) as string[]),
        ]),
      ],
      description,
      sourceIds: (t.expressions as string[]).map(sourceId),
      documentVersion: {
        family: t.family,
        label: a.versionLabel,
        publisherId: t.developer,
        ...(t.dates.published ? { publishedAt: t.dates.published.date } : {}),
        ...(t.dates.effective ? { effectiveAt: t.dates.effective.date } : {}),
        dateNote: dateNote(t),
      },
    };
    if (!at.date) throw new Error('No date: ' + t.id);
    if (map.aliases?.[t.id]) done.set(`alias:${t.id}`, 'applied');
    if (pack2) assertReaderText(t.id, [row.description, row.documentVersion]);
    addOnce('entities', row);
    done.set(`text:${t.id}`, 'added');
  }
}

/**
 * Pack 2 (R17c): a licence already in the dataset keeps its ID, name,
 * description and records; it gains a short name, version metadata and any
 * expression it lacks (Kimi K2-Thinking's file for Kimi K2's licence,
 * decision 11). The row as it was goes into the snapshot.
 */
function versionExisting(t: Json, a: Json) {
  if (t.datasetDocument !== t.id)
    throw new Error('A dataset text under another ID: ' + t.id);
  const row = existing('entities', t.id);
  if (!row || row.type !== 'document' || row.documentVersion)
    throw new Error('Not an unversioned dataset document: ' + t.id);
  if (!changed.entities.has(t.id))
    changed.entities.set(t.id, structuredClone(row));
  if (a.name) throw new Error('A dataset text keeps its name: ' + t.id);
  row.shortName = a.shortName;
  for (const key of t.expressions as string[]) {
    const id = sourceId(key);
    if (!(row.sourceIds as string[]).includes(id))
      (row.sourceIds as string[]).push(id);
  }
  row.documentVersion = {
    family: t.family,
    label: a.versionLabel,
    publisherId: t.developer,
    ...(t.dates.published ? { publishedAt: t.dates.published.date } : {}),
    ...(t.dates.effective ? { effectiveAt: t.dates.effective.date } : {}),
    dateNote: dateNote(t),
  };
  assertReaderText(t.id, row.documentVersion);
  // A provision of a versioned text is dated by the edition's own dates
  // (ontology, schema 2.20). The dataset's earlier statements of this
  // licence, dated by the commit their source cites, are re-dated to the
  // edition's printed date, keeping that commit in the note.
  const v = row.documentVersion as Json;
  const own = [v.publishedAt, v.effectiveAt].filter(Boolean);
  for (const c of base.claims)
    if (
      c.subject === t.id &&
      c.predicate === 'states_provision' &&
      (c.time as Json).kind === 'event' &&
      !own.includes((c.time as Json).date)
    ) {
      if (!t.dates.printed || t.dates.published?.date !== t.dates.printed.date)
        throw new Error('No printed date to re-date by: ' + c.id);
      if (!changed.claims.has(c.id))
        changed.claims.set(c.id, structuredClone(c));
      const was = c.time as Json;
      c.time = {
        kind: 'event',
        date: v.publishedAt,
        basis: 'publication',
        note: `Dated by the edition’s printed release date, as its version metadata gives it. Corrected ${date}, when the licence was given version metadata; until then dated ${was.date} (${was.basis ?? 'no basis'}). ${was.note}`,
      };
      redated.push(c.id);
    }
  done.set(`text:${t.id}`, 'versioned');
}
/** Earlier statements of a dataset licence re-dated to its edition. */
const redated: string[] = [];

/**
 * Pack 2: the publishers of the shared licences, new organisations
 * (decision 9), each resting on the licence text it publishes.
 */
function admitOrganisations() {
  for (const [id, o] of Object.entries(
    (map.organisations ?? {}) as Record<string, Json>,
  )) {
    addOnce('entities', {
      id,
      name: o.name,
      type: 'organisation',
      subtype: o.subtype,
      aliases: o.aliases ?? [],
      description: o.description,
      sourceIds: (o.sources as string[]).map(sourceId),
    });
    done.set(`organisation:${id}`, 'added');
  }
}

/**
 * Pack 2: the release statements, each the developer's own file or model
 * card naming a shared licence for a release (scope, rule 1), recorded as
 * the dataset records the Chinese releases: a document of the developer,
 * its expressions, and its `published` record. The licence is named in
 * the record; no relation is drawn to the licence text.
 */
function admitReleases() {
  const authored = (map.releases ?? {}) as Record<string, Json>;
  if (
    JSON.stringify(Object.keys(authored).sort()) !==
    JSON.stringify((pack.releases as Json[]).map((r) => r.id).sort())
  )
    throw new Error('The map’s releases are not the pack’s');
  for (const raw of pack.releases as Json[]) {
    const r = edited(raw.id, raw);
    const a = authored[r.id];
    const licence = texts.get(r.licence);
    if (!licence?.id.startsWith('shared-'))
      throw new Error('A release under no shared licence: ' + r.id);
    const licenceName = map.texts[licence.id].shortName as string;
    const sources = [
      ...new Set((r.evidence as Json[]).map((p) => p.source as string)),
    ];
    addOnce('entities', {
      id: a.id,
      name: a.name,
      type: 'document',
      subtype: a.subtype,
      aliases: [],
      description: `${publisherShort(r.developer)}’s own statement of the licence of ${r.release}: it names the ${licenceName}, which is read once for every release under it. ${String(r.statement).replace(/([^.])$/, '$1.')}`,
      sourceIds: sources.map(sourceId),
    });
    const id = `rt-published-${a.id}`;
    inCheck = !addedAfterCheck.has(r.id);
    const evidence = (r.evidence as Json[]).map((p, i) =>
      evidenceRow(
        `rt-ev-published-${a.id}-${i + 1}`,
        id,
        `release:${r.id}`,
        p,
        i === 0
          ? addedAfterCheck.has(r.id)
            ? 'Added at the adjudication of the cross-family check, after that check named the release.'
            : `${checker}) read the release statements blind in its Part D, as representatives, not developer-wide rules.`
          : '',
      ),
    );
    evidence.forEach((e) => addOnce('evidence', e));
    const commitDate = (r.evidence as Json[])
      .map((p) => packSources.get(p.source)?.commit?.date as string | undefined)
      .find(Boolean);
    const claim: Row = {
      id,
      subject: r.developer,
      predicate: 'published',
      object: { kind: 'entity', entityId: a.id },
      topic: 'governance',
      statement: `${publisherShort(r.developer)}’s ${a.statementName} names the ${licenceName} as the licence of ${r.release}.`,
      time: commitDate
        ? {
            kind: 'event',
            date: commitDate,
            basis: 'revision',
            note: 'Date of the commit read, not a separately established release date.',
          }
        : {
            kind: 'unknown',
            note: 'The file or model card was read at a pinned commit whose date is not recorded here; the release date is not established.',
          },
      derivation: 'explicit',
      resolution: 'supported',
      editorialState: 'seed',
      qualification: `${r.note ? String(r.note).replace(/([^.])$/, '$1.') + ' ' : ''}One release named as a representative, not a list of every release under the licence. Naming a licence is not evidence of how the model was used or distributed.`,
      evidenceIds: evidence.map((e) => e.id),
      recordedAt: date,
    };
    assertReaderText(id, [claim.statement, claim.qualification]);
    addOnce('claims', claim);
    done.set(`release:${r.id}`, 'added');
  }
}

/**
 * The 81 sources the pack read: every expression of each text (pinned
 * commits, captures, live pages, PDFs) and four pages about the texts (two
 * announcement posts, the principles post and Mistral's version list).
 */
function admitSources() {
  // Pack 2: the release statement each source of no text expresses.
  const releaseOf = new Map<string, Json>(
    pack2
      ? (pack.releases as Json[]).flatMap((r) =>
          (r.evidence as Json[]).map((p) => [p.source as string, r]),
        )
      : [],
  );
  for (const raw of packSources.values()) {
    const s = edited(`source:${raw.key}`, raw);
    if (s.httpStatus !== 200) throw new Error('Not retrieved: ' + s.key);
    const t = s.text ? texts.get(s.text) : null;
    if (s.text && !t) throw new Error('Unknown text: ' + s.text);
    if (s.datasetSource) {
      // A dataset source, re-fetched with the same SHA-256: it gains the
      // text as its document where it has none and no other document
      // lists it (Kimi K2-Thinking's file stays with that document).
      const row = existing('sources', s.datasetSource)!;
      if (!t || row.documentId === t.id) continue;
      if (row.documentId)
        throw new Error('A dataset source of another text: ' + s.key);
      const listed = base.entities.some(
        (e) =>
          e.id !== t.id &&
          ((e.sourceIds ?? []) as string[]).includes(row.id as string),
      );
      if (listed) {
        done.set(`source:${s.key}`, 'kept with its document');
        continue;
      }
      if (!changed.sources.has(row.id))
        changed.sources.set(row.id, structuredClone(row));
      row.documentId = t.id;
      done.set(`source:${s.key}`, 'given its text');
      continue;
    }
    const release = releaseOf.get(s.key);
    const role: string | undefined =
      s.role ??
      map.sourceRoles?.[s.key] ??
      (release ? 'release statement' : undefined);
    if (!s.role && map.sourceRoles?.[s.key])
      done.set(`sourceRole:${s.key}`, 'used');
    if (!s.text && !role) throw new Error('A source of no text: ' + s.key);
    const developer =
      t?.developer ?? (release?.developer as string) ?? sourceDeveloper(s);
    const publisher = publisherName(developer);
    const capture = /^https:\/\/web\.archive\.org\/web\/\d{14}\//.test(s.url);
    const archive = s.archive?.capture
      ? String(s.archive.capture).replace(/^http:/, 'https:')
      : capture
        ? s.url
        : null;
    const archivedAt =
      s.archive?.capturedAt ?? (capture ? captureDay(s.url) : null);
    if (archive && captureDay(archive) !== archivedAt)
      throw new Error('Capture date differs from its timestamp: ' + s.key);
    const what = release
      ? `An expression of the release statement “${map.releases[release.id].name}”.`
      : role
        ? `A page about the texts (${role}), not an expression of one.`
        : t!.kind === 'policy'
          ? `An expression of the policy edition “${map.texts[t!.id].name}”.`
          : t!.kind === 'licence'
            ? `An expression of the licence edition “${map.texts[t!.id].name}”.`
            : `An expression of the statement “${map.texts[t!.id].name}”.`;
    const how = s.commit
      ? ` File at commit ${s.commit.sha} of ${s.commit.date}${s.commit.onlyCommitForFile ? ', the file’s only commit' : s.commit.later ? `; a later commit (${s.commit.later})` : ''}.`
      : capture
        ? ` Internet Archive capture of ${archivedAt}, read in its unmodified (id_) form${s.rendered ? ' and, because the raw capture is a script shell, rendered in a browser and read from the page’s main text' : ''}.`
        : ` Page as served on ${s.retrievedAt}${s.finalUrl && s.finalUrl !== s.url ? ` (the request ended at ${s.finalUrl})` : ''}; a live page shows what the site served that day, not the edition’s original bytes.`;
    const divergent = s.divergent
      ? ' This page’s wording differs from the release file of the same edition in two items (the weapons-statute and sensitive-information items); the file is the edition’s primary expression, and which wording the page carried in 2024 could not be retrieved.'
      : '';
    const extra = (map.sourceNotes?.[s.key] as string | undefined) ?? '';
    if (extra) done.set(`sourceNote:${s.key}`, 'applied');
    const otherArchive =
      s.archive?.capture && !capture
        ? ` The Internet Archive capture of ${archivedAt} was compared${s.archive.note ? ` (${s.archive.note})` : ''}.`
        : '';
    const row: Row = {
      id: sourceId(s.key),
      ...(s.text && !role ? { documentId: s.text } : {}),
      ...(release ? { documentId: map.releases[release.id].id } : {}),
      title: s.title,
      authors: [publisher],
      authorNames: [{ literal: publisher }],
      publisher,
      publisherId: developer,
      publicationDate: t?.dates.printed?.date ?? null,
      ...(s.commit ? { versionDate: s.commit.date } : {}),
      version: `${what}${how}${divergent}${otherArchive} Retrieved by direct HTTP on ${s.retrievedAt} for the model-release-terms candidate pack (${dir}), SHA-256 ${s.sha256} (${s.bytes} bytes); the pack’s quotations were matched in this text.${(s.note ?? s.notes) ? ' ' + String(s.note ?? s.notes).replace(/([^.])$/, '$1.') : ''}${extra ? ' ' + extra : ''}`,
      canonicalUrl: s.officialUrl ?? s.viewUrl ?? s.url,
      evidenceUrl: s.url,
      language: s.language,
      ...(archive ? { archivedUrl: archive, archivedAt } : {}),
      documentWords: s.documentWords,
      kind:
        release || t?.kind === 'licence'
          ? 'report'
          : role
            ? role === 'version list'
              ? 'report'
              : 'post'
            : t!.kind === 'policy' || /\.pdf$/i.test(s.url)
              ? 'report'
              : 'post',
      accessedAt: s.retrievedAt,
      reuse: {
        attribution: `${publisher}, ${s.title}.`,
        licence: 'No open redistribution licence asserted',
        note: 'Selekoa practice: metadata, attributed paraphrases and short attributed quotations under the editorial policy (at most 50 words each; per edition, at most about 10% of a text under 2,000 words). Texts are linked externally, not redistributed. Publisher terms that forbid quotation override this practice.',
      },
    };
    if (pack2) assertReaderText(row.id, [row.title, s.notes ?? '']);
    addOnce('sources', row);
    done.set(`source:${s.key}`, 'added');
  }
  for (const e of added.entities)
    for (const id of e.sourceIds as string[])
      if (!find('sources', id)) throw new Error(`${e.id}: no source ${id}`);
}
function captureDay(url: string) {
  const m = url.match(/web\.archive\.org\/web\/(\d{4})(\d{2})(\d{2})/);
  return m ? `${m[1]}-${m[2]}-${m[3]}` : null;
}
function sourceDeveloper(s: Json) {
  const d = map.sourceDevelopers[s.key];
  if (!d) throw new Error('No developer for ' + s.key);
  done.set(`sourceDeveloper:${s.key}`, 'used');
  return d as string;
}

/** Sources of the earlier packs, for a policy passage a licence cell repeats. */
const earlierSources = new Map<string, Json>(
  config.otherPacks.flatMap((path) =>
    (read(path).sources as Json[]).map((s) => [s.key as string, s]),
  ),
);
/** Whether the record was in the cross-family check (Pack 2 names those that were not). */
let inCheck = true;
const evidenceNote = (p: Json, extra = '') => {
  const s = packSources.get(p.source) ?? earlierSources.get(p.source);
  if (!s) throw new Error('No source for a passage: ' + p.source);
  const base = p.quote
    ? `Candidate pack passage, model release terms, ${config.label} (${dir}). The quotation (${words(p.quote)} words) matched the source’s text retrieved on ${s.retrievedAt} (SHA-256 ${s.sha256}). Matching ignored differences of whitespace, case, quotation marks, dashes, markdown emphasis and Unicode compatibility forms, so the source’s typography can differ.`
    : `Candidate pack passage, model release terms, ${config.label} (${dir}). Paraphrase of the passage at the locator, read in the source’s text retrieved on ${s.retrievedAt} (SHA-256 ${s.sha256}).`;
  return `${base}${extra ? ' ' + extra : ''} ${inCheck ? 'Prepared by a Claude model and checked by a model of the GPT family.' : 'Prepared by a Claude model; not independently checked by another model family.'} No human editorial review.`;
};
const evidenceRow = (
  id: string,
  claimId: string,
  record: string,
  p: Json,
  extra = '',
): Row => {
  if (p.quote && words(p.quote) > 50)
    throw new Error('Quote over 50 words: ' + id);
  if (p.quote && !quoteVerified(record, p))
    throw new Error('A quotation its verification did not match: ' + id);
  // A verified quotation given as a paraphrase where quoting it would pass
  // the source's limit as the dataset counts it (map `paraphrases`).
  const swap = (map.paraphrases[`part${part}`] ?? {})[id] as Json | undefined;
  if (swap) {
    if (!p.quote) throw new Error('Not a quotation: ' + id);
    p = { source: p.source, locator: p.locator, paraphrase: swap.text };
    extra = `${extra ? extra + ' ' : ''}Paraphrased, not quoted: ${swap.reason}.`;
    done.set(`paraphrase:${id}`, 'applied');
  }
  if (!p.quote && !p.paraphrase) throw new Error('An empty passage: ' + id);
  if (p.translation && !p.quote)
    throw new Error('A translation of no quotation: ' + id);
  if (p.translation)
    extra = `${extra ? extra + ' ' : ''}The translation is Selekoa’s working translation, made by a machine, not the publisher’s.`;
  return {
    id,
    claimId,
    sourceId: sourceId(p.source),
    sourceRole: 'primary',
    support: 'supports',
    locator: p.locator,
    passage: p.quote ?? p.paraphrase,
    passageType: p.quote ? 'quote' : 'paraphrase',
    verification: 'machine_checked',
    checkedAt: verification.checked,
    note: evidenceNote(p, extra),
    retrievalRoute: 'direct',
    ...(p.translation ? { translation: p.translation } : {}),
  };
};
const verifiedQuotes = verification.quotes as Json[];
function quoteVerified(record: string, p: Json) {
  return verifiedQuotes.some(
    (q) => q.record === record && q.source === p.source && q.found === true,
  );
}

const nameOf = (id: string) =>
  (map.texts[id].name ?? find('entities', id)?.name) as string;
/** A text's name after its publisher's: "its Usage Policy (…)", "“Title” (…)". */
const ownName = (developer: string, id: string) => {
  const name = nameOf(id);
  const publisher = pack2
    ? publisherShort(developer)
    : publisherName(developer);
  const rest = name.startsWith(publisher + ', ')
    ? name.slice(publisher.length + 2)
    : name.startsWith(publisher + ' ') &&
        !name.startsWith(publisher + ' For AI')
      ? name.slice(publisher.length + 1)
      : null;
  if (rest === null) return name;
  return rest.startsWith('“') ? rest : 'its ' + rest;
};

/** `published`: the developer issued the text, dated as the pack dates it. */
function admitPublished() {
  for (const raw of pack.published as Json[]) {
    const r = edited(`published:${raw.text}`, raw);
    const t = texts.get(r.text)!;
    if (r.existingClaim) {
      // R17c: the dataset already records that the developer issued the
      // licence; it is not recorded twice.
      const c = existing('claims', r.existingClaim);
      if (
        !c ||
        c.predicate !== 'published' ||
        (c.object as Json).entityId !== r.text ||
        c.subject !== t.developer
      )
        throw new Error('Not the existing publication record: ' + r.text);
      done.set(`published:${r.text}`, 'cited');
      continue;
    }
    inCheck = !addedAfterCheck.has(r.text);
    const id = `rt-published-${r.text}`;
    const basisText: string = r.dateBasis ?? r.basis;
    const basis =
      t.dates.effective?.date === r.date
        ? 'effective'
        : /^(announcement|change-log entry \(announcement\))/.test(basisText)
          ? 'announcement'
          : 'publication';
    const attested = /^attested/.test(basisText);
    // Pack 2 records the date basis, not a passage: the evidence is the
    // text's own printed date (its Q01 cell's passages), or its primary
    // expression where it prints none.
    const q01 = pack2
      ? (pack.cells as Json[]).find((c) => c.id === `${r.text}:Q01`)
      : undefined;
    const printed = q01?.status === 'stated';
    const passages: Json[] =
      r.evidence ??
      (printed
        ? q01!.passages
        : [
            {
              source: t.primary,
              locator: 'Whole text',
              paraphrase:
                'The text of the edition as this expression holds it; it prints no date of its own, so the date is the one its date basis gives.',
            },
          ]);
    const evidence = passages.map((p, i) =>
      evidenceRow(
        `rt-ev-published-${r.text}-${i + 1}`,
        id,
        printed ? `${r.text}:Q01` : `published:${r.text}`,
        p,
        i === 0 ? datesCheck(r.text) : '',
      ),
    );
    evidence.forEach((e) => addOnce('evidence', e));
    const claim: Row = {
      id,
      subject: t.developer,
      predicate: 'published',
      object: { kind: 'entity', entityId: r.text },
      topic: 'governance',
      statement: `${pack2 ? publisherShort(t.developer) : publisherName(t.developer)} issued ${ownName(t.developer, r.text)}.`,
      time: {
        kind: 'event',
        date: r.date,
        basis,
        note: attested
          ? `Attested date (${basisText}): the earliest commit or capture located that holds the text. The text may have been issued earlier.`
          : `Date basis: ${basisText.replace(/\.$/, '')}.`,
      },
      derivation: 'explicit',
      resolution: 'supported',
      editorialState: 'seed',
      qualification:
        t.kind === 'licence'
          ? 'Issuing a licence is not evidence that it was enforced, or that any user accepted or complied with it.'
          : 'Issuing a usage policy or a statement is not evidence that it was enforced, followed or agreed by any user.',
      evidenceIds: evidence.map((e) => e.id),
      recordedAt: date,
    };
    assertReaderText(id, [claim.statement, claim.time, claim.qualification]);
    addOnce('claims', claim);
    done.set(`published:${r.text}`, 'added');
  }
}

/** `supersedes_document`: the later edition replaces the earlier one. */
function admitSupersedes() {
  for (const raw of pack.supersedes as Json[]) {
    const r = edited(`supersedes:${raw.newer}`, raw);
    const newer = texts.get(r.newer)!;
    if (!texts.has(r.older)) throw new Error('Unknown text: ' + r.older);
    const id = `rt-supersedes-${r.newer}`;
    const at = datedBy(newer);
    // Pack 2 gives the basis only; the map gives the passage of the later
    // edition's primary expression that shows the replacement.
    const passages = (r.evidence ??
      map.supersedesEvidence?.[r.newer]) as Json[];
    if (!passages)
      throw new Error('A replacement without evidence: ' + r.newer);
    if (!r.evidence) done.set(`supersedesEvidence:${r.newer}`, 'used');
    // Checked where the check compared the same two editions (its Part B).
    inCheck =
      !pack2 ||
      (pack.changes as Json[]).some(
        (c) =>
          c.from === r.older &&
          c.to === r.newer &&
          !!itemFor((v) => v.kind === 'change' && v.change?.id === c.id),
      );
    const evidence = passages.map((p, i) =>
      evidenceRow(
        `rt-ev-supersedes-${r.newer}-${i + 1}`,
        id,
        `supersedes:${r.newer}`,
        p,
      ),
    );
    evidence.forEach((e) => addOnce('evidence', e));
    const claim: Row = {
      id,
      subject: r.newer,
      predicate: 'supersedes_document',
      object: { kind: 'entity', entityId: r.older },
      topic: 'governance',
      statement: `${nameOf(r.newer)} replaces ${nameOf(r.older)}.`,
      time: {
        kind: 'event',
        date: at.date,
        basis: at.basis,
        note: `Dated by the later edition’s ${at.basis === 'effective' ? 'effective' : 'issue'} date.`,
      },
      derivation: 'explicit',
      resolution: 'supported',
      editorialState: 'seed',
      qualification: `Basis: ${String(r.basis).replace(/\.$/, '')}. This records replacement in the publisher’s own sequence of the text, not that any user, contract or deployment moved to the new edition.`,
      evidenceIds: evidence.map((e) => e.id),
      recordedAt: date,
    };
    assertReaderText(id, [claim.statement, claim.qualification]);
    addOnce('claims', claim);
    done.set(`supersedes:${r.newer}`, 'added');
  }
}

/** `changes_from`: stated by the publisher, or compared from the two texts. */
function admitChanges() {
  const questions = new Map<string, Json>(
    (read(map.files.questions).questions as Json[]).map((q) => [q.id, q]),
  );
  for (const raw of pack.changes as Json[]) {
    const r = edited(raw.id, raw);
    const later = texts.get(r.to)!;
    if (!texts.has(r.from)) throw new Error('Unknown text: ' + r.from);
    const id = `rt-${r.id}`;
    const at = datedBy(later);
    const comparison = r.basis === 'document_comparison';
    if (comparison !== (r.derivation === 'inferred'))
      throw new Error('Basis and derivation disagree: ' + r.id);
    if (comparison && !(r.premises as string[]).length)
      throw new Error('An inferred change without premises: ' + r.id);
    inCheck = !addedAfterCheck.has(r.id);
    // Pack 2 records a compared change by its premises; each edition's
    // primary expression is the passage compared, as the dataset requires
    // of a derived comparison.
    const compared: Json[] =
      pack2 && comparison
        ? [
            [r.from, 'earlier'],
            [r.to, 'later'],
          ]
            .filter(
              ([textId]) =>
                !(r.evidence as Json[]).some((p) =>
                  (texts.get(textId)!.expressions as string[]).includes(
                    p.source,
                  ),
                ),
            )
            .map(([textId, which]) => ({
              source: texts.get(textId)!.primary,
              locator: 'Whole text, compared',
              paraphrase:
                which === 'earlier'
                  ? 'The text of the earlier edition, compared with the later edition’s text after masking model names and dates.'
                  : 'The text of the later edition, compared with the earlier edition’s text after masking model names and dates; the differences found are those this record states.',
            }))
        : [];
    const evidence = [...(r.evidence as Json[]), ...compared].map((p, i) =>
      evidenceRow(
        `rt-ev-${r.id}-${i + 1}`,
        id,
        `change:${r.id}`,
        p,
        i === 0 ? changeCheck(r.id) : '',
      ),
    );
    evidence.forEach((e) => addOnce('evidence', e));
    if (comparison) {
      const docs = new Set(
        evidence.map((e) => find('sources', e.sourceId as string)?.documentId),
      );
      if (!docs.has(r.to) || !docs.has(r.from))
        throw new Error('A comparison without both texts’ passages: ' + r.id);
    }
    const bears = (r.questions as string[])
      .map((q) => questions.get(q)!.short)
      .join('; ');
    const claim: Row = {
      id,
      subject: r.to,
      predicate: 'changes_from',
      object: { kind: 'entity', entityId: r.from },
      topic: 'governance',
      statement: r.summary,
      time: {
        kind: 'event',
        date: at.date,
        basis: at.basis,
        note: `Dated by the later edition’s ${at.basis === 'effective' ? 'effective' : 'issue'} date.`,
      },
      derivation: r.derivation,
      ...(comparison
        ? {
            inferenceRationale: `Premises: ${(r.premises as string[]).map((p) => p.replace(/([^.])$/, '$1.')).join(' ')} The conclusion is a comparison of the two texts, not the publisher’s account of the change.`,
          }
        : {}),
      resolution: 'supported',
      editorialState: 'seed',
      qualification: [
        comparison
          ? 'Inferred from a comparison of the two editions’ texts.'
          : r.basis === 'changelog'
            ? 'The publisher’s change log states the change.'
            : 'A publisher’s statement describes the change; it is the publisher’s account of its own text.',
        `It bears on the questions: ${bears}.`,
        'A change in the text says what the text permits or forbids; it is not evidence of a change in enforcement or practice.',
      ].join(' '),
      evidenceIds: evidence.map((e) => e.id),
      recordedAt: date,
      attributes: { changeBasis: r.basis },
    };
    assertReaderText(id, [
      claim.statement,
      claim.qualification,
      claim.inferenceRationale,
    ]);
    addOnce('claims', claim);
    done.set(`change:${r.id}`, 'added');
  }
}

// ---------------------------------------------------------------- part 2
/** A standard search term as a reader reads it, without pattern syntax. */
const readableTerm = (term: string) =>
  term === '\\b20[12]\\d\\b'
    ? 'a year from 2010 to 2029'
    : term
        .replace(/\\b/g, '')
        .replace(/\(\?:([^)]*)\)/g, (_, a: string) => a.split('|').join('/'))
        .replace(
          /\[([a-z]+)\]/g,
          (_, a: string) => `(${a.split('').join('/')})`,
        )
        .replace(/(\w)\?/g, '($1)')
        .replace(/-\?/g, '(-)');

/**
 * One record per text and applicable question (schema 2.36): stated or
 * partly cells on the pack's verified passages, not-found cells with their
 * search. The collection definition lists every text, and each text has the
 * cells of its kind.
 */
function admitCells() {
  const questions = new Map<string, Json>(
    (read(map.files.questions).questions as Json[]).map((q) => [q.id, q]),
  );
  // The collection lists the texts of every release-terms pack admitted.
  const columns = releaseTerms.columns.flatMap((c) => c.texts);
  const packTexts = [
    ...texts.keys(),
    ...config.otherPacks.flatMap((path) =>
      (read(path).texts as Json[]).map((t) => t.id as string),
    ),
  ];
  if (JSON.stringify([...columns].sort()) !== JSON.stringify(packTexts.sort()))
    throw new Error('The collection’s texts are not the packs’');
  for (const [id, q] of questions) {
    const facet = releaseTermsFacetById('RT.' + id);
    const defined = releaseTerms.questions['RT.' + id];
    if (!facet || !defined) throw new Error('Unknown question: ' + id);
    if (
      defined.question !== q.question ||
      defined.criterion !== q.criterion ||
      defined.notApplicable !== q.notApplicable
    )
      throw new Error('The collection’s question differs from the pack: ' + id);
    if (facet.label !== q.short || facet.kind !== q.kind)
      throw new Error('The question’s label or kind differs: ' + id);
    if (JSON.stringify(facet.appliesTo) !== JSON.stringify(q.appliesTo))
      throw new Error('The question’s applicability differs: ' + id);
  }
  const absences = new Map<string, Json>(
    (verification.absences as Json[]).map((a) => [a.cell, a]),
  );
  /** Cells the collection cites (`text facet`). */
  const cited = new Set<string>();
  const statusDifferences = (crossCheck.statusDifferences ??
    Object.entries(checkItems).flatMap(([item, c]) =>
      Object.entries((c.cells ?? {}) as Record<string, Json>)
        .filter(([, x]) => x.blindStatus !== x.packStatus)
        .map(([question, x]) => ({
          item,
          question,
          pack: x.packStatus,
          blind: x.blindStatus,
        })),
    )) as Json[];
  for (const raw of pack.cells as Json[]) {
    const cell = edited(raw.id, raw) as Json;
    const t = texts.get(cell.text);
    if (!t) throw new Error('Unknown text: ' + cell.text);
    const text = find('entities', t.id);
    if (!text) throw new Error('Not admitted in part 1: ' + t.id);
    const q = questions.get(cell.question)!;
    const facetId = 'RT.' + cell.question;
    const facet = releaseTermsFacetById(facetId)!;
    if (!(facet.appliesTo as readonly string[]).includes(t.kind))
      throw new Error('A question that does not apply: ' + cell.id);
    const name = (text.shortName ?? text.name) as string;
    const at = undated(t) ? null : datedBy(t);
    const time = at
      ? {
          kind: 'event',
          date: at.date,
          basis: at.basis,
          note: `Dated as the text compared is dated: its ${at.basis === 'effective' ? 'effective' : 'issue'} date.`,
        }
      : {
          kind: 'unknown',
          note: 'Undated: the text compared prints no date, and no date of issue is recorded for it.',
        };
    const id = `rt-cell-${t.id}-${cell.question.toLowerCase()}`;
    // R17c: a cell whose proposition a claim of the dataset already records
    // is that claim, cited by the collection (src/reading/release-terms-frame.ts,
    // `cited`), not a second record. The frame must cite exactly these.
    if (pack2 && cell.cites) {
      const claimIds = (cell.cites as Json[]).map((c) => c.claim as string);
      for (const c of claimIds) {
        const row = existing('claims', c);
        if (
          !row ||
          row.subject !== t.id ||
          row.predicate !== 'states_provision'
        )
          throw new Error(`Not a provision of ${t.id}: ${c}`);
      }
      const citation = releaseTerms.cited.find(
        (c) => c.textId === t.id && c.facetId === facetId,
      );
      if (
        !citation ||
        citation.claimId !== claimIds[0] ||
        citation.status !== cell.status
      )
        throw new Error('The collection does not cite this cell: ' + cell.id);
      cited.add(`${t.id} ${facetId}`);
      done.set(`cell:${raw.id}`, 'cited');
      continue;
    }
    // Cross-family coverage: in Pack 1, Part A read every text's Q01 and
    // Q11-Q14 blind and Part C a seeded sample of other cells; the
    // supplement's Part A read every cell.
    // Pack 2's Part A read Q01, Q04, Q08 and Q11-Q15 of every text.
    const partA = pack2
      ? ['Q01', 'Q04', 'Q08', 'Q11', 'Q12', 'Q13', 'Q14', 'Q15']
      : ['Q01', 'Q11', 'Q12', 'Q13', 'Q14'];
    const textItem =
      supplement || partA.includes(cell.question)
        ? itemFor((v) => v.kind === 'text' && v.text === t.id)
        : undefined;
    const cellItem = itemFor((v) => v.kind === 'cell' && v.cell.id === raw.id);
    const item = textItem ?? cellItem;
    inCheck = !!item;
    const difference = item
      ? statusDifferences.find(
          (d) => d.item === item && d.question === cell.question,
        )
      : undefined;
    const statusWord = (s: string) => s.replace('-', ' ');
    const cross = !item
      ? addedAfterCheck.has(t.id)
        ? 'Added at the adjudication of the cross-family check, which found the text missing and answered its questions in its report; the cell was written after reading that answer, so it was not independently checked.'
        : 'Not in the cross-family check’s sample.'
      : difference
        ? `${checker}) read this cell blind as ${statusWord(difference.blind)} where the first reading had ${statusWord(difference.pack)}; the maintainer decided it on ${decided}, and it is now ${statusWord(cell.status)}.`
        : pack2 &&
            statusWord(
              (textItem
                ? checkItems[item].cells?.[cell.question]
                : checkItems[item].cell
              )?.packStatus ?? cell.status,
            ) !== statusWord(cell.status)
          ? `${checker}) read this cell blind with the first reading’s status; the maintainer decided it on ${decided}, and it is now ${statusWord(cell.status)}.`
          : `${checker}) read this cell blind with the same status.`;
    const attributes = (status?: string, paraphrased?: boolean) => ({
      provision: {
        kind: facet.kind,
        key: releaseTermsFacetKey(facetId),
        facet: {
          id: facetId,
          ...(status ? { status } : {}),
          ...(paraphrased ? { paraphrased: true } : {}),
        },
        ...(cell.readWith ? { readWith: cell.readWith } : {}),
      },
    });
    assertReaderText(id, [
      cell.note,
      cell.search,
      // Source keys and evidence IDs may contain a text's ID; they are not
      // reader text.
      ((cell.passages ?? []) as Json[]).map((p) => ({
        ...p,
        source: undefined,
        evidence: undefined,
      })),
    ]);
    if (cell.status === 'stated' || cell.status === 'partly') {
      // A paraphrase over 50 words is given in parts at the same locator
      // (map `passageSplits`), so that the cell rests on a passage the
      // dataset's limit admits.
      const split = map.passageSplits?.[raw.id] as string[] | undefined;
      if (split) {
        const one = (cell.passages ?? []) as Json[];
        if (one.length !== 1 || !one[0].paraphrase)
          throw new Error('Not one paraphrase to split: ' + raw.id);
        if (split.some((x) => words(x) > 50))
          throw new Error('A part over 50 words: ' + raw.id);
        cell.passages = split.map((paraphrase) => ({
          source: one[0].source,
          locator: one[0].locator,
          paraphrase,
        }));
        done.set(`split:${raw.id}`, 'applied');
      }
      const passages = (cell.passages ?? []) as Json[];
      if (!passages.length)
        throw new Error('A stated cell without passages: ' + cell.id);
      // A licence cell read with a policy also rests on that policy's own
      // passages, as its cell there quotes them (schema 2.36, `readWith`).
      const own = new Set(t.expressions as string[]);
      const ofPolicy = (p: Json) =>
        !!cell.readWith &&
        existing('sources', sourceId(p.source))?.documentId === cell.readWith;
      if (passages.some((p) => !own.has(p.source) && !ofPolicy(p)))
        throw new Error('A passage from another text: ' + cell.id);
      if (cell.readWith && !passages.some(ofPolicy))
        throw new Error(
          'A cell read with a policy without its passage: ' + cell.id,
        );
      const evidence = passages.map((p, i) =>
        evidenceRow(
          `rt-ev-${t.id}-${cell.question.toLowerCase()}-${i + 1}`,
          id,
          cell.id,
          p,
          [
            i === 0 ? cross : '',
            ofPolicy(p)
              ? `A passage of the policy edition the licence is read with, as that edition’s own cell quotes it.`
              : '',
          ]
            .filter(Boolean)
            .join(' '),
        ),
      );
      evidence.forEach((e) => addOnce('evidence', e));
      const paraphrased = evidence.some((e) => e.passageType === 'paraphrase');
      addOnce('claims', {
        id,
        subject: t.id,
        predicate: 'states_provision',
        object: { kind: 'literal', value: facet.label },
        topic: 'governance',
        statement:
          cell.status === 'stated'
            ? `${name} states what the question “${facet.label}” asks.`
            : `${name} states in part what the question “${facet.label}” asks.`,
        time,
        derivation: 'explicit',
        resolution: 'supported',
        editorialState: 'seed',
        qualification: [
          cell.note,
          cell.status === 'partly' ? releaseTermsStandingText.partly : '',
          paraphrased ? releaseTermsStandingText.paraphrased : '',
          releaseTermsStandingText.stated,
        ]
          .filter(Boolean)
          .join(' '),
        evidenceIds: evidence.map((e) => e.id),
        recordedAt: date,
        attributes: attributes(cell.status, paraphrased),
      });
    } else if (cell.status === 'not-found') {
      const search: Json = cell.search;
      const absence = absences.get(raw.id);
      if (!search?.read || !absence)
        throw new Error('A recorded absence without its search: ' + cell.id);
      const terms = ((search.terms ?? absence.terms) as string[]).map(
        readableTerm,
      );
      const setAside = (search.setAside ?? []) as Json[];
      if (absence.setAside !== setAside.length)
        throw new Error('Passages set aside differ: ' + cell.id);
      const searchText = `${String(search.read).replace(/([^.])$/, '$1.')} Terms searched: ${terms.map((x) => `“${x}”`).join(', ')}.${setAside.length ? ' Passages read and not counted: ' + setAside.map((x) => `${x.locator}: ${String(x.reason).replace(/([^.])$/, '$1.')}`).join(' ') : ''}`;
      const primary: string = t.primary;
      if (absence.source !== primary)
        throw new Error(
          'The search was not in the primary expression: ' + cell.id,
        );
      const scope: Row = {
        id: `rt-ev-${t.id}-${cell.question.toLowerCase()}`,
        claimId: id,
        sourceId: sourceId(primary),
        sourceRole: 'primary',
        support: 'supports',
        locator: `${name}: ${search.read}`,
        passage: `Within the inspected scope, no passage meeting the question “${facet.label}” was found.`,
        passageType: 'paraphrase',
        verification: 'machine_checked',
        checkedAt: verification.checked,
        note: `Absence recorded for the model-release-terms candidate pack (${dir}) on ${pack.prepared} by an automated research assistant (Claude); the standard search terms were matched mechanically in the source’s text, and every match was read. ${cross} No human editorial review.`,
        retrievalRoute: 'direct',
      };
      addOnce('evidence', scope);
      addOnce('claims', {
        id,
        subject: t.id,
        predicate: 'provision_not_found',
        object: { kind: 'literal', value: facet.label },
        topic: 'governance',
        statement: `No passage meeting the question “${facet.label}” was found in ${name} within the inspected scope.`,
        time,
        derivation: 'inferred',
        inferenceRationale: `Premises: the question asks for the following. ${q.criterion} The inspected scope of ${name} was: ${searchText} The conclusion is bounded by that scope and method.`,
        resolution: 'supported',
        editorialState: 'seed',
        qualification: [cell.note, releaseTermsStandingText.absent]
          .filter(Boolean)
          .join(' '),
        evidenceIds: [scope.id],
        recordedAt: date,
        attributes: attributes(),
      });
    } else throw new Error(`Unknown status ${cell.status}: ${cell.id}`);
    done.set(`cell:${raw.id}`, 'added');
  }
  for (const t of texts.values()) {
    const n =
      added.claims.filter(
        (c) =>
          c.subject === t.id &&
          ['states_provision', 'provision_not_found'].includes(
            c.predicate as string,
          ),
      ).length + [...cited].filter((k) => k.startsWith(t.id + ' ')).length;
    const wanted = releaseTermsFacets.filter((f) =>
      (f.appliesTo as readonly string[]).includes(t.kind),
    ).length;
    if (n !== wanted) throw new Error(`${t.id}: ${n} cells, not ${wanted}`);
  }
  const packTextIds = new Set(texts.keys());
  const framed = releaseTerms.cited.filter((c) => packTextIds.has(c.textId));
  if (framed.length !== cited.size)
    throw new Error('The collection cites cells the pack does not');
}

/**
 * Corrections to admitted records (map `admittedEdits`): exact replacements
 * in a stored claim's qualification, each of which must apply once. The row
 * as it was goes into the snapshot. The supplement's decision 5 is one.
 */
function correctAdmitted() {
  for (const [id, edits] of Object.entries(
    (map.admittedEdits ?? {}) as Record<string, string[][]>,
  )) {
    const row = existing('claims', id);
    if (!row) throw new Error('No admitted claim ' + id);
    if (!changed.claims.has(id)) changed.claims.set(id, structuredClone(row));
    for (const [from, to] of edits) {
      const q = String(row.qualification);
      if (q.split(from).length !== 2)
        throw new Error(`Correction does not apply once: ${id}: ${from}`);
      row.qualification = q.replace(from, to);
    }
    assertReaderText(id, row.qualification);
    done.set(`admittedEdit:${id}`, 'applied');
  }
}

// ---------------------------------------------------------------- run
const entries: string[] = [];
for (const p of parts) {
  part = p;
  if (part === 1) {
    if (pack2) admitOrganisations();
    admitDocuments();
    admitSources();
    admitPublished();
    admitSupersedes();
    admitChanges();
    if (pack2) admitReleases();
  } else {
    admitCells();
    correctAdmitted();
  }
  // Every map entry changed or checked a record (operating guide, recurring pitfalls).
  entries.push(
    ...(part === 1
      ? [
          ...Object.keys(map.texts).map((t) => `text:${t}`),
          ...Object.keys(map.subtypes).map((t) => `subtype:${t}`),
          ...Object.keys(map.sourceNotes ?? {}).map((k) => `sourceNote:${k}`),
          ...Object.keys(map.sourceDevelopers).map(
            (k) => `sourceDeveloper:${k}`,
          ),
          ...Object.keys(map.sourceRoles ?? {}).map((k) => `sourceRole:${k}`),
          ...Object.keys(map.kinds ?? {}).map((k) => `kind:${k}`),
          ...Object.keys(map.descriptionNotes ?? {}).map(
            (k) => `descriptionNote:${k}`,
          ),
          ...Object.keys(map.aliases ?? {}).map((k) => `alias:${k}`),
          ...Object.keys(map.organisations ?? {}).map(
            (k) => `organisation:${k}`,
          ),
          ...Object.keys(map.releases ?? {}).map((k) => `release:${k}`),
          ...Object.keys(map.supersedesEvidence ?? {}).map(
            (k) => `supersedesEvidence:${k}`,
          ),
          ...Object.keys(map.textEdits)
            .filter((k) => !k.includes(':Q'))
            .map((k) => `edit:${k}`),
          ...Object.keys(map.paraphrases.part1).map((k) => `paraphrase:${k}`),
        ]
      : [
          ...Object.keys(map.textEdits)
            .filter((k) => k.includes(':Q'))
            .map((k) => `edit:${k}`),
          ...Object.keys(map.paraphrases.part2).map((k) => `paraphrase:${k}`),
          ...(pack.cells as Json[]).map((c) => `cell:${c.id}`),
          ...Object.keys(map.passageSplits ?? {}).map((k) => `split:${k}`),
          ...Object.keys(map.admittedEdits ?? {}).map(
            (k) => `admittedEdit:${k}`,
          ),
        ]),
  );
}
if (leftovers.length) throw new Error(leftovers.join(' | '));
const idle = entries.filter((e) => !done.has(e));
if (idle.length) throw new Error('Map entries that did nothing: ' + idle);

// ---------------------------------------------------------------- limits
// Per source, as validation counts, and per edition: copies of one edition
// share its limit (ontology, convention C5).
const overLimit: string[] = [];
const allEvidence = [...base.evidence, ...added.evidence];
const quotedBy = (test: (sourceId: string) => boolean) =>
  new Set(
    allEvidence
      .filter((e) => e.passageType === 'quote' && test(e.sourceId as string))
      .map((e) => String(e.passage).trim().replace(/\s+/g, ' ')),
  );
const quotedSources = new Set(
  added.evidence
    .filter((e) => e.passageType === 'quote')
    .map((e) => e.sourceId as string),
);
for (const id of quotedSources) {
  const length = (find('sources', id)?.documentWords as Json)?.count;
  const total = [...quotedBy((s) => s === id)].reduce(
    (n, p) => n + words(p),
    0,
  );
  if (!length || total > maxQuotedWords(length))
    overLimit.push(
      `${id}: ${total} quoted words, limit ${length ? maxQuotedWords(length) : '?'}`,
    );
}
for (const t of texts.values()) {
  const ids = new Set(
    [...added.sources, ...base.sources]
      .filter((s) => s.documentId === t.id)
      .map((s) => s.id),
  );
  if (!ids.size) continue;
  // The edition's length is its primary expression's.
  const length = (find('sources', sourceId(t.primary))!.documentWords as Json)
    .count as number;
  const total = [...quotedBy((s) => ids.has(s))].reduce(
    (n, p) => n + words(p),
    0,
  );
  if (total > maxQuotedWords(length))
    overLimit.push(
      `${t.id} (edition): ${total} quoted words, limit ${maxQuotedWords(length)}`,
    );
}
if (overLimit.length)
  throw new Error('Over the quotation limit:\n' + overLimit.join('\n'));

// ---------------------------------------------------------------- output
const meta = {
  ...base.meta,
  ...(!oneRun && part === 2 ? { schemaVersion: '2.36' } : {}),
  updatedAt: date > base.meta.updatedAt ? date : base.meta.updatedAt,
  scope: `${base.meta.scope} ${oneRun ? map.scope : part === 1 ? map.scope1 : map.scope2}`,
};
const result = {
  meta,
  ...Object.fromEntries(names.map((n) => [n, [...base[n], ...added[n]]])),
} as unknown as { meta: Json } & Record<Name, Row[]>;
const newSnapshot = {
  description: oneRun
    ? map.snapshotDescription
    : part === 1
      ? map.snapshotDescription1
      : map.snapshotDescription2,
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
  // Data as stored (before part 2, for part 1), and the snapshot file.
  const current = (path: string) => {
    const n = names.find((x) => path === `data/${x}.json`);
    return path === 'data/meta.json' ? stored.meta : n ? stored[n] : read(path);
  };
  const differing = Object.entries(outputs).filter(
    ([path, value]) =>
      !existsSync(path) ||
      JSON.stringify(current(path)) !==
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
  console.log(
    `${oneRun ? config.label : `Part ${part}`}: added ${names.map((n) => `${added[n].length} ${n}`).join(', ')}; changed ${names.map((n) => `${changed[n].size} ${n}`).join(', ')}.`,
  );
}
