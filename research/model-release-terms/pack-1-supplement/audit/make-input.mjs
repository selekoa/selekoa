// Writes audit/input.json for the same-family audit (run once, from the repository root).
// The supplement is small, so every cell, change record, supersession and date record is audited;
// the input carries sources and slice markers only, no status, passage or note of the pack.
import { readFileSync, writeFileSync } from 'node:fs';
const D = 'research/model-release-terms/pack-1-supplement';
const pack = JSON.parse(readFileSync(`${D}/pack.json`, 'utf8'));
const srcBy = new Map(pack.sources.map((s) => [s.key, s]));
const src = (k) => {
  const s = srcBy.get(k);
  return {
    key: k,
    cacheFiles: `.local/model-release-terms/doc/${k}.*`,
    slice: s.slice ?? null,
    url: s.url,
  };
};
const textInfo = (t) => ({
  id: t.id,
  label: t.label,
  kind: t.kind,
  developer: t.developer,
  primary: t.primary,
  sources: t.expressions.map(src),
});
const input = {
  note: 'Audit input for the Pack 1 supplement: every cell, change record, supersession and date record. No status, passage, note or date of the pack is given here; read the sources first, then compare with pack.json.',
  texts: pack.texts.map(textInfo),
  cells: pack.cells.map((c) => ({
    id: c.id,
    text: c.text,
    question: c.question,
  })),
  changes: pack.changes.map((c) => ({
    id: c.id,
    from: c.from,
    to: c.to,
    publisherPages: pack.sources
      .filter((s) => !s.text)
      .filter((s) => /anthropic/.test(s.key) && /anthropic/.test(c.id))
      .map((s) => src(s.key)),
  })),
  supersedes: pack.supersedes.map((s) => ({ newer: s.newer, older: s.older })),
  published: pack.published.map((p) => ({ text: p.text })),
  helpers: [
    'node research/model-release-terms/pack-1/tools.mjs text <key>',
    'node research/model-release-terms/pack-1/tools.mjs slice <key> <startRegex> <endRegex>',
    'node research/model-release-terms/pack-1/tools.mjs cmp <keyA> <keyB> <startRegex> <endRegex>',
    'node research/model-release-terms/pack-1/tools.mjs grep <key> <regex>',
  ],
};
writeFileSync(`${D}/audit/input.json`, JSON.stringify(input, null, 2) + '\n');
console.log(
  `${input.cells.length} cells, ${input.changes.length} changes, ${input.supersedes.length} supersessions, ${input.published.length} dates`,
);
