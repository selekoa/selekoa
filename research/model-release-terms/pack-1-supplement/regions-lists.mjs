// Place lists of Anthropic's supported-regions page, per cached capture: counts per list and the
// places added or removed between consecutive captures. Mechanical; writes regions-lists.json
// (counts and differences only, not the lists).
// Usage (from the repository root): node research/model-release-terms/pack-1-supplement/regions-lists.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

process.argv.splice(2, 0, 'none');
const T = await import('../pack-1/tools.mjs');
process.argv.splice(2, 1);

const DIR = dirname(fileURLToPath(import.meta.url));
const draft = JSON.parse(
  readFileSync(join(DIR, 'drafts', 'anthropic.json'), 'utf8'),
);
const keys = draft.sources
  .filter((s) => s.text && s.key !== 's-ant-regions-pdf')
  .map((s) => s.key)
  .sort((a, b) => stamp(a).localeCompare(stamp(b)));
function stamp(k) {
  return k.match(/\d{14}/)?.[0] ?? '99999999999999';
}
// Site navigation items that follow the lists on older captures.
const NAV =
  /^(Acceptable Use Policy|Usage Policy|Compliance|Claude|Product|Index|Terms of Service.*|API|Availability|Privacy Choices|Privacy Policy|Responsible Disclosure Policy|Team|Pricing|Research|Company|Customers|News|Careers|Press Inquiries|Support|Status|Twitter|LinkedIn|Email)$/;
const res = {};
for (const k of keys) {
  const lines = (T.cachedText(k) ?? '').split('\n').map((l) => l.trim());
  const lists = {};
  let cur = null;
  for (const l of lines) {
    if (/access from:$|access:$|products and services:$/i.test(l)) {
      cur = /claude\.ai/i.test(l)
        ? 'claude.ai'
        : /commercial API/i.test(l)
          ? 'api'
          : 'all';
      lists[cur] = [];
      continue;
    }
    if (!cur || l === '' || l === '-') continue;
    if (/^- /.test(l) && !NAV.test(l.slice(2).trim()))
      lists[cur].push(l.slice(2).trim());
    else cur = null;
  }
  res[k] = lists;
}
const captures = keys.map((k) => ({
  source: k,
  lists: Object.fromEntries(
    Object.entries(res[k]).map(([n, v]) => [n, v.length]),
  ),
}));
const changes = [];
for (let i = 1; i < keys.length; i++) {
  const a = res[keys[i - 1]];
  const b = res[keys[i]];
  for (const n of Object.keys(b)) {
    const pa = a[n] ?? (n === 'claude.ai' ? null : (a.api ?? a.all));
    if (!pa) continue;
    const added = b[n].filter((x) => !pa.includes(x));
    const removed = pa.filter((x) => !b[n].includes(x));
    if (added.length || removed.length)
      changes.push({
        from: keys[i - 1],
        to: keys[i],
        list: n,
        added,
        removed,
      });
  }
}
const out = {
  method:
    'List items after each line ending “access from:”, “access:” or “products and services:” in the extracted text of each capture, up to the first non-list line or site-navigation item. Lists named api (commercial API access), claude.ai (Claude.ai access) or all (one list). Differences between consecutive captures in date order; a later list called all is compared with the earlier api list. Renamed entries appear as one removal and one addition.',
  captures,
  changes,
};
writeFileSync(
  join(DIR, 'regions-lists.json'),
  JSON.stringify(out, null, 2) + '\n',
);
for (const c of captures)
  console.log(
    c.source,
    Object.entries(c.lists)
      .map(([n, v]) => `${n}:${v}`)
      .join(' '),
  );
for (const c of changes)
  console.log(
    `${c.from} -> ${c.to} [${c.list}] +${c.added.length} -${c.removed.length}`,
  );
