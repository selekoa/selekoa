// Candidate pack tooling for research/held-persons (adapted from research/people/tools.mjs).
// Usage: node research/held-persons/tools.mjs fetch <key> <url>
//        node research/held-persons/tools.mjs grep <key> <regex>
//        node research/held-persons/tools.mjs page <key> <n>
//        node research/held-persons/tools.mjs words <key>
//        node research/held-persons/tools.mjs check <draft.json>   (quotes of one draft)
//        node research/held-persons/tools.mjs fill <draft.json>    (retrieval fields from the cache)
//        node research/held-persons/tools.mjs merge | verify | render | brief
// Retrieval bodies stay in the ignored .local/people/ cache.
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
const ROOT = join(DIR, '..', '..');
const CACHE = join(ROOT, '.local', 'held-persons', 'doc');
const UA =
  process.env.HELD_UA ||
  'Selekoa research (https://selekoa.org; maintainer@selekoa.org)';

const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');
const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Retrieval uses curl: it honours the session's HTTPS proxy, which Node's fetch does not.
async function fetchDoc(key, url) {
  mkdirSync(CACHE, { recursive: true });
  const tmp = join(CACHE, `${key}.download`);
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
          'Accept-Language: en,zh;q=0.8',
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
  const raw = join(CACHE, `${key}.${isPdf ? 'pdf' : 'html'}`);
  writeFileSync(raw, buf);
  rmSync(tmp);
  if (isPdf)
    try {
      execFileSync(
        'pdftotext',
        ['-enc', 'UTF-8', raw, join(CACHE, `${key}.txt`)],
        { stdio: 'ignore' },
      );
    } catch {
      console.log(`${key}: pdftotext failed (damaged or truncated PDF)`);
    }
  else if (existsSync(join(CACHE, `${key}.txt`)))
    rmSync(join(CACHE, `${key}.txt`));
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
    `${key}: HTTP ${status}, ${buf.length} bytes, ${isPdf ? 'pdf' : 'html'}, ${words(text)} words of text`,
  );
  await sleep(4000);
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
function htmlToText(html) {
  return html
    .replace(/<(script|style|noscript)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<br\s*\/?>|<\/(p|div|li|h\d|blockquote|tr|td|th|dd|dt)>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&#x([0-9a-f]+);/gi, (_, h) =>
      String.fromCodePoint(parseInt(h, 16)),
    )
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m)
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s*\n+/g, '\n\n');
}
// Normalisation for quote matching: Unicode compatibility forms, quotes, dashes,
// PDF line-break hyphenation and whitespace.
export function normalise(text) {
  return (
    text
      .normalize('NFKC')
      .replace(/[\u00ad\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/g, '')
      // C1 control characters left by cp1252 quotes decoded as Latin-1 (older EDGAR filings).
      .replace(/[\u0091\u0092]/g, "'")
      .replace(/[\u0093\u0094]/g, '"')
      .replace(/[‘’‛′`]/g, "'")
      .replace(/[“”‟″]/g, '"')
      .replace(/[‐‑‒–—−]/g, '-')
      .replace(/…/g, '...')
      .replace(/(\w)-\s*\n\s*(\w)/g, '$1$2')
      .replace(/\s+/g, ' ')
      .replace(/ ([,.;:)])/g, '$1')
      .replace(/\( /g, '(')
      .trim()
      .toLowerCase()
  );
}
// Chinese text: also drop all whitespace, since PDF and HTML layers break lines mid-phrase.
const normaliseCjk = (t) => normalise(t).replace(/\s+/g, '');
const isCjk = (s) => /[㐀-鿿]/.test(s);

export function cachedText(key) {
  const base = join(CACHE, key);
  if (existsSync(base + '.txt')) return readFileSync(base + '.txt', 'utf8');
  if (existsSync(base + '.html')) {
    let buf = readFileSync(base + '.html');
    if (buf[0] === 0x1f && buf[1] === 0x8b) buf = gunzipSync(buf);
    return htmlToText(buf.toString('utf8'));
  }
  return null;
}
// A text counts in characters when CJK characters dominate it; a page with a few CJK
// characters (a language menu, say) counts in words.
const cjkChars = (s) => (s.match(/[㐀-鿿]/g) ?? []).length;
const latinWords = (s) =>
  s
    .replace(/[㐀-鿿]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
export const words = (s) =>
  cjkChars(s) > latinWords(s) ? cjkChars(s) : latinWords(s);

export function quoteFound(quote, text) {
  const norm = isCjk(quote) ? normaliseCjk : normalise;
  const hays = [norm(text), norm(text.replace(/-\s*\n\s*/g, '-'))];
  const frags = quote
    .split(/\s*(?:…|\.\.\.|\[…\])\s*/)
    .map(norm)
    .filter(Boolean);
  let missing = frags[0];
  for (const hay of hays) {
    let from = 0;
    missing = null;
    for (const frag of frags) {
      const at = hay.indexOf(frag, from);
      if (at < 0) {
        missing = frag;
        break;
      }
      from = at + frag.length;
    }
    if (!missing) return true;
  }
  // A printed hyphen at a PDF line break can be lost in the text layer
  // ("General-\nPurpose" -> "GeneralPurpose"): compare without hyphens as a last resort.
  const bare = (x) => x.replace(/-/g, '');
  const hay = bare(hays[0]);
  let from = 0;
  for (const frag of frags.map(bare)) {
    const at = hay.indexOf(frag, from);
    if (at < 0) return missing;
    from = at + frag.length;
  }
  return true;
}

export function pages(key) {
  const t = cachedText(key);
  if (t == null) return null;
  return t.split('\f');
}
export function meta(key) {
  const f = join(CACHE, `${key}.json`);
  return existsSync(f) ? readJson(f) : null;
}
function grep(key, pattern, width = 250) {
  const ps = pages(key);
  if (!ps) return console.log(`${key}: missing`);
  const re = new RegExp(pattern, 'gi');
  ps.forEach((p, i) => {
    const flat = p.replace(/\s+/g, ' ');
    let last = -Infinity;
    for (const m of flat.matchAll(re)) {
      if (m.index - last < 2 * width) continue;
      last = m.index;
      const where = ps.length > 1 ? ` PDF p. ${i + 1}` : '';
      console.log(
        `[${key}${where}] …${flat.slice(Math.max(0, m.index - width), m.index + width)}…\n`,
      );
    }
  });
}
export { fetchDoc, sha256, readJson, sleep, CACHE, ROOT };

const [cmd, ...args] = process.argv.slice(2);
if (process.argv[1]?.endsWith('tools.mjs')) {
  if (cmd === 'fetch') await fetchDoc(args[0], args[1]);
  else if (cmd === 'grep') grep(args[0], args[1], Number(args[2] ?? 250));
  else if (cmd === 'page')
    console.log(pages(args[0])?.[Number(args[1]) - 1] ?? 'missing');
  else if (cmd === 'words') console.log(words(cachedText(args[0]) ?? ''));
  else if (cmd) console.log(`unknown command ${cmd}`);
}
