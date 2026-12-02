/**
 * A question-set comparison as a CSV file, one row per text and question:
 * the set's own columns naming the text (an instrument and its standing, a
 * developer and its terms), then the cell's columns, which every set shares.
 * The cell's columns follow the framework comparison's file, with the working
 * translation and the date kind added
 * (review/laws-compared-pack-2026-11-02.md, "Collection and page plan").
 * Built from the same cell resolver as the page (./question-comparison.ts),
 * so the file and the table give the same cells.
 */
import type { Dataset } from './schema';
import {
  comparisonSearchRecord,
  comparisonStatusLabels,
  type ComparisonCell,
} from './question-comparison';

/** The columns every set's file ends with, after its own. */
export const comparisonCellCsvColumns = [
  'question_id',
  'question',
  'status',
  'passage_type',
  'passage',
  'translation',
  'locator',
  'source_url',
  'archive_url',
  'date_checked',
  'date_kind',
  'note',
  'search_notes',
  'record',
] as const;

export type ComparisonCellCsvFields = Record<
  (typeof comparisonCellCsvColumns)[number],
  string
>;

const dateKinds: Record<string, string> = {
  publication: 'date of issue',
  effective: 'takes effect',
  revision: 'revision',
  signature: 'signature',
  announcement: 'announcement',
};

/**
 * The cell's fields of a row: its question, status, the passages shown on
 * the page (a recorded absence's quotations only), their locators and
 * sources, the note and the search.
 */
export function comparisonCellCsv(
  data: Dataset,
  baseUrl = '',
): (
  cell: ComparisonCell,
  question: { number: string; wording: string },
  note: string,
) => ComparisonCellCsvFields {
  const evidence = new Map(data.evidence.map((e) => [e.id, e]));
  const sources = new Map(data.sources.map((s) => [s.id, s]));
  return (cell, question, note) => {
    const claim = cell.claim;
    const items = claim ? claim.evidenceIds.map((id) => evidence.get(id)!) : [];
    const shown =
      cell.status === 'not-found'
        ? items.filter((e) => e.passageType === 'quote')
        : items;
    const used = [...new Set(shown.map((e) => e.sourceId))].map((id) =>
      sources.get(id)!,
    );
    const search =
      claim && cell.status === 'not-found'
        ? comparisonSearchRecord(claim)
        : null;
    const time = claim?.time;
    return {
      question_id: question.number,
      question: question.wording,
      status: comparisonStatusLabels[cell.status],
      passage_type: [...new Set(shown.map((e) => e.passageType))].join('; '),
      passage: shown
        .map((e) => (e.passageType === 'quote' ? `“${e.passage}”` : e.passage))
        .join('\n'),
      translation: shown
        .map((e) => e.translation ?? '')
        .join('\n')
        .trim(),
      locator: shown.map((e) => e.locator).join('\n'),
      source_url: used.map((s) => s.evidenceUrl).join('\n'),
      archive_url: used
        .map((s) => s.archivedUrl ?? '')
        .join('\n')
        .trim(),
      date_checked: [...new Set(items.map((e) => e.checkedAt))].join('; '),
      date_kind:
        time?.kind === 'event'
          ? `${dateKinds[time.basis ?? ''] ?? time.basis ?? ''}${claim?.attributes?.provision?.computed ? ' (computed)' : ''}`
          : (time?.kind ?? ''),
      note: claim ? note : (cell.reason ?? ''),
      search_notes: search
        ? `Read: ${search.scope} Terms searched: ${search.terms}${search.setAside ? ` Passages set aside: ${search.setAside}` : ''}`
        : '',
      record: claim ? `${baseUrl.replace(/\/$/, '')}/claim/${claim.id}` : '',
    };
  };
}
