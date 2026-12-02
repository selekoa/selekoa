// Applies the three corrections of 2026-11-28 (record:
// review/corrections-2026-11-28.md), each already decided by the maintainer:
//
//   1. Tom B. Brown: the two OpenAI 2020 credits printed “Tom B. Brown” join
//      the stored person “Tom Brown”, with the alias (held persons admission,
//      open decision 4, answered 2026-11-28).
//   2. New York Chapter 96: the quotations abridged with ellipses at the
//      record's line breaks are quoted as continuous strings (quotation basis
//      record, open decision 3, answered 2026-11-27).
//   3. Pack cell and check-item codes in notes: “cell ny-ch96:Q13”, “item
//      L2-001”, “item 5” and the like are removed from data fields; the fact
//      each note records is kept (same record, open decision 4).
//
// It reads one map, review/corrections-2026-11-28-map.json. Its `entries`
// name a record, a field and what changes, as in
// scripts/quotation-basis-and-i22.ts:
//
//   set             replace a field; `old` must equal the stored value
//                   (`oldAbsent`: the field is new)
//   add             add a new row
//
// Its `rules` (part 3) are regular-expression rewrites applied, after the
// entries, to the text fields of every row (`fields` below; never an ID, a
// locator, a passage, a title, an author or an address). Each rule states how
// many replacements it makes; a different count stops the script. Its
// `residual` patterns must then match nowhere: a code the rules missed stops
// the script, so no promised correction is silently skipped.
//
//   pnpm tsx scripts/corrections-2026-11-28.ts           write the records and the before-snapshot
//   pnpm tsx scripts/corrections-2026-11-28.ts --check   compare with the stored records
//   pnpm tsx scripts/corrections-2026-11-28.ts --base <commit>
//                                         rebuild on a new base: the snapshot names that base commit
//
// Where the stored data holds every row the before-snapshot lists as added,
// the script first removes those rows and restores the rows it changed;
// otherwise it builds on the stored data.
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';

const names = ['entities', 'claims', 'sources', 'evidence'] as const;
type Name = (typeof names)[number];
type Row = Record<string, unknown> & { id: string };
type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
type Entry = {
  key: string;
  op: 'set' | 'add';
  table: Name;
  id: string;
  path?: string;
  old?: unknown;
  oldAbsent?: boolean;
  new?: unknown;
  row?: Row;
};
type Rule = {
  key: string;
  pattern: string;
  flags?: string;
  replacement: string;
  expected: number;
};

const mapPath = 'review/corrections-2026-11-28-map.json';
const read = (path: string) => JSON.parse(readFileSync(path, 'utf8'));
const args = process.argv.slice(2);
const check = args.includes('--check');
const sha = (value: unknown) =>
  createHash('sha256').update(JSON.stringify(value)).digest('hex');

const map: Json = read(mapPath);
const date: string = map.date;
const snapshotPath = `review/corrections-${date}-before-${date}.json`;
const entries: Entry[] = map.entries;
const rules: Rule[] = map.rules ?? [];
const residual: string[] = map.residual ?? [];

// Text fields the rules read and rewrite, by table. Nested paths use dots.
const fields: Record<Name, string[]> = {
  entities: ['description'],
  claims: ['statement', 'qualification', 'time.note'],
  sources: ['version', 'reuse.note', 'documentWords.basis'],
  evidence: ['note'],
};

// ---------------------------------------------------------------- base
const stored = {
  meta: read('data/meta.json'),
  ...Object.fromEntries(names.map((n) => [n, read(`data/${n}.json`)])),
} as { meta: Json } & Record<Name, Row[]>;
const storedSnapshot: Json | null = existsSync(snapshotPath)
  ? read(snapshotPath)
  : null;
const snapshotApplies = (s: Json) =>
  names.every((n) => {
    const ids = new Set(stored[n].map((r) => r.id));
    return ((s.added?.[n] ?? []) as string[]).every((id) => ids.has(id));
  });
const snapshot =
  storedSnapshot && snapshotApplies(storedSnapshot) ? storedSnapshot : null;
const base = {
  meta: snapshot ? snapshot.meta : stored.meta,
  ...Object.fromEntries(
    names.map((n) => {
      if (!snapshot) return [n, stored[n].map((r) => structuredClone(r))];
      const added = new Set<string>(snapshot.added[n] ?? []);
      const before = new Map<string, Row>(
        (snapshot.before[n] ?? []).map((r: Row) => [r.id, r]),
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
if (snapshot && names.some((n) => sha(base[n]) !== snapshot.sha256[n]))
  throw new Error(
    `${snapshotPath} does not describe the stored data. To rebuild on a new base, restore the base data and delete the snapshot first.`,
  );
const baseArg = args.includes('--base')
  ? args[args.indexOf('--base') + 1]
  : undefined;
const baseCommit = execFileSync('git', ['rev-parse', baseArg ?? 'HEAD'], {
  encoding: 'utf8',
}).trim();

// ---------------------------------------------------------------- entries
const index = Object.fromEntries(
  names.map((n) => [n, new Map(base[n].map((r) => [r.id, r]))]),
) as Record<Name, Map<string, Row>>;
const changed: Record<Name, Map<string, Row>> = {
  entities: new Map(),
  claims: new Map(),
  sources: new Map(),
  evidence: new Map(),
};
const added: Record<Name, Row[]> = {
  entities: [],
  claims: [],
  sources: [],
  evidence: [],
};
const segments = (path: string) => path.split('.');
const at = (row: Json, path: string) =>
  segments(path).reduce<Json | undefined>(
    (v, k) => (v === undefined ? undefined : v[k]),
    row,
  );
const parentOf = (row: Json, path: string) =>
  segments(path)
    .slice(0, -1)
    .reduce<Json>((v, k) => (v[k] ??= {}), row);
const last = (path: string) => segments(path).at(-1)!;
const seen = new Set<string>();
function remember(table: Name, row: Row) {
  if (index[table].has(row.id) && !changed[table].has(row.id))
    changed[table].set(row.id, structuredClone(row));
}

for (const e of entries) {
  switch (e.op) {
    case 'add': {
      const row = structuredClone(e.row!);
      if (row.id !== e.id) throw new Error(`${e.key}: row id differs`);
      if (
        index[e.table].has(row.id) ||
        added[e.table].some((r) => r.id === row.id)
      )
        throw new Error(`${e.key}: duplicate ${e.table} id ${row.id}`);
      added[e.table].push(row);
      break;
    }
    case 'set': {
      const row = index[e.table].get(e.id) as Json | undefined;
      if (!row) throw new Error(`${e.key}: no ${e.table} row ${e.id}`);
      const field = `${e.table}/${e.id} ${e.path}`;
      if (seen.has(field)) throw new Error(`${e.key}: ${field} set twice`);
      seen.add(field);
      const expected = e.oldAbsent ? undefined : e.old;
      if (!isDeepStrictEqual(at(row, e.path!), expected))
        throw new Error(`${e.key}: ${field} is not the entry's old value`);
      if (isDeepStrictEqual(e.old, e.new))
        throw new Error(`${e.key}: the entry changed nothing`);
      remember(e.table, row as Row);
      parentOf(row, e.path!)[last(e.path!)] = structuredClone(e.new);
      break;
    }
    default:
      throw new Error(`${e.key}: unknown operation`);
  }
}
// Every added evidence row belongs to a claim that lists it.
const claimRow = (id: string) =>
  (index.claims.get(id) ?? added.claims.find((c) => c.id === id)) as
    Json | undefined;
for (const ev of added.evidence)
  if (!claimRow(ev.claimId as string)?.evidenceIds.includes(ev.id))
    throw new Error(`Added evidence not listed by its claim: ${ev.id}`);

// ---------------------------------------------------------------- rules
const textRows = (n: Name) => [...index[n].values(), ...added[n]];
const counts = new Map<string, number>();
for (const rule of rules) {
  const re = new RegExp(rule.pattern, rule.flags ?? 'gu');
  let count = 0;
  for (const n of names)
    for (const row of textRows(n))
      for (const path of fields[n]) {
        const value: unknown = at(row, path);
        if (typeof value !== 'string') continue;
        const next = value.replace(re, (...m: string[]) => {
          count++;
          // `$1`-style groups, as String.prototype.replace would expand them.
          return rule.replacement.replace(/\$(\d)/g, (_, g) => m[+g] ?? '');
        });
        if (next !== value) {
          remember(n, row as Row);
          parentOf(row, path)[last(path)] = next;
        }
      }
  counts.set(rule.key, count);
  if (count !== rule.expected)
    throw new Error(
      `${rule.key}: ${count} replacements, the map expects ${rule.expected}`,
    );
}
const left: string[] = [];
for (const pattern of residual) {
  const re = new RegExp(pattern, 'u');
  for (const n of names)
    for (const row of textRows(n))
      for (const path of fields[n]) {
        const value: unknown = at(row, path);
        if (typeof value === 'string' && re.test(value))
          left.push(`${n}/${row.id} ${path}: ${value.match(re)![0]}`);
      }
}
if (left.length)
  throw new Error(`Codes left after the rules:\n${left.join('\n')}`);

// A rerun with the same map must not undo a later edit to a corrected row.
// When the map has grown since the snapshot (a part added), its new changes
// may reach rows an earlier part corrected, so the comparison is skipped.
const mapSha = sha(map);
if (snapshot && !check && snapshot.mapSha256 === mapSha)
  for (const n of names)
    for (const id of changed[n].keys()) {
      if (!(snapshot.before[n] as Row[]).some((r) => r.id === id)) continue;
      const corrected = index[n].get(id);
      const now = stored[n].find((r) => r.id === id);
      if (JSON.stringify(corrected) !== JSON.stringify(now))
        throw new Error(
          `${n}/${id} differs from the corrected row; a later edit would be lost. Compare with --check.`,
        );
    }

// ---------------------------------------------------------------- output
const result = Object.fromEntries(
  names.map((n) => [n, [...base[n], ...added[n]]]),
) as Record<Name, Row[]>;
const meta = {
  ...base.meta,
  updatedAt: date > base.meta.updatedAt ? date : base.meta.updatedAt,
  ...(map.meta?.scope ? { scope: `${base.meta.scope} ${map.meta.scope}` } : {}),
};
const newSnapshot = {
  description:
    'Rows changed by the corrections of 2026-11-28: the Tom B. Brown join, the New York Chapter 96 quotations re-quoted as continuous strings, and pack cell and check-item codes removed from notes (scripts/corrections-2026-11-28.ts, review/corrections-2026-11-28-map.json, review/corrections-2026-11-28.md). Removing the added rows and restoring the changed rows reproduces the dataset as it was at baseCommit.',
  baseCommit:
    storedSnapshot && !baseArg ? storedSnapshot.baseCommit : baseCommit,
  mapSha256: mapSha,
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
  'data/meta.json': meta,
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
  } else console.log('Stored records match the map.');
} else {
  for (const [path, value] of Object.entries(outputs))
    writeFileSync(path, JSON.stringify(value, null, 2) + '\n');
  execFileSync('pnpm', ['prettier', '--write', ...Object.keys(outputs)], {
    stdio: 'ignore',
    shell: true,
  });
  const count = (r: Record<Name, unknown[] | Map<string, Row>>) =>
    names
      .map(
        (n) =>
          `${Array.isArray(r[n]) ? (r[n] as unknown[]).length : (r[n] as Map<string, Row>).size} ${n}`,
      )
      .join(', ');
  console.log(
    `${entries.length} entries applied: added ${count(added)}; changed ${count(changed)}.`,
  );
  for (const [key, n] of counts) console.log(`  ${key}: ${n}`);
}
