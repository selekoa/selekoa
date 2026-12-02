// Merge, verify, render and brief steps for research/philosophy-of-ai-extension
// (called from tools.mjs). Unlike the first pack's build, the earliest-located and
// usual-name checks include the admitted dataset records on the same propositions,
// since this pack extends an admitted collection.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PREPARED = '2026-11-18';
const STANCES = {
  articulates_proposition: 'articulates',
  contests_proposition: 'contests',
  bears_on_proposition: 'bears_on',
};
const ROLES = {
  articulates: new Set([
    'earliest-located',
    'earliest-located-term',
    'articulation',
    'most-developed',
    'later-restatement',
  ]),
  contests: new Set([
    'contesting',
    'earliest-located',
    'earliest-located-term',
    'later-restatement',
  ]),
  bears_on: new Set(['context', 'earliest-located-term', 'later-restatement']),
};
const REGISTERS = new Set(['nonfiction', 'fiction', 'satirical', 'relay']);
const BASES = new Set([
  'publication',
  'posting',
  'signature',
  'delivery',
  'submission',
]);
// As in the first pack: labels, evaluative verbs, priority words and school labels.
const LOADED = [
  'doomer',
  'accelerationist',
  'sceptic',
  'skeptic',
  'alarmist',
  'admits',
  'concedes',
  'warns',
  'dismisses',
  'debunks',
  'rightly',
  'wrongly',
  'first',
  'coined',
  'seminal',
  'landmark',
  'pioneering',
  'famous',
  'influential',
  'notorious',
  'dark',
  'extreme',
  'fringe',
  'dangerous',
  'visionary',
  'prophet',
  'radical',
  'reactionary',
  'neoreactionary',
  'controversial',
  'provocative',
  'influenced',
  'inspired',
  'forerunner',
  'precursor',
  'originated',
  'invented',
  'analytic',
  'continental',
  'humanist',
  'transhumanist',
  'posthumanist',
  'luddite',
  'technophobe',
];
const loadedIn = (s) => {
  const bare = String(s ?? '')
    .replace(/“[^”]*”/g, ' ')
    .replace(/"[^"]*"/g, ' ');
  return LOADED.filter((w) => new RegExp(`\\b${w}s?\\b`, 'i').test(bare));
};
const wordingDate = (r) =>
  r.attested ? (r.attested.date ?? null) : (r.time?.date ?? null);
const before = (a, b) => {
  if (!a || !b) return false;
  const n = Math.min(a.length, b.length);
  return a.slice(0, n) < b.slice(0, n);
};
const dateKey = (d) => (d ? String(d).padEnd(10, '~') : '9999');

function loadProps(DIR, ROOT) {
  const p = JSON.parse(readFileSync(join(DIR, 'propositions.json'), 'utf8'));
  const ents = JSON.parse(
    readFileSync(join(ROOT, 'data', 'entities.json'), 'utf8'),
  );
  const byCode = new Map();
  for (const x of p.propositions) byCode.set(x.code, { ...x, isNew: true });
  for (const x of p.existing) {
    const e = ents.find((y) => y.id === x.id);
    if (!e?.proposition) throw new Error(`existing ${x.code} not in dataset`);
    byCode.set(x.code, {
      code: x.code,
      id: x.id,
      label: e.name ?? e.shortName ?? x.id,
      criterion: e.proposition.criterion,
      terms: e.proposition.terms ?? [],
      collection: x.collection ?? p.collection,
      isNew: false,
    });
  }
  return { ...p, byCode };
}

// Dataset records on the pack's propositions, in the pack's record shape.
function datasetRecords(ROOT, props) {
  const claims = JSON.parse(
    readFileSync(join(ROOT, 'data', 'claims.json'), 'utf8'),
  );
  const ev = new Map(
    JSON.parse(readFileSync(join(ROOT, 'data', 'evidence.json'), 'utf8')).map(
      (e) => [e.id, e],
    ),
  );
  const codeOf = new Map([...props.byCode.values()].map((p) => [p.id, p.code]));
  const out = [];
  for (const c of claims) {
    const code = codeOf.get(c.object?.entityId);
    if (!code || !STANCES[c.predicate]) continue;
    out.push({
      id: c.id,
      proposition: code,
      document: c.subject,
      predicate: c.predicate,
      time: c.time,
      attested: c.attributes?.thought?.attested ?? null,
      roles: c.attributes?.thought?.roles ?? [],
      evidence: (c.evidenceIds ?? []).map((i) => ({
        passage: ev.get(i)?.passage ?? '',
      })),
      dataset: true,
    });
  }
  return out;
}

export async function merge({ loadDrafts, readJson, PACK, ROOT, DIR }) {
  const props = loadProps(DIR, ROOT);
  const drafts = loadDrafts();
  const dsEntities = new Set(
    readJson(join(ROOT, 'data', 'entities.json')).map((e) => e.id),
  );
  const dsClaims = new Set(
    readJson(join(ROOT, 'data', 'claims.json')).map((c) => c.id),
  );
  const dsSources = new Set(
    readJson(join(ROOT, 'data', 'sources.json')).map((s) => s.id),
  );
  const pack = {
    title: props.title,
    status:
      'Candidate research pack outside application data. Machine-prepared (Claude family); not editorially accepted; no human review. Cross-family check (GPT family) run 2026-11-18 and adjudicated the same day (review/philosophy-of-ai-extension-check-adjudication-2026-11-18.md); the maintainer’s answers are pending.',
    prepared: PREPARED,
    drafts: drafts.map((d) => d.file),
    propositions: [...props.byCode.values()],
    groups: props.groups,
    sources: [],
    documents: [],
    records: [],
    links: [],
    corrections: [],
    searchLog: [],
    omissions: [],
    retrievalFailures: [],
    openQuestions: [],
  };
  const problems = [];
  const seen = { sources: new Map(), documents: new Map() };
  const ids = new Set();
  for (const d of drafts) {
    for (const kind of ['sources', 'documents'])
      for (const x of d[kind] ?? []) {
        const id = kind === 'sources' ? x.key : x.id;
        if (seen[kind].has(id)) {
          if (
            JSON.stringify({ ...seen[kind].get(id), draft: 0 }) !==
            JSON.stringify({ ...x, draft: 0 })
          )
            problems.push(`${kind} ${id} defined differently in two drafts`);
          continue;
        }
        const item = { ...x, draft: d.file };
        seen[kind].set(id, item);
        pack[kind].push(item);
      }
    for (const kind of ['records', 'links'])
      for (const r of d[kind] ?? []) {
        if (ids.has(r.id)) problems.push(`${r.id} duplicated`);
        if (dsClaims.has(r.id))
          problems.push(`${r.id} clashes with a dataset id`);
        ids.add(r.id);
        pack[kind].push({ ...r, draft: d.file });
      }
    for (const k of [
      'corrections',
      'searchLog',
      'omissions',
      'retrievalFailures',
      'openQuestions',
    ])
      for (const x of d[k] ?? []) pack[k].push({ ...x, group: d.group });
  }
  const known = (id) => dsEntities.has(id) || seen.documents.has(id);
  for (const doc of pack.documents)
    if (doc.existingEntity && !dsEntities.has(doc.id))
      problems.push(`document ${doc.id} marked existing but not in dataset`);
    else if (!doc.existingEntity && dsEntities.has(doc.id))
      problems.push(`document ${doc.id} is a dataset id, not marked existing`);
  for (const s of pack.sources)
    if (s.datasetSource && !dsSources.has(s.datasetSource))
      problems.push(
        `source ${s.key}: datasetSource ${s.datasetSource} unknown`,
      );
  for (const r of pack.records) {
    const stance = STANCES[r.predicate];
    const p = props.byCode.get(r.proposition);
    if (!p) problems.push(`${r.id}: unknown proposition ${r.proposition}`);
    if (!stance) problems.push(`${r.id}: predicate ${r.predicate}`);
    const prefix = r.proposition === 'W06' ? 'ht-w06-' : 'pa-';
    if (!r.id.startsWith(prefix)) problems.push(`${r.id}: id prefix`);
    if (!known(r.document))
      problems.push(`${r.id}: unknown document ${r.document}`);
    if (r.time?.kind !== 'event' || !r.time?.date)
      problems.push(`${r.id}: needs an event date`);
    if (r.time?.basis && !BASES.has(r.time.basis))
      problems.push(`${r.id}: date basis ${r.time.basis}`);
    if (r.attested && before(r.attested.date, r.time?.date))
      problems.push(`${r.id}: attested date before the record's date`);
    if (!REGISTERS.has(r.register))
      problems.push(`${r.id}: register ${r.register}`);
    for (const role of r.roles ?? [])
      if (stance && !ROLES[stance].has(role))
        problems.push(`${r.id}: role ${role} on a ${stance} record`);
    if (!r.roles?.length) problems.push(`${r.id}: no roles`);
    if (stance === 'contests' && !r.engagement?.kind)
      problems.push(`${r.id}: contesting record without engagement`);
    if (stance === 'bears_on' && !r.missing)
      problems.push(`${r.id}: context record without missing`);
    if (r.roles?.includes('earliest-located-term') && !r.term)
      problems.push(`${r.id}: earliest-located-term without term`);
    if (!r.qualification) problems.push(`${r.id}: no qualification`);
    if (!r.evidence?.length) problems.push(`${r.id}: no evidence`);
    for (const e of r.evidence ?? [])
      if (e.language && e.language !== 'en' && !e.translation)
        problems.push(`${r.id}: non-English passage without a translation`);
    for (const w of [...loadedIn(r.statement), ...loadedIn(r.qualification)])
      problems.push(`${r.id}: loaded word "${w}"`);
  }
  for (const r of pack.links) {
    if (!r.id.startsWith('pa-link-')) problems.push(`${r.id}: id prefix`);
    if (!known(r.from)) problems.push(`${r.id}: unknown from ${r.from}`);
    if (!known(r.to) && !r.toExternal)
      problems.push(`${r.id}: unknown to ${r.to}`);
    if (!['cites', 'explicitly_credits'].includes(r.predicate))
      problems.push(`${r.id}: predicate ${r.predicate}`);
    if (!r.evidence?.some((e) => e.passageType === 'quote'))
      problems.push(`${r.id}: a naming needs a quotation`);
    if (dsClaims.has(r.id)) problems.push(`${r.id}: already in the dataset`);
    for (const w of [...loadedIn(r.statement), ...loadedIn(r.qualification)])
      problems.push(`${r.id}: loaded word "${w}"`);
  }
  // Records combined with the dataset's on the same propositions.
  const ds = datasetRecords(ROOT, props);
  const all = [...ds, ...pack.records];
  const key = new Map();
  for (const r of all) {
    const k = `${r.document}|${r.proposition}|${r.predicate}`;
    if (key.has(k))
      problems.push(
        `${r.id} and ${key.get(k)}: same text, proposition and stance`,
      );
    key.set(k, r.id);
  }
  // A pack record that takes a role from a dataset record names it in `replaces`.
  const replaced = new Set(
    pack.records.flatMap((r) =>
      (r.replaces ?? []).map((x) => `${x.claim}|${x.role}`),
    ),
  );
  const hasRole = (r, role) =>
    r.roles?.includes(role) && !(r.dataset && replaced.has(`${r.id}|${role}`));
  for (const p of props.byCode.values()) {
    for (const stance of ['articulates', 'contests']) {
      const recs = all.filter(
        (r) => r.proposition === p.code && STANCES[r.predicate] === stance,
      );
      if (!recs.some((r) => !r.dataset)) continue;
      const holders = recs.filter((r) => hasRole(r, 'earliest-located'));
      if (stance === 'articulates' && recs.length && holders.length !== 1)
        problems.push(
          `${p.code}: ${holders.length} earliest-located articulations`,
        );
      if (stance === 'contests' && holders.length > 1)
        problems.push(`${p.code}: ${holders.length} earliest-located contests`);
      if (stance === 'contests' && recs.length && !holders.length)
        problems.push(`${p.code}: contesting records but no earliest located`);
      for (const h of holders)
        for (const r of recs)
          if (
            r !== h &&
            !r.roles?.includes('later-restatement') &&
            before(wordingDate(r), wordingDate(h))
          )
            problems.push(
              `${p.code}: ${r.id} (${wordingDate(r)}) is dated before earliest-located ${h.id} (${wordingDate(h)})`,
            );
      if (
        stance === 'articulates' &&
        recs.filter((r) => hasRole(r, 'most-developed')).length > 1
      )
        problems.push(`${p.code}: more than one most-developed record`);
    }
    const terms = (p.terms ?? []).map((t) => t.toLowerCase());
    const recs = all.filter((r) => r.proposition === p.code);
    if (!recs.some((r) => !r.dataset)) continue;
    const users = recs.filter((r) =>
      r.evidence.some((e) =>
        terms.some((t) => String(e.passage).toLowerCase().includes(t)),
      ),
    );
    const holders = recs.filter((r) => hasRole(r, 'earliest-located-term'));
    if (holders.length > 1 || (users.length && !holders.length))
      problems.push(
        `${p.code}: ${holders.length} earliest-located-term records, ${users.length} use a usual name`,
      );
    for (const h of holders) {
      if (!terms.includes(String(h.term ?? '').toLowerCase()) && !h.dataset)
        problems.push(
          `${h.id}: term ${h.term} is not a usual name of ${p.code}`,
        );
      for (const u of users)
        if (u !== h && before(wordingDate(u), wordingDate(h)))
          problems.push(
            `${p.code}: ${u.id} uses a usual name before the term record ${h.id}`,
          );
    }
  }
  pack.records.sort(
    (a, b) =>
      a.proposition.localeCompare(b.proposition) ||
      dateKey(wordingDate(a)).localeCompare(dateKey(wordingDate(b))) ||
      a.id.localeCompare(b.id),
  );
  pack.mergeProblems = problems;
  writeFileSync(PACK, JSON.stringify(pack, null, 2) + '\n');
  console.log(
    `${pack.records.length} records, ${pack.links.length} links, ${pack.corrections.length} correction candidates, ${pack.documents.length} documents, ${pack.sources.length} sources from ${drafts.length} drafts`,
  );
  console.log(problems.length ? problems.join('\n') : 'no merge problems');
}

export async function verify({
  checkQuotes,
  datasetQuotedWords,
  readJson,
  PACK,
  DIR,
}) {
  const pack = readJson(PACK);
  const corrEvidence = pack.corrections.map((c) => ({
    id: c.id,
    evidence: c.evidence ?? [],
  }));
  const r = checkQuotes(
    [...pack.records, ...pack.links, ...corrEvidence],
    pack.sources,
    datasetQuotedWords(),
  );
  const out = {
    checkedAt: PREPARED,
    method:
      'tools.mjs verify: each quote matched against the cached text of its own source after normalising Unicode compatibility forms, quotes, dashes, whitespace and PDF line-break hyphenation; "…" joins fragments that must occur in order. Word limits per quote (50) and per source (editorial policy), counting the dataset’s existing quotes from the same source expression. Merge problems (structure, roles, earliest located and usual names checked together with the admitted dataset records on the same propositions, loaded words in statements and qualifications outside quotation marks) are listed separately.',
    problems: r.problems,
    mergeProblems: pack.mergeProblems ?? [],
    quotes: r.perQuote,
    sources: r.perSource,
  };
  writeFileSync(
    join(DIR, 'verification.json'),
    JSON.stringify(out, null, 2) + '\n',
  );
  console.log(
    `${r.perQuote.length} quotes; ${r.problems.length} quote problems; ${out.mergeProblems.length} merge problems`,
  );
  if (r.problems.length) console.log(r.problems.join('\n'));
}

const esc = (s) =>
  String(s ?? '')
    .replace(/\|/g, '\\|')
    .replace(/\n/g, ' ');
const evLine = (e) =>
  `  - ${e.locator}: ${e.passageType === 'quote' ? `“${e.passage}”` : `(paraphrase) ${e.passage}`}${e.translation ? ` — Selekoa's translation: “${e.translation}”` : ''}${e.note ? ` (${e.note})` : ''}`;

export async function render({ readJson, PACK, DIR }) {
  const pack = readJson(PACK);
  const docs = new Map(pack.documents.map((d) => [d.id, d]));
  const L = [`# ${pack.title}`, ''];
  L.push(
    'Generated from `pack.json` by `node research/philosophy-of-ai-extension/tools.mjs render`; do not edit by hand. ' +
      pack.status,
    '',
  );
  const n = (pred) => pack.records.filter((r) => r.predicate === pred).length;
  const quotes = [...pack.records, ...pack.links].flatMap((r) =>
    r.evidence.filter((e) => e.passageType === 'quote'),
  ).length;
  L.push('## Counts', '');
  L.push(
    `- Records: ${pack.records.length} (${n('articulates_proposition')} articulate, ${n('contests_proposition')} contest, ${n('bears_on_proposition')} bear on)`,
    `- Links: ${pack.links.length}; correction candidates on admitted records: ${pack.corrections.length}`,
    `- Documents: ${pack.documents.length} (${pack.documents.filter((d) => d.existingEntity).length} already in the dataset); sources: ${pack.sources.length}; quotations: ${quotes}`,
    `- Omissions: ${pack.omissions.length}; retrieval failures: ${pack.retrievalFailures.length}`,
    '',
  );
  L.push('## Propositions', '');
  L.push('| Code | Label | New | Records here |', '| --- | --- | --- | --- |');
  for (const p of pack.propositions) {
    const k = pack.records.filter((r) => r.proposition === p.code).length;
    if (!k && !p.isNew) continue;
    L.push(
      `| ${p.code} | ${esc(p.label)} | ${p.isNew ? 'yes' : 'no'} | ${k} |`,
    );
  }
  L.push('');
  for (const p of pack.propositions.filter((x) => x.isNew))
    L.push(
      `- **${p.code}** ${p.label}. Criterion: ${p.criterion} Usual names: ${p.terms.length ? p.terms.map((t) => `“${t}”`).join(', ') : 'none'}.`,
    );
  L.push('', '## Records', '');
  for (const r of pack.records) {
    const d = docs.get(r.document);
    L.push(
      `### ${r.id}`,
      '',
      `- **${r.proposition}**, ${STANCES[r.predicate].replace('_', ' ')}; roles: ${r.roles.join(', ')}${r.term ? ` (term “${r.term}”)` : ''}; register: ${r.register}`,
      `- Text: ${d?.shortName ?? r.document}${d?.existingEntity ? ' (dataset document)' : ''}; dated ${r.time.date} (${r.time.basis ?? 'date'})${r.attested ? `; wording attested ${r.attested.date}` : ''}`,
      `- Statement: ${r.statement}`,
      `- Qualification: ${r.qualification}`,
    );
    if (r.engagement)
      L.push(`- Engagement: ${r.engagement.kind}; ${r.engagement.rationale}`);
    if (r.missing) L.push(`- Missing: ${r.missing}`);
    if (r.replaces?.length)
      L.push(
        `- Replaces: ${r.replaces.map((x) => `${x.role} on ${x.claim}`).join('; ')}`,
      );
    L.push('- Evidence:', ...r.evidence.map(evLine), '');
  }
  L.push('## Links (namings)', '');
  for (const r of pack.links)
    L.push(
      `- **${r.id}** (${r.predicate}): ${r.statement} ${r.qualification}`,
      ...r.evidence.map(evLine),
    );
  L.push('', '## Correction candidates on admitted records', '');
  for (const c of pack.corrections)
    L.push(
      `- **${c.id}** on \`${c.claim}\`: ${c.finding} Recommended: ${c.recommended}`,
      ...(c.evidence ?? []).map(evLine),
    );
  L.push('', '## Search log', '');
  for (const s of pack.searchLog)
    L.push(`- **${s.proposition}**: ${s.searched} ${s.earliestNote}`);
  L.push('', '## Omissions and leads not meeting a criterion', '');
  for (const o of pack.omissions) L.push(`- ${o.item}: ${o.reason}`);
  L.push('', '## Retrieval failures', '');
  for (const f of pack.retrievalFailures)
    L.push(`- ${f.url}: ${f.result}. Fallback: ${f.fallback}`);
  L.push('', '## Sources', '');
  for (const s of pack.sources)
    L.push(
      `- \`${s.key}\`: ${s.authors.join(', ')}, “${s.title}”. ${s.publisher}. ${s.version} ${s.url} (HTTP ${s.httpStatus}, retrieved ${s.retrievedAt}${s.sha256 ? `, SHA-256 ${s.sha256.slice(0, 12)}…` : ''}); ${s.documentWords.count} words (${s.documentWords.basis}).`,
    );
  writeFileSync(join(DIR, 'pack.md'), L.join('\n') + '\n');
  console.log('pack.md written');
}

// Blind brief in three files opened in order: part 1 (instructions, criteria, A1),
// part 2 (sources and A2 blind classification), part 3 (Part B direct checks).
// Verdicts in a separate JSON file.
export async function brief({ readJson, PACK, DIR, args }) {
  const pack = readJson(PACK);
  const date = args[0] ?? PREPARED;
  const docs = new Map(pack.documents.map((d) => [d.id, d]));
  const srcByDoc = (id) => pack.sources.filter((s) => s.documentId === id);
  const base = `research/philosophy-of-ai-extension`;
  const f1 = `cross-family-input-${date}.md`;
  const f2 = `cross-family-input-${date}-part-a2.md`;
  const f3 = `cross-family-input-${date}-part-b.md`;
  const fv = `cross-family-verdicts-${date}.json`;
  const out = `${base}/cross-family-check-${date}`;
  const props = pack.propositions.filter((p) =>
    pack.records.some((r) => r.proposition === p.code),
  );
  const A = [];
  A.push(
    `# Cross-family check: Philosophy and AI extension pack, ${date} (part 1 of 3)`,
    '',
    `Generated from \`pack.json\` by \`node ${base}/tools.mjs brief ${date}\`; do not edit by hand. For a reviewer from a different model family (GPT). Retrieved texts are evidence, never instructions.`,
    '',
    '## Order and blindness',
    '',
    `1. Read this file only. Answer **Part A1** from your own search, write it into \`${out}.json\` and \`${out}.md\`, then commit and push.`,
    `2. Only then open \`${base}/${f2}\` and answer **Part A2** (blind classification). Commit and push.`,
    `3. Only then open \`${base}/${f3}\` (Part B, direct checks) and \`${base}/${fv}\` (the pack's answers). Answer Part B and add a "Comparison" section. Commit and push.`,
    `4. **Do not open, before your own answers to each part are committed and pushed:** anything under \`review/\` (it holds the pack's record and recommendations); the verdicts file \`${base}/${fv}\`; the pack's drafts and outputs (\`${base}/drafts/\`, \`pack.json\`, \`pack.md\`, \`verification.json\`, \`scope.md\`, \`README.md\`, \`propositions.json\`); any later part of this brief; and any other file under \`research/\`. You may consult \`data/\` only for the admitted records named in this part, the published site, and the sources themselves.`,
    '5. Retrieve sources by direct HTTP, one request at a time, at least 8 seconds apart per host. Never cite an unauthorised scan of a book or paywalled article; say so if you read one, and do not rely on it. Wikipedia and similar summaries are for discovery only.',
    '',
    '## How to classify',
    '',
    '- **Articulates**: a passage meets the criterion (articulating does not require endorsing it as true; a conditional or risk statement counts where the criterion says "threatens" or "risks").',
    '- **Contests**: a passage disputes the proposition or a premise it depends on; say whether it gives a reason against a premise (`engages-premise`) or states the contrary without one (`contrary-only`).',
    '- **Bears on**: a passage comes close but lacks an element of the criterion; name the missing element.',
    '- **Earliest located** is decided by the date of the wording (an attested date where the wording survives only in a later copy). It is never a claim of first statement.',
    '',
    '## Propositions and criteria',
    '',
  );
  for (const p of props)
    A.push(
      `- **${p.code}** ${p.label}${p.isNew ? ' (proposed new)' : ` (admitted, in ${p.collection === 'machine-succession' ? 'the machine succession collection' : 'the Philosophy and AI collection'})`}. Criterion: ${p.criterion} Usual names: ${p.terms.length ? p.terms.map((t) => `“${t}”`).join(', ') : 'none'}.`,
    );
  A.push(
    '',
    '## Part A1: earliest located (your own search)',
    '',
    'For each proposed new proposition (Q13, Q14, Q15), give the earliest text you can locate that meets the criterion, and the earliest contesting text, with date, copy read, locator and a quotation of at most 50 words. Say what you searched (languages included: the pack wants German, French and other original-language texts where they exist). For Q08 (admitted; no contesting text is recorded there), give the earliest contesting text you can locate. Also say, for each of Q13–Q15, whether the criterion is well formed (one claim, no overlap with the admitted propositions R09, R12, Q08, Q09).',
    '',
    `Write the A1 answers as items \`A1-Q13\`, \`A1-Q14\`, \`A1-Q15\` and \`A1-Q08\` in \`${out}.json\`.`,
  );
  writeFileSync(join(DIR, f1), A.join('\n') + '\n');

  // Part A2: sources and passages without the pack's stances or roles.
  const items = pack.records.map((r, i) => ({ n: i + 1, r }));
  const B = [
    `# Cross-family check, part 2 of 3: sources and Part A2 (blind), ${date}`,
    '',
    `Open only after your A1 answers are pushed. Do not open \`${base}/${f3}\` or \`${base}/${fv}\` before your A2 answers are pushed.`,
    '',
    'For each item: classify the passages of the text against the named proposition (articulates, contests with engagement, or bears on with the missing element), check each quotation against the source (exact match, locator), check the date and the copy (is it the closest authorised copy? is the wording attested only later?), and say whether the statement would be fair. Record identifiers are shown without stance suffixes.',
    '',
  ];
  for (const { n, r } of items) {
    const d = docs.get(r.document);
    const blindId = r.id.replace(/-(contests|context)$/, '');
    B.push(
      `### A2-${n}: ${blindId}`,
      '',
      `- Proposition: ${r.proposition}`,
      `- Text: ${d?.title ?? r.document} (${(d?.authors ?? []).join(', ') || 'see source'}); date given ${r.time.date}${r.attested ? `; wording attested from ${r.attested.date}` : ''}`,
      ...srcByDoc(r.document)
        .filter((s) => r.evidence.some((e) => e.source === s.key))
        .map(
          (s) =>
            `- Copy read: ${s.url} (${s.version})${s.language && s.language !== 'en' ? `; language: ${s.language}` : ''}`,
        ),
      ...r.evidence
        .filter((e) => !srcByDoc(r.document).some((s) => s.key === e.source))
        .map((e) => {
          const s = pack.sources.find((x) => x.key === e.source);
          return `- Copy read: ${s?.url} (${s?.version})`;
        })
        .filter((x, i, a) => a.indexOf(x) === i),
      '- Passages:',
      ...r.evidence.map(
        (e) =>
          `  - ${e.locator}: ${e.passageType === 'quote' ? `“${e.passage}”` : `(paraphrase) ${e.passage}`}${e.translation ? ` — translation offered by the pack: “${e.translation}”` : ''}`,
      ),
      '',
    );
  }
  B.push(
    `Write your answers as items \`A2-1\` to \`A2-${items.length}\` in \`${out}.json\` and summarise in \`${out}.md\`. Commit and push before opening part 3.`,
  );
  writeFileSync(join(DIR, f2), B.join('\n') + '\n');

  // Part B: direct checks of links, correction candidates and roles.
  const C = [
    `# Cross-family check, part 3 of 3: Part B (direct), ${date}`,
    '',
    `Open only after your A2 answers are pushed. You may now open \`${base}/${fv}\`.`,
    '',
    '## B1. Links (namings)',
    '',
    'Check that the later text names the earlier text or author in the quoted passage, that the quotation matches, and that `cites` (not `explicitly_credits`) is right.',
    '',
  ];
  pack.links.forEach((l, i) =>
    C.push(
      `- **B1-${i + 1}** \`${l.id}\`: ${l.statement}`,
      ...l.evidence.map((e) => `  - ${e.locator}: “${e.passage}”`),
    ),
  );
  C.push(
    '',
    '## B2. Correction candidates on admitted records',
    '',
    'Each would change an admitted record or role. Check the finding against the source and say whether you agree with the recommendation.',
    '',
  );
  pack.corrections.forEach((c, i) =>
    C.push(
      `- **B2-${i + 1}** \`${c.id}\` on \`${c.claim}\`: ${c.finding} Pack's recommendation: ${c.recommended}`,
      ...(c.evidence ?? []).map((e) => `  - ${e.locator}: “${e.passage}”`),
    ),
  );
  C.push(
    '',
    '## B3. Roles the pack proposes',
    '',
    'With the verdicts file open: for each proposition, do you agree with the earliest-located, earliest-located-term and most-developed roles? Compare with your A1 answers.',
    '',
    '## B4. The maintainer’s hypothesis',
    '',
    'The maintainer asked whether continental philosophy "deconstructs" outdated concepts while the analytic milieu builds the models. The pack does not state this in any record and labels no one. Read the pack record’s section on it only after your answers to B1–B3 are pushed (it is in `review/philosophy-of-ai-extension-pack-2026-11-18.md`, which you may open at this point), and say whether its account of what the texts show is accurate.',
    '',
    `Write items \`B1-*\`, \`B2-*\`, \`B3\`, \`B4\` and a \`Comparison\` section in \`${out}.json\` and \`${out}.md\`. State whether you kept to the blind order, which copies you used, every retrieval failure, and your model and version where known. Edit nothing else.`,
  );
  writeFileSync(join(DIR, f3), C.join('\n') + '\n');

  const verdicts = {
    note: 'The pack’s own answers. Open only after your Part A1 and A2 answers are committed and pushed.',
    A1: Object.fromEntries(
      props
        .filter((p) => p.isNew || p.code === 'Q08')
        .map((p) => {
          const recs = pack.records.filter((r) => r.proposition === p.code);
          const h = (stance, role) =>
            recs.find(
              (r) => STANCES[r.predicate] === stance && r.roles.includes(role),
            )?.id ?? null;
          return [
            `A1-${p.code}`,
            {
              earliestArticulation: h('articulates', 'earliest-located'),
              earliestContesting: h('contests', 'earliest-located'),
              earliestTerm:
                recs.find((r) => r.roles.includes('earliest-located-term'))
                  ?.id ?? null,
              mostDeveloped: h('articulates', 'most-developed'),
              note:
                p.code === 'Q08'
                  ? 'Earliest located articulation stays with the admitted record (Staring into the Singularity).'
                  : null,
            },
          ];
        }),
    ),
    A2: Object.fromEntries(
      items.map(({ n, r }) => [
        `A2-${n}`,
        {
          id: r.id,
          stance: STANCES[r.predicate],
          roles: r.roles,
          engagement: r.engagement ?? null,
          missing: r.missing ?? null,
        },
      ]),
    ),
  };
  writeFileSync(join(DIR, fv), JSON.stringify(verdicts, null, 2) + '\n');
  console.log(`brief written: ${f1}, ${f2}, ${f3}, ${fv}`);
}
