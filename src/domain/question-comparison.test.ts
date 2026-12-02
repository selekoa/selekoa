import { describe, expect, it } from 'vitest';
import { repository } from './repository';
import type { Claim } from './schema';
import {
  cellResolver,
  comparisonCellNote,
  comparisonCells,
  comparisonSearchRecord,
  comparisonStatusLabels,
} from './question-comparison';
import { isLawCell } from './law-questions';
import { isReleaseTermsCell } from './release-terms-questions';
import { lawStatusLabels } from './law-comparison-view';
import {
  releaseTermsStandingText,
  releaseTermsStatusLabels,
} from './release-terms-view';

const data = repository.data;
const claim = (id: string) => data.claims.find((c) => c.id === id)!;

describe('question-set comparison code', () => {
  it('reads each set’s cells by text and question, and no other set’s', () => {
    const texts = new Set(['openai-usage-policies-2024-01']);
    const terms = comparisonCells(data, texts, isReleaseTermsCell);
    expect(terms.size).toBe(13);
    expect(terms.get('openai-usage-policies-2024-01 RT.Q12')!.id).toBe(
      'rt-cell-openai-usage-policies-2024-01-q12',
    );
    expect(comparisonCells(data, texts, isLawCell).size).toBe(0);
  });

  it('resolves a cell from its record, then a cited record, then a reason, and fails without one', () => {
    const stated = claim('rt-cell-meta-llama-aup-2023-07-q12');
    const cited = claim('rt-cell-meta-llama-aup-2023-07-q11');
    const cells = new Map<string, Claim>([['a Q1', stated]]);
    const cell = cellResolver({
      cells,
      cited: (text, q) =>
        text === 'a' && q === 'Q2'
          ? { claim: cited, status: 'partly' }
          : undefined,
      notApplicable: (_text, q) =>
        q === 'Q3' ? 'Does not arise for this text.' : undefined,
      missing: 'No test record for',
    });
    expect(cell('a', 'Q1')).toEqual({
      status: 'stated',
      claim: stated,
      reason: null,
    });
    expect(cell('a', 'Q2')).toEqual({
      status: 'partly',
      claim: cited,
      reason: null,
    });
    expect(cell('a', 'Q3')).toEqual({
      status: 'not-applicable',
      claim: null,
      reason: 'Does not arise for this text.',
    });
    expect(() => cell('a', 'Q4')).toThrow('No test record for a Q4');
  });

  it('reads a recorded absence’s search and strips the sentences a page states once', () => {
    const absent = claim('rt-cell-openai-usage-policies-2024-01-q12');
    const search = comparisonSearchRecord(absent)!;
    expect(search.scope).not.toBe('');
    expect(search.terms).not.toBe('');
    expect(
      comparisonSearchRecord(claim('rt-cell-meta-llama-aup-2023-07-q12')),
    ).toBeNull();
    const note = comparisonCellNote(absent, releaseTermsStandingText);
    for (const sentence of Object.values(releaseTermsStandingText))
      expect(note).not.toContain(sentence);
  });

  it('names the statuses once for every set', () => {
    expect(lawStatusLabels).toBe(comparisonStatusLabels);
    expect(releaseTermsStatusLabels).toBe(comparisonStatusLabels);
  });
});
