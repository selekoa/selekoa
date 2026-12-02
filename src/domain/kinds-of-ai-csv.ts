/**
 * "Kinds of AI" as a CSV file, one line per record, in the order of the
 * page's timeline (`kindsRows`). The build writes it beside the page
 * (scripts/comparison-csv.ts). `date_as_shown` is the record's date with its
 * kind; `sort_date` only orders the rows, and `date_order_note` says where
 * the dates do not establish that order. `placed_by_record` names the stored
 * records that place a row under a family or name.
 */
import type { Dataset } from './schema';
import { csvText } from './comparison-csv';
import { kindsRowKindLabels, kindsRows, type KindsRow } from './kinds-of-ai';
import type { NamingCollection } from './naming';

export const kindsCsvColumns = [
  'families_and_names',
  'placed_by',
  'placed_by_record',
  'record_kind',
  'date_as_shown',
  'sort_date',
  'date_precision',
  'date_order_note',
  'wording_attested',
  'text',
  'name_as_written',
  'statement',
  'record',
] as const;

const placedBy = {
  record: 'the record is about it',
  attributed: 'listed among its attributed statements',
  text: 'a text it is about is placed there by another record',
} as const;
export const notPlaced = 'not placed under a family or name';

/** Where a row's date does not establish its order, and why. */
const dateOrderNote = (r: KindsRow) =>
  r.precision === 'year' || r.precision === 'month'
    ? `Dated only to the ${r.precision}: its place among records of the same ${r.precision} dated more precisely is not established by the dates.`
    : r.precision
      ? ''
      : 'Undated: listed after the dated records.';

/** One CSV row per record. */
export function kindsCsvRows(
  rows: KindsRow[],
  data: Pick<Dataset, 'entities'>,
  baseUrl = '',
) {
  const names = new Map(data.entities.map((e) => [e.id, e.name]));
  const name = (id: string) => names.get(id) ?? id;
  // `https://selekoa.org/` and `https://selekoa.org` give the same links.
  const root = baseUrl.replace(/\/+$/, '');
  return rows.map((r) => ({
    families_and_names:
      r.placements.map((p) => name(p.conceptId)).join('; ') || notPlaced,
    placed_by:
      [...new Set(r.placements.map((p) => placedBy[p.by]))].join('; ') ||
      notPlaced,
    placed_by_record:
      r.placements
        .map(
          (p) =>
            `${name(p.conceptId)}: ${p.by === 'attributed' ? 'the collection’s list of attributed statements' : p.via.join(', ')}`,
        )
        .join('; ') || notPlaced,
    record_kind: kindsRowKindLabels[r.kind],
    date_as_shown: r.timeText,
    sort_date: r.date ?? '',
    date_precision: r.precision ?? 'unknown',
    date_order_note: dateOrderNote(r),
    wording_attested: r.attested ?? '',
    text: r.documentName ?? '',
    name_as_written: r.nameAsWritten ?? '',
    statement: r.statement,
    record: `${root}/claim/${r.claimId}`,
  }));
}

/** The page's records as a CSV file, with a header row. */
export function kindsCsv(
  data: Dataset,
  collection: NamingCollection,
  baseUrl = '',
): string {
  return csvText(
    kindsCsvColumns,
    kindsCsvRows(kindsRows(data, collection), data, baseUrl),
  );
}
