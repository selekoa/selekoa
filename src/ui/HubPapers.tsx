import type { LandingSummary } from '../domain/landing';
import { keyPapersId, keyPapersTitle } from '../reading/key-papers-page';
import { startHref, type StartAction } from './SiteChrome';
import { NavLink } from './NavLink';

/**
 * The Institutions & people hub's entry for "Papers the record cites". It
 * loads with the workspace, not with the start page, whose download is at
 * its limit (review/key-papers-page-2026-11-16.md); the hub places it after
 * Kinds of AI (src/ui/Hub.tsx).
 */
export function KeyPapersHubEntry({
  summary,
  onAction,
}: {
  summary: LandingSummary;
  onAction: (action: StartAction) => void;
}) {
  const action = { kind: 'papers', id: keyPapersId } as const;
  return (
    <li className="landing-entry" id="papers-the-record-cites">
      <span className="eyebrow">Papers</span>
      <h3>{keyPapersTitle}</h3>
      <p>
        Papers and other publications on machine intelligence that at least five
        documents in the record cite, and machine-learning papers that a
        citation index counts among its most cited. Each is listed by date with
        its versions, its authors as printed and what it says it contributes.
        Both bases are stated on the page; neither is a judgement of importance.
        A CSV and a research starter are on the page.
      </p>
      <NavLink
        className="landing-action"
        href={startHref(action, summary)}
        onOpen={() => onAction(action)}
      >
        Read {keyPapersTitle} →
      </NavLink>
    </li>
  );
}
