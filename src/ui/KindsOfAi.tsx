import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { referencePath } from '../domain/addresses';
import type { Repository } from '../domain/repository';
import {
  kindsConcepts,
  kindsRowGroups,
  kindsRowKindLabels,
  kindsRows,
  placedThrough,
  rowDecade,
  rowsSpan,
  unplacedRows,
  type KindsConcept,
  type KindsRow,
} from '../domain/kinds-of-ai';
import {
  kindsStarter,
  kindsStarterMarkdown,
} from '../domain/kinds-of-ai-starter';
import { starterJson } from '../domain/starter';
import { technicalHistory as collection } from '../reading/technical-history';
import {
  kindAnchor,
  kindsGuideId,
  kindsGuideTitle,
  kindsOfAiCsvPath,
} from '../reading/kinds-of-ai-page';
import { ClaimLink, NavLink } from './NavLink';
import { CopyLink, StarterDownload } from './ReferenceActions';
import { MethodDrawer, MethodDrawers, PageLimit } from './PageMethod';
import './reading-first.css';
import './people-and-labs.css';
import './kinds-of-ai.css';

type Props = {
  repository: Repository;
  selectedClaimId: string | null;
  onClaim: (id: string) => void;
  /** Opens a document's or person's page. */
  onRecord: (id: string) => void;
  /** Opens the reader's guide. */
  onGuide: (id: string) => void;
  /** A family or name to open the page at (from the guide or a hub). */
  focusConcept?: string | null;
};

type View = 'kinds' | 'timeline';
const timelineAnchor = 'timeline';
const unplacedAnchor = 'kind-other-records';

const count = (n: number, one: string, many = one + 's') =>
  `${n} ${n === 1 ? one : many}`;

/**
 * "earliest located use of “Transformer”: 2017-06-12 · submission", naming
 * what the headline dates, or why there is none.
 */
function headline(c: KindsConcept, byClaim: Map<string, KindsRow>) {
  const earliest = c.earliest && byClaim.get(c.earliest.claim.id);
  if (earliest)
    return earliest.nameAsWritten
      ? `earliest located use of “${earliest.nameAsWritten}”: ${earliest.timeText}`
      : `earliest located: ${earliest.timeText}`;
  if (c.withheld) return 'earliest located: withheld';
  return 'no naming record under this entry';
}

export function KindsOfAi({
  repository,
  selectedClaimId,
  onClaim,
  onRecord,
  onGuide,
  focusConcept,
}: Props) {
  const rows = useMemo(
    () => kindsRows(repository.data, collection),
    [repository],
  );
  const concepts = useMemo(
    () => kindsConcepts(repository.data, collection, rows),
    [repository, rows],
  );
  const byClaim = useMemo(
    () => new Map(rows.map((r) => [r.claimId, r])),
    [rows],
  );
  const names = useMemo(
    () => new Map(concepts.map((c) => [c.concept.id, c.concept.name])),
    [concepts],
  );
  const unplaced = useMemo(() => unplacedRows(rows), [rows]);
  const [view, setView] = useState<View>('kinds');
  const [open, setOpen] = useState<Set<string>>(() => new Set());
  const [concept, setConcept] = useState('');
  const [group, setGroup] = useState('');
  const { first, last } = rowsSpan(rows);
  const withheld = concepts.filter((c) => c.withheld).length;

  // An address with a family's or name's section (`#kind-th-term-agi`), or
  // the timeline (`#timeline`), opens at it; so does a link from the guide.
  useEffect(() => {
    const openAt = (anchor: string) => {
      setView('kinds');
      setOpen((prev) => new Set(prev).add(anchor));
      requestAnimationFrame(() =>
        document.getElementById(anchor)?.scrollIntoView({ block: 'start' }),
      );
    };
    const follow = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (hash === timelineAnchor) setView('timeline');
      else if (hash.startsWith('kind-')) openAt(hash);
    };
    if (focusConcept) openAt(kindAnchor(focusConcept));
    else follow();
    window.addEventListener('hashchange', follow);
    return () => window.removeEventListener('hashchange', follow);
  }, [focusConcept]);

  const toggle = (id: string, isOpen: boolean) =>
    setOpen((prev) => {
      if (prev.has(id) === isOpen) return prev;
      const next = new Set(prev);
      if (isOpen) next.add(id);
      else next.delete(id);
      return next;
    });

  /** "Use of the name, 2008-03-12 · revision": a placing record, briefly. */
  const throughLabel = (id: string) => {
    const r = byClaim.get(id);
    const claim = repository.claims.get(id);
    return {
      id,
      label: r
        ? `${kindsRowKindLabels[r.kind].toLowerCase()}, ${r.timeText}`
        : claim
          ? `the record “${claim.statement}”`
          : id,
    };
  };
  const row = (r: KindsRow, inTimeline: boolean, through?: string[]) => (
    <KindsRecord
      key={r.claimId}
      row={r}
      selected={r.claimId === selectedClaimId}
      onClaim={onClaim}
      onRecord={onRecord}
      through={through?.map(throughLabel)}
      placedUnder={
        inTimeline
          ? r.placements.map((p) => names.get(p.conceptId) ?? p.conceptId)
          : undefined
      }
    />
  );

  const kinds = new Set(
    kindsRowGroups.find((g) => g.id === group)?.kinds ?? [],
  );
  const listed = rows.filter(
    (r) =>
      (!concept ||
        (concept === 'none'
          ? !r.placements.length
          : r.placements.some((p) => p.conceptId === concept))) &&
      (!group || kinds.has(r.kind)),
  );
  const decades = [...new Set(listed.map(rowDecade))];

  return (
    <article className="doc-history labs kinds" aria-label={collection.title}>
      <header className="doc-lede">
        <span className="eyebrow">
          Institutions & people · {count(rows.length, 'record')} ·{' '}
          {count(concepts.length, 'family or name', 'families and names')}
        </span>
        <h1>{collection.title}</h1>
        <p className="doc-intro">{collection.question}</p>
        <p className="small-note">
          The records are dated {first} to {last}.
        </p>
        <PageLimit>{collection.limits[0]}</PageLimit>
        <div className="labs-actions">
          <CopyLink
            target={{ kind: 'kinds', id: collection.id }}
            label="Copy link to this page"
          />
          <a className="cmp-download" href={kindsOfAiCsvPath} download>
            Download every record as CSV
          </a>
          <NavLink
            className="text-button kinds-wrap"
            href={referencePath({ kind: 'guide', id: kindsGuideId })}
            onOpen={() => onGuide(kindsGuideId)}
          >
            {kindsGuideTitle} →
          </NavLink>
        </div>
        <StarterDownload
          data={repository.data}
          name={`${collection.id}-v${collection.version}-starter`}
          description="Every record of the page, family by family and name by name, with each one’s criterion, earliest located use or the reason it is withheld, how it was searched, evidence locations, qualifications, stored paraphrases and permitted short quotes. Original documents are not included."
          build={async () => {
            const starter = await kindsStarter(repository.data, collection);
            return {
              md: kindsStarterMarkdown(starter, collection),
              json: starterJson(starter),
              sources: starter.sources,
            };
          }}
        />
      </header>
      <MethodDrawers>
        <MethodDrawer title="How to read a record">
          <p className="doc-intro">{collection.introduction}</p>
          <p className="small-note">{collection.criterionNote}</p>
          <p className="small-note">{collection.placementNote}</p>
        </MethodDrawer>
        <MethodDrawer title="Families and names without an earliest located use">
          <p className="small-note">
            {withheld} of the {concepts.length} families and names have no
            earliest located use for now; each says why. The counts describe
            what the records hold, not how much was written.
          </p>
        </MethodDrawer>
      </MethodDrawers>

      <fieldset className="labs-view">
        <legend>Read the records</legend>
        <label>
          <input
            type="radio"
            name="kinds-view"
            data-in-page=""
            checked={view === 'kinds'}
            onChange={() => setView('kinds')}
          />{' '}
          By family and name
        </label>
        <label>
          <input
            type="radio"
            name="kinds-view"
            data-in-page=""
            checked={view === 'timeline'}
            onChange={() => setView('timeline')}
          />{' '}
          Timeline: every record by date
        </label>
      </fieldset>

      {view === 'kinds' ? (
        <>
          <nav className="kinds-index" aria-labelledby="kinds-index-title">
            <h2 id="kinds-index-title">Families and names</h2>
            {collection.groups.map((g) => (
              <div key={g.id}>
                <h3>{g.label}</h3>
                <ul>
                  {concepts
                    .filter((c) => c.group === g.id)
                    .map((c) => (
                      <li key={c.concept.id}>
                        <a
                          href={'#' + kindAnchor(c.concept.id)}
                          onClick={() => toggle(kindAnchor(c.concept.id), true)}
                        >
                          {c.concept.name}
                        </a>{' '}
                        <span className="labs-count">
                          · {headline(c, byClaim)}
                        </span>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </nav>
          {concepts.map((c) => (
            <ConceptSection
              key={c.concept.id}
              concept={c}
              open={open.has(kindAnchor(c.concept.id))}
              onToggle={(isOpen) => toggle(kindAnchor(c.concept.id), isOpen)}
              row={(r, through) => row(r, false, through)}
              byClaim={byClaim}
            />
          ))}
          {unplaced.length > 0 && (
            <section
              className="labs-family"
              id={unplacedAnchor}
              aria-label="Other records of the collection"
              tabIndex={-1}
              onFocus={(e) => {
                if (e.target === e.currentTarget) toggle(unplacedAnchor, true);
              }}
            >
              <details
                open={open.has(unplacedAnchor)}
                onToggle={(e) => toggle(unplacedAnchor, e.currentTarget.open)}
              >
                <summary data-in-page="">
                  <h2>Other records of the collection</h2>
                  <span className="labs-summary">
                    {count(unplaced.length, 'record')}
                  </span>
                </summary>
                <p className="small-note">{collection.unplacedNote}</p>
                <ol className="labs-rows">
                  {unplaced.map((r) => row(r, false))}
                </ol>
              </details>
            </section>
          )}
        </>
      ) : (
        <section
          className="kinds-timeline"
          id={timelineAnchor}
          aria-labelledby="kinds-timeline-title"
        >
          <h2 id="kinds-timeline-title">Timeline: every record by date</h2>
          <p className="small-note">{collection.timelineNote}</p>
          <div className="labs-filters">
            <label>
              Family or name{' '}
              <select
                data-in-page=""
                value={concept}
                onChange={(e) => setConcept(e.target.value)}
              >
                <option value="">All families and names</option>
                {concepts.map((c) => (
                  <option key={c.concept.id} value={c.concept.id}>
                    {c.concept.name}
                  </option>
                ))}
                <option value="none">Not placed under a family or name</option>
              </select>
            </label>
            <label>
              Kind of record{' '}
              <select
                data-in-page=""
                value={group}
                onChange={(e) => setGroup(e.target.value)}
              >
                <option value="">All kinds of record</option>
                {kindsRowGroups.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <p className="labs-status" role="status">
            Showing {count(listed.length, 'record')} of {rows.length}.
          </p>
          {decades.map((decade) => (
            <section
              key={decade}
              className="labs-year"
              aria-labelledby={`kinds-decade-${decade}`}
            >
              <h3 id={`kinds-decade-${decade}`}>{decade}</h3>
              <ol className="labs-rows">
                {listed
                  .filter((r) => rowDecade(r) === decade)
                  .map((r) => row(r, true))}
              </ol>
            </section>
          ))}
        </section>
      )}

      <section className="labs-notes" aria-labelledby="kinds-limits-title">
        <h2 id="kinds-limits-title">What these records cannot tell you</h2>
        <ul>
          {collection.limits.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        {collection.corrections.length > 0 && (
          <details className="labs-method">
            <summary data-in-page="">
              Headlines replaced since the search
            </summary>
            <ul>
              {collection.corrections.map((c) => (
                <li key={c.conceptId + c.recordedAt}>
                  <strong>{names.get(c.conceptId) ?? c.conceptId}</strong>,{' '}
                  {c.recordedAt}. Replaced: {c.replaced} {c.reason}
                </li>
              ))}
            </ul>
          </details>
        )}
      </section>
    </article>
  );
}

function ConceptSection({
  concept: c,
  open,
  onToggle,
  row,
  byClaim,
}: {
  concept: KindsConcept;
  open: boolean;
  onToggle: (open: boolean) => void;
  row: (r: KindsRow, through?: string[]) => ReactNode;
  byClaim: Map<string, KindsRow>;
}) {
  const id = c.concept.id;
  const search = collection.searches[id];
  const rowsOf = (claims: { id: string }[]) =>
    claims.map((x) => byClaim.get(x.id)).filter((r): r is KindsRow => !!r);
  // The earliest located use heads the section and is not listed again.
  const uses = rowsOf(
    c.uses.map((u) => u.claim).filter((x) => x.id !== c.earliest?.claim.id),
  );
  const otherSense = rowsOf([
    ...c.otherSense.map((u) => u.claim),
    ...c.unverified.map((u) => u.claim),
  ]);
  const definitions = rowsOf(c.definitions);
  const attributed = rowsOf(c.attributed);
  const correction = collection.corrections.find((x) => x.conceptId === id);
  const earliest = c.earliest && byClaim.get(c.earliest.claim.id);
  const parts: [string, string, KindsRow[], string?][] = [
    [
      'uses',
      earliest
        ? 'Other uses of the name, by date'
        : 'Uses of the name, by date',
      uses,
    ],
    ['other', 'Uses in another sense, or of unverified sense', otherSense],
    ['definitions', 'Defining and other statements', definitions],
    [
      'attributed',
      'Attributed statements and citations',
      attributed,
      'What a text says about who named or devised something. Where texts give different accounts they are listed side by side and not resolved.',
    ],
    [
      'related',
      'Other records about these texts',
      c.related,
      'Records about a text that another record places here, by using the name or by defining, describing, assessing or stating a method of the family. Each row names the record that places it; the row’s own date is the date of its own record.',
    ],
  ];
  return (
    <section
      className="labs-family kinds-concept"
      id={kindAnchor(id)}
      aria-label={c.concept.name}
      tabIndex={-1}
      onFocus={(e) => {
        if (e.target === e.currentTarget) onToggle(true);
      }}
    >
      <details open={open} onToggle={(e) => onToggle(e.currentTarget.open)}>
        <summary data-in-page="">
          <h2>{c.concept.name}</h2>
          <span className="labs-summary">
            {[
              c.concept.subtype,
              headline(c, byClaim),
              count(
                (earliest ? 1 : 0) +
                  uses.length +
                  otherSense.length +
                  definitions.length +
                  attributed.length +
                  c.related.length,
                'record',
              ),
            ].join(' · ')}
          </span>
        </summary>
        <dl className="kinds-criterion">
          <div>
            <dt>Criterion for placing a text here</dt>
            <dd>{c.criterion}</dd>
          </div>
          <div>
            <dt>Names searched</dt>
            <dd>{c.terms.join('; ')}</dd>
          </div>
        </dl>
        <div className="kinds-headline">
          {earliest ? (
            <>
              <p className="kinds-headline-label">
                {earliest.nameAsWritten
                  ? `Earliest located use of “${earliest.nameAsWritten}”`
                  : 'Earliest located'}
              </p>
              <ol className="labs-rows">{row(earliest)}</ol>
            </>
          ) : c.withheld ? (
            <>
              <p className="kinds-headline-label">
                Earliest located: withheld
                {c.withheldAt ? ` (recorded ${c.withheldAt})` : ''}
              </p>
              <p className="small-note">{collection.withheldNote}</p>
              <p>{c.withheld}</p>
            </>
          ) : (
            <>
              <p className="kinds-headline-label">
                No naming record under this entry
              </p>
              {search && <p className="small-note">{search.methods}</p>}
            </>
          )}
          {correction && (
            <p className="small-note">
              Earlier headline replaced ({correction.recordedAt}):{' '}
              {correction.replaced}
            </p>
          )}
        </div>
        {parts.map(([key, label, list, note]) =>
          list.length ? (
            <section key={key} className="labs-section">
              <h3>
                {label} <span className="labs-count">{list.length}</span>
              </h3>
              {note && <p className="small-note">{note}</p>}
              <ol className="labs-rows">
                {list.map((r) =>
                  key === 'related' ? row(r, placedThrough(r, id)) : row(r),
                )}
              </ol>
            </section>
          ) : null,
        )}
        {search && (
          <details className="labs-limits">
            <summary data-in-page="">
              How we searched for {c.concept.name}
            </summary>
            <dl className="kinds-search">
              <div>
                <dt>Where</dt>
                <dd>{search.venues}</dd>
              </div>
              <div>
                <dt>Years</dt>
                <dd>{search.years}</dd>
              </div>
              <div>
                <dt>How</dt>
                <dd>{search.methods}</dd>
              </div>
              <div>
                <dt>Not searched</dt>
                <dd>{search.gaps}</dd>
              </div>
              <div>
                <dt>Retrieval failures</dt>
                <dd>{search.failures}</dd>
              </div>
              {search.check && (
                <div>
                  <dt>
                    {c.withheld
                      ? 'Cross-family check (a lead; the role stays withheld)'
                      : 'Cross-family check'}
                  </dt>
                  <dd>{search.check}</dd>
                </div>
              )}
            </dl>
          </details>
        )}
      </details>
    </section>
  );
}

function KindsRecord({
  row: r,
  selected,
  onClaim,
  onRecord,
  placedUnder,
  through,
}: {
  row: KindsRow;
  selected: boolean;
  onClaim: (id: string) => void;
  onRecord: (id: string) => void;
  /** On the timeline: the families and names the record sits under. */
  placedUnder?: string[];
  /** Under "Other records about these texts": the records that place it. */
  through?: { id: string; label: string }[];
}) {
  return (
    <li className={selected ? 'labs-row is-selected' : 'labs-row'}>
      <p className="labs-meta">
        <span className="labs-date">{r.timeText}</span> ·{' '}
        {kindsRowKindLabels[r.kind]}
        {placedUnder &&
          (placedUnder.length ? (
            <> · {placedUnder.join('; ')}</>
          ) : (
            <> · not placed under a family or name</>
          ))}
      </p>
      {r.documentId && (
        <p className="labs-line">
          <NavLink
            className="labs-person"
            href={referencePath({ kind: 'document', id: r.documentId })}
            onOpen={() => onRecord(r.documentId!)}
          >
            {r.documentName}
          </NavLink>
          {r.nameAsWritten && (
            <span className="labs-role">
              {' '}
              · name as written: “{r.nameAsWritten}”
            </span>
          )}
        </p>
      )}
      <ClaimLink
        claimId={r.claimId}
        onOpen={() => onClaim(r.claimId)}
        pressed={selected}
        className="labs-statement"
      >
        {r.statement}
      </ClaimLink>
      {through && through.length > 0 && (
        <p className="labs-source">
          Placed here through{' '}
          {through.map((t, i) => (
            <span key={t.id}>
              {i > 0 && '; '}
              <ClaimLink claimId={t.id} onOpen={() => onClaim(t.id)} secondary>
                {t.label}
              </ClaimLink>
            </span>
          ))}
          . This row is a record of its own kind, dated by its own record.
        </p>
      )}
    </li>
  );
}
