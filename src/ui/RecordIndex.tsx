import { useState } from 'react';
import lists from 'virtual:record-lists';
import { referencePath } from '../domain/addresses';
import { fileLetter } from '../domain/record-lists';
import {
  recordIndexQuestions,
  recordIndexTitles,
  type RecordIndexId,
} from '../reading/record-index-page';
import { NavLink } from './NavLink';
import { CopyLink } from './ReferenceActions';
import { PageLimit } from './PageMethod';
import './reading-first.css';
import './people-and-labs.css';

/**
 * A complete A–Z list: every organisation with its dossier, or every
 * document with its page, by stored name. Nothing is ranked or left out;
 * the list is filtered only by the reader.
 */
export function RecordIndex({
  id,
  onRecord,
  onIndex,
}: {
  id: RecordIndexId;
  /** Opens an organisation's dossier or a document's page. */
  onRecord: (id: string) => void;
  /** Opens the other list. */
  onIndex: (id: RecordIndexId) => void;
}) {
  const all = lists[id];
  const [text, setText] = useState('');
  const needle = text.trim().toLocaleLowerCase('en');
  const shown = needle
    ? all.filter((e) => e.name.toLocaleLowerCase('en').includes(needle))
    : all;
  const groups: { letter: string; entries: typeof all }[] = [];
  for (const entry of shown) {
    const letter = fileLetter(entry.name);
    const last = groups.at(-1);
    if (last?.letter === letter) last.entries.push(entry);
    else groups.push({ letter, entries: [entry] });
  }
  const other: RecordIndexId =
    id === 'organisations' ? 'documents' : 'organisations';
  const noun = id === 'organisations' ? 'organisations' : 'documents';
  const anchor = (letter: string) =>
    `${id}-${letter === '#' ? 'other' : letter.toLowerCase()}`;
  return (
    <article
      className="doc-history people-index record-index"
      aria-label={recordIndexTitles[id]}
    >
      <header className="doc-lede">
        <span className="eyebrow">
          Records · {all.length} {noun}
        </span>
        <h1>{recordIndexTitles[id]}</h1>
        <p className="landing-deck">{recordIndexQuestions[id]}</p>
        <PageLimit>
          The list holds what the records name. A missing name is a gap in
          coverage, not a finding about the {noun.slice(0, -1)}.
        </PageLimit>
        <div className="labs-actions">
          <CopyLink
            target={{ kind: 'index', id }}
            label="Copy link to this page"
          />
          <NavLink
            className="text-button"
            href={referencePath({ kind: 'index', id: other })}
            onOpen={() => onIndex(other)}
          >
            {recordIndexTitles[other]} →
          </NavLink>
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
      </div>
      <p className="labs-status" role="status">
        Showing {shown.length} of {all.length} {noun}.
      </p>
      <nav className="record-index-letters" aria-label="Initial letters">
        {groups.map((g) => (
          <a key={g.letter} href={'#' + anchor(g.letter)}>
            {g.letter}
          </a>
        ))}
      </nav>
      {groups.map((g) => (
        <section
          key={g.letter}
          className="record-index-group"
          aria-labelledby={anchor(g.letter)}
        >
          <h2 id={anchor(g.letter)} tabIndex={-1}>
            {g.letter}
          </h2>
          <ol className="people-list">
            {g.entries.map((e) => (
              <li key={e.id}>
                <NavLink
                  className="people-name"
                  href={referencePath(
                    id === 'organisations'
                      ? { kind: 'dossier', id: e.id }
                      : { kind: 'document', id: e.id },
                  )}
                  onOpen={() => onRecord(e.id)}
                >
                  {e.name}
                </NavLink>
                {e.subtype && (
                  <span className="labs-count"> · {e.subtype}</span>
                )}
              </li>
            ))}
          </ol>
        </section>
      ))}
      {shown.length === 0 && (
        <p>No {noun.slice(0, -1)} matches. Clear the name to see the list.</p>
      )}
    </article>
  );
}
