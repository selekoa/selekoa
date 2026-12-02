// Render pack.json as the readable pack.md. Run: node research/held-persons/render.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const pack = JSON.parse(
  readFileSync('research/held-persons/pack.json', 'utf8'),
);
const E = new Map(
  JSON.parse(readFileSync('data/entities.json', 'utf8')).map((e) => [e.id, e]),
);
const t = (d) =>
  d === 'fsf-2024-announcement'
    ? 'Introducing the Frontier Safety Framework'
    : (E.get(d)?.name ?? d);
const src = new Map(pack.sources.map((s) => [s.key, s]));
const time = (x) =>
  x.kind === 'interval'
    ? `from ${x.from ?? '?'}${x.until ? ` until ${x.until}` : ' (end not recorded)'}`
    : x.kind === 'snapshot'
      ? `snapshot ${x.date}`
      : x.kind === 'event'
        ? `event ${x.date}`
        : 'unknown';
const L = [];
L.push(
  `# ${pack.title}`,
  '',
  `Candidate pack, prepared ${pack.prepared} by ${pack.preparedBy} against \`main\` at \`${pack.base}\`. ${pack.status}. Cross-family check: ${pack.checkedBy}. Generated from \`pack.json\` by \`render.mjs\`; the rules are in [scope.md](scope.md).`,
  '',
);
L.push('## Counts', '', '| | |', '| --- | ---: |');
for (const [k, v] of Object.entries(pack.counts))
  if (typeof v !== 'object') L.push(`| ${k} | ${v} |`);
L.push(
  '',
  'Persons by identifying basis (a person can have more than one):',
  '',
);
for (const [k, v] of Object.entries(pack.counts.byBasis))
  L.push(`- ${k}: ${v}`);
L.push(
  '',
  '## Proposed persons',
  '',
  'Each person: the printed forms, the identifying sources (basis, passage) and the texts credited. Every passage is checked in `verification.json`.',
  '',
);
const authors = pack.persons.filter((p) => p.credits);
for (const p of [...authors].sort((a, b) =>
  a.sortName.localeCompare(b.sortName),
)) {
  L.push(
    `### ${p.name} (\`${p.id}\`)`,
    '',
    `- Sort name: ${p.sortName}. Subtype: ${p.subtype}.${p.aliases.length ? ` Aliases: ${p.aliases.join(', ')}.` : ''}${p.weakBasisOnly ? ' **Weak basis only** (open question 3).' : ''}`,
    `- Description: ${p.description}`,
  );
  for (const i of p.identity)
    L.push(
      `- ${i.basis}, “${t(i.document)}”: “${i.passage}” (${src.get(i.source)?.title ?? i.source})${i.note ? `. ${i.note}` : ''}`,
    );
  L.push('');
}
L.push('## Executives (heads of Chinese developers)', '');
for (const p of pack.persons.filter((p) => !p.credits))
  L.push(
    `- **${p.name}** (\`${p.id}\`)${p.aliases?.length ? `, aliases ${p.aliases.join(', ')}` : ''}: ${p.description}${p.aliasNote ? ` ${p.aliasNote}` : ''}`,
  );
for (const p of pack.existingPersons)
  L.push(`- Existing \`${p.id}\`: ${p.joinBasis ?? p.note}`);
L.push(
  '',
  '## Role records',
  '',
  '| ID | Subject | Object | Role | Time | Source |',
  '| --- | --- | --- | --- | --- | --- |',
);
for (const c of pack.claims.filter((c) => c.predicate !== 'authored'))
  L.push(
    `| ${c.id} | ${c.subject} | ${c.object.entityId} | ${c.attributes?.role ?? c.predicate} | ${time(c.time)} | ${[...new Set(c.evidence.map((e) => src.get(e.source)?.title ?? e.source))].join('; ')} |`,
  );
L.push(
  '',
  '## Document: the FSF announcement post',
  '',
  `- \`${pack.documents[0].id}\`: “${pack.documents[0].title}” (${pack.documents[0].subtype}, ${pack.documents[0].publishedAt}, Google DeepMind).`,
  `- ${pack.documents[0].change}`,
  `- ${pack.documents[0].relation}`,
  '- Authorship records: Anca Dragan (stored person), Helen King and Allan Dafoe (proposed above).',
  '',
);
L.push(
  '## Held',
  '',
  'Names kept as printed, or credits not joined to a proposed person, with the reason.',
  '',
  '| Name | Texts | Reason |',
  '| --- | --- | --- |',
);
for (const h of pack.held)
  L.push(
    `| ${h.name} | ${h.credits.map((c) => `${t(c.document)} (“${c.form}”)`).join('; ')} | ${h.reason.replace(/\|/g, '/')} |`,
  );
L.push(
  '',
  '## The twelve admitted persons',
  '',
  '| Person | Finding |',
  '| --- | --- |',
);
for (const a of pack.admitted)
  L.push(`| ${a.name} (\`${a.id}\`) | ${a.finding} |`);
L.push(
  '',
  '## Out of scope',
  '',
  `- Pen names and list senders: ${pack.excluded.join(', ')} (open question 1).`,
  `- Below the citation cut-off (${pack.cutoff}): ${pack.belowCutoff.map((b) => `${b.form} (${b.combined})`).join(', ')}.`,
  '- Chinese developers without a filing in this pass:',
  ...pack.chineseHeadsNotFound.map((n) => `  - ${n.developer}: ${n.reason}`),
  '',
);
L.push(
  '## Sources',
  '',
  '| Key | Title | Status | SHA-256 | Retrieved | Dataset source |',
  '| --- | --- | ---: | --- | --- | --- |',
);
for (const s of pack.sources)
  L.push(
    `| ${s.key} | ${(s.title ?? '').replace(/\|/g, '/')} | ${s.httpStatus} | \`${(s.sha256 ?? '').slice(0, 12)}…\` | ${s.retrievedAt} | ${s.datasetSource ?? ''} |`,
  );
writeFileSync('research/held-persons/pack.md', L.join('\n') + '\n');
console.log('pack.md', L.length, 'lines');
