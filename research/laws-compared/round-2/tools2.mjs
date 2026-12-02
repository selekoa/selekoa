// Tooling for the second round of the Laws compared pack (research/laws-compared/round-2).
// It reuses the quotation matcher of ../tools.mjs and adds what round 2 needs:
// word counts for Korean (spaced words) and Japanese (characters, as for Chinese),
// a second, independent retrieval of every source, and a check of every quotation
// against both retrievals.
//
// Usage (from the repository root):
//   node research/laws-compared/round-2/tools2.mjs fetch <key> <url> [--second]
//   node research/laws-compared/round-2/tools2.mjs text|grep <key> [regex] [--second]
//   node research/laws-compared/round-2/tools2.mjs sources        # fill drafts/sources.json from the cache
//   node research/laws-compared/round-2/tools2.mjs refetch        # second retrieval of every source
//   node research/laws-compared/round-2/tools2.mjs checkcells <draft.json>
//   node research/laws-compared/round-2/tools2.mjs merge | verify | render | brief <date> | all [date]
// Retrieved bodies stay in the ignored .local/laws-compared/ folder: first
// retrievals in doc/ (shared with round 1), second retrievals in doc-2/.
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';

const saved = process.argv[2];
process.argv[2] = 'none';
const T = await import('../tools.mjs');
process.argv[2] = saved;

const DIR = dirname(fileURLToPath(import.meta.url));
const ROOT = join(DIR, '..', '..', '..');
const CACHE1 = join(ROOT, '.local', 'laws-compared', 'doc');
const CACHE2 = join(ROOT, '.local', 'laws-compared', 'doc-2');
const DRAFTS = join(DIR, 'drafts');
const SOURCES = join(DRAFTS, 'sources.json');
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36';
const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
const writeJson = (p, o) => writeFileSync(p, JSON.stringify(o, null, 2) + '\n');
const sha256 = (b) => createHash('sha256').update(b).digest('hex');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- word counts ----------
const HANGUL = /\p{Script=Hangul}/u;
const HANKANA = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu;
/** Script of a passage: 'ko' (spaced words), 'cj' (characters) or 'latin'. */
export function scriptOf(s) {
  if (HANGUL.test(s)) return 'ko';
  if ((s.match(HANKANA) ?? []).length) return 'cj';
  return 'latin';
}
/** Words as the editorial policy counts them: Chinese and Japanese by character. */
export function words2(s) {
  const k = scriptOf(s);
  if (k === 'cj') return (s.match(HANKANA) ?? []).length;
  return s.trim().split(/\s+/).filter(Boolean).length;
}
const quoteMax = (s) => (scriptOf(s) === 'cj' ? 100 : 50);
const budget = (doc) =>
  doc >= 2000
    ? Math.min(800, Math.max(400, Math.floor(doc * 0.05)))
    : Math.max(25, Math.floor(doc * 0.1));

// ---------- retrieval ----------
const ENT = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  mdash: '—',
  ndash: '–',
  hellip: '…',
  rsquo: '’',
  lsquo: '‘',
  rdquo: '”',
  ldquo: '“',
  sect: '§',
  middot: '·',
};
function htmlToText(html) {
  return html
    .replace(/<(script|style|noscript)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<br\s*\/?>|<\/(p|div|li|h\d|blockquote|tr|td|th|dd|dt)>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&#x([0-9a-f]+);/gi, (_, h) =>
      String.fromCodePoint(parseInt(h, 16)),
    )
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? m)
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s*\n+/g, '\n\n');
}
export function textOf(key, second = false) {
  const base = join(second ? CACHE2 : CACHE1, key);
  if (existsSync(base + '.txt')) return readFileSync(base + '.txt', 'utf8');
  if (existsSync(base + '.html')) {
    let buf = readFileSync(base + '.html');
    if (buf[0] === 0x1f && buf[1] === 0x8b) buf = gunzipSync(buf);
    let s = buf.toString('utf8');
    if (s.startsWith('<?xml')) s = s.replace(/>\s*</g, '> <');
    return htmlToText(s);
  }
  return null;
}
export function metaOf(key, second = false) {
  const p = join(second ? CACHE2 : CACHE1, key + '.json');
  return existsSync(p) ? readJson(p) : null;
}
async function fetchDoc(key, url, second = false, extra = []) {
  const cache = second ? CACHE2 : CACHE1;
  mkdirSync(cache, { recursive: true });
  const tmp = join(cache, `${key}.download`);
  let status = 0;
  let finalUrl = url;
  let type = '';
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const out = execFileSync(
        'curl',
        [
          '-sS',
          '-L',
          '--compressed',
          '-m',
          '180',
          '-A',
          UA,
          '-H',
          'Accept-Language: ko,ja,zh,en;q=0.8',
          // leg.colorado.gov answers 406 to curl's default Accept header.
          '-H',
          'Accept: text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          ...extra,
          '-o',
          tmp,
          '-w',
          '%{http_code}\t%{url_effective}\t%{content_type}',
          url,
        ],
        { encoding: 'utf8' },
      );
      [status, finalUrl, type] = out.split('\t');
      status = Number(status);
      if (status !== 429 && status < 500 && status !== 0) break;
    } catch (e) {
      console.log(`attempt ${attempt + 1} failed: ${e.message.split('\n')[0]}`);
    }
    await sleep(10000 * (attempt + 1));
  }
  if (!existsSync(tmp)) throw new Error(`no response: ${url}`);
  const buf = readFileSync(tmp);
  const isPdf =
    type.includes('pdf') || buf.subarray(0, 5).toString() === '%PDF-';
  const raw = join(cache, `${key}.${isPdf ? 'pdf' : 'html'}`);
  for (const ext of ['pdf', 'html', 'txt'])
    if (existsSync(join(cache, `${key}.${ext}`)))
      rmSync(join(cache, `${key}.${ext}`));
  writeFileSync(raw, buf);
  rmSync(tmp);
  if (isPdf)
    try {
      execFileSync(
        'pdftotext',
        ['-enc', 'UTF-8', '-layout', raw, join(cache, `${key}.txt`)],
        {
          stdio: 'ignore',
        },
      );
    } catch {
      console.log(`${key}: pdftotext failed`);
    }
  const meta = {
    key,
    requestedUrl: url,
    finalUrl,
    httpStatus: status,
    contentType: type,
    bytes: buf.length,
    sha256: sha256(buf),
    retrievedAt: new Date().toISOString(),
  };
  writeFileSync(join(cache, `${key}.json`), JSON.stringify(meta, null, 2));
  const text = textOf(key, second) ?? '';
  console.log(
    `${key}${second ? ' (second)' : ''}: HTTP ${status}, ${buf.length} bytes, ${isPdf ? 'pdf' : 'html'}, ${words2(text)} words, sha ${meta.sha256.slice(0, 12)}`,
  );
  await sleep(5000);
}

function grep(key, pattern, second) {
  const t = textOf(key, second);
  if (t == null) return console.log('missing');
  const ps = t.split('\f');
  const re = new RegExp(pattern, 'giu');
  ps.forEach((p, i) => {
    const flat = p.replace(/\s+/g, ' ');
    let last = -Infinity;
    for (const m of flat.matchAll(re)) {
      if (m.index - last < 300) continue;
      last = m.index;
      const where = ps.length > 1 ? ` PDF p. ${i + 1}` : '';
      console.log(
        `[${key}${where}] …${flat.slice(Math.max(0, m.index - 200), m.index + 300)}…\n`,
      );
    }
  });
}

// ---------- registry ----------
// drafts/sources.json holds hand-written fields (key, url, title, publisher,
// language, version, role, documentWords basis); `sources` adds the retrieval
// record of both retrievals and the archive listing.
async function sourcesCmd() {
  const reg = readJson(SOURCES);
  for (const s of reg) {
    const m1 = metaOf(s.key);
    const m2 = metaOf(s.key, true);
    if (m1)
      Object.assign(s, {
        httpStatus: m1.httpStatus,
        sha256: m1.sha256,
        bytes: m1.bytes,
        retrievedAt: m1.retrievedAt.slice(0, 10),
      });
    if (m2)
      s.secondRetrieval = {
        retrievedAt: m2.retrievedAt.slice(0, 10),
        httpStatus: m2.httpStatus,
        sha256: m2.sha256,
        sameBytes: m1 ? m1.sha256 === m2.sha256 : null,
      };
    const t = textOf(s.key);
    if (t && !s.documentWords?.fixed)
      s.documentWords = {
        count: words2(t.replace(/\s+/g, ' ')),
        basis:
          s.documentWords?.basis ??
          (scriptOf(t) === 'cj'
            ? 'Han and kana characters in the extracted text of the first retrieval, counted by tools2.mjs (page chrome included, so an over-count).'
            : 'Whitespace-separated words in the extracted text of the first retrieval, counted by tools2.mjs (page chrome included, so an over-count).'),
      };
    if (!s.archive) {
      try {
        const out = execFileSync(
          'curl',
          [
            '-sS',
            '-m',
            '60',
            '-A',
            UA,
            `https://archive.org/wayback/available?url=${encodeURIComponent(s.url)}`,
          ],
          { encoding: 'utf8' },
        );
        const snap = JSON.parse(out)?.archived_snapshots?.closest;
        s.archive = snap?.available
          ? {
              capture: snap.url,
              capturedAt: `${snap.timestamp.slice(0, 4)}-${snap.timestamp.slice(4, 6)}-${snap.timestamp.slice(6, 8)}`,
              via: `Internet Archive availability API, ${new Date().toISOString().slice(0, 10)}`,
              checked: false,
            }
          : {
              capture: null,
              via: `Internet Archive availability API lists no capture, ${new Date().toISOString().slice(0, 10)}`,
            };
      } catch (e) {
        s.archive = {
          capture: null,
          via: `availability API failed: ${e.message.split('\n')[0]}`,
        };
      }
      await sleep(4000);
    }
  }
  writeJson(SOURCES, reg);
  console.log(`sources.json: ${reg.length} sources`);
}
async function refetch(only) {
  for (const s of readJson(SOURCES)) {
    if (only && s.key !== only) continue;
    if (s.noRefetch) {
      console.log(`${s.key}: ${s.noRefetch}`);
      continue;
    }
    await fetchDoc(s.key, s.fetchUrl ?? s.url, true, s.curlExtra ?? []);
    await sleep(5000);
  }
}

// ---------- drafts ----------
const STATUSES = [
  'stated',
  'partly',
  'not-found',
  'not-applicable',
  'not-retrieved',
];
const LOADED =
  /\b(strict|stringent|weak|tough|lax|landmark|groundbreaking|historic|sweeping|toothless|robust|comprehensive|notably|merely|only a|first-ever|pioneering)\b/i;
function loadDraft(file) {
  return readJson(join(DRAFTS, file));
}
function draftFiles() {
  return readdirSync(DRAFTS)
    .filter(
      (f) =>
        f.endsWith('.json') &&
        !['sources.json', 'instruments.json', 'integrator.json'].includes(f),
    )
    .sort();
}

/** Checks every passage against both retrievals; returns problems and per-source use. */
function checkPassages(passages, sources) {
  const by = new Map(sources.map((s) => [s.key, s]));
  const problems = [];
  const perQuote = [];
  const used = new Map();
  for (const p of passages) {
    const s = by.get(p.source);
    if (!s) {
      problems.push(`${p.id}: unknown source ${p.source}`);
      continue;
    }
    if (!p.locator) problems.push(`${p.id}: no locator`);
    if (p.paraphrase) continue;
    const w = words2(p.quote);
    if (w > quoteMax(p.quote)) problems.push(`${p.id}: quote of ${w} words`);
    if (scriptOf(p.quote) !== 'latin' && !p.translation)
      problems.push(`${p.id}: quotation without translation`);
    const res = [false, true].map((second) => {
      const t = textOf(s.key, second);
      if (t == null) return null;
      return T.quoteFound(p.quote, t) === true;
    });
    if (res[0] !== true)
      problems.push(`${p.id}: not found in first retrieval of ${s.key}`);
    if (res[1] === false)
      problems.push(`${p.id}: not found in second retrieval of ${s.key}`);
    if (res[1] === null && !s.noRefetch)
      problems.push(`${p.id}: no second retrieval of ${s.key}`);
    perQuote.push({
      id: p.id,
      source: p.source,
      words: w,
      first: res[0],
      second: res[1],
    });
    const set = used.get(p.source) ?? new Set();
    set.add(T.normalise(p.quote));
    used.set(p.source, set);
  }
  const perSource = {};
  for (const [key, set] of used) {
    // A quote contained in another quote of the same source adds nothing.
    const arr = [...set];
    const uniq = arr.filter((q) => !arr.some((o) => o !== q && o.includes(q)));
    const total = uniq.reduce((n, q) => n + words2(q), 0);
    const doc = by.get(key).documentWords?.count ?? null;
    const limit = doc == null ? null : budget(doc);
    perSource[key] = { quoted: total, documentWords: doc, limit };
    if (doc == null) problems.push(`${key}: documentWords missing`);
    else if (total > limit)
      problems.push(`${key}: ${total} quoted words over limit ${limit}`);
  }
  return { problems, perQuote, perSource };
}
function cellPassages(cells) {
  return cells.flatMap((c) =>
    (c.passages ?? []).map((p, i) => ({
      id: `${c.instrument}:${c.question}#${i + 1}`,
      ...p,
    })),
  );
}
function checkcells(file) {
  const d = loadDraft(file.replace(/^.*[\\/]/, ''));
  const r = checkPassages(cellPassages(d.cells), readJson(SOURCES));
  const struct = structural(
    d.cells,
    readJson(join(DRAFTS, 'instruments.json')).instruments.filter((i) =>
      d.cells.some((c) => c.instrument === i.id),
    ),
  );
  const all = r.problems.concat(struct);
  console.log(all.length ? all.join('\n') : 'no problems');
  for (const [k, v] of Object.entries(r.perSource))
    console.log(
      `${k}: ${v.quoted} of limit ${v.limit} (document ${v.documentWords})`,
    );
  const counts = {};
  for (const c of d.cells) counts[c.status] = (counts[c.status] ?? 0) + 1;
  console.log(JSON.stringify(counts));
}
function structural(cells, instruments) {
  const Q = readJson(join(DIR, '..', 'questions.json')).questions.map(
    (q) => q.id,
  );
  const problems = [];
  for (const i of instruments)
    for (const q of Q) {
      const n = cells.filter(
        (c) => c.instrument === i.id && c.question === q,
      ).length;
      if (n !== 1) problems.push(`${i.id}:${q}: ${n} cells`);
    }
  for (const c of cells) {
    const id = `${c.instrument}:${c.question}`;
    if (!STATUSES.includes(c.status))
      problems.push(`${id}: unknown status ${c.status}`);
    if (['stated', 'partly'].includes(c.status) && !c.passages?.length)
      problems.push(`${id}: ${c.status} without a passage`);
    if (c.status === 'not-found' && !c.search?.terms?.length)
      problems.push(`${id}: not-found without search terms`);
    if (c.status === 'not-applicable' && !c.note)
      problems.push(`${id}: not-applicable without a reason`);
    if (
      c.held &&
      (c.held.preparerStatus !== c.status ||
        !STATUSES.includes(c.held.checkerStatus) ||
        !c.held.checkerReason ||
        !c.held.preparerReason)
    )
      problems.push(`${id}: held without both statuses and reasons`);
    const prose = [c.note, ...(c.passages ?? []).map((p) => p.translation)]
      .filter(Boolean)
      .join(' ');
    const m = prose.match(LOADED);
    if (m) problems.push(`${id}: loaded word «${m[0]}»`);
  }
  return problems;
}

// ---------- merge, verify, render ----------
function merge() {
  const Q = readJson(join(DIR, '..', 'questions.json'));
  const { instruments } = readJson(join(DRAFTS, 'instruments.json'));
  const integ = readJson(join(DRAFTS, 'integrator.json'));
  const drafts = draftFiles().map((f) => ({
    g: f.replace(/\.json$/, ''),
    ...loadDraft(f),
  }));
  const qOrder = Q.questions.map((q) => q.id);
  const iOrder = instruments.map((i) => i.id);
  const cells = drafts
    .flatMap((d) => d.cells.map((c) => ({ ...c, group: d.g })))
    .sort(
      (a, b) =>
        iOrder.indexOf(a.instrument) - iOrder.indexOf(b.instrument) ||
        qOrder.indexOf(a.question) - qOrder.indexOf(b.question),
    )
    .map((c) => ({ id: `${c.instrument}:${c.question}`, ...c }));
  const standing = new Map(
    (integ.standing ?? []).map((s) => [s.instrument, s]),
  );
  const pack = {
    title:
      'Laws compared, second round: Korea, Japan, China (deep synthesis, recommendation algorithms), Colorado',
    status:
      'Candidate research pack outside application data. Machine-prepared by one model family (Claude); checked blind by another family (Codex, 2026-11-19) and adjudicated (2026-11-20); cells where the families disagree and the preparer did not apply the checker’s status are marked held. Not editorially accepted; no human review.',
    prepared: integ.prepared,
    questionSet: '../questions.json',
    instruments: instruments.map((i) => ({
      ...i,
      standingEvidence: standing.get(i.id) ?? null,
    })),
    sources: readJson(SOURCES),
    cells,
    findings: integ.findings ?? [],
    candidates: integ.candidates ?? [],
    omissions: drafts.flatMap((d) =>
      (d.omissions ?? []).map((o) => ({ group: d.g, text: o })),
    ),
    retrievalFailures: drafts.flatMap((d) =>
      (d.retrievalFailures ?? []).map((o) => ({ group: d.g, text: o })),
    ),
    openQuestions: drafts.flatMap((d) =>
      (d.openQuestions ?? []).map((o) => ({ group: d.g, text: o })),
    ),
  };
  writeJson(join(DIR, 'pack.json'), pack);
  console.log(
    `pack.json: ${cells.length} cells, ${instruments.length} instruments`,
  );
}
function allPassages(pack) {
  const out = cellPassages(pack.cells);
  for (const i of pack.instruments)
    (i.standingEvidence?.passages ?? []).forEach((p, k) =>
      out.push({ id: `standing:${i.id}#${k + 1}`, ...p }),
    );
  for (const f of pack.findings)
    (f.passages ?? []).forEach((p, k) =>
      out.push({ id: `finding:${f.id}#${k + 1}`, ...p }),
    );
  return out;
}
function verify() {
  const pack = readJson(join(DIR, 'pack.json'));
  const passages = allPassages(pack);
  const r = checkPassages(passages, pack.sources);
  const struct = structural(pack.cells, pack.instruments);
  const budgetProblems = r.problems.filter((p) => /over limit/.test(p));
  const problems = r.problems
    .filter((p) => !/over limit/.test(p))
    .concat(struct);
  const v = {
    checkedAt: new Date().toISOString().slice(0, 10),
    method:
      'tools2.mjs verify: every quoted passage (cells, standing records, findings) is matched against the extracted text of two separate retrievals of its source (doc/ and doc-2/ in the ignored cache), after the normalisation of ../tools.mjs (Unicode compatibility forms, quotes, dashes, whitespace; Chinese and Japanese also without whitespace); "…" joins fragments that must occur in order. Words are counted as spaced words for English and Korean and as Han and kana characters for Chinese and Japanese. Limits: 50 words a quote (100 characters for Chinese and Japanese) and the editorial policy’s per-source budget, from the source’s own documentWords. Structural checks: one cell per instrument and question, a passage for each stated and partly cell, search terms for each not-found cell, a reason for each not-applicable cell, a translation for each non-English quotation, and a scan of notes for characterising words.',
    counts: {
      instruments: pack.instruments.length,
      cells: pack.cells.length,
      byStatus: Object.fromEntries(
        STATUSES.map((s) => [
          s,
          pack.cells.filter((c) => c.status === s).length,
        ]),
      ),
      passages: passages.length,
      quoted: r.perQuote.length,
      matchedInBoth: r.perQuote.filter((q) => q.first && q.second).length,
    },
    sameBytesInBothRetrievals: Object.fromEntries(
      pack.sources.map((s) => [s.key, s.secondRetrieval?.sameBytes ?? null]),
    ),
    problems,
    budgetOverruns: budgetProblems,
    perSource: r.perSource,
    quotes: r.perQuote,
  };
  writeJson(join(DIR, 'verification.json'), v);
  console.log(
    `verification.json: ${v.counts.matchedInBoth}/${v.counts.quoted} quotes matched in both retrievals; ${problems.length} problems, ${budgetProblems.length} budget overruns`,
  );
  for (const p of problems.concat(budgetProblems)) console.log(' -', p);
}
const SYMBOL = {
  stated: '●',
  partly: '◐',
  'not-found': '○',
  'not-applicable': '–',
  'not-retrieved': '?',
};
const esc = (s) => String(s ?? '').replace(/\|/g, '\\|');
function render() {
  const pack = readJson(join(DIR, 'pack.json'));
  const Q = readJson(join(DIR, '..', 'questions.json'));
  const src = new Map(pack.sources.map((s) => [s.key, s]));
  const L = [`# ${pack.title}`, ''];
  L.push(
    `Generated from \`pack.json\` by \`node research/laws-compared/round-2/tools2.mjs render\`; do not edit by hand. ${pack.status} Prepared ${pack.prepared}. The questions, criteria, legend and “partly” rules are those of the first round ([../questions.json](../questions.json)).`,
    '',
    '## Overview',
    '',
    'Symbols: ● stated, ◐ partly, ○ not found in a stated search, – not applicable, ? not retrieved; “(held)” marks a cell whose status the cross-family checker disputes, held for the maintainer. They record what a passage says against each criterion; they are not scores and are not to be summed.',
    '',
    `| Instrument | ${Q.questions.map((q) => q.id).join(' | ')} |`,
    `| --- | ${Q.questions.map(() => ':-:').join(' | ')} |`,
  );
  for (const i of pack.instruments)
    L.push(
      `| ${esc(i.id)} | ${Q.questions
        .map((q) => {
          const c = pack.cells.find(
            (x) => x.instrument === i.id && x.question === q.id,
          );
          return c ? SYMBOL[c.status] + (c.held ? ' (held)' : '') : '';
        })
        .join(' | ')} |`,
    );
  const passage = (p) => {
    const s = src.get(p.source);
    const t = p.translation ? ` (${p.translation})` : '';
    const body = p.paraphrase
      ? `Paraphrase: ${p.paraphrase}`
      : `“${p.quote}”${t}`;
    return `  > ${body}\n  > — [${s?.title ?? p.source}](${s?.url ?? ''}), ${p.locator}.`;
  };
  for (const i of pack.instruments) {
    L.push(
      '',
      `## ${i.title}`,
      '',
      `**Jurisdiction:** ${i.jurisdiction}. **Standing:** ${i.standing}. ${i.standingNote}`,
      '',
    );
    if (i.versions?.length) {
      L.push('**Versions and related instruments:**', '');
      for (const v of i.versions) L.push(`- ${v}`);
      L.push('');
    }
    for (const p of i.standingEvidence?.passages ?? []) L.push(passage(p), '');
    if (i.standingEvidence?.note) L.push(i.standingEvidence.note, '');
    for (const q of Q.questions) {
      const c = pack.cells.find(
        (x) => x.instrument === i.id && x.question === q.id,
      );
      if (!c) continue;
      L.push(
        `### ${q.id} ${q.short} — ${c.status}${c.held ? ' (held)' : ''}`,
        '',
      );
      if (c.held)
        L.push(
          `**Held for the maintainer.** Preparer: ${c.held.preparerStatus}. ${c.held.preparerReason} Checker: ${c.held.checkerStatus}. ${c.held.checkerReason} _Recommendation:_ ${c.held.recommendation}`,
          '',
        );
      for (const p of c.passages ?? []) L.push(passage(p), '');
      if (c.note) L.push(c.note, '');
      if (c.search) {
        L.push(
          `_Search._ Read: ${c.search.read ?? '—'}. Terms: ${(c.search.terms ?? []).map((t) => `\`${t}\``).join(', ') || '—'}.`,
        );
        for (const a of c.search.setAside ?? [])
          L.push(`- Set aside: ${a.locator}: ${a.reason}`);
        L.push('');
      }
    }
  }
  if (pack.findings.length) {
    L.push('', '## Findings', '');
    for (const f of pack.findings) {
      L.push(`### ${f.id}`, '', f.statement, '');
      for (const p of f.passages ?? []) L.push(passage(p), '');
      if (f.search) {
        L.push(
          `_Search._ Read: ${f.search.read}. Terms: ${f.search.terms.map((t) => `\`${t}\``).join(', ')}.`,
          '',
        );
      }
      if (f.limits) L.push(`_Limits._ ${f.limits}`, '');
    }
  }
  L.push('', '## Other candidates met while searching', '');
  for (const x of pack.candidates)
    L.push(`- **${x.name}.** ${x.decision} ${x.reason}`);
  L.push('', '## Omissions, retrieval failures and open questions', '');
  for (const [h, arr] of [
    ['Omissions', pack.omissions],
    ['Retrieval failures', pack.retrievalFailures],
    ['Open questions', pack.openQuestions],
  ]) {
    L.push(`**${h}.**`, '');
    for (const o of arr) L.push(`- (${o.group}) ${o.text}`);
    L.push('');
  }
  L.push(
    '## Sources',
    '',
    '| Key | Source | Role | Retrieved | HTTP | SHA-256 | Second retrieval | Words | Archive capture |',
    '| --- | --- | --- | --- | --- | --- | --- | --- | --- |',
  );
  for (const s of pack.sources)
    L.push(
      `| ${s.key} | [${esc(s.title)}](${s.url}) | ${esc(s.role)} | ${s.retrievedAt ?? '—'} | ${s.httpStatus ?? '—'} | \`${(s.sha256 ?? '').slice(0, 12)}…\` | ${s.secondRetrieval ? `${s.secondRetrieval.retrievedAt}, ${s.secondRetrieval.sameBytes ? 'same bytes' : 'different bytes'}` : esc(s.noRefetch ?? '—')} | ${s.documentWords?.count ?? '—'} | ${s.archive?.capture ? `[${s.archive.capturedAt}](${s.archive.capture}) (not opened)` : esc(s.archive?.via ?? '—')} |`,
    );
  L.push('', 'Source versions:', '');
  for (const s of pack.sources) L.push(`- **${s.key}.** ${s.version}`);
  writeFileSync(join(DIR, 'pack.md'), L.join('\n') + '\n');
  console.log('pack.md written');
}

const cmd = process.argv[2];
const args = process.argv.slice(3).filter((a) => a !== '--second');
const second = process.argv.includes('--second');
if (cmd === 'fetch') await fetchDoc(args[0], args[1], second);
else if (cmd === 'text') console.log(textOf(args[0], second) ?? 'missing');
else if (cmd === 'grep') grep(args[0], args[1], second);
else if (cmd === 'words') console.log(words2(textOf(args[0], second) ?? ''));
else if (cmd === 'sources') await sourcesCmd();
else if (cmd === 'refetch') await refetch(args[0]);
else if (cmd === 'checkcells') checkcells(args[0]);
else if (cmd === 'merge') merge();
else if (cmd === 'verify') verify();
else if (cmd === 'render') render();
else if (cmd === 'brief') (await import('./brief2.mjs')).brief(args[0]);
else if (cmd === 'all') {
  merge();
  verify();
  render();
} else if (cmd !== 'none')
  console.log(
    'commands: fetch text grep words sources refetch checkcells merge verify render brief all',
  );
