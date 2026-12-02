/**
 * "Model release terms compared" as a CSV file, one row per text and
 * question the page shows: the developer, the terms (the document family),
 * the kind of text, the edition and its dates, then the cell's columns every
 * question set shares (./question-comparison-csv.ts). A question that does
 * not arise for a text's kind is a row with the reason and no record. Built
 * from the same view as the page (`releaseTermsView`); the build writes it
 * beside the page (scripts/comparison-csv.ts).
 */
import type { Dataset } from './schema';
import { releaseTermsFacetNumber } from './release-terms-questions';
import type { ReleaseTermsCollection } from './release-terms';
import { releaseTermsCellNote, releaseTermsView } from './release-terms-view';
import { csvText } from './comparison-csv';
import {
  comparisonCellCsv,
  comparisonCellCsvColumns,
} from './question-comparison-csv';

export const releaseTermsCsvColumns = [
  'developer',
  'terms',
  'text_kind',
  'text',
  'text_date',
  'text_effective',
  ...comparisonCellCsvColumns,
] as const;

export type ReleaseTermsCsvRow = Record<
  (typeof releaseTermsCsvColumns)[number],
  string
>;

/** The rows of the CSV file, text by text in the table's order, then by question. */
export function releaseTermsCsvRows(
  data: Dataset,
  collection: ReleaseTermsCollection,
  baseUrl = '',
): ReleaseTermsCsvRow[] {
  const view = releaseTermsView(data, collection, { every: true });
  const fields = comparisonCellCsv(data, baseUrl);
  return view.texts().flatMap((col) => {
    const v = col.entity.documentVersion!;
    return view.facets.map((facet) => {
      const cell = view.cell(col.text, facet.id);
      return {
        developer: col.developer,
        terms: col.familyLabel,
        text_kind: col.kind,
        text: v.label,
        text_date: v.publishedAt ?? '',
        text_effective: v.effectiveAt ?? '',
        ...fields(
          cell,
          {
            number: releaseTermsFacetNumber(facet.id),
            wording: collection.questions[facet.id].question,
          },
          cell.claim ? releaseTermsCellNote(cell.claim) : '',
        ),
      };
    });
  });
}

/** The CSV text, with a header row and CRLF line ends, as RFC 4180 has them. */
export function releaseTermsCsv(
  data: Dataset,
  collection: ReleaseTermsCollection,
  baseUrl = '',
): string {
  return csvText(
    releaseTermsCsvColumns,
    releaseTermsCsvRows(data, collection, baseUrl),
  );
}
