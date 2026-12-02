import { ClaimLink, NavLink } from './NavLink';
import { Fragment } from 'react';
import { referencePath } from '../domain/addresses';
import { useInBrowser } from './client';
import type { Repository } from '../domain/repository';
import type { Dataset } from '../domain/schema';
import { lawFacetNumber } from '../domain/law-questions';
import {
  columnName,
  lawCellNote,
  lawStandingText,
  lawsComparedView,
  type LawViewColumn,
  type LawsComparedView,
} from '../domain/law-comparison-view';
import { lawsCompared } from '../reading/laws-compared';
import { frameworkComparison } from '../reading/framework-comparison';
import { remember, type Remembered } from '../domain/memo';
import { QuestionComparison } from './QuestionComparison';

type Props = {
  repository: Repository;
  selectedClaimId: string | null;
  onClaim: (id: string) => void;
  /** Opens an instrument's own page. */
  onEntity: (id: string) => void;
  /** The question shown in the one-question layout; null for the table. */
  facet: string | null;
  onFacet: (facet: string | null) => void;
  /** Earlier texts shown in place of a column's latest, as in the address. */
  editions: string[];
  onEditions: (editions: string[]) => void;
  /** Opens Compare frameworks. */
  onFrameworks: () => void;
};

// Computed once per dataset and choice of texts, counting their reads for
// every page that uses them (src/domain/memo.ts).
const views = new WeakMap<Dataset, Map<string, Remembered<LawsComparedView>>>();
const viewOf = (data: Dataset, editions: string[]) => {
  let byChoice = views.get(data);
  if (!byChoice) views.set(data, (byChoice = new Map()));
  return remember(byChoice, editions.join(','), () =>
    lawsComparedView(data, lawsCompared, editions),
  );
};

/**
 * "Laws compared": the law questions put to every instrument, on the
 * question-set page (./QuestionComparison.tsx). A column is an instrument;
 * New York and Colorado switch between their two texts.
 */
export function LawsCompared(props: Props) {
  const { repository, editions, onEditions, selectedClaimId, onClaim } = props;
  const view = viewOf(repository.data, editions);
  const live = useInBrowser();

  /** The instrument's name, the text shown and its standing records. */
  const columnMeta = (col: LawViewColumn, compact = false) => (
    <>
      <NavLink
        className="lc-instrument"
        href={referencePath({ kind: 'document', id: col.text })}
        onOpen={() => props.onEntity(col.text)}
      >
        {col.column.label}
      </NavLink>
      {col.texts.length > 1 && (
        <span className="cmp-edition">
          {col.column.textLabels![col.texts.indexOf(col.text)]}
        </span>
      )}
      <span className="lc-standing">{col.column.standing}</span>
      {!compact && (
        <span className="lc-standing-records">
          {col.standing.length > 1 ? 'Standing records: ' : ''}
          {col.standing.map((claimId, i) => (
            <Fragment key={claimId}>
              {i > 0 && ' '}
              <ClaimLink
                className="lc-standing-link"
                secondary
                pressed={selectedClaimId === claimId}
                claimId={claimId}
                onOpen={() => onClaim(claimId)}
              >
                {col.standing.length > 1 ? i + 1 : 'Standing record'}
                <span className="visually-hidden">
                  {col.standing.length > 1 ? ': standing record' : ''} of{' '}
                  {col.column.label}
                </span>
                <span aria-hidden="true"> ↗</span>
              </ClaimLink>
            </Fragment>
          ))}
        </span>
      )}
    </>
  );

  const versionSwitch = (closeCell: () => void) =>
    view.columns
      .filter((col) => col.texts.length > 1)
      .map((col) => (
        <label className="mc-developer lc-version" key={col.column.id}>
          <span>{col.column.label}</span>
          <select
            value={col.text}
            disabled={!live}
            onChange={(event) => {
              closeCell();
              const chosen = event.target.value;
              const others = editions.filter(
                (e) => !col.column.texts.includes(e),
              );
              onEditions(
                chosen === col.column.texts.at(-1)
                  ? others
                  : [...others, chosen],
              );
            }}
          >
            {[...col.texts].reverse().map((t) => (
              <option key={t} value={t}>
                {col.column.textLabels![col.texts.indexOf(t)]}
              </option>
            ))}
          </select>
        </label>
      ));

  const earlier = view.columns.filter((c) => c.earlier);
  return (
    <QuestionComparison<LawViewColumn>
      repository={repository}
      selectedClaimId={selectedClaimId}
      onClaim={onClaim}
      facet={props.facet}
      onFacet={props.onFacet}
      editions={editions}
      set={lawsCompared}
      questions={view.facets}
      number={lawFacetNumber}
      groups={view.groups}
      cell={view.cell}
      headerGroups={[
        view.groups.map((g) => ({
          key: g.heading,
          label: g.heading,
          span: g.columns.length,
        })),
      ]}
      columnKey={(col) => col.column.id}
      columnName={columnName}
      columnHead={columnMeta}
      listMeta={(col) => col.column.standingNote}
      note={lawCellNote}
      words={{
        unit: 'instrument',
        units: 'instruments',
        limit:
          'A cell records what a text requires of the parties it defines. It does not show that any developer falls within them, or complied.',
        listSummary:
          'Every cell as a list, instrument by instrument (both texts for New York and for Colorado)',
        rowPrefix: 'law-',
      }}
      related={
        <p className="lc-related">
          <NavLink
            href={referencePath({
              kind: 'compare',
              id: frameworkComparison.id,
            })}
            onOpen={() => props.onFrameworks()}
          >
            The same kind of questions put to developers’ own frameworks:
            Compare frameworks →
          </NavLink>
        </p>
      }
      legendExtra={
        <>
          <p className="cmp-hint">
            Four rules decide “partly” in borderline cases:
          </p>
          <ol className="lc-rules">
            {lawsCompared.partlyRules.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ol>
        </>
      }
      paraphrased={lawStandingText.paraphrased}
      toolbar={versionSwitch}
      notice={
        earlier.length > 0 && (
          <p className="cmp-hint" role="status">
            Showing an earlier text:{' '}
            {earlier.map((c) => columnName(c)).join('; ')}. The CSV file holds
            both texts.
          </p>
        )
      }
    />
  );
}
