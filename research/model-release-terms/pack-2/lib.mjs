// Drafting helpers for the gen-*.mjs scripts of research/model-release-terms/pack-2.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = dirname(fileURLToPath(import.meta.url));
const readJson = (p) => JSON.parse(readFileSync(join(DIR, p), 'utf8'));
const Q = readJson('../questions.json');
export const LICENCE_Q = Q.questions
  .filter((x) => x.appliesTo.includes('licence'))
  .map((x) => x.id);

// Admitted policy cells (Pack 1 and supplement, as adjudicated).
const POLICY_CELLS = new Map(
  ['../pack-1/pack.json', '../pack-1-supplement/pack.json']
    .flatMap((p) => readJson(p).cells)
    .map((c) => [c.id, c]),
);
export const policyCell = (text, q) => POLICY_CELLS.get(`${text}:${q}`);

export const q = (source, locator, quote) => ({ source, locator, quote });
export const p = (source, locator, paraphrase) => ({
  source,
  locator,
  paraphrase,
});
export const sa = (locator, reason) => ({ locator, reason });
export const st = (text, question, passages, note, extra = {}) => ({
  text,
  question,
  status: 'stated',
  passages,
  ...(note ? { note } : {}),
  ...extra,
});
export const pt = (text, question, passages, note, extra = {}) => ({
  text,
  question,
  status: 'partly',
  passages,
  note,
  ...extra,
});
export const nf = (text, question, read, setAside = [], note, extra = {}) => ({
  text,
  question,
  status: 'not-found',
  search: { read, setAside },
  ...(note ? { note } : {}),
  ...extra,
});

// A licence cell read with the usage-policy edition the licence incorporates.
// Takes the policy cell's status and passages as admitted; licence passages
// (own) come first. Where the policy cell is not found, the licence cell is
// not found too, and its search names the policy cell.
export function withPolicy(text, question, policy, own = {}) {
  const pc = policyCell(policy, question);
  if (!pc) throw new Error(`no policy cell ${policy}:${question}`);
  const ownPassages = own.passages ?? [];
  if (pc.status === 'stated' || pc.status === 'partly') {
    const status =
      own.status ??
      (ownPassages.length && own.ownStatus === 'stated' ? 'stated' : pc.status);
    return {
      text,
      question,
      status,
      passages: [...ownPassages, ...pc.passages],
      readWith: policy,
      policyCell: pc.id,
      note: [
        own.note,
        `Read with the incorporated policy edition \`${policy}\`: its ${question} cell is ${pc.status}${pc.note ? ` (${pc.note.replace(/\.$/, '')})` : ''}.`,
      ]
        .filter(Boolean)
        .join(' '),
    };
  }
  if (ownPassages.length)
    return {
      text,
      question,
      status: own.ownStatus ?? 'stated',
      passages: ownPassages,
      note: [
        own.note,
        `The incorporated policy edition \`${policy}\` has no passage on ${question} (its cell is ${pc.status}).`,
      ]
        .filter(Boolean)
        .join(' '),
    };
  return {
    text,
    question,
    status: 'not-found',
    search: {
      read: `${own.read} Read with the incorporated policy edition \`${policy}\`, whose ${question} cell is ${pc.status} (${pc.id}).`,
      setAside: own.setAside ?? [],
    },
    policyCell: pc.id,
    ...(own.note ? { note: own.note } : {}),
  };
}

export function fill(cells, text, read) {
  const have = new Set(
    cells.filter((c) => c.text === text).map((c) => c.question),
  );
  for (const x of LICENCE_Q) if (!have.has(x)) cells.push(nf(text, x, read));
}

export const capUrl = (ts, url) => `https://web.archive.org/web/${ts}/${url}`;
export const cap = (ts, url) => ({
  capture: capUrl(ts, url),
  capturedAt: `${ts.slice(0, 4)}-${ts.slice(4, 6)}-${ts.slice(6, 8)}`,
  checked: true,
});

export function writeDraft(draft) {
  const order = new Map(draft.texts.map((t, i) => [t.id, i]));
  const qOrder = Q.questions.map((x) => x.id);
  draft.cells.sort(
    (a, b) =>
      order.get(a.text) - order.get(b.text) ||
      qOrder.indexOf(a.question) - qOrder.indexOf(b.question),
  );
  writeFileSync(
    join(DIR, 'drafts', `${draft.group}.json`),
    JSON.stringify(draft, null, 2) + '\n',
  );
  console.log(
    `${draft.group}: ${draft.texts.length} texts, ${draft.cells.length} cells`,
  );
}
