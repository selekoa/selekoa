import { useMemo, useState } from 'react';
import { referencePath } from '../domain/addresses';
import type { Repository } from '../domain/repository';
import {
  directoryOrganisations,
  filterDirectory,
  peopleDirectory,
} from '../domain/people-directory';
import {
  peopleAndLabsId,
  peopleAndLabsShortTitle,
  peopleIndexQuestion,
  peopleIndexTitle,
} from '../reading/people-and-labs-page';
import { NavLink } from './NavLink';
import { CopyLink } from './ReferenceActions';
import './reading-first.css';
import './people-and-labs.css';

/**
 * The People index: every person named in the records, A–Z by family name,
 * with the number of records that name them and the latest dated role a
 * record gives (maintainer decision 5 of 2026-11-15), filtered by name and
 * by organisation. Nobody is ranked.
 */
export function PeopleIndex({
  repository,
  onPerson,
  onLabs,
}: {
  repository: Repository;
  onPerson: (id: string) => void;
  /** Opens People and labs. */
  onLabs: () => void;
}) {
  const people = useMemo(() => peopleDirectory(repository.data), [repository]);
  const organisations = useMemo(() => directoryOrganisations(people), [people]);
  const [text, setText] = useState('');
  const [organisation, setOrganisation] = useState('');
  const shown = filterDirectory(people, text, organisation);
  return (
    <article className="doc-history people-index" aria-label={peopleIndexTitle}>
      <header className="doc-lede">
        <span className="eyebrow">Institutions & people</span>
        <h1>{peopleIndexTitle}</h1>
        <p className="doc-intro">{peopleIndexQuestion}</p>
        <p className="doc-intro">
          Every person named in a recorded claim, filed by family name as in a
          library index. The number is how many records name the person; it says
          nothing about their importance. The role shown is the latest dated
          role any record gives, with its date. It is not a statement that the
          person holds the role now.
        </p>
        <p className="small-note">
          For founders, roles, joinings and departures laboratory by laboratory,
          read{' '}
          <NavLink
            href={referencePath({ kind: 'labs', id: peopleAndLabsId })}
            onOpen={onLabs}
          >
            {peopleAndLabsShortTitle} →
          </NavLink>
        </p>
        <div className="labs-actions">
          <CopyLink
            target={{ kind: 'people' }}
            label="Copy link to this page"
          />
        </div>
      </header>
      <div className="labs-filters" role="search">
        <label>
          Name contains{' '}
          <input
            type="search"
            data-in-page=""
            value={text}
            onChange={(e) => setText(e.target.value)}
            autoComplete="off"
          />
        </label>
        <label>
          Named with organisation{' '}
          <select
            data-in-page=""
            value={organisation}
            onChange={(e) => setOrganisation(e.target.value)}
          >
            <option value="">Any organisation</option>
            {organisations.map((o) => (
              <option key={o.id} value={o.id}>
                {o.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="labs-status" role="status">
        Showing {shown.length} of {people.length} people.
      </p>
      <ol className="people-list">
        {shown.map((p) => (
          <li key={p.id}>
            <NavLink
              className="people-name"
              href={referencePath({ kind: 'person', id: p.id })}
              onOpen={() => onPerson(p.id)}
            >
              {p.name}
            </NavLink>{' '}
            <span className="labs-count">
              {p.records} {p.records === 1 ? 'record' : 'records'}
            </span>
            {p.latestRole && (
              <span className="people-role">
                Latest dated role on record:{' '}
                {p.latestRole.role ? `${p.latestRole.role}, ` : ''}
                {p.latestRole.organisationName} · {p.latestRole.timeText}
                {p.latestRole.announced ? ' · announced' : ''}
              </span>
            )}
          </li>
        ))}
      </ol>
      {shown.length === 0 && (
        <p>No person matches. Clear the name or choose another organisation.</p>
      )}
    </article>
  );
}
