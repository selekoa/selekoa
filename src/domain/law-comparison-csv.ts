/**
 * "Laws compared" as a CSV file, one row per cell: every text of every
 * instrument (both New York versions) against every question. Built from the
 * same view as the page (`lawsComparedView`), so the file and the table give
 * the same cells. The instrument's columns come first, then the cell's
 * columns every question set shares (./question-comparison-csv.ts).
 * The build writes it beside the page (scripts/comparison-csv.ts).
 */
import type { Dataset } from './schema';
import { lawFacetNumber } from './law-questions';
import type { LawsComparedCollection } from './law-comparison';
import { lawCellNote, lawsComparedView } from './law-comparison-view';
import { csvText } from './comparison-csv';
import {
  comparisonCellCsv,
  comparisonCellCsvColumns,
} from './question-comparison-csv';

export const lawsComparedCsvColumns = [
  'instrument',
  'jurisdiction',
  'instrument_standing',
  'text',
  'text_date',
  ...comparisonCellCsvColumns,
] as const;

export type LawsComparedCsvRow = Record<
  (typeof lawsComparedCsvColumns)[number],
  string
>;

/** The rows of the CSV file, column by column, text by text, then by question. */
export function lawsComparedCsvRows(
  data: Dataset,
  collection: LawsComparedCollection,
  baseUrl = '',
): LawsComparedCsvRow[] {
  const view = lawsComparedView(data, collection);
  const entities = new Map(data.entities.map((e) => [e.id, e]));
  const fields = comparisonCellCsv(data, baseUrl);
  const rows: LawsComparedCsvRow[] = [];
  for (const col of view.columns)
    for (const textId of col.texts) {
      const text = entities.get(textId)!;
      const v = text.documentVersion!;
      for (const facet of view.facets) {
        const cell = view.cell(text.id, facet.id);
        rows.push({
          instrument: col.column.label,
          jurisdiction: col.column.jurisdiction,
          instrument_standing: col.column.standing,
          text: v.label,
          text_date: v.publishedAt ?? '',
          ...fields(
            cell,
            {
              number: lawFacetNumber(facet.id),
              wording: collection.questions[facet.id].question,
            },
            cell.claim ? lawCellNote(cell.claim) : '',
          ),
        });
      }
    }
  return rows;
}

/** The CSV text, with a header row and CRLF line ends, as RFC 4180 has them. */
export function lawsComparedCsv(
  data: Dataset,
  collection: LawsComparedCollection,
  baseUrl = '',
): string {
  return csvText(
    lawsComparedCsvColumns,
    lawsComparedCsvRows(data, collection, baseUrl),
  );
}
