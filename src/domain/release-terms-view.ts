/**
 * The page's reading of release-terms cells (schema 2.36), on the
 * question-set code of ./question-comparison.ts: a document family a column
 * of the table, grouped by developer, showing its latest text unless an
 * earlier one is chosen; the questions put to the kinds of text compared;
 * status names, a recorded absence's search and the sentences a page states
 * once. Loaded with the page and by the build's CSV file; shared code holds
 * only ./release-terms.ts.
 */
import type { Claim, Dataset, Entity } from './schema';
import {
  isReleaseTermsCell,
  releaseTermsFacetById,
  releaseTermsFacetsFor,
  type ReleaseTermsTextKind,
} from './release-terms-questions';
import {
  releaseTermsClaimIds,
  type ReleaseTermsCellStatus,
  type ReleaseTermsColumnFrame,
  type ReleaseTermsCollection,
} from './release-terms';
import {
  cellResolver,
  comparisonCellNote,
  comparisonCells,
  comparisonSearchRecord,
  comparisonStatusLabels,
  type ComparisonCell,
} from './question-comparison';

export type ReleaseTermsCell = ComparisonCell;

/** Sentences every cell's qualification carries; a page states them once. */
export const releaseTermsStandingText = {
  stated:
    'What the text states, from the expression read. A term says what the text permits or forbids: not that the developer enforces it, that any user complied, or that a separate contract does not vary it.',
  partly:
    'Stated, partly: the passage has what the question’s criterion asks for, in a weaker form than the criterion’s own words.',
  paraphrased:
    'Paraphrased with its locator where the exact wording is not the point, so that each edition stays within its quotation limit.',
  absent:
    'A recorded absence within the stated scope of the text read: not evidence that the text lacks such a term elsewhere, or that no other agreement with the developer contains one.',
};

/** A cell's own note: its qualification without the shared sentences. */
export const releaseTermsCellNote = (claim: Claim) =>
  comparisonCellNote(claim, releaseTermsStandingText);

/** The reader's name for each status. */
export const releaseTermsStatusLabels: Record<ReleaseTermsCellStatus, string> =
  comparisonStatusLabels;

/** A recorded absence's search (`comparisonSearchRecord`). */
export const releaseTermsSearchRecord = comparisonSearchRecord;

/** Each kind of text in the plural, for the reason a question does not arise. */
export const releaseTermsKindNames: Record<ReleaseTermsTextKind, string> = {
  licence: 'licences',
  policy: 'usage policies',
  'qualifying statement': 'statements on government and defence users',
};

/**
 * Why a question does not arise for a kind of text: the question's own
 * reason where it has one (a question on licences alone), else the kinds it
 * is put to.
 */
export function releaseTermsNotApplicable(
  collection: ReleaseTermsCollection,
  facetId: string,
  kind: ReleaseTermsTextKind,
) {
  const facet = releaseTermsFacetById(facetId)!;
  const kinds = facet.appliesTo as readonly ReleaseTermsTextKind[];
  if (kinds.includes(kind)) return undefined;
  const put = kinds.map((k) => releaseTermsKindNames[k]);
  return (
    collection.questions[facetId].notApplicable ??
    `The question is put to ${put.length > 1 ? `${put.slice(0, -1).join(', ')} and ${put.at(-1)}` : put[0]}, not to ${releaseTermsKindNames[kind]}.`
  );
}

/**
 * One column of the table: a document family of one developer, showing one
 * of its texts (its latest, unless the reader chose an earlier one).
 */
export type ReleaseTermsViewColumn = {
  /** The family's ID, which keys the column. */
  id: string;
  /** The text shown. */
  text: string;
  /** Every text of the family, oldest first. */
  texts: readonly string[];
  kind: ReleaseTermsTextKind;
  family: ReleaseTermsColumnFrame;
  /** The family's name, over its column in the table. */
  familyLabel: string;
  developer: string;
  /** Whether the reader chose an earlier text than the latest. */
  earlier: boolean;
};

/** One text of the collection, with its family and developer (the CSV file's rows). */
export type ReleaseTermsText = {
  text: string;
  entity: Entity;
  kind: ReleaseTermsTextKind;
  familyLabel: string;
  developer: string;
};

/**
 * The collection computed from stored claims: groups of columns by
 * developer, a column per document family. `editions` names texts to show
 * in place of a family's latest. A question that does not arise for a kind
 * of text has no record; its cell gives the reason. A cell never counts,
 * scores or ranks.
 *
 * Cells are read only for the texts shown (`every` false: the table and the
 * list) or for every text (`every`: a question's page, edition by edition,
 * and the CSV file), so that the page's slice holds only the texts it shows
 * (src/prerender/trace.ts).
 */
export function releaseTermsView(
  data: Dataset,
  collection: ReleaseTermsCollection,
  {
    editions = [],
    every = false,
  }: { editions?: readonly string[]; every?: boolean } = {},
) {
  const all = new Set(collection.columns.flatMap((c) => c.texts));
  // Entities are looked up by ID only; a text's fields are read when it is
  // drawn.
  const entities = new Map(
    data.entities.filter((e) => all.has(e.id)).map((e) => [e.id, e]),
  );
  const entityOf = (id: string) => {
    const entity = entities.get(id);
    if (!entity) throw new Error('No text: ' + id);
    return entity;
  };
  const kinds = [...new Set(collection.columns.map((c) => c.kind))];
  const kindOf = new Map(
    collection.columns.flatMap((c) => c.texts.map((t) => [t, c.kind])),
  );
  const groups = collection.groups.map((g) => {
    const families = g.columns.map((familyId) => {
      const family = collection.columns.find((c) => c.id === familyId);
      if (!family) throw new Error('Unknown column: ' + familyId);
      return family;
    });
    return {
      heading: g.heading,
      families: families.map((f) => ({
        family: f,
        label: collection.labels[f.id],
      })),
      columns: families.map((family): ReleaseTermsViewColumn => {
        const chosen = family.texts.find((t) => editions.includes(t));
        const latest = family.texts.at(-1)!;
        return {
          id: family.id,
          text: chosen ?? latest,
          texts: family.texts,
          kind: family.kind,
          family,
          familyLabel: collection.labels[family.id],
          developer: g.heading,
          earlier: !!chosen && chosen !== latest,
        };
      }),
    };
  });
  const columns = groups.flatMap((g) => g.columns);
  const read = every ? all : new Set(columns.map((c) => c.text));
  // A cited claim is read, as a cell is, only among the claims about the
  // texts read (src/prerender/trace.ts).
  const citations = new Map(
    (collection.cited ?? [])
      .filter((c) => read.has(c.textId))
      .map((c) => [`${c.textId} ${c.facetId}`, c]),
  );
  const citedIds = new Set([...citations.values()].map((c) => c.claimId));
  const citedClaims = new Map<string, Claim>();
  if (citedIds.size)
    for (const c of data.claims)
      if (read.has(c.subject) && citedIds.has(c.id)) citedClaims.set(c.id, c);
  const cell: (textId: string, facetId: string) => ReleaseTermsCell =
    cellResolver({
      cells: comparisonCells(data, read, isReleaseTermsCell),
      cited: (textId, facetId) => {
        const citation = citations.get(`${textId} ${facetId}`);
        if (!citation) return undefined;
        const claim = citedClaims.get(citation.claimId);
        if (!claim) throw new Error('No cited record: ' + citation.claimId);
        return { claim, status: citation.status };
      },
      notApplicable: (textId, facetId) =>
        releaseTermsNotApplicable(collection, facetId, kindOf.get(textId)!),
      missing: 'No release-terms record for',
    });
  return {
    collection,
    facets: releaseTermsFacetsFor(kinds),
    kinds,
    columns,
    groups,
    cell,
    entityOf,
    /** Every text, family by family in the table's order, oldest first. */
    texts: (): ReleaseTermsText[] =>
      columns.flatMap((col) =>
        col.texts.map((text) => ({
          text,
          entity: entityOf(text),
          kind: col.kind,
          familyLabel: col.familyLabel,
          developer: col.developer,
        })),
      ),
    /**
     * The collection's records (`releaseTermsClaimIds`), computed when read:
     * the page does not read them.
     */
    get claimIds() {
      return releaseTermsClaimIds(data, collection);
    },
  };
}
export type ReleaseTermsView = ReturnType<typeof releaseTermsView>;

/** A text's name in a cell's accessible label and a list heading. */
export const releaseTermsTextName = (entity: Entity) =>
  entity.shortName ?? entity.name;
