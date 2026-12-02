/**
 * "People and labs" as a CSV file, one row per record, from the same rows
 * as the page (`peopleAndLabsRows`), in the page's order. The build writes
 * it beside the page (scripts/comparison-csv.ts). `date_as_shown` is the
 * record's date with its kind; `sort_date` only orders the rows. The
 * columns on a dated record elsewhere name another record, never a move.
 */
import type { Dataset } from './schema';
import { csvText } from './comparison-csv';
import {
  elsewhereLabel,
  labRowKindLabels,
  noLaterRecordText,
  otherFamilyId,
  peopleAndLabsRows,
  type LabRow,
  type PeopleAndLabsCollection,
} from './people-and-labs';

export const peopleAndLabsCsvColumns = [
  'lab_family',
  'section',
  'record_kind',
  'date_as_shown',
  'sort_date',
  'person_or_subject',
  'relation',
  'object',
  'role_as_recorded',
  'title_on_record_dated',
  'marks',
  'source_titles',
  'stated_reason_by',
  'stated_reason',
  'dated_record_elsewhere',
  'dated_record_elsewhere_organisation',
  'dated_record_elsewhere_date',
  'gap_between_the_dates',
  'dated_record_elsewhere_link',
  'undated_records_elsewhere_no_date_not_placed_before_or_after',
  'statement',
  'record',
] as const;

/** One CSV row per page row. */
export function peopleAndLabsCsvRows(
  rows: LabRow[],
  collection: Pick<
    PeopleAndLabsCollection,
    'families' | 'sections' | 'otherOrganisations'
  >,
  baseUrl = '',
) {
  const family = new Map(collection.families.map((f) => [f.id, f.name]));
  family.set(otherFamilyId, collection.otherOrganisations.label);
  return rows.map((r) => ({
    lab_family: family.get(r.familyId) ?? r.familyId,
    section: collection.sections[r.section].label,
    record_kind: labRowKindLabels[r.kind],
    date_as_shown: r.timeText,
    sort_date: r.date ?? '',
    person_or_subject: r.subjectName,
    relation: r.relation,
    object: r.objectText,
    role_as_recorded: r.role ?? '',
    title_on_record_dated: r.titleOnRecord?.date ?? '',
    marks: r.marks.join('; '),
    source_titles: r.sources.join('; '),
    stated_reason_by: r.reason?.by ?? '',
    stated_reason: r.reason?.text ?? '',
    dated_record_elsewhere: r.datedRecordElsewhere
      ? elsewhereLabel(r.datedRecordElsewhere)
      : r.kind === 'departure'
        ? noLaterRecordText
        : '',
    dated_record_elsewhere_organisation:
      r.datedRecordElsewhere?.organisationName ?? '',
    dated_record_elsewhere_date: r.datedRecordElsewhere?.timeText ?? '',
    gap_between_the_dates: r.datedRecordElsewhere
      ? (r.datedRecordElsewhere.gap ?? 'order not established by the dates')
      : '',
    dated_record_elsewhere_link: r.datedRecordElsewhere
      ? `${baseUrl}/claim/${r.datedRecordElsewhere.claimId}`
      : '',
    undated_records_elsewhere_no_date_not_placed_before_or_after: (
      r.undatedElsewhere ?? []
    )
      .map(
        (u) =>
          `${u.relation} ${u.organisationName} (${baseUrl}/claim/${u.claimId})`,
      )
      .join('; '),
    statement: r.statement,
    record: `${baseUrl}/claim/${r.claimId}`,
  }));
}

/** The page's rows as a CSV file, with a header row. */
export function peopleAndLabsCsv(
  data: Dataset,
  collection: PeopleAndLabsCollection,
  baseUrl = '',
): string {
  return csvText(
    peopleAndLabsCsvColumns,
    peopleAndLabsCsvRows(
      peopleAndLabsRows(data, collection),
      collection,
      baseUrl,
    ),
  );
}
