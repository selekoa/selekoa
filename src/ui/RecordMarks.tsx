import type { Claim } from '../domain/schema';
import type { Repository } from '../domain/repository';
import { recordMarks, statedReason } from '../domain/genealogy';

export function RecordMarks({
  claim,
  repository,
}: {
  claim: Claim;
  repository: Repository;
}) {
  const marks = recordMarks(claim, repository);
  if (!marks.length) return null;
  return (
    <span className="review-markers record-marks">
      {marks.map((mark) => (
        <span className="record-mark" key={mark.label} title={mark.title}>
          {mark.label}
        </span>
      ))}
    </span>
  );
}

/** A reason stated by the person or organisation, collapsed and attributed. */
export function StatedReason({
  claim,
  repository,
}: {
  claim: Claim;
  repository: Repository;
}) {
  const reason = statedReason(claim, repository);
  if (!reason) return null;
  return (
    <details className="stated-reason">
      <summary>
        Stated reason, as given by {reason.by}
        {reason.date ? ` (${reason.date})` : ''}
      </summary>
      <p>
        {reason.text}{' '}
        <span className="small-note">
          Attributed to {reason.by}
          {reason.source ? `, in “${reason.source}”` : ''}; not a finding about
          why it happened.
        </span>
      </p>
    </details>
  );
}
