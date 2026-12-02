import { useId, useState } from 'react';
import { NavLink } from './NavLink';
import { referencePath } from '../domain/addresses';
import { useInBrowser } from './client';
import type { Repository } from '../domain/repository';
import type { Dataset } from '../domain/schema';
import {
  releaseTermsFacetById,
  releaseTermsFacetNumber,
  releaseTermsFacets,
} from '../domain/release-terms-questions';
import {
  releaseTermsCellNote,
  releaseTermsKindNames,
  releaseTermsStandingText,
  releaseTermsTextName,
  releaseTermsView,
  type ReleaseTermsView,
  type ReleaseTermsViewColumn,
} from '../domain/release-terms-view';
import { releaseTerms } from '../reading/release-terms';
import { remember, type Remembered } from '../domain/memo';
import { QuestionComparison } from './QuestionComparison';

type Props = {
  repository: Repository;
  selectedClaimId: string | null;
  onClaim: (id: string) => void;
  /** Opens a text's own page. */
  onEntity: (id: string) => void;
  /** The question shown in the one-question layout; null for the table. */
  facet: string | null;
  onFacet: (facet: string | null) => void;
  /** Earlier texts shown in place of a family's latest, as in the address. */
  editions: string[];
  onEditions: (editions: string[]) => void;
  // Accepted so that the workspace opens it as it opens Laws compared.
  onFrameworks?: () => void;
};

// Computed once per dataset, choice of texts and reach (the texts shown, or
// every text on a question's page), counting their reads for every page that
// uses them (src/domain/memo.ts).
const views = new WeakMap<Dataset, Map<string, Remembered<ReleaseTermsView>>>();
const viewOf = (data: Dataset, editions: string[], every: boolean) => {
  let byChoice = views.get(data);
  if (!byChoice) views.set(data, (byChoice = new Map()));
  return remember(byChoice, `${every} ${editions.join(',')}`, () =>
    releaseTermsView(data, releaseTerms, { editions, every }),
  );
};

/** Every text the collection compares, for the eyebrow's count. */
const textCount = releaseTerms.columns.reduce((n, c) => n + c.texts.length, 0);

/**
 * "Model release terms compared": the release-terms questions put to the
 * licences, usage policies and statements of each developer, on the question-set page
 * (./QuestionComparison.tsx). A column is one document family, under its
 * developer, showing its latest text; the reader can choose an earlier one.
 * A question's page gives every text, family by family and oldest first, and
 * the CSV file every cell.
 */
export function ReleaseTerms(props: Props) {
  const { repository, editions, onEditions } = props;
  const view = viewOf(repository.data, editions, !!props.facet);
  const live = useInBrowser();
  const licenceOnly = releaseTermsFacets.filter(
    (f) => !view.facets.some((shown) => shown.id === f.id),
  );
  // The edition pickers stay behind one control, as on Compare frameworks:
  // open once the page runs when the address chooses an earlier text.
  const [editionsToggled, setEditionsToggled] = useState<boolean | null>(null);
  const editionsOpen = editionsToggled ?? (live && editions.length > 0);
  const editionsPanel = useId();

  const entity = (text: string) => view.entityOf(text);
  const name = (col: ReleaseTermsViewColumn) =>
    releaseTermsTextName(entity(col.text));
  /** A text's dates as its version record gives them. */
  const datesOf = (col: ReleaseTermsViewColumn) => {
    const v = entity(col.text).documentVersion!;
    return [
      v.publishedAt && `issued ${v.publishedAt}`,
      v.effectiveAt && `effective ${v.effectiveAt}`,
    ]
      .filter(Boolean)
      .join(' · ');
  };
  const documentLink = (col: ReleaseTermsViewColumn, label: string) => (
    <NavLink
      className="lc-instrument"
      href={referencePath({ kind: 'document', id: col.text })}
      onOpen={() => props.onEntity(col.text)}
    >
      {label}
    </NavLink>
  );

  const choosable = view.columns.filter((c) => c.texts.length > 1);
  const choose = (col: ReleaseTermsViewColumn, text: string) => {
    const others = editions.filter((e) => !col.texts.includes(e));
    const chosen = text === col.texts.at(-1) ? others : [...others, text];
    // In the table's order, so that one choice has one address.
    const order = view.columns.flatMap((c) => c.texts);
    onEditions(chosen.sort((a, b) => order.indexOf(a) - order.indexOf(b)));
  };
  const earlier = view.columns.filter((c) => c.earlier);

  return (
    <QuestionComparison<ReleaseTermsViewColumn>
      repository={repository}
      selectedClaimId={props.selectedClaimId}
      onClaim={props.onClaim}
      facet={props.facet}
      onFacet={props.onFacet}
      editions={editions}
      set={releaseTerms}
      questions={view.facets}
      number={releaseTermsFacetNumber}
      groups={view.groups}
      cell={view.cell}
      headerGroups={[
        view.groups.map((g) => ({
          key: g.heading,
          label: g.heading,
          span: g.columns.length,
        })),
        view.groups.flatMap((g) =>
          g.families.map((f) => ({
            key: f.family.id,
            label: f.label,
            span: 1,
          })),
        ),
      ]}
      columnKey={(col) => col.id}
      columnName={name}
      columnHead={(col, compact) => (
        <>
          {documentLink(col, entity(col.text).documentVersion!.label)}
          {compact && <span className="cmp-edition">{datesOf(col)}</span>}
        </>
      )}
      listMeta={(col) => (
        <>
          {documentLink(col, entity(col.text).name + ' →')}
          <span className="cmp-edition">{datesOf(col)}</span>
        </>
      )}
      // The list gives the texts the table shows; a question's own page
      // gives every text of each family, oldest first.
      listTexts={(col) => [col.text]}
      questionTexts={(col, ownPage) => (ownPage ? col.texts : [col.text])}
      count={textCount}
      note={releaseTermsCellNote}
      // The table's page gives a recorded absence's search once it runs; a
      // question's page and the record give it always (page budget).
      deferSearch
      // A licence cell read with the usage policy the licence incorporates
      // names that edition (schema 2.36, `readWith`; backlog I25).
      cellMark={(cell) =>
        cell.claim?.attributes?.provision?.readWith ? 'with policy' : undefined
      }
      cellExtra={(claim) => {
        const policy = claim.attributes?.provision?.readWith;
        if (!policy) return null;
        // The policy is a text of the collection, read with the page.
        const entity = view.entityOf(policy);
        return (
          <p className="cmp-note">
            <span className="cmp-note-label">Read with: </span>
            <NavLink
              href={referencePath({ kind: 'document', id: policy })}
              onOpen={() => props.onEntity(policy)}
            >
              {releaseTermsTextName(entity)}
            </NavLink>
            , the usage policy the licence incorporates.
          </p>
        );
      }}
      words={{
        unit: 'text',
        units: 'texts',
        limit:
          'A cell records what a text says it permits or forbids. It does not show enforcement, compliance or any contract.',
        listSummary:
          'Every cell of the texts shown as a list, text by text, with each text’s dates and page',
        rowPrefix: 'rt-',
      }}
      paraphrased={releaseTermsStandingText.paraphrased}
      searchedExtra={
        releaseTerms.knownGaps.length ? (
          <>
            <p>Known to be in scope and not yet read:</p>
            <ul className="doc-limits">
              {releaseTerms.knownGaps.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </>
        ) : undefined
      }
      drawersExtra={
        <details className="doc-limits-box">
          <summary>The questions</summary>
          <dl>
            {view.facets.map((f) => (
              <div key={f.id}>
                <dt>
                  {releaseTermsFacetNumber(f.id)}{' '}
                  {releaseTerms.questions[f.id].question}
                </dt>
                <dd>{releaseTerms.questions[f.id].criterion}</dd>
              </div>
            ))}
          </dl>
          {licenceOnly.length > 0 && (
            <p className="cmp-hint">
              Put to licences only:{' '}
              {licenceOnly
                .map((f) => `${releaseTermsFacetNumber(f.id)} ${f.label}`)
                .join(', ')}
              .
            </p>
          )}
        </details>
      }
      toolbar={() =>
        !props.facet && (
          <button
            type="button"
            className="cmp-editions-toggle"
            aria-expanded={editionsOpen}
            aria-controls={editionsPanel}
            disabled={!live}
            onClick={() => setEditionsToggled(!editionsOpen)}
          >
            Choose editions ({editions.length} chosen)
          </button>
        )
      }
      notice={
        !props.facet && (
          <>
            <fieldset
              className="cmp-editions"
              id={editionsPanel}
              hidden={!editionsOpen}
            >
              <legend>Text shown for each family</legend>
              {choosable.map((col) => (
                <label key={col.id}>
                  <span>{col.familyLabel}</span>
                  <select
                    value={col.text}
                    disabled={!live}
                    onChange={(event) => choose(col, event.target.value)}
                  >
                    {[...col.texts].reverse().map((t, i) => (
                      <option key={t} value={t}>
                        {entity(t).documentVersion!.label}
                        {i === 0 ? ' (latest)' : ''}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </fieldset>
            <p className="cmp-hint" role="status">
              {earlier.length > 0
                ? `Showing an earlier text: ${earlier.map(name).join('; ')}. `
                : 'Each column shows its family’s latest text. '}
              Each question’s page and the CSV file give every text.
            </p>
          </>
        )
      }
      omitNotApplicable
      questionNote={(facetId) => {
        const kinds = releaseTermsFacetById(facetId)!.appliesTo.filter((k) =>
          view.kinds.includes(k),
        );
        return (
          <p className="cmp-hint">
            Put to {kinds.map((k) => releaseTermsKindNames[k]).join(' and ')}
            {kinds.length < view.kinds.length
              ? `; it does not arise for ${view.kinds
                  .filter((k) => !kinds.includes(k))
                  .map((k) => releaseTermsKindNames[k])
                  .join(' or ')}, which are left out here.`
              : '.'}
          </p>
        );
      }}
    />
  );
}
