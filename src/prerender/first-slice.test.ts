import { describe, expect, it } from 'vitest';
import { renderSlice } from './render';

/**
 * The first page a build worker traces is drawn while the renderer computes
 * the whole collection index, once per worker. Its own file, so that nothing
 * has computed the index or the values it reads before this page is traced,
 * as in a fresh worker (review/interface-stances-slice-2026-11-18.md).
 */
describe('the first page a build worker traces', () => {
  it('carries no record of the whole collection index in its slice', async () => {
    // The index of propositions by author lists the collections from the
    // start page's summary and reads no record.
    const { slice } = (await renderSlice('/stances'))!;
    for (const kind of ['entities', 'claims', 'sources', 'evidence'] as const)
      expect(slice[kind], kind).toEqual([]);
  });
});
