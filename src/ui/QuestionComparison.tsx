import { ClaimLink, NavLink } from './NavLink';
import { Fragment, useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { comparisonCsvPath, referencePath } from '../domain/addresses';
import { useInBrowser, useMediaQuery } from './client';
import type { Repository } from '../domain/repository';
import {
  comparisonSearchRecord,
  comparisonStatusLabels,
  comparisonStatusShort,
  type ComparisonCell,
  type ComparisonQuestion,
  type ComparisonStatus,
} from '../domain/question-comparison';
import { CopyLink } from './ReferenceActions';
import { quoted } from './quote';
import { quotationLang, Translation } from './Translation';
import { PageLimit } from './PageMethod';
import './reading-first.css';
import './framework-comparison.css';
import './model-cards.css';
import './laws-compared.css';

/**
 * A question-set comparison page (src/domain/question-comparison.ts):
 * questions as rows and texts as columns, a page per question, every cell as
 * a list, and the CSV file. "Laws compared" (./LawsCompared.tsx) and "Model
 * release terms compared" (./ReleaseTerms.tsx) give it their questions,
 * columns, cells and words.
 */

/** What the page needs of a column: the text it shows, and its others. */
export type ComparisonColumn = { text: string; texts: readonly string[] };

export type QuestionComparisonProps<C extends ComparisonColumn> = {
  repository: Repository;
  selectedClaimId: string | null;
  onClaim: (id: string) => void;
  /** The question shown in the one-question layout; null for the table. */
  facet: string | null;
  onFacet: (facet: string | null) => void;
  /** Earlier texts shown in place of a column's latest, as in the address. */
  editions: string[];
  /** The collection's address, title and reader text. */
  set: {
    id: string;
    title: string;
    question: string;
    introduction: string;
    reading: string;
    questions: Record<string, { question: string; criterion: string }>;
    legend: Record<ComparisonStatus, string>;
    limits: string[];
    howWeSearched: string[];
  };
  /** The rows, in order. */
  questions: readonly ComparisonQuestion[];
  /** A question's number as the page shows it: `Q05`. */
  number: (questionId: string) => string;
  /** Column groups in order, each with its columns. */
  groups: { heading: string; note?: string; columns: C[] }[];
  cell: (textId: string, questionId: string) => ComparisonCell;
  /** Header rows above the columns' own: the groups, then any subgroups. */
  headerGroups: { key: string; label: string; span: number }[][];
  columnKey: (col: C) => string;
  /** A column's name with the text shown, for accessible labels and lists. */
  columnName: (col: C) => string;
  /** A column's header; compact on a question's page. */
  columnHead: (col: C, compact?: boolean) => ReactNode;
  /** The line under a text's heading in the list. */
  listMeta: (col: C) => ReactNode;
  words: {
    /** What a column is, in the singular: "instrument", "text". */
    unit: string;
    /** The same in the plural, in the eyebrow. */
    units: string;
    /** The visible "Main limit:" line. */
    limit: string;
    /** The summary of the list of every cell. */
    listSummary: string;
    /** The prefix of each row's ID. */
    rowPrefix: string;
  };
  /** A link under the introduction. */
  related?: ReactNode;
  /** Further reading of the statuses, after their definitions. */
  legendExtra?: ReactNode;
  /** How paraphrased cells are given, in the legend. */
  paraphrased: string;
  /** Further text in "How we searched". */
  searchedExtra?: ReactNode;
  /** Further closed drawers after "How we searched". */
  drawersExtra?: ReactNode;
  /** Controls placed between the layout switch and the copy link. */
  toolbar?: (closeCell: () => void) => ReactNode;
  /** A status line under the controls. */
  notice?: ReactNode;
  /**
   * Whether the list and a question's page leave out cells whose question
   * does not arise for the text's kind (the table still shows them).
   */
  omitNotApplicable?: boolean;
  /** A line under a question's criterion on its page. */
  questionNote?: (questionId: string) => ReactNode;
  /**
   * The texts of a column listed below the table: every text of the column
   * unless given (Model release terms compared lists the texts shown).
   */
  listTexts?: (col: C) => readonly string[];
  /**
   * The texts of a column in the one-question layout, on the question's own
   * page or on the table's page: the text shown and then the column's
   * others unless given.
   */
  questionTexts?: (col: C, ownPage: boolean) => readonly string[];
  /** How many texts the eyebrow counts: the columns unless given. */
  count?: number;
  /**
   * A line for a cell's record before its note, wherever the cell is drawn
   * (release terms: the usage policy a licence cell is read with).
   */
  cellExtra?: (claim: NonNullable<ComparisonCell['claim']>) => ReactNode;
  /** A short mark after a cell's status in the table. */
  cellMark?: (cell: ComparisonCell) => string | undefined;
  /**
   * Whether the table's page leaves a recorded absence's search out of its
   * built page and slice, giving it only in a cell opened below its row (the
   * click loads the whole records first): release terms, whose 43 columns of
   * search records would pass its page budget. A question's own page and
   * the claim's record always give it.
   */
  deferSearch?: boolean;
};

/** Wide screens start with the table; phones with one question at a time. */
const narrowQuery = '(max-width: 940px)';

/** One cell: status, passages with locators, the search or reason, the note. */
function CellBody<C extends ComparisonColumn>({
  props,
  col,
  facetId,
  note: noteOf,
  secondary = false,
  opened = false,
}: {
  props: QuestionComparisonProps<C>;
  col: C;
  facetId: string;
  note: (claim: NonNullable<ComparisonCell['claim']>) => string;
  /** A further copy of the cell, as in the list. */
  secondary?: boolean;
  /** The cell opened below its row, after a click that loads the whole records. */
  opened?: boolean;
}) {
  const { repository, selectedClaimId, onClaim } = props;
  const cell = props.cell(col.text, facetId);
  const claim = cell.claim;
  const facet = props.questions.find((f) => f.id === facetId)!;
  const items = claim
    ? claim.evidenceIds
        .map((e) => repository.evidence.get(e)!)
        .filter(
          (e) =>
            e.passageType === 'quote' ||
            (cell.status !== 'not-found' && e.support === 'supports'),
        )
    : [];
  const search =
    claim &&
    cell.status === 'not-found' &&
    (!props.deferSearch || props.facet || opened)
      ? comparisonSearchRecord(claim)
      : null;
  const note = claim ? noteOf(claim) : '';
  const computed = claim?.attributes?.provision?.computed;
  return (
    <div className={'cmp-cell mc-cell-body mc-status-' + cell.status}>
      <p className="cmp-status">{comparisonStatusLabels[cell.status]}</p>
      {items.length > 0 && (
        <ul className="cmp-passages">
          {items.map((e) => (
            <li key={e.id}>
              {e.passageType === 'quote' ? (
                <blockquote
                  lang={quotationLang(e, repository.sources.get(e.sourceId))}
                >
                  {quoted(e.passage)}
                </blockquote>
              ) : (
                <p className="lc-paraphrase">
                  <span className="cmp-note-label">Paraphrase: </span>
                  {e.passage}
                </p>
              )}
              <Translation evidence={e} inline />
              <p className="cmp-locator">
                {e.support === 'context' ? 'Context: ' : ''}
                {e.locator}
              </p>
            </li>
          ))}
        </ul>
      )}
      {search && (
        <dl className="mc-search">
          <div>
            <dt>Read</dt>
            <dd>{search.scope}</dd>
          </div>
          <div>
            <dt>Terms searched</dt>
            <dd>{search.terms}</dd>
          </div>
          {search.setAside && (
            <div>
              <dt>Passages read and set aside</dt>
              <dd>{search.setAside}</dd>
            </div>
          )}
        </dl>
      )}
      {cell.status === 'not-applicable' && (
        <p className="cmp-note">{cell.reason}</p>
      )}
      {computed && claim && (
        <p className="cmp-note">
          <span className="cmp-note-label">Computed date: </span>
          {claim.time.kind === 'event' ? claim.time.date : ''}, counted from the
          rule; the text states no calendar date.
        </p>
      )}
      {claim && props.cellExtra?.(claim)}
      {note && (
        <p className="cmp-note">
          <span className="cmp-note-label">Note: </span>
          {note}
        </p>
      )}
      {claim && (
        <ClaimLink
          className="doc-inspect"
          secondary={secondary}
          pressed={selectedClaimId === claim.id}
          claimId={claim.id}
          onOpen={() => onClaim(claim.id)}
        >
          {cell.status === 'not-found'
            ? 'Open the search record'
            : 'Inspect sources and checks'}
          <span className="visually-hidden">
            : {props.columnName(col)}, {props.number(facet.id)} {facet.label}
          </span>
          <span aria-hidden="true"> ↗</span>
        </ClaimLink>
      )}
    </div>
  );
}

export function QuestionComparison<C extends ComparisonColumn>(
  props: QuestionComparisonProps<C> & {
    /** A cell's own note, without the sentences the page states once. */
    note: (claim: NonNullable<ComparisonCell['claim']>) => string;
  },
) {
  const {
    facet,
    onFacet,
    editions,
    set,
    questions: facets,
    number,
    groups,
    columnKey,
    columnName,
    words,
  } = props;
  const id = set.id;
  const count = props.count ?? groups.flatMap((g) => g.columns).length;
  const live = useInBrowser();
  // The built page is the table, readable without JavaScript; a phone
  // switches to one question once the page runs, unless the reader chose
  // the table. A question's own page is built in the one-question layout.
  const narrow = useMediaQuery(narrowQuery, false);
  const [tableOnPhone, setTableOnPhone] = useState(false);
  const layout: 'table' | 'question' =
    facet || (narrow && !tableOnPhone) ? 'question' : 'table';
  const current = facets.find((f) => f.id === facet) ?? facets[0];
  // The cell open below its row in the table, as `column facet`.
  const [open, setOpen] = useState<{ column: string; facet: string } | null>(
    null,
  );
  const detailId = useId();
  const scroller = useRef<HTMLDivElement>(null);
  const [frameWidth, setFrameWidth] = useState<number | null>(null);
  useEffect(() => {
    const element = scroller.current;
    if (layout !== 'table' || !element) return;
    // The fixed header row and question column keep a focused cell in view,
    // and an open cell's text is as wide as the visible part of the table.
    const measure = () => {
      const head = element.querySelector('thead');
      const first = element.querySelector('thead th');
      element.style.scrollPaddingTop = `${head?.offsetHeight ?? 0}px`;
      element.style.scrollPaddingLeft = `${(first as HTMLElement | null)?.offsetWidth ?? 0}px`;
      setFrameWidth(element.clientWidth);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [layout]);

  const columns = groups.flatMap((g) => g.columns);
  const shownCells = (cols: C[], facetId: string) =>
    props.omitNotApplicable
      ? cols.filter(
          (col) => props.cell(col.text, facetId).status !== 'not-applicable',
        )
      : cols;
  const questionHref = (facetId: string) =>
    referencePath({
      kind: 'compare',
      id,
      facet: facetId,
      editions: editions.length ? editions : undefined,
    });
  const openQuestion = (facetId: string) => {
    onFacet(facetId);
    setOpen(null);
    window.scrollTo(0, 0);
  };
  const rowId = (facetId: string) =>
    words.rowPrefix + facetId.replace('.', '-');

  const legend = (
    <div className="cmp-reading">
      <details className="cmp-legend">
        <summary>What the statuses mean</summary>
        <dl>
          {(Object.keys(comparisonStatusLabels) as ComparisonStatus[]).map(
            (s) => (
              <div key={s}>
                <dt>{comparisonStatusLabels[s]}</dt>
                <dd>{set.legend[s]}</dd>
              </div>
            ),
          )}
        </dl>
        {props.legendExtra}
        <p className="cmp-hint">{set.reading}</p>
        <p className="cmp-hint">{props.paraphrased}</p>
        {layout === 'table' && (
          <p className="cmp-hint">
            {`Select a cell to open its passages, locator and note below the row. Each question links to a page of its own, and every cell is also listed ${words.unit} by ${words.unit} below the table.`}
          </p>
        )}
      </details>
      <details className="doc-limits-box">
        <summary>Limits of this comparison</summary>
        <ul className="doc-limits">
          {set.limits.map((limit) => (
            <li key={limit}>{limit}</li>
          ))}
        </ul>
      </details>
      <details className="doc-limits-box">
        <summary>How we searched</summary>
        {set.howWeSearched.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {props.searchedExtra}
      </details>
      {props.drawersExtra}
    </div>
  );

  const openFacet = open ? facets.find((f) => f.id === open.facet)! : null;
  const openCol = open
    ? columns.find((c) => columnKey(c) === open.column)!
    : null;
  const table = (
    <section
      className="cmp-table mc-table lc-table"
      aria-label={`Questions by ${words.unit}`}
    >
      <div
        className="cmp-scroll"
        ref={scroller}
        role="region"
        aria-label={`Comparison table: questions by ${words.unit}`}
        tabIndex={0}
      >
        <table>
          <thead>
            {props.headerGroups.map((row, i) => (
              <tr
                className={
                  i > 0 ? 'lc-group-row lc-subgroup-row' : 'lc-group-row'
                }
                key={i}
              >
                <td />
                {row.map((g) => (
                  <th scope="colgroup" colSpan={g.span} key={g.key}>
                    {g.label}
                  </th>
                ))}
              </tr>
            ))}
            <tr>
              <th scope="col">Question</th>
              {columns.map((col) => (
                <th scope="col" key={columnKey(col)}>
                  {props.columnHead(col)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {facets.map((f) => (
              <Fragment key={f.id}>
                <tr id={rowId(f.id)}>
                  <th scope="row">
                    <NavLink
                      className="cmp-question-link"
                      href={questionHref(f.id)}
                      onOpen={() => openQuestion(f.id)}
                    >
                      <span className="mc-number">{number(f.id)}</span>{' '}
                      {f.label}
                    </NavLink>
                  </th>
                  {columns.map((col) => {
                    const cell = props.cell(col.text, f.id);
                    const isOpen =
                      open?.column === columnKey(col) && open.facet === f.id;
                    return (
                      <td key={columnKey(col)}>
                        <button
                          type="button"
                          className={'mc-cell mc-status-' + cell.status}
                          aria-expanded={isOpen}
                          aria-controls={isOpen ? detailId : undefined}
                          disabled={!live}
                          data-claim-id={cell.claim?.id}
                          onClick={() =>
                            setOpen(
                              isOpen
                                ? null
                                : { column: columnKey(col), facet: f.id },
                            )
                          }
                        >
                          {comparisonStatusShort[cell.status]}
                          {props.cellMark?.(cell) && (
                            <span className="cmp-cell-mark">
                              {' '}
                              {props.cellMark(cell)}
                            </span>
                          )}
                          <span className="visually-hidden">
                            : {columnName(col)}, {number(f.id)} {f.label}
                          </span>
                        </button>
                      </td>
                    );
                  })}
                </tr>
                {open?.facet === f.id && openFacet && openCol && (
                  <tr className="mc-detail-row">
                    <td colSpan={columns.length + 1}>
                      <div
                        className="mc-detail"
                        id={detailId}
                        role="group"
                        aria-label={`${columnName(openCol)}, ${number(openFacet.id)} ${openFacet.label}`}
                        style={frameWidth ? { width: frameWidth } : undefined}
                      >
                        <div className="mc-detail-head">
                          <h3>
                            <span className="cmp-dimension">
                              {columnName(openCol)}
                            </span>
                            {number(openFacet.id)} {openFacet.label}
                          </h3>
                          <button
                            type="button"
                            className="text-button"
                            onClick={() => {
                              setOpen(null);
                              requestAnimationFrame(() =>
                                document
                                  .querySelector<HTMLElement>(
                                    `#${CSS.escape(rowId(f.id))} td:nth-child(${columns.indexOf(openCol) + 2}) button`,
                                  )
                                  ?.focus(),
                              );
                            }}
                          >
                            Close
                          </button>
                        </div>
                        <p className="cmp-criterion">
                          {set.questions[openFacet.id].question}
                        </p>
                        <CellBody
                          props={props}
                          note={props.note}
                          col={openCol}
                          facetId={openFacet.id}
                          secondary
                          opened
                        />
                        <NavLink
                          className="mc-question-more"
                          href={questionHref(openFacet.id)}
                          onOpen={() => openQuestion(openFacet.id)}
                        >
                          {`Every ${words.unit} on ${number(openFacet.id)} ${openFacet.label.toLowerCase()} →`}
                        </NavLink>
                      </div>
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );

  // The list equivalent of the table: every cell, column by column.
  const list = (
    <details className="mc-list">
      <summary>{words.listSummary}</summary>
      {groups.map((g) => (
        <section key={g.heading} aria-label={g.heading}>
          <h2>{g.heading}</h2>
          {g.note && <p className="cmp-hint">{g.note}</p>}
          {g.columns
            .flatMap((c) =>
              (props.listTexts?.(c) ?? c.texts).map((text) => ({
                ...c,
                text,
              })),
            )
            .map((col) => (
              <section key={col.text} className="mc-list-card">
                <h3>{columnName(col)}</h3>
                <p className="cmp-edition-links">{props.listMeta(col)}</p>
                <dl>
                  {facets
                    .filter((f) => shownCells([col], f.id).length > 0)
                    .map((f) => (
                      <div key={f.id}>
                        <dt>
                          {number(f.id)} {f.label}
                        </dt>
                        <dd>
                          <CellBody
                            props={props}
                            note={props.note}
                            col={col}
                            facetId={f.id}
                            secondary
                          />
                        </dd>
                      </div>
                    ))}
                </dl>
              </section>
            ))}
        </section>
      ))}
    </details>
  );

  const question = (
    <section className="cmp-question" aria-labelledby="lc-question-title">
      <label className="cmp-question-pick">
        <span>Question</span>
        <select
          value={current.id}
          disabled={!live}
          onChange={(event) => onFacet(event.target.value)}
        >
          {facets.map((f) => (
            <option key={f.id} value={f.id}>
              {number(f.id)} {f.label}
            </option>
          ))}
        </select>
      </label>
      <h2 id="lc-question-title">
        <span className="cmp-dimension">Question {number(current.id)}</span>
        {current.label}
      </h2>
      <p>{set.questions[current.id].question}</p>
      <p className="cmp-criterion">
        <span className="cmp-note-label">Criterion: </span>
        {set.questions[current.id].criterion}
      </p>
      {props.questionNote?.(current.id)}
      {legend}
      {groups
        .map((g) => ({
          ...g,
          columns: shownCells(g.columns, current.id),
        }))
        .filter((g) => g.columns.length > 0)
        .map((g) => (
          <section key={g.heading} className="mc-group" aria-label={g.heading}>
            <h3 className="mc-group-name">{g.heading}</h3>
            {g.note && <p className="cmp-hint">{g.note}</p>}
            <ol className="cmp-rows">
              {g.columns
                .flatMap((c) =>
                  (
                    props.questionTexts?.(c, !!facet) ?? [
                      c.text,
                      ...c.texts.filter((t) => t !== c.text),
                    ]
                  ).map((text) => ({ ...c, text })),
                )
                .map((col) => (
                  <li key={col.text}>
                    <h4>{columnName(col)}</h4>
                    <p className="cmp-edition-links lc-meta">
                      {props.columnHead(col, true)}
                    </p>
                    <CellBody
                      props={props}
                      note={props.note}
                      col={col}
                      facetId={current.id}
                    />
                  </li>
                ))}
            </ol>
          </section>
        ))}
      <nav className="cmp-question-nav" aria-label="Every question">
        <h2>Every question</h2>
        <ul>
          {facets.map((f) => (
            <li key={f.id}>
              <NavLink
                href={questionHref(f.id)}
                aria-current={f.id === current.id ? 'page' : undefined}
                onOpen={() => openQuestion(f.id)}
              >
                {number(f.id)} {f.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );

  return (
    <article className="doc-history cmp mc lc" aria-label={set.title}>
      <header className="doc-lede">
        <span className="eyebrow">
          Comparison · {facets.length} questions · {count} {words.units}
        </span>
        <h1>{set.title}</h1>
        <PageLimit className="cmp-scope">{words.limit}</PageLimit>
        <p className="doc-intro">
          {set.question} {set.introduction}
        </p>
        {props.related}
      </header>
      <section className="cmp-controls" aria-label="Choose what to show">
        <div className="cmp-toolbar">
          <div
            className="view-switch"
            role="group"
            aria-label="Show the comparison as"
          >
            <button
              aria-pressed={layout === 'table'}
              onClick={() => {
                setTableOnPhone(true);
                if (facet) onFacet(null);
              }}
            >
              All questions
            </button>
            <button
              aria-pressed={layout === 'question'}
              onClick={() => onFacet(current.id)}
            >
              One question
            </button>
          </div>
          {props.toolbar?.(() => setOpen(null))}
          <CopyLink
            target={{
              kind: 'compare',
              id,
              facet: layout === 'question' ? current.id : undefined,
              editions: editions.length ? editions : undefined,
            }}
            label={
              layout === 'question'
                ? 'Copy link to this question'
                : 'Copy link to this comparison'
            }
          />
          <a className="cmp-download" href={comparisonCsvPath(id)} download>
            Download every cell as CSV
          </a>
        </div>
        {props.notice}
      </section>
      {layout === 'question' ? (
        question
      ) : (
        <>
          {legend}
          {table}
          {list}
        </>
      )}
    </article>
  );
}
