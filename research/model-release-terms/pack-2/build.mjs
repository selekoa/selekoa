// Build steps for research/model-release-terms/pack-2 (licences). Adapted from
// Pack 1's build.mjs; reuses Pack 1's tools.mjs and its text cache.
// Usage (from the repository root):
//   node research/model-release-terms/pack-2/build.mjs hits <sourceKey> <Qnn>   matches of the standard terms
//   node research/model-release-terms/pack-2/build.mjs check [group]              quotes, budgets, structure
//   node research/model-release-terms/pack-2/build.mjs all                        merge, verify, render
// Corrections are made in drafts/<group>.json, never in pack.json.
//
// What Pack 2 adds to Pack 1's checks:
// - licence texts get every question (19);
// - a cell may be read with an admitted usage-policy edition (`readWith`, a
//   Pack 1 or supplement text id). Its policy passages come from that
//   edition's own sources and must repeat a passage of the policy's own cell
//   (`policyCell`), so they add no new quotation of the policy;
// - a cell of a licence already in the dataset may cite existing claims
//   (`cites`); its passages reuse those claims' evidence (`evidence` id),
//   which must exist with the same quote, so nothing is recorded twice;
// - budgets for texts already in the dataset count the dataset's existing
//   quotations of the same source as well as the pack's.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

process.argv.splice(2, 0, 'none');
const T = await import('../pack-1/tools.mjs');
process.argv.splice(2, 1);
const { TERMS } = await import('./terms.mjs');

const DIR = dirname(fileURLToPath(import.meta.url));
const ROOT = join(DIR, '..', '..', '..');
const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
const write = (name, obj) =>
  writeFileSync(join(DIR, name), JSON.stringify(obj, null, 2) + '\n');
const Q = readJson(join(DIR, '..', 'questions.json'));
const KIND_Q = Object.fromEntries(
  ['licence', 'policy', 'qualifying statement'].map((k) => [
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
export const GROUP_ORDER = [
  'meta',
  'google',
  'mistral',
  'alibaba',
  'deepseek',
  'openai',
  'xai',
  'cohere',
  'microsoft',
  'shared',
  'tencent',
  '01ai',
  'stepfun',
  'minimax',
  'moonshot',
  'iflytek',
  'shlab',
];
const LOADED =
  /\b(strict|stringent|weak(?:en|ened|er)?|tough|lax|landmark|loophole|sweeping|toothless|robust|notably|merely|first-ever|pioneering|more open|less open|loosen|tighten|permissive|restrictive)/i;

// Admitted policy editions (Pack 1 and its supplement), for `readWith`.
export function loadPolicies() {
  const packs = ['pack-1', 'pack-1-supplement'].map((p) =>
    readJson(join(DIR, '..', p, 'pack.json')),
  );
  return {
    texts: new Map(packs.flatMap((p) => p.texts).map((t) => [t.id, t])),
    sources: new Map(packs.flatMap((p) => p.sources).map((s) => [s.key, s])),
    cells: new Map(packs.flatMap((p) => p.cells).map((c) => [c.id, c])),
  };
}
// The dataset's claims and evidence, for cells that cite existing records.
export function loadDataset() {
  const arr = (f, k) => {
    const j = readJson(join(ROOT, 'data', f));
    return Array.isArray(j) ? j : j[k];
  };
  return {
    claims: new Map(arr('claims.json', 'claims').map((c) => [c.id, c])),
    evidence: arr('evidence.json', 'evidence'),
    sources: new Map(arr('sources.json', 'sources').map((s) => [s.id, s])),
    entities: new Map(arr('entities.json', 'entities').map((e) => [e.id, e])),
  };
}

export function loadDrafts(only) {
  return readdirSync(join(DIR, 'drafts'))
    .filter((f) => f.endsWith('.json'))
    .map((f) => readJson(join(DIR, 'drafts', f)))
    .filter((d) => !only || d.group === only)
    .sort(
      (a, b) => GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group),
    );
}

// The licence text of a source: its cached text cut at the source's slice.
export function sliceText(src) {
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

// Words of a text for its budget: Chinese characters count one each.
const wordsOf = (s) => {
  const han = (s.match(/\p{Script=Han}/gu) ?? []).length;
  return T.words(s.replace(/\p{Script=Han}/gu, ' ')) + han;
};
export const limitFor = (n) =>
  n >= 2000
    ? Math.min(800, Math.max(400, Math.floor(n * 0.05)))
    : Math.max(25, Math.floor(n * 0.1));

export function check(drafts) {
  const problems = [];
  const P = loadPolicies();
  const D = loadDataset();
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
    ...(d.releases ?? []).map((p) => ({ ...p, tag: `release:${p.id}` })),
  ]);
  for (const r of allRecs)
    for (const [i, p] of passagesOf(r).entries()) {
      const tag = `${r.tag} p${i + 1}`;
      const policySrc = P.sources.get(p.source);
      const src = srcBy.get(p.source) ?? policySrc;
      if (!src) {
        problems.push(`${tag}: unknown source ${p.source}`);
        continue;
      }
      if (!p.locator) problems.push(`${tag}: no locator`);
      if (!p.quote && !p.paraphrase)
        problems.push(`${tag}: neither quote nor paraphrase`);
      if (p.quote && p.paraphrase)
        problems.push(`${tag}: both quote and paraphrase`);
      // A passage of an admitted policy repeats a passage of its own cell.
      if (!srcBy.has(p.source)) {
        if (!r.readWith || policySrc.text !== r.readWith)
          problems.push(
            `${tag}: policy source ${p.source} without a matching readWith`,
          );
        const pc = P.cells.get(r.policyCell ?? '');
        if (!pc || pc.text !== r.readWith)
          problems.push(`${tag}: policyCell ${r.policyCell} not of readWith`);
        else if (
          p.quote &&
          !(pc.passages ?? []).some(
            (x) => x.quote && T.normalise(x.quote) === T.normalise(p.quote),
          )
        )
          problems.push(`${tag}: policy quote not in ${r.policyCell}`);
      }
      if (p.evidence) {
        const ev = D.evidence.find((e) => e.id === p.evidence);
        if (!ev)
          problems.push(`${tag}: unknown dataset evidence ${p.evidence}`);
        else if (
          p.quote &&
          T.normalise(ev.passage ?? '') !== T.normalise(p.quote)
        )
          problems.push(`${tag}: quote differs from evidence ${p.evidence}`);
      }
      if (!p.quote) continue;
      const w = wordsOf(p.quote);
      if (w > 50) problems.push(`${tag}: quote of ${w} words`);
      const text = sliceText(src);
      // CJK text: whitespace next to a Han character or CJK punctuation is
      // line wrapping, not a word space, and is ignored.
      const cjk = (x) =>
        x.replace(
          /\s+(?=[\p{Script=Han}\u3000-\u303f\uff00-\uffef])|(?<=[\p{Script=Han}\u3000-\u303f\uff00-\uffef])\s+/gu,
          '',
        );
      let found = text == null ? 'no cached text' : T.quoteFound(p.quote, text);
      if (found !== true && text != null && /\p{Script=Han}/u.test(p.quote))
        found = T.quoteFound(cjk(p.quote), cjk(text));
      if (found !== true) problems.push(`${tag}: not found «${found}»`);
      perQuote.push({
        record: r.tag,
        passage: i + 1,
        source: p.source,
        words: w,
        found: found === true,
        reused: p.evidence
          ? `dataset evidence ${p.evidence}`
          : srcBy.has(p.source)
            ? null
            : `policy cell ${r.policyCell}`,
      });
      if (!srcBy.has(p.source)) continue; // counted in the policy's budget
      const budgetKey = src.text ?? src.key;
      const set = quoted.get(budgetKey) ?? new Set();
      set.add(T.normalise(p.quote));
      quoted.set(budgetKey, set);
    }
  // Quotations the dataset already holds from a text's sources count too.
  for (const s of sources) {
    if (!s.datasetSource) continue;
    if (!D.sources.has(s.datasetSource))
      problems.push(`${s.key}: unknown dataset source ${s.datasetSource}`);
    const set = quoted.get(s.text) ?? new Set();
    for (const e of D.evidence)
      if (e.sourceId === s.datasetSource && e.passageType === 'quote')
        set.add(T.normalise(e.passage));
    quoted.set(s.text, set);
  }
  // Budgets per edition: copies of one edition share its budget (convention C5).
  const budgets = {};
  for (const t of texts) {
    const prim = srcBy.get(t.primary);
    const pt = prim ? sliceText(prim) : null;
    const doc = pt ? wordsOf(pt) : null;
    const set = [...(quoted.get(t.id) ?? [])];
    const counted = set.filter(
      (q) => !set.some((o) => o !== q && o.includes(q)),
    );
    const used = counted.reduce((n, q) => n + wordsOf(q), 0);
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
      if (c.readWith) {
        if (!P.texts.has(c.readWith))
          problems.push(`${tag}: readWith ${c.readWith} is not admitted`);
        if (!(t?.readWith ?? []).includes(c.readWith))
          problems.push(`${tag}: readWith ${c.readWith} not paired with text`);
        if (
          ['stated', 'partly'].includes(c.status) &&
          !(c.passages ?? []).some(
            (p) => P.sources.get(p.source)?.text === c.readWith,
          )
        )
          problems.push(`${tag}: read with a policy but cites none of it`);
      }
      for (const x of c.cites ?? [])
        if (!D.claims.has(x.claim))
          problems.push(`${tag}: cites unknown claim ${x.claim}`);
        else if (D.claims.get(x.claim).subject !== t?.datasetDocument)
          problems.push(
            `${tag}: cited claim ${x.claim} is of another document`,
          );
      for (const p of c.passages ?? [])
        if (
          t &&
          !t.expressions.includes(p.source) &&
          P.sources.get(p.source)?.text !== c.readWith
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
    for (const rw of t.readWith ?? [])
      if (!P.texts.has(rw))
        problems.push(`${t.id}: readWith ${rw} is not admitted`);
    if (t.datasetDocument && !D.entities.has(t.datasetDocument))
      problems.push(`${t.id}: unknown dataset document ${t.datasetDocument}`);
  }
  for (const s of sources) {
    const m = T.meta(s.key);
    if (!m) problems.push(`${s.key}: not in cache`);
    else if (m.httpStatus !== 200)
      problems.push(`${s.key}: HTTP ${m.httpStatus}`);
  }
  return { problems, perQuote, budgets };
}

export function absenceCoverage(drafts) {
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
} else if (cmd && cmd !== 'none' && existsSync(DIR))
  console.log('commands: hits check all');
