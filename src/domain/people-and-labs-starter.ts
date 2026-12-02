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
  elsewhereLabel,
  familyLimits,
  labGroups,
  labRowKindLabels,
  noLaterRecordText,
  roleText,
  undatedLabel,
  undatedNote,
  peopleAndLabsRows,
  type LabRow,
  type LabSection,
  type PeopleAndLabsCollection,
} from './people-and-labs';

const labKeyLimits = (collection: PeopleAndLabsCollection) => [
  keyLimits[0],
  'The lab families come from the research packs. Sections and order are computed from stored records by fixed rules, and no connecting text is added.',
  collection.dateNote,
  collection.nextRecordNote,
  collection.dossierNote,
];

/** A research starter for one lab family of "People and labs". */
export async function labStarter(
  data: Dataset,
  collection: PeopleAndLabsCollection,
  familyId: string,
) {
  const group = labGroups(peopleAndLabsRows(data, collection), collection).find(
    (g) => g.family.id === familyId,
  );
  if (!group) throw new Error('No lab family with records: ' + familyId);
  const claimIds = group.rows.map((r) => r.claimId);
  // The records a departure's "next dated record" names travel with it.
  const named = group.rows.flatMap((r) => [
    ...(r.datedRecordElsewhere ? [r.datedRecordElsewhere.claimId] : []),
    ...(r.undatedElsewhere ?? []).map((u) => u.claimId),
  ]);
  const records = starterRecords(
    data,
    [...new Set([...claimIds, ...named])],
    group.family.includes ?? [],
    [],
  );
  const starter = {
    format: 'selekoa-research-starter',
    formatVersion: 1,
    dataset: { metadata: data.meta, fingerprint: await fingerprint(data) },
    lab: {
      collectionId: collection.id,
      collectionVersion: collection.version,
      collectionFingerprint: await fingerprint(collection),
      family: group.family,
      interpretationStatus: 'machine-proposed',
      orderedClaimIds: claimIds,
      rows: group.rows,
      cannotTell: familyLimits(data, group.rows),
    },
    reviewStatus: reviewStatus(data, claimIds),
    disagreements: records.disagreements,
    inferences: records.inferences,
    claims: records.claims,
    evidence: records.evidence,
    sources: records.sources,
    entities: records.entities,
    limits: [
      ...labKeyLimits(collection),
      ...collection.cannotTell,
      ...limits.slice(2),
    ],
  };
  // Snapshot so later caller mutations cannot change the export.
  return JSON.parse(canonicalJson(starter)) as typeof starter;
}

export type LabStarter = Awaited<ReturnType<typeof labStarter>>;

const rowLine = (r: LabRow) => {
  const role = roleText(r) ? ` · ${roleText(r)}` : '';
  const marks = r.marks.length ? ` · ${r.marks.join('; ')}` : '';
  const next = r.datedRecordElsewhere
    ? ` ${elsewhereLabel(r.datedRecordElsewhere)}: ${r.datedRecordElsewhere.relation} ${r.datedRecordElsewhere.organisationName}, ${r.datedRecordElsewhere.timeText} (${r.datedRecordElsewhere.claimId}); ${r.datedRecordElsewhere.gap ? 'gap between the dates: ' + r.datedRecordElsewhere.gap : 'the dates do not establish which came first'}.`
    : r.kind === 'departure'
      ? ` ${noLaterRecordText}`
      : '';
  const undated = r.undatedElsewhere?.length
    ? ` ${undatedLabel}: ${r.undatedElsewhere.map((u) => `${u.relation} ${u.organisationName} (${u.claimId})`).join('; ')} (${undatedNote}).`
    : '';
  return `| ${cell(r.timeText)} | ${cell(labRowKindLabels[r.kind])} | ${cell(r.subjectName)} | ${cell(r.relation + ' ' + r.objectText)}${cell(role + marks)} | ${cell(r.statement + next + undated)} | ${r.claimId} |`;
};

export function labStarterMarkdown(
  starter: LabStarter,
  collection: PeopleAndLabsCollection,
) {
  const claims = new Map(starter.claims.map((c) => [c.id, c]));
  const { family, rows } = starter.lab;
  const sections: LabSection[] = ['founders', 'roles', 'arrivals', 'other'];
  const lines = [
    `# ${md(family.name)}: people and founding, research starter`,
    '',
    `A machine-computed starting point for independent checking, from “${md(collection.title)}”. It is not a finding or a history of the laboratory. Lab family ${family.id}; collection version ${starter.lab.collectionVersion}; dataset updated ${starter.dataset.metadata.updatedAt}. Fingerprints and technical notes are at the end.`,
    '',
  ];
  if (family.note) lines.push(md(family.note), '');
  if (family.includes?.length)
    lines.push(
      'Organisations in this family: ' +
        [family.id, ...family.includes]
          .map((id) => starter.entities.find((e) => e.id === id)?.name ?? id)
          .map(md)
          .join(', ') +
        '.',
      '',
    );
  for (const section of sections) {
    const mine = rows.filter((r: LabRow) => r.section === section);
    if (!mine.length) continue;
    lines.push(
      '## ' + md(collection.sections[section].label),
      '',
      md(collection.sections[section].description),
      '',
      '| Date | Kind | Person or subject | Relation | Record | ID |',
      '| --- | --- | --- | --- | --- | --- |',
      ...mine.map(rowLine),
      '',
    );
  }
  lines.push(
    '## Key limits',
    '',
    ...labKeyLimits(collection).map((s) => '- ' + md(s)),
    '',
    '## What these records cannot tell you',
    '',
    ...collection.cannotTell.map((s) => '- ' + md(s)),
    ...starter.lab.cannotTell.map(
      (g) => `- ${md(g.text)} (claims: ${g.claimIds.join(', ')})`,
    ),
    '',
    '## Review status of these records',
    '',
    ...reviewStatusSentences(starter.reviewStatus).map((s) => '- ' + md(s)),
    '',
    '## Records',
    '',
  );
  const listed = new Set<string>();
  for (const r of rows as LabRow[]) {
    listed.add(r.claimId);
    lines.push(
      ...claimBlockLines(
        starter,
        claims.get(r.claimId)!,
        labRowKindLabels[r.kind],
      ),
    );
  }
  const named = starter.claims.filter((c) => !listed.has(c.id));
  if (named.length) {
    lines.push(
      '### Records named beside departures',
      '',
      'Records at other organisations that a departure row names as the person’s next dated record or as an undated record elsewhere.',
      '',
    );
    for (const c of named)
      lines.push(...claimBlockLines(starter, c, 'Named record'));
  }
  lines.push(
    ...closingLines(starter),
    '## Further limits and technical notes',
    '',
    ...limits.slice(2).map((s) => '- ' + md(s)),
    '',
    `Collection: ${collection.id} · version ${starter.lab.collectionVersion} · ${starter.lab.interpretationStatus}`,
    `Collection fingerprint: ${starter.lab.collectionFingerprint}`,
    `Dataset: ${md(starter.dataset.metadata.title)} · schema ${starter.dataset.metadata.schemaVersion} · updated ${starter.dataset.metadata.updatedAt}`,
    `Dataset fingerprint: ${starter.dataset.fingerprint}`,
  );
  return lines.join('\n').trimEnd() + '\n';
}
