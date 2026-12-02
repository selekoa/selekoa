/**
 * A research starter for "Kinds of AI": every record of the collection, family
 * by family and name by name, with each one's earliest located use or the
 * reason it is withheld, the searches behind it and the timeline. Built from
 * the same rows as the page (`kindsRows`, `kindsConcepts`).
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
import {
  kindsConcepts,
  kindsRowKindLabels,
  kindsRows,
  placedThrough,
  rowsSpan,
  type KindsRow,
} from './kinds-of-ai';
import type { NamingCollection } from './naming';

const kindsKeyLimits = (collection: NamingCollection) => [
  keyLimits[0],
  'The families, names and criteria come from the research pack. Rows and their order are computed from stored records by fixed rules; the only connecting text is the collection’s own notes, quoted below.',
  ...(collection.placementNote ? [collection.placementNote] : []),
  ...(collection.criterionNote ? [collection.criterionNote] : []),
  ...(collection.dateOrderNote ? [collection.dateOrderNote] : []),
];

/** The starter: every record of the collection. */
export async function kindsStarter(
  data: Dataset,
  collection: NamingCollection,
) {
  const rows = kindsRows(data, collection);
  const concepts = kindsConcepts(data, collection, rows);
  const claimIds = rows.map((r) => r.claimId);
  const records = starterRecords(
    data,
    claimIds,
    concepts.map((c) => c.concept.id),
    [],
  );
  const starter = {
    format: 'selekoa-research-starter',
    formatVersion: 1,
    dataset: { metadata: data.meta, fingerprint: await fingerprint(data) },
    kinds: {
      collectionId: collection.id,
      collectionVersion: collection.version,
      collectionFingerprint: await fingerprint(collection),
      interpretationStatus: 'machine-proposed',
      orderedClaimIds: claimIds,
      rows,
      concepts: concepts.map((c) => ({
        id: c.concept.id,
        name: c.concept.name,
        group: c.group,
        criterion: c.criterion,
        terms: c.terms,
        earliestLocatedClaimId: c.earliest?.claim.id ?? null,
        withheld: c.withheld
          ? { reason: c.withheld, recordedAt: c.withheldAt ?? null }
          : null,
        search: collection.searches[c.concept.id] ?? null,
      })),
      corrections: collection.corrections,
    },
    reviewStatus: reviewStatus(data, claimIds),
    disagreements: records.disagreements,
    inferences: records.inferences,
    claims: records.claims,
    evidence: records.evidence,
    sources: records.sources,
    entities: records.entities,
    limits: [
      ...kindsKeyLimits(collection),
      ...collection.limits,
      ...limits.slice(2),
    ],
  };
  // Snapshot so later caller mutations cannot change the export.
  return JSON.parse(canonicalJson(starter)) as typeof starter;
}

export type KindsStarter = Awaited<ReturnType<typeof kindsStarter>>;

const rowLine = (r: KindsRow) =>
  `| ${cell(r.timeText)} | ${cell(kindsRowKindLabels[r.kind])} | ${cell(r.documentName ?? '')} | ${cell(r.statement)} | ${r.claimId} |`;

const table = (rows: KindsRow[]) => [
  '| Date | Kind | Text | Record | ID |',
  '| --- | --- | --- | --- | --- |',
  ...rows.map(rowLine),
  '',
];

export function kindsStarterMarkdown(
  starter: KindsStarter,
  collection: NamingCollection,
) {
  const claims = new Map(starter.claims.map((c) => [c.id, c]));
  const rows = starter.kinds.rows as KindsRow[];
  const byId = new Map(rows.map((r) => [r.claimId, r]));
  const lines = [
    `# ${md(collection.title)}: research starter`,
    '',
    `A machine-computed starting point for independent checking. It is not a finding or a history of the field. Collection ${collection.id}; version ${starter.kinds.collectionVersion}; dataset updated ${starter.dataset.metadata.updatedAt}. Fingerprints and technical notes are at the end.`,
    '',
    md(collection.question),
    '',
    `The records are dated ${rowsSpan(rows).first} to ${rowsSpan(rows).last}.`,
    '',
    md(collection.introduction),
    '',
  ];
  for (const group of collection.groups) {
    lines.push('## ' + md(group.label), '', md(group.description), '');
    for (const c of starter.kinds.concepts.filter(
      (x) => x.group === group.id,
    )) {
      const under = (by: string) =>
        rows.filter((r) =>
          r.placements.some((p) => p.conceptId === c.id && p.by === by),
        );
      lines.push(
        '### ' + md(c.name),
        '',
        `Criterion for placing a text here: ${md(c.criterion)}`,
        '',
        `Names searched: ${c.terms.map(md).join('; ')}`,
        '',
      );
      if (c.earliestLocatedClaimId) {
        const r = byId.get(c.earliestLocatedClaimId)!;
        lines.push(
          `Earliest located: ${md(r.documentName ?? '')} (${md(r.timeText)}), record ${r.claimId}.`,
          '',
        );
      } else if (c.withheld) {
        lines.push(
          `Earliest located: withheld (${c.withheld.recordedAt ?? 'date not recorded'}). ${md(c.withheld.reason)}`,
          '',
        );
        if (collection.withheldNote)
          lines.push(md(collection.withheldNote), '');
      } else
        lines.push('Earliest located: no naming record under this entry.', '');
      const own = [...under('record'), ...under('attributed')];
      if (own.length) lines.push(...table(own));
      const related = under('text');
      if (related.length)
        lines.push(
          'Other records about its texts, each with the record that places it here:',
          '',
          '| Date | Kind | Text | Record | ID | Placed here through |',
          '| --- | --- | --- | --- | --- | --- |',
          ...related.map(
            (r) => `${rowLine(r)} ${placedThrough(r, c.id).join(', ')} |`,
          ),
          '',
        );
      if (c.search)
        lines.push(
          'How we searched:',
          '',
          `- Venues: ${md(c.search.venues)}`,
          `- Years: ${md(c.search.years)}`,
          `- Methods: ${md(c.search.methods)}`,
          `- Gaps: ${md(c.search.gaps)}`,
          `- Retrieval failures: ${md(c.search.failures)}`,
          ...(c.search.check
            ? [
                `- Cross-family check${c.withheld ? ' (a lead; the role stays withheld)' : ''}: ${md(c.search.check)}`,
              ]
            : []),
          '',
        );
    }
  }
  const unplaced = rows.filter((r) => !r.placements.length);
  if (unplaced.length)
    lines.push(
      '## Other records of the collection',
      '',
      md(collection.unplacedNote ?? ''),
      '',
      ...table(unplaced),
    );
  lines.push(
    '## Headlines replaced',
    '',
    ...starter.kinds.corrections.map(
      (c) =>
        `- ${md(c.replaced)} ${md(c.reason)} (${c.recordedAt}; records ${c.claimIds.join(', ')})`,
    ),
    '',
    '## Key limits',
    '',
    ...kindsKeyLimits(collection).map((s) => '- ' + md(s)),
    ...collection.limits.map((s) => '- ' + md(s)),
    '',
    '## Review status of these records',
    '',
    ...reviewStatusSentences(starter.reviewStatus).map((s) => '- ' + md(s)),
    '',
    '## Records, in date order',
    '',
    ...(collection.dateOrderNote ? [md(collection.dateOrderNote), ''] : []),
  );
  for (const r of rows)
    lines.push(
      ...claimBlockLines(
        starter,
        claims.get(r.claimId)!,
        kindsRowKindLabels[r.kind],
      ),
    );
  lines.push(
    ...closingLines(starter),
    '## Further limits and technical notes',
    '',
    ...limits.slice(2).map((s) => '- ' + md(s)),
    '',
    `Collection: ${collection.id} · version ${starter.kinds.collectionVersion} · ${starter.kinds.interpretationStatus}`,
    `Collection fingerprint: ${starter.kinds.collectionFingerprint}`,
    `Dataset: ${md(starter.dataset.metadata.title)} · schema ${starter.dataset.metadata.schemaVersion} · updated ${starter.dataset.metadata.updatedAt}`,
    `Dataset fingerprint: ${starter.dataset.fingerprint}`,
  );
  return lines.join('\n').trimEnd() + '\n';
}
