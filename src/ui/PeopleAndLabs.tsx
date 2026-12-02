import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { referencePath } from '../domain/addresses';
import type { Repository } from '../domain/repository';
import {
  arrivalsAndDepartures,
  familyLimits,
  labGroups,
  labRowKindLabels,
  otherFamilyId,
  peopleAndLabsRows,
  rowYear,
  elsewhereLabel,
  noLaterRecordText,
  roleText,
  undatedLabel,
  undatedNote,
  type LabGroup,
  type LabRow,
  type LabSection,
} from '../domain/people-and-labs';
import {
  labStarter,
  labStarterMarkdown,
} from '../domain/people-and-labs-starter';
import { starterJson } from '../domain/starter';
import { peopleAndLabs as collection } from '../reading/people-and-labs';
import { peopleAndLabsCsvPath } from '../reading/people-and-labs-page';
import { ClaimLink, NavLink } from './NavLink';
import { CopyLink, StarterDownload } from './ReferenceActions';
import { RecordMarks, StatedReason } from './RecordMarks';
import { MethodDrawer, MethodDrawers, PageLimit } from './PageMethod';
import './reading-first.css';
import './people-and-labs.css';

type Props = {
  repository: Repository;
  selectedClaimId: string | null;
  onClaim: (id: string) => void;
  /** Opens a person's page. */
  onPerson: (id: string) => void;
  /** Opens an organisation's dossier. */
  onDossier: (id: string) => void;
  /** A lab family to open the page at (from a dossier's link). */
  focusFamily?: string | null;
};

type View = 'labs' | 'years';
type Shown = 'both' | 'departure' | 'joining';

const sections: LabSection[] = ['founders', 'roles', 'arrivals', 'other'];
/** The page's address of one lab family's section. */
export const labAnchor = (familyId: string) => `lab-${familyId}`;
const yearsAnchor = 'by-year';

const count = (n: number, one: string, many = one + 's') =>
  `${n} ${n === 1 ? one : many}`;

export function PeopleAndLabs({
  repository,
  selectedClaimId,
  onClaim,
  onPerson,
  onDossier,
  focusFamily,
}: Props) {
  const rows = useMemo(
    () => peopleAndLabsRows(repository.data, collection),
    [repository],
  );
  const groups = useMemo(() => labGroups(rows, collection), [rows]);
  const moves = useMemo(() => arrivalsAndDepartures(rows), [rows]);
  const [view, setView] = useState<View>('labs');
  const [open, setOpen] = useState<Set<string>>(() => new Set());
  const [lab, setLab] = useState('');
  const [shown, setShown] = useState<Shown>('both');
  const dated = rows.filter((r) => r.date).map((r) => r.date!.slice(0, 4));
  const first = dated.reduce((a, b) => (a < b ? a : b), '9999');
  const last = dated.reduce((a, b) => (a > b ? a : b), '0000');
  const families = groups.filter((g) => g.family.id !== otherFamilyId);

  // An address with a lab's section (`#lab-openai`), or the list by year
  // (`#by-year`), opens at it; so does a dossier's link.
  useEffect(() => {
    const openAt = (id: string) => {
      setView('labs');
      setOpen((prev) => new Set(prev).add(id));
      requestAnimationFrame(() =>
        document
          .getElementById(labAnchor(id))
          ?.scrollIntoView({ block: 'start' }),
      );
    };
    const follow = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (hash === yearsAnchor) setView('years');
      else if (hash.startsWith('lab-')) openAt(hash.slice(4));
    };
    if (focusFamily) openAt(focusFamily);
    else follow();
    window.addEventListener('hashchange', follow);
    return () => window.removeEventListener('hashchange', follow);
  }, [focusFamily]);

  const toggle = (id: string, isOpen: boolean) =>
    setOpen((prev) => {
      if (prev.has(id) === isOpen) return prev;
      const next = new Set(prev);
      if (isOpen) next.add(id);
      else next.delete(id);
      return next;
    });

  const row = (r: LabRow, inList: boolean) => (
    <LabRecord
      key={r.claimId}
      row={r}
      repository={repository}
      selected={r.claimId === selectedClaimId}
      onClaim={onClaim}
      onPerson={onPerson}
      familyName={
        inList
          ? (groups.find((g) => g.family.id === r.familyId)?.family.name ??
            r.familyId)
          : undefined
      }
    />
  );

  const listed = moves.filter(
    (r) =>
      (!lab || r.familyId === lab) && (shown === 'both' || r.kind === shown),
  );
  const years = [...new Set(listed.map(rowYear))];

  return (
    <article className="doc-history labs" aria-label={collection.title}>
      <header className="doc-lede">
        <span className="eyebrow">
          Institutions & people · {count(rows.length, 'record')} ·{' '}
          {count(families.length, 'lab family', 'lab families')}
        </span>
        <h1>{collection.title}</h1>
        <p className="doc-intro">{collection.question}</p>
        <p className="small-note">
          Records dated {first} to {last};{' '}
          {count(rows.filter((r) => !r.date).length, 'record')} undated. The
          counts describe what the records hold, not how much happened.
        </p>
        <PageLimit>
          The records list what sources state. They do not say why anything
          happened, except where the person or the organisation stated a reason.
        </PageLimit>
        <div className="labs-actions">
          <CopyLink
            target={{ kind: 'labs', id: collection.id }}
            label="Copy link to this page"
          />
          <a className="cmp-download" href={peopleAndLabsCsvPath} download>
            Download every record as CSV
          </a>
        </div>
      </header>
      <MethodDrawers>
        <MethodDrawer title="How to read a row">
          <p className="doc-intro">{collection.introduction}</p>
          <p className="doc-intro">{collection.dateNote}</p>
        </MethodDrawer>
      </MethodDrawers>

      <fieldset className="labs-view">
        <legend>Read the records</legend>
        <label>
          <input
            type="radio"
            name="labs-view"
            data-in-page=""
            checked={view === 'labs'}
            onChange={() => setView('labs')}
          />{' '}
          Lab by lab
        </label>
        <label>
          <input
            type="radio"
            name="labs-view"
            data-in-page=""
            checked={view === 'years'}
            onChange={() => setView('years')}
          />{' '}
          Roles and departures announced, by year, across labs
        </label>
      </fieldset>

      {view === 'labs' ? (
        <>
          <nav className="labs-index" aria-labelledby="labs-index-title">
            <h2 id="labs-index-title">Lab families</h2>
            <p className="small-note">{collection.dossierNote}</p>
            <ul>
              {groups.map((g) => (
                <li key={g.family.id}>
                  <a
                    href={'#' + labAnchor(g.family.id)}
                    onClick={() => toggle(g.family.id, true)}
                  >
                    {g.family.name}
                  </a>{' '}
                  <span className="labs-count">{g.rows.length}</span>
                  {g.family.id !== otherFamilyId && (
                    <>
                      {' · '}
                      <NavLink
                        className="labs-dossier-link"
                        href={referencePath({
                          kind: 'dossier',
                          id: g.family.id,
                        })}
                        onOpen={() => onDossier(g.family.id)}
                        aria-label={`Dossier of ${g.family.name}`}
                      >
                        dossier
                      </NavLink>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          {groups.map((g) => (
            <LabFamilySection
              key={g.family.id}
              group={g}
              repository={repository}
              open={open.has(g.family.id)}
              onToggle={(isOpen) => toggle(g.family.id, isOpen)}
              onDossier={onDossier}
              row={(r) => row(r, false)}
            />
          ))}
        </>
      ) : (
        <section
          className="labs-years"
          id={yearsAnchor}
          aria-labelledby="labs-years-title"
        >
          <h2 id="labs-years-title">Roles and departures announced, by year</h2>
          <p className="small-note">{collection.nextRecordNote}</p>
          <div className="labs-filters">
            <label>
              Lab family{' '}
              <select
                data-in-page=""
                value={lab}
                onChange={(e) => setLab(e.target.value)}
              >
                <option value="">All lab families</option>
                {groups
                  .filter((g) => g.sections.arrivals.length)
                  .map((g) => (
                    <option key={g.family.id} value={g.family.id}>
                      {g.family.name}
                    </option>
                  ))}
              </select>
            </label>
            <label>
              Show{' '}
              <select
                data-in-page=""
                value={shown}
                onChange={(e) => setShown(e.target.value as Shown)}
              >
                <option value="both">Roles and departures</option>
                <option value="departure">Departures or step-downs only</option>
                <option value="joining">Roles announced only</option>
              </select>
            </label>
          </div>
          <p className="labs-status" role="status">
            Showing {count(listed.length, 'record')} of {moves.length}.
          </p>
          {years.map((year) => (
            <section
              key={year}
              className="labs-year"
              aria-labelledby={`labs-year-${year}`}
            >
              <h3 id={`labs-year-${year}`}>{year}</h3>
              <ol className="labs-rows">
                {listed
                  .filter((r) => rowYear(r) === year)
                  .map((r) => row(r, true))}
              </ol>
            </section>
          ))}
        </section>
      )}

      <section className="labs-notes" aria-labelledby="labs-cannot-title">
        <h2 id="labs-cannot-title">What these records cannot tell you</h2>
        <ul>
          {collection.cannotTell.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <details className="labs-method">
          <summary data-in-page="">How these records were gathered</summary>
          <ul>
            {collection.method.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </details>
      </section>
    </article>
  );
}

function LabFamilySection({
  group,
  repository,
  open,
  onToggle,
  onDossier,
  row,
}: {
  group: LabGroup;
  repository: Repository;
  open: boolean;
  onToggle: (open: boolean) => void;
  onDossier: (id: string) => void;
  row: (r: LabRow) => ReactNode;
}) {
  const { family } = group;
  const other = family.id === otherFamilyId;
  const founders = group.rows.filter((r) => r.kind === 'founder').length;
  const departures = group.rows.filter((r) => r.kind === 'departure').length;
  const joinings = group.rows.filter((r) => r.kind === 'joining').length;
  const limits = useMemo(
    () => familyLimits(repository.data, group.rows),
    [repository, group],
  );
  return (
    <section
      className="labs-family"
      id={labAnchor(family.id)}
      aria-label={family.name}
      // A link from another page (a dossier) arrives here and focuses the
      // section (src/ui/page-visits.ts): the family opens.
      tabIndex={-1}
      onFocus={(e) => {
        if (e.target === e.currentTarget) onToggle(true);
      }}
    >
      <details open={open} onToggle={(e) => onToggle(e.currentTarget.open)}>
        <summary data-in-page="">
          <h2>{family.name}</h2>
          <span className="labs-summary">
            {[
              count(group.rows.length, 'record'),
              founders > 0 && count(founders, 'founder credit'),
              joinings > 0 &&
                count(joinings, 'joining announced', 'joinings announced'),
              departures > 0 &&
                count(
                  departures,
                  'departure announced',
                  'departures announced',
                ),
            ]
              .filter(Boolean)
              .join(' · ')}
          </span>
        </summary>
        {other ? (
          <p className="small-note">
            {collection.otherOrganisations.description}
          </p>
        ) : (
          <>
            {family.note && <p className="small-note">{family.note}</p>}
            <p className="labs-family-links">
              <NavLink
                className="text-button record-explore"
                href={referencePath({ kind: 'dossier', id: family.id })}
                onOpen={() => onDossier(family.id)}
              >
                The dossier of{' '}
                {repository.entities.get(family.id)?.name ?? family.name} →
              </NavLink>
            </p>
            <StarterDownload
              data={repository.data}
              name={`lab-${family.id}-people-and-founding-v${collection.version}-starter`}
              description={`Every record of ${family.name} on this page, with the records named beside its departures, evidence locations, qualifications, the computed limits, stored paraphrases and permitted short quotes. Original documents are not included.`}
              build={async () => {
                const starter = await labStarter(
                  repository.data,
                  collection,
                  family.id,
                );
                return {
                  md: labStarterMarkdown(starter, collection),
                  json: starterJson(starter),
                  sources: starter.sources,
                };
              }}
            />
          </>
        )}
        {sections.map((s) =>
          group.sections[s].length ? (
            <section key={s} className="labs-section">
              <h3>
                {collection.sections[s].label}{' '}
                <span className="labs-count">{group.sections[s].length}</span>
              </h3>
              <p className="small-note">{collection.sections[s].description}</p>
              <ol className="labs-rows">{group.sections[s].map(row)}</ol>
            </section>
          ) : null,
        )}
        {limits.length > 0 && (
          <details className="labs-limits">
            <summary data-in-page="">
              What the records of {other ? 'these organisations' : family.name}{' '}
              cannot tell you
            </summary>
            <ul>
              {limits.map((l) => (
                <li key={l.text}>{l.text}</li>
              ))}
            </ul>
          </details>
        )}
      </details>
    </section>
  );
}

function LabRecord({
  row: r,
  repository,
  selected,
  onClaim,
  onPerson,
  familyName,
}: {
  row: LabRow;
  repository: Repository;
  selected: boolean;
  onClaim: (id: string) => void;
  onPerson: (id: string) => void;
  /** In the list by year: the lab family the record belongs to. */
  familyName?: string;
}) {
  const claim = repository.claims.get(r.claimId)!;
  const subject = r.personId ? (
    <NavLink
      className="labs-person"
      href={referencePath({ kind: 'person', id: r.personId })}
      onOpen={() => onPerson(r.personId!)}
    >
      {r.subjectName}
    </NavLink>
  ) : (
    <span className="labs-person">{r.subjectName}</span>
  );
  return (
    <li className={selected ? 'labs-row is-selected' : 'labs-row'}>
      <p className="labs-meta">
        <span className="labs-date">{r.timeText}</span> ·{' '}
        {labRowKindLabels[r.kind]}
        {familyName && <> · {familyName}</>}
      </p>
      <p className="labs-line">
        {subject} {r.relation} {r.objectText}
        {roleText(r) && (
          <span className="labs-role"> · {roleText(r)}</span>
        )}{' '}
        <RecordMarks claim={claim} repository={repository} />
      </p>
      <ClaimLink
        claimId={r.claimId}
        onOpen={() => onClaim(r.claimId)}
        pressed={selected}
        className="labs-statement"
      >
        {r.statement}
      </ClaimLink>
      {r.sources.length > 0 && (
        <p className="labs-source">
          {r.sources.length === 1 ? 'Source title' : 'Source titles'}:{' '}
          {r.sources.map((t) => `“${t}”`).join('; ')}
        </p>
      )}
      <StatedReason claim={claim} repository={repository} />
      {r.kind === 'departure' && (
        <div className="labs-next">
          {r.datedRecordElsewhere ? (
            <p>
              <span className="labs-next-label">
                {elsewhereLabel(r.datedRecordElsewhere)}:
              </span>{' '}
              <ClaimLink
                claimId={r.datedRecordElsewhere.claimId}
                onOpen={() => onClaim(r.datedRecordElsewhere!.claimId)}
                secondary
              >
                {r.datedRecordElsewhere.relation}{' '}
                {r.datedRecordElsewhere.organisationName}
                {r.datedRecordElsewhere.role
                  ? ` (${r.datedRecordElsewhere.role})`
                  : ''}
              </ClaimLink>{' '}
              · {r.datedRecordElsewhere.timeText} ·{' '}
              {r.datedRecordElsewhere.gap
                ? `gap between the dates: ${r.datedRecordElsewhere.gap}`
                : 'the dates do not establish which came first'}
            </p>
          ) : (
            <p>
              <span className="labs-next-label">{noLaterRecordText}</span>
            </p>
          )}
          {r.undatedElsewhere && r.undatedElsewhere.length > 0 && (
            <p>
              <span className="labs-next-label">{undatedLabel}:</span>{' '}
              {r.undatedElsewhere.map((u, i) => (
                <span key={u.claimId}>
                  {i > 0 && '; '}
                  <ClaimLink
                    claimId={u.claimId}
                    onOpen={() => onClaim(u.claimId)}
                    secondary
                  >
                    {u.relation} {u.organisationName}
                  </ClaimLink>
                </span>
              ))}{' '}
              ({undatedNote})
            </p>
          )}
        </div>
      )}
    </li>
  );
}
