/**
 * A question-set comparison: Selekoa's questions put to a set of texts, one
 * record per text and question (a stated provision or a recorded absence),
 * read as a table of questions by columns. "Laws compared"
 * (./law-comparison-view.ts) and "Model release terms compared"
 * (./release-terms-view.ts) are two question sets on this code: each gives
 * its questions, the texts compared and where a cell's record comes from,
 * and the page (src/ui/QuestionComparison.tsx) and the CSV file
 * (./question-comparison-csv.ts) read the cells through the same resolver.
 * Loaded with those pages and by the build's CSV files, never by shared
 * code. A cell never counts, scores or ranks.
 */
import type { Claim, Dataset } from './schema';

export type ComparisonStatus =
  'stated' | 'partly' | 'not-found' | 'not-applicable';

export type ComparisonCell = {
  status: ComparisonStatus;
  claim: Claim | null;
  /** Why the question does not arise, for a cell with no record. */
  reason: string | null;
};

/** One question of a set, as the table names it. */
export type ComparisonQuestion = {
  readonly id: string;
  readonly label: string;
};

/** The reader's name for each status, on the pages and in the CSV files. */
export const comparisonStatusLabels: Record<ComparisonStatus, string> = {
  stated: 'Stated',
  partly: 'Stated, partly',
  'not-found': 'Not found in the recorded search',
  'not-applicable': 'Does not apply',
};

/** The same, short enough for a cell of the table. */
export const comparisonStatusShort: Record<ComparisonStatus, string> = {
  stated: 'Stated',
  partly: 'Partly',
  'not-found': 'Not found',
  'not-applicable': 'Does not apply',
};

/**
 * A recorded absence's search, read from its stored reasoning: the scope
 * read, the terms searched and the passages read and set aside, each with
 * its reason. Null when the reasoning does not have that form.
 */
export function comparisonSearchRecord(claim: Claim) {
  const m =
    /The inspected scope of .*? was: (.*?) Terms searched: (.*?)(?: Passages read and not counted: (.*))? The conclusion is bounded by that scope and method\.$/s.exec(
      claim.inferenceRationale ?? '',
    );
  return m ? { scope: m[1], terms: m[2], setAside: m[3] ?? null } : null;
}

/**
 * A cell's own note: its qualification without the sentences every cell of
 * the set carries, which a page states once.
 */
export function comparisonCellNote(
  claim: Claim,
  shared: Record<string, string>,
) {
  let note = claim.qualification;
  for (const text of Object.values(shared)) note = note.replace(text, '');
  return note.replace(/\s{2,}/g, ' ').trim();
}

/**
 * The cells of a set's texts, keyed `text question`. Cells are read only on
 * claims about the texts compared, chosen by their subject, so that a page's
 * slice holds no other record's fields (src/prerender/trace.ts).
 */
export function comparisonCells(
  data: Dataset,
  texts: ReadonlySet<string>,
  isCell: (claim: Claim) => boolean,
) {
  const cells = new Map<string, Claim>();
  for (const c of data.claims)
    if (texts.has(c.subject) && isCell(c))
      cells.set(`${c.subject} ${c.attributes!.provision!.facet!.id}`, c);
  return cells;
}

/** A stored cell's status: a recorded absence, or its provision's status. */
export const storedStatus = (claim: Claim): ComparisonStatus =>
  claim.predicate === 'provision_not_found'
    ? 'not-found'
    : (claim.attributes!.provision!.facet!.status as 'stated' | 'partly');

/**
 * Reads one cell: the set's own record, else a record of the dataset it
 * cites, else the reason the question does not arise. A cell with none of
 * the three is an error, named by `missing` (`No law record for …`).
 */
export function cellResolver(options: {
  cells: Map<string, Claim>;
  cited?: (
    textId: string,
    questionId: string,
  ) => { claim: Claim; status: 'stated' | 'partly' } | undefined;
  notApplicable: (textId: string, questionId: string) => string | undefined;
  missing: string;
}) {
  return (textId: string, questionId: string): ComparisonCell => {
    const claim = options.cells.get(`${textId} ${questionId}`);
    if (claim) return { status: storedStatus(claim), claim, reason: null };
    const citation = options.cited?.(textId, questionId);
    if (citation)
      return { status: citation.status, claim: citation.claim, reason: null };
    const reason = options.notApplicable(textId, questionId);
    if (reason === undefined)
      throw new Error(`${options.missing} ${textId} ${questionId}`);
    return { status: 'not-applicable', claim: null, reason };
  };
}
