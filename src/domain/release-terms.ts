/**
 * "Model release terms compared" (schema 2.36): the texts under which a
 * developer releases or offers a model, put the same release-terms questions
 * (src/domain/release-terms-questions.ts). A column is a document family of
 * one developer (a usage policy, or the developer's statements on
 * government users); its texts are the family's editions, oldest first.
 * This module holds the collection's types and the claims it resolves to,
 * which shared code reads; the page's reading of the cells is in
 * ./release-terms-view.ts.
 */
import type { Dataset } from './schema';
import {
  isReleaseTermsCell,
  releaseTermsFacets,
  type ReleaseTermsTextKind,
} from './release-terms-questions';

export type ReleaseTermsCellStatus =
  'stated' | 'partly' | 'not-found' | 'not-applicable';

/** What shared code needs of a column: its family and its texts. */
export type ReleaseTermsColumnFrame = {
  id: string;
  /** The document family every text of the column belongs to. */
  family: string;
  /** The developer that issued the texts. */
  developer: string;
  kind: ReleaseTermsTextKind;
  /** The compared texts, oldest first. */
  texts: string[];
};

/**
 * A cell answered by a claim admitted before the release-terms questions
 * (Pack 2, R17c: a Chinese licence's provision already in the dataset),
 * which the collection cites instead of a second record of the same term.
 */
export type ReleaseTermsCitedCell = {
  textId: string;
  facetId: string;
  claimId: string;
  status: 'stated' | 'partly';
};

export type ReleaseTermsFrame = {
  id: string;
  version: number;
  title: string;
  question: string;
  editorialStatus: 'machine-proposed';
  columns: ReleaseTermsColumnFrame[];
  cited: ReleaseTermsCitedCell[];
};

export type ReleaseTermsCollection = ReleaseTermsFrame & {
  /** Each column's name, keyed by column. */
  labels: Record<string, string>;
  /** Column groups by developer, in order. */
  groups: { heading: string; columns: string[] }[];
  /** What a row and a column are: under the title. */
  introduction: string;
  /** How to read a cell, shown with the legend. */
  reading: string;
  /** Each question's wording, criterion and, where it does not arise, why. */
  questions: Record<
    string,
    { question: string; criterion: string; notApplicable: string | null }
  >;
  legend: Record<ReleaseTermsCellStatus, string>;
  limits: string[];
  /** The collection's scope, stated once ("How we searched"). */
  howWeSearched: string[];
  /** Texts known to be in scope and not yet read. */
  knownGaps: string[];
};

/**
 * The collection's records: every text's cells, column by column and text
 * by text in order, then by question; a cited claim once, where it first
 * answers a cell.
 */
export function releaseTermsClaimIds(data: Dataset, frame: ReleaseTermsFrame) {
  const texts = new Set(frame.columns.flatMap((c) => c.texts));
  const cells = new Map<string, string>();
  for (const c of data.claims)
    if (texts.has(c.subject) && isReleaseTermsCell(c))
      cells.set(`${c.subject} ${c.attributes!.provision!.facet!.id}`, c.id);
  // Releases before Pack 2 (v0.43.1) recorded the collection without `cited`.
  for (const c of frame.cited ?? [])
    cells.set(`${c.textId} ${c.facetId}`, c.claimId);
  return [
    ...new Set(
      frame.columns.flatMap((col) =>
        col.texts.flatMap((t) =>
          releaseTermsFacets.flatMap((f) => cells.get(`${t} ${f.id}`) ?? []),
        ),
      ),
    ),
  ];
}
