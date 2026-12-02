import { useMemo } from 'react';
import { referencePath } from '../domain/addresses';
import type { Repository } from '../domain/repository';
import { kindsRowKindLabels, kindsTimeText } from '../domain/kinds-of-ai';
import { kindsGuide as guide } from '../reading/kinds-of-ai-guide';
import { kindAnchor, kindsOfAiId } from '../reading/kinds-of-ai-page';
import { keyPapersTitle } from '../reading/key-papers-page';
import { predictionsTitle } from '../reading/predictions-page';
import { propositionFrames } from '../reading/proposition-frames';
import { kindsRows } from '../domain/kinds-of-ai';
import { selected } from '../domain/memo';
import { technicalHistory } from '../reading/technical-history';
import type { KindsGuideNeighbour } from '../reading/kinds-of-ai-guide';
import { ClaimLink, NavLink, SectionLink } from './NavLink';
import { CopyLink } from './ReferenceActions';
import './reading-first.css';
import './people-and-labs.css';
import './kinds-of-ai.css';

type Props = {
  repository: Repository;
  selectedClaimId: string | null;
  onClaim: (id: string) => void;
  /** Opens "Kinds of AI", at a family's or name's section if given. */
  onKinds: (conceptId?: string) => void;
  onPropositions: (id: string) => void;
  onPredictions: () => void;
  /** Opens "Papers the record cites". */
  onPapers: () => void;
  /** Opens a document's or person's page. */
  onRecord: (id: string) => void;
};

const stepAnchor = (id: string) => `step-${id}`;

export function KindsOfAiGuide({
  repository,
  selectedClaimId,
  onClaim,
  onKinds,
  onPropositions,
  onPredictions,
  onPapers,
  onRecord,
}: Props) {
  const rows = useMemo(
    () =>
      new Map(
        kindsRows(repository.data, technicalHistory).map((r) => [r.claimId, r]),
      ),
    [repository],
  );
  // The records named beside a link to another page bring their endpoints
  // into the page's slice, as that page needs them when it is opened with
  // this page's records already held (src/domain/memo.ts).
  useMemo(
    () =>
      selected(
        'entities',
        guide.steps
          .flatMap((s) => s.neighbours)
          .flatMap((n) => {
            const c = repository.claims.get(n.via);
            return c
              ? [c.subject, c.object.kind === 'entity' ? c.object.entityId : '']
              : [];
          })
          .map((id) => repository.entities.get(id))
          .filter((e) => e !== undefined),
      ),
    [repository],
  );
  const kindsHref = referencePath({ kind: 'kinds', id: kindsOfAiId });

  const neighbour = (n: KindsGuideNeighbour) => {
    const t = n.target;
    const title =
      t.kind === 'propositions'
        ? (propositionFrames.find((p) => p.id === t.id)?.title ?? t.id)
        : t.kind === 'predictions'
          ? predictionsTitle
          : t.kind === 'papers'
            ? keyPapersTitle
            : (repository.entities.get(t.id)?.name ?? t.id);
    const open =
      t.kind === 'propositions'
        ? () => onPropositions(t.id)
        : t.kind === 'predictions'
          ? () => onPredictions()
          : t.kind === 'papers'
            ? () => onPapers()
            : () => onRecord(t.id);
    const via = repository.claims.get(n.via);
    return (
      <li key={n.via}>
        <NavLink
          className="text-button kinds-wrap"
          href={referencePath(t)}
          onOpen={open}
        >
          {t.kind === 'document' ? `The page of ${title}` : title} →
        </NavLink>
        {via && (
          <>
            {' '}
            holds a record about the same text:{' '}
            <ClaimLink claimId={n.via} onOpen={() => onClaim(n.via)} secondary>
              {via.statement}
            </ClaimLink>
          </>
        )}
      </li>
    );
  };

  return (
    <article className="doc-history labs kinds-guide" aria-label={guide.title}>
      <header className="doc-lede">
        <span className="eyebrow">
          Guided reading · {guide.steps.length} steps
        </span>
        <h1>{guide.title}</h1>
        <p className="landing-deck">{guide.question}</p>
        <p className="doc-intro">{guide.introduction}</p>
        <div className="labs-actions">
          <CopyLink
            target={{ kind: 'guide', id: guide.id }}
            label="Copy link to this page"
          />
          <NavLink
            className="text-button kinds-wrap"
            href={kindsHref}
            onOpen={() => onKinds()}
          >
            {technicalHistory.title}: every record →
          </NavLink>
        </div>
      </header>
      <nav className="commit-toc" aria-label="Steps">
        <ol>
          {guide.steps.map((s) => (
            <li key={s.id}>
              <SectionLink
                className="text-button kinds-wrap"
                id={stepAnchor(s.id)}
              >
                {s.title}
              </SectionLink>
            </li>
          ))}
        </ol>
      </nav>
      {guide.steps.map((step, i) => (
        <section
          key={step.id}
          className="kinds-guide-step"
          aria-labelledby={stepAnchor(step.id)}
        >
          <h2 id={stepAnchor(step.id)} tabIndex={-1}>
            {i + 1}. {step.title}
          </h2>
          <div className="kinds-guide-text">
            <span className="kinds-guide-label">
              Guide text · a reading aid, not a record
            </span>
            <p>{step.text}</p>
          </div>
          {step.conceptIds.length > 0 && (
            <p className="small-note">
              On {technicalHistory.title}:{' '}
              {step.conceptIds.map((id, j) => (
                <span key={id}>
                  {j > 0 && ' · '}
                  <NavLink
                    className="text-button kinds-wrap"
                    href={`${kindsHref}#${kindAnchor(id)}`}
                    onOpen={() => onKinds(id)}
                  >
                    {repository.entities.get(id)?.name ?? id}
                  </NavLink>
                </span>
              ))}
            </p>
          )}
          {step.claimIds.length > 0 && (
            <>
              <h3>Records</h3>
              <ol className="labs-rows">
                {step.claimIds.map((id) => {
                  const claim = repository.claims.get(id);
                  if (!claim) return null;
                  const r = rows.get(id);
                  const selected = id === selectedClaimId;
                  return (
                    <li
                      key={id}
                      className={selected ? 'labs-row is-selected' : 'labs-row'}
                    >
                      <p className="labs-meta">
                        {kindsTimeText(claim, technicalHistory)}
                        {r && <> · {kindsRowKindLabels[r.kind]}</>}
                      </p>
                      {r?.documentId && (
                        <p className="labs-line">
                          <NavLink
                            className="labs-person"
                            href={referencePath({
                              kind: 'document',
                              id: r.documentId,
                            })}
                            onOpen={() => onRecord(r.documentId!)}
                          >
                            {r.documentName}
                          </NavLink>
                        </p>
                      )}
                      <ClaimLink
                        claimId={id}
                        onOpen={() => onClaim(id)}
                        pressed={selected}
                        className="labs-statement"
                      >
                        {claim.statement}
                      </ClaimLink>
                    </li>
                  );
                })}
              </ol>
            </>
          )}
          {step.neighbours.length > 0 && (
            <>
              <h3>On other pages</h3>
              <ul className="kinds-guide-links">
                {step.neighbours.map(neighbour)}
              </ul>
            </>
          )}
        </section>
      ))}
      <section className="labs-notes" aria-labelledby="kinds-guide-limits">
        <h2 id="kinds-guide-limits">Limits of this guide</h2>
        <ul>
          {guide.limits.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>
    </article>
  );
}
