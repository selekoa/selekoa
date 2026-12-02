/**
 * "Papers the record cites" as a CSV file, one line per work, in the page's
 * order (`keyPaperRows`: basis 1, then basis 2, each by date). The build
 * writes it beside the page (scripts/comparison-csv.ts). `date_as_shown` is
 * the date of the work's earliest recorded version with who issued it;
 * `date_order_note` says where the dates do not establish the order.
 */
import type { Dataset } from './schema';
import { csvText } from './comparison-csv';
import { keyPaperRows, paperDateText, type PaperRow } from './key-papers';

export const keyPapersCsvColumns = [
  'basis',
  'basis_figure',
  'work',
  'subtype',
  'date_as_shown',
  'sort_date',
  'date_precision',
  'date_order_note',
  'versions_recorded',
  'authors_as_printed',
  'persons_linked_by_authorship_record',
  'citing_dataset_documents',
  'citation_records',
  'index',
  'index_rank',
  'index_citation_count',
  'index_retrieved_at',
  'states_contribution',
  'states_contribution_records',
  'includes_own_priority_claim',
  'credited_by',
  'credit_records',
  'propositions_collections',
  'document',
] as const;

/** Where a row's date does not establish its order, and why. */
const dateOrderNote = (r: PaperRow) =>
  r.precision === 'year' || r.precision === 'month'
    ? `Dated only to the ${r.precision}: its place among works of the same ${r.precision} dated more precisely is not established by the dates.`
    : r.precision
      ? ''
      : 'No dated version recorded: listed after the dated works.';

const basisFigure = (r: PaperRow) =>
  r.basis === 1
    ? `Cited by ${r.citingCount} dataset documents in the stored citation records (a lower bound; a property of the dataset)`
    : `${r.index!.name}: rank ${r.index!.rank}, ${r.index!.citationCount} citations, retrieved ${r.index!.retrievedAt}`;

/** One CSV row per work. */
export function keyPapersCsvRows(rows: PaperRow[], baseUrl = '') {
  // `https://selekoa.org/` and `https://selekoa.org` give the same links.
  const root = baseUrl.replace(/\/+$/, '');
  return rows.map((r) => ({
    basis:
      r.basis === 1
        ? 'Basis 1: cited by at least five dataset documents'
        : 'Basis 2: a citation index’s count',
    basis_figure: basisFigure(r),
    work: r.name,
    subtype: r.subtype,
    date_as_shown: paperDateText(r),
    sort_date: r.date ?? '',
    date_precision: r.precision ?? 'unknown',
    date_order_note: dateOrderNote(r),
    versions_recorded: r.versions
      .map((v) => `${v.label}, ${v.date ?? 'date unknown'}`)
      .join('; '),
    authors_as_printed: r.authors.join('; '),
    persons_linked_by_authorship_record: r.persons
      .map((p) => `${p.name} (${root}/person/${p.id})`)
      .join('; '),
    citing_dataset_documents: String(r.citingCount),
    citation_records: r.citations
      .map((c) => `${root}/claim/${c.claimId}`)
      .join(' '),
    index: r.index?.name ?? '',
    index_rank: r.index ? String(r.index.rank) : '',
    index_citation_count: r.index ? String(r.index.citationCount) : '',
    index_retrieved_at: r.index?.retrievedAt ?? '',
    states_contribution: r.contributions.map((c) => c.statement).join(' | '),
    states_contribution_records: r.contributions
      .map((c) => `${root}/claim/${c.claimId}`)
      .join(' '),
    includes_own_priority_claim: r.contributions.some((c) => c.priority)
      ? 'yes'
      : 'no',
    credited_by: r.credits
      .map((x) => `${x.name} (${x.date ?? 'date unknown'}): ${x.kind}`)
      .join('; '),
    credit_records: r.credits
      .map((x) => `${root}/claim/${x.claimId}`)
      .join(' '),
    propositions_collections: r.thought
      .map(
        (t) =>
          `${t.title} (${t.claimIds.length} ${t.claimIds.length === 1 ? 'record' : 'records'}; ${root}/propositions/${t.collectionId})`,
      )
      .join('; '),
    document: `${root}/document/${r.documentId}`,
  }));
}

/** The page's works as a CSV file, with a header row. */
export function keyPapersCsv(data: Dataset, baseUrl = ''): string {
  return csvText(
    keyPapersCsvColumns,
    keyPapersCsvRows(keyPaperRows(data), baseUrl),
  );
}
