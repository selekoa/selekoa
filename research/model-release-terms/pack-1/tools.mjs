// Candidate pack tooling for research/model-release-terms/pack-1.
// Usage (from the repository root):
//   node research/model-release-terms/pack-1/tools.mjs fetch <key> <url>
//   node research/model-release-terms/pack-1/tools.mjs cdx <url> [from] [to] [limit]
//   node research/model-release-terms/pack-1/tools.mjs text <key>
//   node research/model-release-terms/pack-1/tools.mjs grep <key> <regex>
//   node research/model-release-terms/pack-1/tools.mjs words <key>
//   node research/model-release-terms/pack-1/tools.mjs norm <key>      (writes <key>.norm.txt for diffs)
//   node research/model-release-terms/pack-1/tools.mjs slice <key> <startRegex> <endRegex>
// Retrieved bodies stay in the ignored .local/model-release-terms/ cache; nothing
// retrieved is tracked except addresses, hashes and short quotations.
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';

const DIR = dirname(fileURLToPath(import.meta.url));
export const ROOT = join(DIR, '..', '..', '..');
export const CACHE = join(ROOT, '.local', 'model-release-terms', 'doc');
const UA =
  process.env.FL_UA ||
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36';

export const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function curl(url, out) {
  return execFileSync(
    'curl',
    [
      '-sS',
      '-L',
      '--compressed',
      '-m',
      '120',
      '-A',
      UA,
      '-H',
      'Accept-Language: en',
      '-o',
      out,
      '-w',
      '%{http_code}\t%{url_effective}\t%{content_type}',
      url,
    ],
    { encoding: 'utf8' },
  ).split('\t');
}

async function fetchDoc(key, url) {
  mkdirSync(CACHE, { recursive: true });
  const tmp = join(CACHE, `${key}.download`);
  let status = 0;
  let finalUrl = url;
  let type = '';
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      [status, finalUrl, type] = curl(url, tmp);
      status = Number(status);
      if (status !== 429 && status < 500 && status !== 0) break;
    } catch (e) {
      console.log(`attempt ${attempt + 1} failed: ${e.message.split('\n')[0]}`);
    }
    await sleep(8000 * (attempt + 1));
  }
  if (!existsSync(tmp)) throw new Error(`no response: ${url}`);
  let buf = readFileSync(tmp);
  if (buf[0] === 0x1f && buf[1] === 0x8b) buf = gunzipSync(buf);
  const isPdf =
    type.includes('pdf') || buf.subarray(0, 5).toString() === '%PDF-';
  const isHtml =
    !isPdf &&
    /<html|<!doctype html|<body|<div/i.test(buf.subarray(0, 4000).toString());
  const ext = isPdf ? 'pdf' : isHtml ? 'html' : 'md';
  for (const e of ['pdf', 'html', 'md', 'txt'])
    if (existsSync(join(CACHE, `${key}.${e}`)))
      rmSync(join(CACHE, `${key}.${e}`));
  const raw = join(CACHE, `${key}.${ext}`);
  writeFileSync(raw, buf);
  rmSync(tmp);
  if (isPdf)
    try {
      execFileSync(
        'pdftotext',
        ['-enc', 'UTF-8', raw, join(CACHE, `${key}.txt`)],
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
  writeFileSync(join(CACHE, `${key}.json`), JSON.stringify(meta, null, 2));
  const text = cachedText(key) ?? '';
  console.log(
    `${key}: HTTP ${status}, ${buf.length} bytes, ${ext}, ${words(text)} words, ${finalUrl}`,
  );
  await sleep(3000);
}

const ENTITIES = {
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
};
export function htmlToText(html) {
  return html
    .replace(/<(script|style|noscript|svg|head)[\s\S]*?<\/\1>/gi, ' ')
    .replace(
      /<br\s*\/?>|<\/(p|div|li|h\d|blockquote|tr|td|th|dd|dt|ul|ol|section)>/gi,
      '\n',
    )
    .replace(/<li[^>]*>/gi, '\n- ')
    .replace(/<[^>]+>/g, '')
    .replace(/&#x([0-9a-f]+);/gi, (_, h) =>
      String.fromCodePoint(parseInt(h, 16)),
    )
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m)
    .replace(/[ \t]+/g, ' ')
    .replace(/\n[ \t]+/g, '\n')
    .replace(/\n\s*\n+/g, '\n\n');
}
export function normalise(text) {
  return text
    .normalize('NFKC')
    .replace(/[\u00ad\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/g, '')
    .replace(/[‘’‛′`]/g, "'")
    .replace(/[“”‟″]/g, '"')
    .replace(/[‐‑‒–—−]/g, '-')
    .replace(/…/g, '...')
    .replace(/\*\*|__/g, '')
    .replace(/\\([*_\-.()[\]#])/g, '$1')
    .replace(/(\w)-\s*\n\s*(\w)/g, '$1$2')
    .replace(/\s+/g, ' ')
    .replace(/ ([,.;:)])/g, '$1')
    .replace(/\( /g, '(')
    .trim()
    .toLowerCase();
}
// Rendered text saved by hand from the in-app browser lives as <key>.txt.
export function cachedText(key) {
  const base = join(CACHE, key);
  if (existsSync(base + '.txt')) return readFileSync(base + '.txt', 'utf8');
  if (existsSync(base + '.md')) return readFileSync(base + '.md', 'utf8');
  if (existsSync(base + '.html'))
    return htmlToText(readFileSync(base + '.html', 'utf8'));
  return null;
}
export const meta = (key) =>
  existsSync(join(CACHE, `${key}.json`))
    ? JSON.parse(readFileSync(join(CACHE, `${key}.json`), 'utf8'))
    : null;
export const words = (s) => s.trim().split(/\s+/).filter(Boolean).length;

export function quoteFound(quote, text) {
  const hay = normalise(text);
  const frags = quote
    .split(/\s*(?:…|\.\.\.|\[…\])\s*/)
    .map(normalise)
    .filter(Boolean);
  let from = 0;
  for (const frag of frags) {
    const at = hay.indexOf(frag, from);
    if (at < 0) return frag;
    from = at + frag.length;
  }
  return true;
}

function grep(key, pattern) {
  const t = cachedText(key);
  if (t == null) return console.log('missing');
  const flat = t.replace(/\s+/g, ' ');
  const re = new RegExp(pattern, 'gi');
  let last = -Infinity;
  for (const m of flat.matchAll(re)) {
    if (m.index - last < 300) continue;
    last = m.index;
    console.log(
      `[${key}] …${flat.slice(Math.max(0, m.index - 200), m.index + 300)}…\n`,
    );
  }
}

async function cdx(url, from, to, limit) {
  const q = new URLSearchParams({
    url,
    output: 'json',
    filter: 'statuscode:200',
    collapse: 'digest',
    fl: 'timestamp,original,digest,length',
  });
  if (from) q.set('from', from);
  if (to) q.set('to', to);
  if (limit) q.set('limit', limit);
  const tmp = join(CACHE, '_cdx.json');
  mkdirSync(CACHE, { recursive: true });
  curl(`https://web.archive.org/cdx/search/cdx?${q}`, tmp);
  const rows = JSON.parse(readFileSync(tmp, 'utf8') || '[]');
  for (const r of rows.slice(1)) console.log(r.join('\t'));
  await sleep(2000);
}

// Comparison form for rule 3: normalised text with link targets, bare
// addresses, list markers and markdown removed; an optional mask regex
// replaces model names and dates with a placeholder.
export function cmpForm(text, start, end, mask) {
  let t = text;
  if (start) {
    const a = t.search(new RegExp(start, 'i'));
    if (a >= 0) t = t.slice(a);
  }
  if (end) {
    const b = t.search(new RegExp(end, 'i'));
    if (b >= 0) t = t.slice(0, b);
  }
  t = t
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/(^|\n)\s*(?:\d+\.|[*•-])\s+/g, '$1');
  t = normalise(t)
    .replace(/(^| )(?:\d+\.|[*•]|[a-z]\.|\([a-z0-9]+\))(?= )/g, '$1')
    .replace(/[#*]/g, ' ')
    .replace(/\s+/g, ' ');
  if (mask) t = t.replace(new RegExp(mask, 'gi'), '<N>');
  return t.replace(/([.;:]) /g, '$1\n').trim() + '\n';
}
function cmp(a, b, start, end, mask) {
  const fa = join(CACHE, `${a}.cmp.txt`);
  const fb = join(CACHE, `${b}.cmp.txt`);
  writeFileSync(fa, cmpForm(cachedText(a), start, end, mask));
  writeFileSync(fb, cmpForm(cachedText(b), start, end, mask));
  let out = '';
  try {
    execFileSync(
      'git',
      ['diff', '--no-index', '--word-diff=plain', '--unified=0', fa, fb],
      {
        encoding: 'utf8',
      },
    );
  } catch (e) {
    out = e.stdout;
  }
  const chunks = out
    .split('\n')
    .filter((l) => /\[-|\{\+/.test(l) && !/^(---|\+\+\+)/.test(l));
  console.log(
    `${a} -> ${b}: ${chunks.length} changed lines (${words(readFileSync(fa, 'utf8'))} / ${words(readFileSync(fb, 'utf8'))} words)`,
  );
  for (const l of chunks) console.log('  ' + l.slice(0, 400));
}

const cmd = process.argv[2];
const args = process.argv.slice(3);
if (cmd === 'fetch') await fetchDoc(args[0], args[1]);
else if (cmd === 'cdx') await cdx(args[0], args[1], args[2], args[3]);
else if (cmd === 'grep') grep(args[0], args[1]);
else if (cmd === 'cmp') cmp(args[0], args[1], args[2], args[3], args[4]);
else if (cmd === 'text') console.log(cachedText(args[0]) ?? 'missing');
else if (cmd === 'words') console.log(words(cachedText(args[0]) ?? ''));
else if (cmd === 'norm') {
  const t = normalise(cachedText(args[0]) ?? '').replace(/([.;:]) /g, '$1\n');
  writeFileSync(join(CACHE, `${args[0]}.norm.txt`), t + '\n');
  console.log(join(CACHE, `${args[0]}.norm.txt`));
} else if (cmd === 'slice') {
  const t = cachedText(args[0]);
  const a = t.search(new RegExp(args[1], 'i'));
  const rest = t.slice(a + 1);
  const b = args[2] ? rest.search(new RegExp(args[2], 'i')) : -1;
  console.log(t.slice(a, b < 0 ? undefined : a + 1 + b));
} else if (cmd && cmd !== 'none')
  console.log('commands: fetch cdx text grep words norm slice');
