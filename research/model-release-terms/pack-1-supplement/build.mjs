// Build steps for research/model-release-terms/pack-1-supplement (Pack 1's build.mjs,
// reused with Pack 1's tools.mjs and terms.mjs).
// Usage (from the repository root):
//   node research/model-release-terms/pack-1-supplement/build.mjs hits <sourceKey> <Qnn>   matches of the standard terms
//   node research/model-release-terms/pack-1-supplement/build.mjs check [group]              quotes, budgets, structure
//   node research/model-release-terms/pack-1-supplement/build.mjs all                        merge, verify, render
// Corrections are made in drafts/<group>.json, never in pack.json.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

process.argv.splice(2, 0, 'none');
const T = await import('../pack-1/tools.mjs');
process.argv.splice(2, 1);
const { TERMS } = await import('../pack-1/terms.mjs');

const DIR = dirname(fileURLToPath(import.meta.url));
const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
const write = (name, obj) =>
  writeFileSync(join(DIR, name), JSON.stringify(obj, null, 2) + '\n');
const Q = readJson(join(DIR, '..', 'questions.json'));
const KIND_Q = Object.fromEntries(
  ['policy', 'qualifying statement'].map((k) => [
    k,
    Q.questions.filter((q) => q.appliesTo.includes(k)).map((q) => q.id),
  ]),
);
const STATUSES = [
  'stated',
  'partly',
  'not-found',
  'not-applicable',
  'not-retrieved',
];
const GROUP_ORDER = [
  'meta',
  'google',
  'mistral',
  'openai',
  'anthropic',
  'xai',
  'cohere',
];
const LOADED =
  /\b(strict|stringent|weak(?:en|ened|er)?|tough|lax|landmark|loophole|sweeping|toothless|robust|notably|merely|first-ever|pioneering|more open|less open|loosen|tighten)/i;

function loadDrafts(only) {
  return readdirSync(join(DIR, 'drafts'))
    .filter((f) => f.endsWith('.json'))
    .map((f) => readJson(join(DIR, 'drafts', f)))
    .filter((d) => !only || d.group === only)
    .sort(
      (a, b) => GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group),
    );
}

// The policy text of a source: its cached text cut at the source's slice.
function sliceText(src) {
  const t = T.cachedText(src.key);
  if (t == null) return null;
  let s = t;
  if (src.slice?.[0]) {
    const a = s.search(new RegExp(src.slice[0], 'i'));
    if (a >= 0) s = s.slice(a);
  }
  if (src.slice?.[1]) {
    const b = s.search(new RegExp(src.slice[1], 'i'));
    if (b >= 0) s = s.slice(0, b);
  }
  return s;
}

function hits(key, qid, drafts) {
  const src = drafts.flatMap((d) => d.sources).find((s) => s.key === key);
  const t = sliceText(src ?? { key });
  if (t == null) return console.log('missing');
  const flat = t.replace(/\s+/g, ' ');
  for (const term of TERMS[qid]) {
    const re = new RegExp(term, 'gi');
    for (const m of flat.matchAll(re))
      console.log(
        `${qid} /${term}/ …${flat.slice(Math.max(0, m.index - 120), m.index + 160)}…`,
      );
  }
}

const limitFor = (n) =>
  n >= 2000
    ? Math.min(800, Math.max(400, Math.floor(n * 0.05)))
    : Math.max(25, Math.floor(n * 0.1));

function check(drafts) {
  const problems = [];
  const texts = drafts.flatMap((d) => d.texts);
  const sources = drafts.flatMap((d) => d.sources);
  const srcBy = new Map(sources.map((s) => [s.key, s]));
  const textBy = new Map(texts.map((t) => [t.id, t]));
  const perQuote = [];
  const quoted = new Map(); // text id -> Set of normalised quotes
  const passagesOf = (rec) => [
    ...(rec.passages ?? []),
    ...(rec.evidence ?? []),
  ];
  const allRecs = drafts.flatMap((d) => [
    ...d.cells.map((c) => ({ ...c, tag: `${c.text}:${c.question}` })),
    ...(d.published ?? []).map((p) => ({ ...p, tag: `published:${p.text}` })),
    ...(d.supersedes ?? []).map((p) => ({
      ...p,
      tag: `supersedes:${p.newer}`,
    })),
    ...(d.changes ?? []).map((p) => ({ ...p, tag: `change:${p.id}` })),
  ]);
  for (const r of allRecs)
    for (const [i, p] of passagesOf(r).entries()) {
      const tag = `${r.tag} p${i + 1}`;
      const src = srcBy.get(p.source);
      if (!src) {
        problems.push(`${tag}: unknown source ${p.source}`);
        continue;
      }
      if (!p.locator) problems.push(`${tag}: no locator`);
      if (!p.quote && !p.paraphrase)
        problems.push(`${tag}: neither quote nor paraphrase`);
      if (p.quote && p.paraphrase)
        problems.push(`${tag}: both quote and paraphrase`);
      if (!p.quote) continue;
      const w = T.words(p.quote);
      if (w > 50) problems.push(`${tag}: quote of ${w} words`);
      const text = sliceText(src);
      const found =
        text == null ? 'no cached text' : T.quoteFound(p.quote, text);
      if (found !== true) problems.push(`${tag}: not found «${found}»`);
      perQuote.push({
        record: r.tag,
        passage: i + 1,
        source: p.source,
        words: w,
        found: found === true,
      });
      const budgetKey = src.text ?? src.key;
      const set = quoted.get(budgetKey) ?? new Set();
      set.add(T.normalise(p.quote));
      quoted.set(budgetKey, set);
    }
  // Budgets per edition: copies of one edition share its budget (convention C5).
  const budgets = {};
  for (const t of texts) {
    const prim = srcBy.get(t.primary);
    const pt = prim ? sliceText(prim) : null;
    const doc = pt ? T.words(pt) : null;
    const set = [...(quoted.get(t.id) ?? [])];
    // A quote contained in another quote of the same edition adds nothing.
    const counted = set.filter(
      (q) => !set.some((o) => o !== q && o.includes(q)),
    );
    const used = counted.reduce((n, q) => n + T.words(q), 0);
    const limit = doc == null ? null : limitFor(doc);
    budgets[t.id] = {
      documentWords: doc,
      limit,
      used,
      planned: t.budget ?? null,
    };
    if (doc == null && used)
      problems.push(`${t.id}: no primary text for budget`);
    else if (limit != null && used > limit)
      problems.push(`${t.id}: ${used} quoted words over limit ${limit}`);
  }
  // Structure.
  const seen = new Set();
  for (const d of drafts)
    for (const c of d.cells) {
      const tag = `${c.text}:${c.question}`;
      const t = textBy.get(c.text);
      if (!t) problems.push(`${tag}: unknown text`);
      if (seen.has(tag)) problems.push(`${tag}: duplicate cell`);
      seen.add(tag);
      if (!STATUSES.includes(c.status))
        problems.push(`${tag}: status ${c.status}`);
      if (['stated', 'partly'].includes(c.status) && !c.passages?.length)
        problems.push(`${tag}: no passages`);
      if (c.status === 'not-found' && !c.search?.read)
        problems.push(`${tag}: no search`);
      if (['not-applicable', 'not-retrieved'].includes(c.status) && !c.note)
        problems.push(`${tag}: no note`);
      for (const p of c.passages ?? [])
        if (
          t &&
          !t.expressions.includes(p.source) &&
          !(c.readWith ?? []).includes(p.source)
        )
          problems.push(
            `${tag}: passage from ${p.source}, not an expression of the text`,
          );
      const prose = [
        c.note,
        ...(c.search?.setAside ?? []).map((s) => s.reason),
      ].join(' ');
      const m = prose.match(LOADED);
      if (m) problems.push(`${tag}: loaded word «${m[0]}»`);
    }
  for (const t of texts) {
    if (t.status === 'dropped') continue;
    for (const q of KIND_Q[t.kind] ?? [])
      if (!seen.has(`${t.id}:${q}`))
        problems.push(`${t.id}:${q}: missing cell`);
    for (const e of t.expressions)
      if (!srcBy.has(e))
        problems.push(`${t.id}: expression ${e} has no source`);
  }
  for (const s of sources) {
    const m = T.meta(s.key);
    if (!m) problems.push(`${s.key}: not in cache`);
    else if (m.httpStatus !== 200)
      problems.push(`${s.key}: HTTP ${m.httpStatus}`);
  }
  return { problems, perQuote, budgets };
}

function absenceCoverage(drafts) {
  const srcBy = new Map(
    drafts.flatMap((d) => d.sources).map((s) => [s.key, s]),
  );
  const textBy = new Map(drafts.flatMap((d) => d.texts).map((t) => [t.id, t]));
  const out = [];
  for (const d of drafts)
    for (const c of d.cells) {
      if (c.status !== 'not-found') continue;
      const t = textBy.get(c.text);
      const src = srcBy.get(t.primary);
      const flat = (sliceText(src) ?? '').replace(/\s+/g, ' ');
      const terms = c.search?.terms ?? TERMS[c.question];
      const n = terms.reduce(
        (k, term) => k + [...flat.matchAll(new RegExp(term, 'gi'))].length,
        0,
      );
      out.push({
        cell: `${c.text}:${c.question}`,
        source: t.primary,
        terms,
        matches: n,
        setAside: c.search?.setAside?.length ?? 0,
        flag:
          n > 0 && !(c.search?.setAside?.length || c.search?.matchesNote)
            ? 'matches without set-aside or note'
            : null,
      });
    }
  return out;
}

const cmd = process.argv[2];
if (cmd === 'hits') hits(process.argv[3], process.argv[4], loadDrafts());
else if (cmd === 'check') {
  const drafts = loadDrafts(process.argv[3]);
  const r = check(drafts);
  console.log(r.problems.length ? r.problems.join('\n') : 'no problems');
  for (const [k, v] of Object.entries(r.budgets))
    console.log(
      `${k}: ${v.used} of ${v.limit} (text ${v.documentWords} words)`,
    );
  for (const a of absenceCoverage(drafts))
    if (a.flag)
      console.log(`absence ${a.cell}: ${a.matches} matches, ${a.flag}`);
} else if (cmd === 'all') {
  const { merge, verify, render } = await import('./render.mjs');
  const drafts = loadDrafts();
  const pack = merge(drafts, Q);
  write('pack.json', pack);
  const r = check(drafts);
  write('verification.json', verify(pack, r, absenceCoverage(drafts)));
  writeFileSync(join(DIR, 'pack.md'), render(pack, Q, r));
  console.log(`${pack.cells.length} cells; ${r.problems.length} problems`);
  if (r.problems.length) console.log(r.problems.join('\n'));
} else console.log('commands: hits check all');
