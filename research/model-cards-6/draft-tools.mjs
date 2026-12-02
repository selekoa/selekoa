import path from 'node:path';
import { dir, read, save, text, source, match, norm } from './tools.mjs';
export const pop = read(path.join(dir, 'population-update.json')).rows;
const queries = [
  'published|publication|last updated|issue date|revision|change.?log|202[3-6]',
  'releas|launch|availab|deploy|rolling out|preview|open.weights',
  'preparedness framework|responsible scaling|frontier safety framework|scaling framework|risk management framework|frontier governance|\\bFSF\\b|\\bRSP\\b',
  'framework|policy|reference|bibliography',
  'threshold|\\bASL[- ]|\\bCCL|\\bTCL|risk level|SAG|categor|classif|not rule out',
  'mitigat|safeguard|deploy|standard|guardrail|threshold',
  'chemical|biolog|CBRN|nuclear|hazardous|biorisk|\\bCB\\b',
  'cyber|offensi|vulnerabilit|\\bCTF\\b',
  'self[- ]improv|self[- ]replic|autonom|machine learning r.d|ML R.D|loss of control|AI R.D|research and development',
  'persua|manipulat|belief change|social influence',
  'misalign|decep|schem|sabotag|reward hack|oversight|stealth|situational awareness|instrumental reasoning',
  'red.team|adversarial test|adversarial prob',
  'external|third.party|independent|Apollo|\\bMETR\\b|Dreadnode|Gray Swan|Andon|Palisade|Transluce|Pattern Labs|partner',
  'CAISI|AISI|AI Safety Institute|AI Security Institute|government|governmental|NIST|pre.deployment access',
  'we (decided|chose|determined|deemed|concluded|approved)|decision|release[d]? (it|because|following|under)|authoriz|approval|governance|launch',
  'limit|uncertain|underestimat|under.elicit|caveat|confidence|not capture|not rule out|representative|not directly comparable',
];
const idq = (i) => 'Q' + String(i).padStart(2, '0');
export const hitSummary = (raw, i, isPdf) => {
  const terms = queries[i - 1].split('|');
  const re = new RegExp(queries[i - 1], 'i');
  const chunks = isPdf
    ? raw.split('\f').map((body, j) => ({ body, locator: 'PDF p. ' + (j + 1) }))
    : raw.split(/(?=^#{1,6} )/m).map((body) => ({
        body,
        locator: body.match(/^#+ ([^\n]+)/)?.[1] ?? 'Card header',
      }));
  const hits = [
    ...new Set(
      chunks.filter((p) => re.test(norm(p.body))).map((p) => p.locator),
    ),
  ];
  return {
    read:
      (isPdf
        ? 'Extracted text, PDF pp. 1–' + chunks.length
        : 'Extracted card body, headings and footer') +
      '; regex hits: ' +
      (hits.length
        ? hits.slice(0, 15).join(', ') +
          (hits.length > 15 ? ' and ' + (hits.length - 15) + ' more' : '')
        : 'none'),
    terms,
    setAside: [],
  };
};
export const S = (locator, quote, note = '') => [
  'stated',
  locator,
  quote,
  note,
];
export const P = (locator, quote, note = '') => [
  'partly',
  locator,
  quote,
  note,
];
export const N = (note = '', where = '', reason = '') => [
  'not-found',
  where,
  '',
  note,
  reason,
];
export function group(name, specs, extra = {}) {
  const files = path.join(dir, 'drafts');
  const cards = [],
    cells = [],
    sources = [],
    inventory = [];
  for (const [id, d] of Object.entries(specs)) {
    const p = pop.find((r) => r.id === id);
    if (!p) throw Error('unknown ' + id);
    const src = source(
      id,
      d.title ?? p.card,
      p.developer,
      d.kind ?? 'system card',
      d.dates ?? [],
    );
    const rec = {
      id,
      developer: p.developer,
      model: d.model ?? p.card,
      year: Number((p.earliestLocated ?? '2026').slice(0, 4)),
      source: id,
      earliestLocated: p.earliestLocated,
      dateKind: p.dateKind,
      frameworkEditions: d.edition ? [d.edition] : [],
      frameworkEditionNote: d.editionNote ?? '',
      ...(d.urlNote ? { expressionNote: d.urlNote } : {}),
    };
    const raw = text(id);
    const isPdf = src.extension === 'pdf';
    const layers = [
      raw.split('\f'),
      ...(isPdf ? [text(id, 'layout').split('\f')] : []),
    ];
    for (let i = 1; i <= 16; i++) {
      if (d.cells?.[i]?.card) {
        cells.push(d.cells[i]);
        continue;
      }
      const [status, where, quote, note, reason] = d.cells?.[i] ?? N();
      const cell = {
        card: id,
        question: idq(i),
        status,
        ...(note ? { note } : {}),
      };
      const search = hitSummary(raw, i, isPdf);
      if (status === 'not-found') {
        if (where && reason) search.setAside.push({ locator: where, reason });
        cell.search = search;
        if (!note)
          cell.note =
            'No passage meeting this criterion was located in the card text search.';
      } else {
        const qs = Array.isArray(quote) ? quote : [quote];
        cell.passages = qs.map((q) => {
          const specified =
            typeof where === 'number'
              ? where
              : Number(where.match(/PDF p\. (\d+)/)?.[1] ?? 0);
          const page =
            specified ||
            layers[0].findIndex((t) => match(q, t)) + 1 ||
            layers[1]?.findIndex((t) => match(q, t)) + 1;
          if (
            !page ||
            !layers.some((x) => x[page - 1] && match(q, x[page - 1]))
          )
            throw Error(id + ' ' + idq(i) + ' ' + where + ' ' + q);
          const label = typeof where === 'number' ? '' : where;
          const locator = isPdf
            ? (label && !specified ? label + ', ' : '') +
              (specified && label ? label : 'PDF p. ' + page)
            : label;
          return {
            source: id,
            locator,
            quote: q,
            ...(isPdf ? { pdfPage: page } : {}),
          };
        });
        if (status === 'partly') cell.search = search;
      }
      cells.push(cell);
    }
    cards.push(rec);
    sources.push(src);
    inventory.push({
      ...p,
      url: src.url,
      kind: src.kind,
      retrieved: src.archive.url ? 'yes (archive)' : 'yes',
      compared: true,
    });
  }
  save(path.join(files, name + '.json'), {
    group: name,
    drafter: 'Codex (GPT family), 2026-11-16',
    cards,
    cells,
    ...extra,
  });
  save(path.join(files, 'sources-' + name + '.json'), sources);
  save(path.join(files, 'inventory-' + name + '.json'), {
    group: name,
    searched:
      'Inherited population and developer index supplement in population-update; matched against the saved expression listed for each card.',
    cards: inventory,
    noCardLocated: [],
  });
}

export function pdfDate(date, quote, kind = 'printed date', locator = 'Cover') {
  return {
    dates: [{ date, kind }],
    cell: (date.length === 10 && !kind.includes('revision') ? S : P)(
      locator,
      quote,
      kind.includes('revision')
        ? 'The card gives a revision date.'
        : date.length === 7
          ? 'The cover gives month precision.'
          : 'The card prints this date.',
    ),
  };
}
