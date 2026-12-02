import { useEffect, useMemo } from 'react';
import { referencePath } from '../domain/addresses';
import type { Repository } from '../domain/repository';
import {
  keyPaperRows,
  paperDateText,
  paperDecade,
  type PaperRow,
} from '../domain/key-papers';
import {
  keyPapersStarter,
  keyPapersStarterMarkdown,
} from '../domain/key-papers-starter';
import { starterJson } from '../domain/starter';
import { keyPapers as collection } from '../reading/key-papers';
import { keyPapersText as text } from '../reading/key-papers-text';
import { keyPapersCsvPath, paperAnchor } from '../reading/key-papers-page';
import { ClaimLink, NavLink } from './NavLink';
import { CopyLink, StarterDownload } from './ReferenceActions';
import { MethodDrawer, MethodDrawers, PageLimit } from './PageMethod';
import './reading-first.css';
import './people-and-labs.css';
import './key-papers.css';

type Props = {
  repository: Repository;
  selectedClaimId: string | null;
  onClaim: (id: string) => void;
  /** Opens a document's or person's page. */
  onRecord: (id: string) => void;
  /** Opens a propositions collection at one of its records. */
  onPropositions: (collectionId: string, claimId: string) => void;
};

const count = (n: number, one: string, many = one + 's') =>
  `${n.toLocaleString('en-GB')} ${n === 1 ? one : many}`;

/** "A, B, C and 28 others", as printed. */
const byline = (authors: string[]) =>
  authors.length <= 4
    ? authors.join(', ')
    : `${authors.slice(0, 3).join(', ')} and ${authors.length - 3} others`;

export function KeyPapers({
  repository,
  selectedClaimId,
  onClaim,
  onRecord,
  onPropositions,
}: Props) {
  const rows = useMemo(() => keyPaperRows(repository.data), [repository]);
  const basis1 = rows.filter((r) => r.basis === 1);
  const basis2 = rows.filter((r) => r.basis === 2);

  // An address with a work's entry (`#paper-<id>`) opens at it.
  useEffect(() => {
    const follow = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (hash.startsWith('paper-'))
        requestAnimationFrame(() =>
          document.getElementById(hash)?.scrollIntoView({ block: 'start' }),
        );
    };
    follow();
    window.addEventListener('hashchange', follow);
    return () => window.removeEventListener('hashchange', follow);
  }, []);

  const entries = (list: PaperRow[], basis: 1 | 2) =>
    [...new Set(list.map(paperDecade))].map((decade) => (
      <section
        key={decade}
        className="labs-year"
        aria-labelledby={`papers-${basis}-${decade}`}
      >
        <h3 id={`papers-${basis}-${decade}`}>{decade}</h3>
        <ol className="labs-rows">
          {list
            .filter((r) => paperDecade(r) === decade)
            .map((r) => (
              <PaperEntry
                key={r.documentId}
                row={r}
                selectedClaimId={selectedClaimId}
                onClaim={onClaim}
                onRecord={onRecord}
                onPropositions={onPropositions}
              />
            ))}
        </ol>
      </section>
    ));

  return (
    <article className="doc-history labs papers" aria-label={collection.title}>
      <header className="doc-lede">
        <span className="eyebrow">
          Institutions & people · {count(rows.length, 'work')} · {basis1.length}{' '}
          on basis 1 · {basis2.length} on basis 2
        </span>
        <h1>{collection.title}</h1>
        <p className="doc-intro">{collection.question}</p>
        <PageLimit>
          Neither basis is a judgement of importance, influence or quality.
        </PageLimit>
        <div className="labs-actions">
          <CopyLink
            target={{ kind: 'papers', id: collection.id }}
            label="Copy link to this page"
          />
          <a className="cmp-download" href={keyPapersCsvPath} download>
            Download every work as CSV
          </a>
        </div>
        <StarterDownload
          data={repository.data}
          name={`${collection.id}-v${collection.version}-starter`}
          description="Every work on the page with its basis, recorded versions, byline as printed, what it says it contributes, the texts that credit it and each stored citation behind a basis-1 count, with evidence locations, qualifications, stored paraphrases and permitted short quotes. Original documents are not included."
          build={async () => {
            const starter = await keyPapersStarter(repository.data);
            return {
              md: keyPapersStarterMarkdown(starter),
              json: starterJson(starter),
              sources: starter.sources,
            };
          }}
        />
        <nav className="papers-index" aria-label="On this page">
          <a href="#papers-basis-1">{text.basis1Label}</a>
          <a href="#papers-basis-2">{text.basis2Label}</a>
          <a href="#papers-limits">What these records cannot tell you</a>
        </nav>
      </header>
      <MethodDrawers>
        <MethodDrawer title="How the works are listed">
          <p className="doc-intro">{text.introduction}</p>
          <ul className="papers-reading">
            <li>{text.contributionNote}</li>
            <li>{text.creditsNote}</li>
            <li>{text.thoughtNote}</li>
          </ul>
        </MethodDrawer>
      </MethodDrawers>

      <section
        className="papers-basis"
        id="papers-basis-1"
        aria-labelledby="papers-basis-1-title"
      >
        <h2 id="papers-basis-1-title">{text.basis1Label}</h2>
        <p>{collection.basis1.definition}</p>
        <MethodDrawers>
          <MethodDrawer title="How the count and the dates work">
            <p className="small-note">{text.basis1Note}</p>
            <p className="small-note">{text.dateNote}</p>
            <p className="small-note">{text.dateOrderNote}</p>
          </MethodDrawer>
        </MethodDrawers>
        {entries(basis1, 1)}
      </section>

      <section
        className="papers-basis"
        id="papers-basis-2"
        aria-labelledby="papers-basis-2-title"
      >
        <h2 id="papers-basis-2-title">{text.basis2Label}</h2>
        <p>{collection.basis2.definition}</p>
        <dl className="papers-query">
          <div>
            <dt>Index</dt>
            <dd>{collection.basis2.index}</dd>
          </div>
          <div>
            <dt>Query</dt>
            <dd>
              <code>{collection.basis2.query}</code>
            </dd>
          </div>
          <div>
            <dt>Filters</dt>
            <dd>
              <code>{collection.basis2.filters}</code>
            </dd>
          </div>
          <div>
            <dt>Retrieved</dt>
            <dd>{collection.basis2.retrievedAt}</dd>
          </div>
        </dl>
        <p className="small-note">{text.basis2Note}</p>
        {entries(basis2, 2)}
      </section>

      <section
        className="labs-notes"
        id="papers-limits"
        aria-labelledby="papers-limits-title"
      >
        <h2 id="papers-limits-title">What these records cannot tell you</h2>
        <ul>
          {text.limits.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <p className="small-note">{text.recordsNote}</p>
      </section>
    </article>
  );
}

function PaperEntry({
  row: r,
  selectedClaimId,
  onClaim,
  onRecord,
  onPropositions,
}: {
  row: PaperRow;
  selectedClaimId: string | null;
  onClaim: (id: string) => void;
  onRecord: (id: string) => void;
  onPropositions: (collectionId: string, claimId: string) => void;
}) {
  const titleId = paperAnchor(r.documentId) + '-title';
  const marked = (claimId: string) =>
    claimId === selectedClaimId ? 'is-selected' : undefined;
  return (
    <li
      className="labs-row papers-entry"
      id={paperAnchor(r.documentId)}
      aria-labelledby={titleId}
      tabIndex={-1}
    >
      <p className="labs-meta">
        <span className="labs-date">{paperDateText(r)}</span> · earliest
        recorded version{r.subtype ? ` · ${r.subtype}` : ''}
      </p>
      <h4 className="papers-title" id={titleId}>
        <NavLink
          className="labs-person"
          href={referencePath({ kind: 'document', id: r.documentId })}
          onOpen={() => onRecord(r.documentId)}
        >
          {r.name}
        </NavLink>
      </h4>
      <dl className="papers-facts">
        <div>
          <dt>Authors as printed</dt>
          <dd>{r.authors.length ? byline(r.authors) : 'no byline recorded'}</dd>
        </div>
        {r.persons.length > 0 && (
          <div>
            <dt>Person records by authorship</dt>
            <dd>
              {r.persons.map((p, i) => (
                <span key={p.id}>
                  {i > 0 && ' · '}
                  <NavLink
                    className="text-button papers-wrap"
                    href={referencePath({ kind: 'person', id: p.id })}
                    onOpen={() => onRecord(p.id)}
                  >
                    {p.name}
                  </NavLink>
                </span>
              ))}
            </dd>
          </div>
        )}
        <div>
          <dt>Versions recorded</dt>
          <dd>
            {r.versions
              .map((v) => `${v.label}, ${v.date ?? 'date unknown'}`)
              .join(' · ')}
          </dd>
        </div>
        <div>
          <dt>Basis</dt>
          <dd>
            {r.index ? (
              <>
                Basis 2 · {r.index.name}: rank {r.index.rank} ·{' '}
                {count(r.index.citationCount, 'citation')} on{' '}
                {r.index.retrievedAt}
              </>
            ) : (
              <>
                Basis 1 · cited by {count(r.citingCount, 'dataset document')} in
                the stored citation records
              </>
            )}
          </dd>
        </div>
      </dl>
      <p className="papers-label">What the work says it contributes</p>
      {r.contributions.length ? (
        <ul className="papers-contributions">
          {r.contributions.map((c) => (
            <li key={c.claimId} className={marked(c.claimId)}>
              <ClaimLink
                claimId={c.claimId}
                onOpen={() => onClaim(c.claimId)}
                pressed={c.claimId === selectedClaimId}
                className="labs-statement"
              >
                {c.statement}
              </ClaimLink>
              {c.priority && (
                <span className="labs-source">
                  Includes the work’s own priority claim; Selekoa does not
                  assess it.
                </span>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="small-note">{text.noContribution}</p>
      )}
      {r.credits.length > 0 && (
        <>
          <p className="papers-label">{text.creditsLabel}</p>
          <ul className="papers-contributions">
            {r.credits.map((c) => (
              <li key={c.claimId} className={marked(c.claimId)}>
                <span className="labs-meta">
                  {c.kind} · {c.name} · {c.date ?? 'date unknown'}
                </span>
                <ClaimLink
                  claimId={c.claimId}
                  onOpen={() => onClaim(c.claimId)}
                  pressed={c.claimId === selectedClaimId}
                  className="labs-statement"
                >
                  {c.statement}
                </ClaimLink>
              </li>
            ))}
          </ul>
        </>
      )}
      {r.thought.length > 0 && (
        <p className="papers-thought">
          <span className="papers-label">In the propositions collections:</span>{' '}
          {r.thought.map((t, i) => (
            <span key={t.collectionId}>
              {i > 0 && ' · '}
              <NavLink
                className="text-button papers-wrap"
                href={referencePath({
                  kind: 'propositions',
                  id: t.collectionId,
                  inspect: t.claimIds[0],
                })}
                onOpen={() => onPropositions(t.collectionId, t.claimIds[0])}
              >
                {t.title} →
              </NavLink>{' '}
              <span className="labs-count">
                ({count(t.claimIds.length, 'record')} of this text)
              </span>
            </span>
          ))}
        </p>
      )}
      {r.citations.length > 0 ? (
        <details className="labs-limits papers-citations">
          <summary data-in-page="">
            Citing dataset documents: {r.citingCount}
            {r.citations.length !== r.citingCount &&
              ` (${count(r.citations.length, 'citation record')})`}
          </summary>
          <ol>
            {r.citations.map((c) => (
              <li key={c.claimId} className={marked(c.claimId)}>
                <ClaimLink
                  claimId={c.claimId}
                  onOpen={() => onClaim(c.claimId)}
                  pressed={c.claimId === selectedClaimId}
                >
                  {c.name}
                </ClaimLink>{' '}
                <span className="labs-count">· {c.date ?? 'date unknown'}</span>
              </li>
            ))}
          </ol>
        </details>
      ) : (
        <p className="small-note">No stored citation record names this work.</p>
      )}
    </li>
  );
}
