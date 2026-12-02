import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
export const dir = import.meta.dirname;
export const root = path.resolve(dir, '../..');
export const cache =
  process.env.MODEL_CARDS_CACHE ??
  path.resolve(
    execFileSync(
      'git',
      ['rev-parse', '--path-format=absolute', '--git-common-dir'],
      { cwd: root, encoding: 'utf8' },
    ).trim(),
    '../.local/model-cards-6',
  );
export const read = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
export const save = (p, o) =>
  fs.writeFileSync(p, JSON.stringify(o, null, 2) + '\n');
export const hash = (b) => createHash('sha256').update(b).digest('hex');
export const norm = (s) =>
  s
    .normalize('NFKC')
    .replace(/[\u00ad\u200b\ufeff]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
export const words = (s) => norm(s).split(/\s+/).filter(Boolean).length;
export function text(key, ext = 'txt') {
  return fs.readFileSync(path.join(cache, key + '.' + ext), 'utf8');
}
export function match(quote, page) {
  if (norm(page).includes(norm(quote))) return true;
  const unwrapped = page.replace(/(\p{L})-\r?\n\s*(\p{L})/gu, '$1$2');
  if (norm(unwrapped).includes(norm(quote))) return true;
  // Some PDFs separate words only by zero-width spaces (added after the
  // cross-family check, for corrections.json).
  return norm(page.replace(/\u200b+/g, ' ')).includes(norm(quote));
}
export function source(key, title, developer, kind, printedDates) {
  const m = read(path.join(cache, key + '.json'));
  const file = fs.readFileSync(path.join(cache, key + '.' + m.extension));
  if (hash(file) !== m.sha256 || file.length !== m.bytes)
    throw Error('Body does not match retrieval metadata: ' + key);
  const archive = m.finalUrl.includes('web.archive.org/web/')
    ? {
        url: m.finalUrl,
        capture: m.finalUrl.match(/\/web\/(\d{14})/)?.[1],
        note: 'Saved replay of the developer’s own page.',
      }
    : {
        url: null,
        capture: null,
        note: 'No archive copy used; the developer-hosted expression was retrieved directly.',
      };
  const db = read(path.join(root, 'data', 'sources.json')).filter((s) =>
    [m.url, m.finalUrl].some(
      (u) => u === s.url || u === s.canonicalUrl || u === s.evidenceUrl,
    ),
  );
  return {
    ...m,
    cacheKey: key,
    title,
    developer,
    kind,
    printedDates,
    archive,
    documentWords: {
      count: words(text(key)),
      basis:
        m.extension === 'pdf'
          ? 'Whitespace-separated words in PyMuPDF text, including references and appendices.'
          : 'Whitespace-separated words in extracted main card text.',
    },
    datasetSourceCandidates: db.map((s) => s.id),
    frameworkLinks: JSON.parse(text(key, 'links'))
      .filter((l) =>
        /preparedness-framework|responsible-scaling-policy|frontier-safety-framework|frontier-compliance-framework|ai.scaling.framework/i.test(
          l.url,
        ),
      )
      .filter(
        (l, i, arr) =>
          arr.findIndex((x) => x.page === l.page && x.url === l.url) === i,
      ),
  };
}
export function verify(pack) {
  const existing = read(path.join(root, 'data', 'evidence.json'));
  const perQuote = [],
    perSource = {};
  const bySource = new Map(pack.sources.map((s) => [s.key, s]));
  for (const s of pack.sources) {
    const raw = fs.readFileSync(
      path.join(cache, s.cacheKey + '.' + s.extension),
    );
    if (hash(raw) !== s.sha256) throw Error('Saved body changed: ' + s.key);
    const prior = new Set(
      existing
        .filter(
          (e) =>
            s.datasetSourceCandidates.includes(e.sourceId) &&
            e.passageType === 'quote' &&
            e.passage,
        )
        .map((e) => norm(e.passage)),
    );
    perSource[s.key] = {
      bodyHashMatched: true,
      documentWords: s.documentWords.count,
      datasetQuoted: [...prior].reduce((n, q) => n + words(q), 0),
      quotedNew: 0,
      limit:
        s.documentWords.count >= 2000
          ? Math.min(
              800,
              Math.max(400, Math.floor(s.documentWords.count * 0.05)),
            )
          : Math.floor(s.documentWords.count * 0.1),
      prior,
      quoted: new Set(),
    };
  }
  const texts = new Map();
  for (const c of pack.cells)
    for (const [i, p] of (c.passages ?? []).entries()) {
      const s = bySource.get(p.source);
      if (!s || !p.locator || !norm(p.quote) || words(p.quote) > 50)
        throw Error('Invalid passage ' + c.card + ':' + c.question);
      if (!texts.has(s.key))
        texts.set(s.key, [
          text(s.key).split('\f'),
          ...(s.extension === 'pdf' ? [text(s.key, 'layout').split('\f')] : []),
        ]);
      const layers = texts.get(s.key);
      const n = s.extension === 'pdf' ? p.pdfPage : 1;
      if (!Number.isInteger(n) || n < 1)
        throw Error('Missing physical PDF page ' + c.card + ':' + c.question);
      const layer = layers.findIndex(
        (a) => a[n - 1] && match(p.quote, a[n - 1]),
      );
      if (layer === -1)
        throw Error(
          'Quote did not match specified page: ' +
            [c.card, c.question, n, p.quote].join(' | '),
        );
      const totals = perSource[s.key];
      const q = norm(p.quote);
      if (![...totals.prior].some((x) => x.includes(q))) totals.quoted.add(q);
      perQuote.push({
        claim: c.card + ':' + c.question,
        evidence: i + 1,
        source: p.source,
        found: true,
        pdfPage: s.extension === 'pdf' ? n : null,
        textLayer: ['PyMuPDF / source order', 'PyMuPDF / spatial order'][layer],
        words: words(p.quote),
      });
    }
  for (const [key, s] of Object.entries(perSource)) {
    s.quotedNew = [...s.quoted].reduce((n, q) => n + words(q), 0);
    if (s.quotedNew + s.datasetQuoted > s.limit) {
      const qs = new Set([...s.prior, ...s.quoted]);
      if (
        qs.size === 1 &&
        s.quotedNew + s.datasetQuoted <= 25 &&
        /^[A-Z].*[.!?]$/.test([...qs][0])
      )
        s.limit = 25;
      else
        throw Error(
          'Quotation budget exceeded: ' +
            key +
            ' (' +
            s.quotedNew +
            ' + ' +
            s.datasetQuoted +
            ' / ' +
            s.limit +
            ')',
        );
    }
    delete s.prior;
    delete s.quoted;
  }
  return {
    method:
      'Body SHA-256 and contiguous, page-scoped exact quotation match after Unicode compatibility and whitespace normalization (PDF line-wrap dehyphenation permitted). HTML locators and semantic fit require reader review.',
    perQuote,
    perSource,
    problems: [],
  };
}
