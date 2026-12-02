/**
 * The frame of "Kinds of AI" and the claims it resolves to, apart from the
 * page's rows (./kinds-of-ai.ts), so that shared code (the release
 * collections, "Appears in") loads only this.
 */
import type { Dataset } from './schema';

export type KindsFrame = {
  id: string;
  version: number;
  title: string;
  question: string;
  editorialStatus: 'machine-proposed';
  /** The record IDs of the collection begin with one of these. */
  claimIdPrefixes: string[];
};

/** The collection's records: those with one of its ID prefixes, in stored order. */
export function kindsClaimIds(
  data: Pick<Dataset, 'claims'>,
  frame: Pick<KindsFrame, 'claimIdPrefixes'>,
): string[] {
  return data.claims
    .filter((c) => frame.claimIdPrefixes.some((p) => c.id.startsWith(p)))
    .map((c) => c.id);
}
