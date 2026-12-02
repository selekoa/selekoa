/**
 * A research starter for "Papers the record cites": every listed work with
 * its basis, versions, byline, what it says it contributes and the stored
 * citations behind a basis-1 count. Built from the same rows as the page
 * (`keyPaperRows`).
 */
import type { Dataset } from './schema';
import {
  cell,
  claimBlockLines,
  closingLines,
  keyLimits,
  limits,
  starterRecords,
} from './starter';
import { canonicalJson, fingerprint, md } from './references';
import { reviewStatus, reviewStatusSentences } from './review-status';
import { keyPaperRows, paperDateText, type PaperRow } from './key-papers';
import { keyPapers } from '../reading/key-papers';
import { keyPapersText } from '../reading/key-papers-text';

const starterKeyLimits = [
  keyLimits[0],
  'The two bases and the list of works come from the research pack, as the maintainer decided on 2026-10-28. The rows, their order and every count except the index’s are computed from stored records by fixed rules.',
  keyPapersText.dateNote,
  keyPapersText.dateOrderNote,
  keyPapersText.creditsNote,
];

/** The starter: every listed work and the records the page shows. */
export async function keyPapersStarter(data: Dataset) {
  const rows = keyPaperRows(data);
  const claimIds = rows.flatMap((r) => [
    ...r.contributions.map((c) => c.claimId),
    ...r.credits.map((c) => c.claimId),
    ...r.citations.map((c) => c.claimId),
  ]);
  const workIds = new Set(rows.map((r) => r.documentId));
  const records = starterRecords(
    data,
    claimIds,
    [...workIds, ...rows.flatMap((r) => r.persons.map((p) => p.id))],
    data.sources
      .filter(
        (s) =>
          (s.documentId && workIds.has(s.documentId)) ||
          rows.some((r) =>
            data.entities
              .find((e) => e.id === r.documentId)
              ?.sourceIds.includes(s.id),
          ),
      )
      .map((s) => s.id),
  );
  const starter = {
    format: 'selekoa-research-starter',
    formatVersion: 1,
    dataset: { metadata: data.meta, fingerprint: await fingerprint(data) },
    papers: {
      collectionId: keyPapers.id,
      claimIdPrefixes: keyPapers.claimIdPrefixes,
      recordsNote: keyPapersText.recordsNote,
      collectionVersion: keyPapers.version,
      collectionFingerprint: await fingerprint(keyPapers),
      interpretationStatus: 'machine-proposed',
      checkDate: keyPapers.checkDate,
      basis1: {
        threshold: keyPapers.basis1.threshold,
        definition: keyPapers.basis1.definition,
      },
      basis2: {
        index: keyPapers.basis2.index,
        query: keyPapers.basis2.query,
        filters: keyPapers.basis2.filters,
        retrievedAt: keyPapers.basis2.retrievedAt,
        definition: keyPapers.basis2.definition,
      },
      orderedDocumentIds: rows.map((r) => r.documentId),
      rows,
    },
    reviewStatus: reviewStatus(data, claimIds),
    disagreements: records.disagreements,
    inferences: records.inferences,
    claims: records.claims,
    evidence: records.evidence,
    sources: records.sources,
    entities: records.entities,
    limits: [...starterKeyLimits, ...keyPapersText.limits, ...limits.slice(2)],
  };
  // Snapshot so later caller mutations cannot change the export.
  return JSON.parse(canonicalJson(starter)) as typeof starter;
}

export type KeyPapersStarter = Awaited<ReturnType<typeof keyPapersStarter>>;

const figure = (r: PaperRow) =>
  r.index
    ? `rank ${r.index.rank}, ${r.index.citationCount} citations`
    : `${r.citingCount}`;

const table = (rows: PaperRow[], basis: 1 | 2) => [
  basis === 1
    ? '| Earliest recorded version | Work | Citing dataset documents | ID |'
    : '| Earliest recorded version | Work | Index rank and count | ID |',
  '| --- | --- | --- | --- |',
  ...rows.map(
    (r) =>
      `| ${cell(paperDateText(r))} | ${cell(r.name)} | ${figure(r)} | ${r.documentId} |`,
  ),
  '',
];

export function keyPapersStarterMarkdown(starter: KeyPapersStarter) {
  const claims = new Map(starter.claims.map((c) => [c.id, c]));
  const rows = starter.papers.rows as PaperRow[];
  const { basis1, basis2 } = starter.papers;
  const lines = [
    `# ${md(keyPapers.title)}: research starter`,
    '',
    `A machine-computed starting point for independent checking. It is not a finding or a ranking. Collection ${keyPapers.id}; version ${starter.papers.collectionVersion}; dataset updated ${starter.dataset.metadata.updatedAt}. Fingerprints and technical notes are at the end.`,
    '',
    md(keyPapers.question),
    '',
    md(keyPapersText.introduction),
    '',
    '## ' + md(keyPapersText.basis1Label),
    '',
    md(basis1.definition),
    '',
    md(keyPapersText.basis1Note),
    '',
    ...table(
      rows.filter((r) => r.basis === 1),
      1,
    ),
    '## ' + md(keyPapersText.basis2Label),
    '',
    md(basis2.definition),
    '',
    `Index: ${md(basis2.index)}. Query: ${md(basis2.query)}. Filters: ${md(basis2.filters)}. Retrieved ${basis2.retrievedAt}.`,
    '',
    md(keyPapersText.basis2Note),
    '',
    ...table(
      rows.filter((r) => r.basis === 2),
      2,
    ),
    '## Key limits',
    '',
    ...starterKeyLimits.map((s) => '- ' + md(s)),
    ...keyPapersText.limits.map((s) => '- ' + md(s)),
    '- ' + md(keyPapersText.recordsNote),
    '',
    '## Review status of these records',
    '',
    ...reviewStatusSentences(starter.reviewStatus).map((s) => '- ' + md(s)),
    '',
    '## Works',
    '',
    md(keyPapersText.dateOrderNote),
    '',
  ];
  for (const r of rows) {
    lines.push(
      `### ${md(r.name)}`,
      '',
      `- Record: ${r.documentId} (${md(r.subtype)})`,
      `- Earliest recorded version: ${md(paperDateText(r))}`,
      `- Versions recorded: ${r.versions.map((v) => `${md(v.label)}, ${v.date ?? 'date unknown'}`).join('; ')}`,
      `- Authors as printed: ${r.authors.length ? r.authors.map(md).join('; ') : 'no byline recorded'}`,
      ...(r.persons.length
        ? [
            `- Persons linked by an authorship record: ${r.persons.map((p) => `${md(p.name)} (${p.id})`).join('; ')}`,
          ]
        : []),
      r.index
        ? `- Basis 2: ${md(r.index.name)}, rank ${r.index.rank}, ${r.index.citationCount} citations, retrieved ${r.index.retrievedAt}. Cited by ${r.citingCount} dataset documents in the stored citation records.`
        : `- Basis 1: cited by ${r.citingCount} dataset documents in the stored citation records.`,
      ...r.thought.map(
        (t) =>
          `- Propositions collection ${md(t.title)} (${t.collectionId}) holds ${t.claimIds.length} records of this text: ${t.claimIds.join(', ')}`,
      ),
      '',
    );
    if (r.citations.length)
      lines.push(
        'Citation records (each with its evidence in the JSON file):',
        '',
        '| Citing record’s date | Citing document | Record |',
        '| --- | --- | --- |',
        ...r.citations.map(
          (c) =>
            `| ${c.date ?? 'date unknown'} | ${cell(c.name)} | ${c.claimId} |`,
        ),
        '',
      );
    if (r.credits.length) {
      lines.push(md(keyPapersText.creditsLabel) + ':', '');
      for (const c of r.credits)
        lines.push(...claimBlockLines(starter, claims.get(c.claimId)!, c.kind));
    }
    if (r.contributions.length) {
      lines.push(md(keyPapersText.contributionNote), '');
      for (const c of r.contributions)
        lines.push(
          ...claimBlockLines(
            starter,
            claims.get(c.claimId)!,
            c.priority
              ? 'In its own words, with its own priority claim'
              : 'In its own words',
          ),
        );
    } else lines.push(md(keyPapersText.noContribution), '');
  }
  lines.push(
    ...closingLines(starter),
    '## Further limits and technical notes',
    '',
    ...limits.slice(2).map((s) => '- ' + md(s)),
    '',
    `Collection: ${keyPapers.id} · version ${starter.papers.collectionVersion} · ${starter.papers.interpretationStatus}`,
    `Collection fingerprint: ${starter.papers.collectionFingerprint}`,
    `Dataset: ${md(starter.dataset.metadata.title)} · schema ${starter.dataset.metadata.schemaVersion} · updated ${starter.dataset.metadata.updatedAt}`,
    `Dataset fingerprint: ${starter.dataset.fingerprint}`,
  );
  return lines.join('\n').trimEnd() + '\n';
}
