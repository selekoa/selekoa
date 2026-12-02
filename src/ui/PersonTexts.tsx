import { useMemo, useState } from 'react';
import type { Dataset } from '../domain/schema';
import { referencePath } from '../domain/addresses';
import type { CollectionTarget } from '../domain/appearances';
import { personTexts } from '../domain/person-texts';
import { NavLink } from './NavLink';
import { startHref } from './SiteChrome';
import { startIds } from './start-ids';

/** Texts shown before "Show all". */
export const personTextsShown = 10;

/**
 * "Texts in the record" on a person page (backlog I20): the person's texts
 * that Selekoa records, computed by fixed rules (src/domain/person-texts.ts),
 * each with its date as stored and the collections that hold its records.
 */
export function PersonTexts({
  data,
  personId,
  onEntity,
  onCollection,
}: {
  data: Dataset;
  personId: string;
  onEntity: (id: string) => void;
  onCollection: (target: CollectionTarget) => void;
}) {
  const texts = useMemo(() => personTexts(data, personId), [data, personId]);
  const [all, setAll] = useState(false);
  const shown = all ? texts : texts.slice(0, personTextsShown);
  return (
    <section
      className="record-section person-texts"
      aria-labelledby="person-texts"
    >
      <h2 id="person-texts">
        Texts in the record{' '}
        <span className="record-subheading-count">({texts.length})</span>
      </h2>
      <p className="record-note">
        Texts whose recorded byline prints this person’s name or a recorded
        alias, and texts a stored authorship record names them as author of, by
        the date of the earliest recorded version as stored. A text printed
        under another name, such as a pseudonym, is listed here only if the
        record gives that name as this person’s alias. Computed from stored
        records; the list holds only texts Selekoa records.
      </p>
      {texts.length ? (
        <ol className="record-rows person-texts-list" id="person-texts-list">
          {shown.map((t) => (
            <li key={t.id} data-text-id={t.id}>
              <p className="person-texts-meta">{t.date ?? 'Undated'}</p>
              <p className="person-texts-title">
                {t.kind === 'document' ? (
                  <NavLink
                    className="text-button record-row-link"
                    href={referencePath({ kind: 'document', id: t.id })}
                    onOpen={() => onEntity(t.id)}
                  >
                    {t.title}
                  </NavLink>
                ) : (
                  <a href={t.url} target="_blank" rel="noreferrer">
                    {t.title}
                    <span aria-hidden="true"> ↗</span>
                  </a>
                )}
              </p>
              <p className="person-texts-collections">
                {t.collections.length ? (
                  <>
                    In:{' '}
                    {t.collections.map((c, i) => (
                      <span key={i}>
                        {i > 0 && ' · '}
                        <NavLink
                          className="text-button"
                          href={startHref(c.target, startIds)}
                          onOpen={() => onCollection(c.target)}
                        >
                          {c.title}
                        </NavLink>
                      </span>
                    ))}
                  </>
                ) : (
                  'No collection holds a record on it.'
                )}
              </p>
            </li>
          ))}
        </ol>
      ) : (
        <p className="empty-note">No text by this person is recorded.</p>
      )}
      {texts.length > personTextsShown && (
        <button
          type="button"
          className="text-button record-row-link"
          aria-expanded={all}
          aria-controls="person-texts-list"
          onClick={() => setAll((a) => !a)}
        >
          {all
            ? `Show the first ${personTextsShown} only`
            : `Show all ${texts.length} texts`}
        </button>
      )}
    </section>
  );
}
