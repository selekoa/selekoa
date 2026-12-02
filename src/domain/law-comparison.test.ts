import { describe, expect, it } from 'vitest';
import { repository } from './repository';
import { datasetSchema, type Dataset } from './schema';
import {
  isLawCell,
  lawFacetById,
  lawFacetKey,
  lawFacets,
} from './law-questions';
import {
  checkLawsCompared,
  lawsComparedView,
  lawCellNote,
} from './law-comparison-view';
import { lawsComparedCsv, lawsComparedCsvRows } from './law-comparison-csv';
import {
  comparisonFacets,
  comparisonKey,
  facetById,
} from './framework-comparison';
import { cardFacetById, cardFacets } from './model-card-facets';
import { cardFacetKey } from './model-cards';
import { lawsCompared } from '../reading/laws-compared';
import { lawsComparedFrame } from '../reading/laws-compared-frame';
import { lawsComparedEarlierTexts } from '../reading/laws-compared-page';
import {
  applicationCollections,
  collectionClaimIds,
} from '../release/collections';
import { wholeCollections } from '../release/whole-collections';
import { frameworksLawView } from './frameworks-law';
import { frontierFrameworksAndLaw as frameworksAndLaw } from '../reading/frameworks-and-law';
import pack from '../../research/laws-compared/pack.json';
import questions from '../../research/laws-compared/questions.json';
import map from '../../review/laws-compared-admission-2-map-2026-11-05.json';
import pack2 from '../../research/laws-compared/round-2/pack.json';
import map3 from '../../review/laws-compared-admission-3-map-2026-11-20.json';

const data = repository.data;
const view = lawsComparedView(data, lawsCompared);
const cells = data.claims.filter(isLawCell);
const clone = () => structuredClone(data) as Dataset;
const issues = (d: Dataset) => {
  const result = datasetSchema.safeParse(d);
  return result.success ? [] : result.error.issues.map((i) => i.message);
};
const rows = map.rows as Record<string, string>;
const rows2 = map3.rows as Record<string, string>;
const cellAt = (d: Dataset, id: string) => d.claims.find((c) => c.id === id)!;

describe('laws compared (schema 2.31)', () => {
  it('has a record, a cited record or a recorded reason for every cell of the pack', () => {
    expect(pack.cells).toHaveLength(150);
    for (const c of pack.cells) {
      const cell = view.cell(rows[c.instrument], 'L.' + c.question);
      // Illinois Q05 was held and decided partly (decision 1a of 2026-11-05).
      // Two cells were corrected after the blind audit of 2026-11-09 (F1, F6;
      // review/audit-corrections-and-model-cards-5-2026-11-10.md).
      const corrected: Record<string, string> = {
        'lc-cell-ny-ch96-q09': 'stated',
        'lc-cell-cn-genai-measures-q03': 'partly',
      };
      expect(cell.status).toBe(
        (cell.claim && corrected[cell.claim.id]) || c.status,
      );
    }
    // The second round (2026-11-20): deep synthesis Q06 was held and
    // decided partly (decision 12).
    expect(pack2.cells).toHaveLength(90);
    for (const c of pack2.cells) {
      const cell = view.cell(rows2[c.instrument], 'L.' + c.question);
      expect(cell.status).toBe(
        (c as { held?: { preparerStatus: string } }).held
          ? map3.decided[c.id as keyof typeof map3.decided].status
          : c.status,
      );
    }
    expect(cells).toHaveLength(150 - 5 - 1 + 90 - 5);
    // The second round's columns show their standing by their own Q10 and
    // Q11 cells, so the standing records overlap the cells.
    expect([...view.claimIds].sort()).toEqual(
      [
        ...new Set([
          ...cells.map((c) => c.id),
          'lc-ny-ch699-effect-computed',
          ...lawsCompared.columns.flatMap((c) => c.standingClaimIds),
        ]),
      ].sort(),
    );
    expect(new Set(view.claimIds).size).toBe(view.claimIds.length);
  });

  it('puts the pack’s questions and criteria verbatim, with labels and non-colliding identifiers', () => {
    for (const q of questions.questions) {
      const f = lawFacetById('L.' + q.id)!;
      expect(f.label).toBe(q.short);
      expect(lawsCompared.questions[f.id]).toEqual({
        question: q.question,
        criterion: q.criterion,
      });
    }
    // Rule 3 was extended to 及时 (maintainer decision 7 of 2026-11-20).
    expect(lawsCompared.partlyRules).toEqual(
      questions.partlyRules.map((r, i) =>
        i === 2
          ? r.replace(
              /\.$/,
              ', and so does the Chinese “及时” (“promptly”) where it qualifies the report itself.',
            )
          : r,
      ),
    );
    for (const f of lawFacets) {
      expect(facetById(f.id)).toBeUndefined();
      expect(cardFacetById(f.id)).toBeUndefined();
      expect(comparisonFacets.map((c) => comparisonKey(c.id))).not.toContain(
        lawFacetKey(f.id),
      );
      expect(cardFacets.map((c) => cardFacetKey(c.id))).not.toContain(
        lawFacetKey(f.id),
      );
    }
  });

  it('orders columns by group, with the revoked and announced texts after the laws in force and Colorado last', () => {
    expect(
      view.groups.flatMap((g) => g.columns.map((c) => c.column.id)),
    ).toEqual(lawsCompared.columns.map((c) => c.id));
    expect(view.groups.at(-2)!.heading).toBe(
      'Revoked, or rescission announced',
    );
    expect(view.groups.at(-2)!.columns.map((c) => c.column.id)).toEqual([
      'us-eo14110',
      'us-bis-ifr',
    ]);
    // Decision 1 of 2026-11-20: Colorado in a group of its own, after the
    // laws on frontier and general-purpose models.
    expect(view.groups.at(-1)!.heading).toBe(
      'Laws on AI in consequential decisions',
    );
    expect(view.groups.at(-1)!.columns.map((c) => c.column.id)).toEqual([
      'co-consequential-decisions',
    ]);
    // The frame shared code reads is the definition's.
    expect(
      lawsCompared.columns.map(({ id, family, texts, standingClaimIds }) => ({
        id,
        family,
        texts,
        standingClaimIds,
      })),
    ).toEqual(lawsComparedFrame.columns);
  });

  it('shows New York as one column, amended by default, with the 2025 text as an earlier version', () => {
    const ny = view.columns.find((c) => c.column.id === 'ny-raise-act')!;
    expect(ny.texts).toEqual([
      'ny-raise-act-chapter-699-2025',
      'new-york-raise-act-chapter-96-2026',
    ]);
    expect(ny.text).toBe('new-york-raise-act-chapter-96-2026');
    const earlier = lawsComparedView(data, lawsCompared, [
      'ny-raise-act-chapter-699-2025',
    ]).columns.find((c) => c.column.id === 'ny-raise-act')!;
    expect(earlier.text).toBe('ny-raise-act-chapter-699-2025');
    expect(earlier.earlier).toBe(true);
    // The address resolver's list of earlier texts is the frame's.
    expect(lawsComparedEarlierTexts).toEqual(
      lawsComparedFrame.columns.flatMap((c) => c.texts.slice(0, -1)),
    );
    // Q11 of the 2025 text cites the effect rule with its computed date.
    const q11 = view.cell('ny-raise-act-chapter-699-2025', 'L.Q11');
    expect(q11.claim!.id).toBe('lc-ny-ch699-effect-computed');
    expect(q11.claim!.attributes!.provision!.computed).toBe(true);
  });

  it('shows Colorado as one column, SB 26-189 by default, with SB 24-205 as amended as the earlier version', () => {
    const co = view.columns.find(
      (c) => c.column.id === 'co-consequential-decisions',
    )!;
    expect(co.texts).toEqual(['colorado-sb-24-205', 'colorado-sb-26-189']);
    expect(co.text).toBe('colorado-sb-26-189');
    const earlier = lawsComparedView(data, lawsCompared, [
      'colorado-sb-24-205',
    ]).columns.find((c) => c.column.id === 'co-consequential-decisions')!;
    expect(earlier.text).toBe('colorado-sb-24-205');
    expect(earlier.earlier).toBe(true);
    // Each new column's standing records are its own Q10 and Q11 cells.
    for (const col of view.columns.filter((c) =>
      c.texts.some((t) => Object.values(rows2).includes(t)),
    ))
      for (const id of col.standing) {
        const c = data.claims.find((x) => x.id === id)!;
        expect(isLawCell(c)).toBe(true);
        expect(['L.Q10', 'L.Q11']).toContain(
          c.attributes!.provision!.facet!.id,
        );
        expect(col.texts).toContain(c.subject);
      }
  });

  it('records every column’s standing from data, never the announcement as a rescission', () => {
    expect(checkLawsCompared(data, lawsCompared)).toEqual([]);
    for (const col of view.columns)
      expect(col.standing.length).toBeGreaterThan(0);
    const bis = view.columns.find((c) => c.column.id === 'us-bis-ifr')!;
    const announced = data.claims.find(
      (c) => bis.standing.includes(c.id) && c.predicate === 'revoked',
    )!;
    expect(announced.attributes?.activityStage).toBe('announced');
  });

  it('marks paraphrased cells and keeps translations beside Chinese quotations', () => {
    const paraphrased = cells
      .filter((c) => c.attributes!.provision!.facet!.paraphrased)
      .map((c) => c.id)
      .sort();
    // Eight cells paraphrased under the quotation limits quote their
    // provision since the reuse basis of 2026-11-26 (schema 2.37).
    expect(paraphrased).toEqual([
      // The record was read only in the cross-family checker's copy.
      'lc-cell-il-aisma-q10',
      // A structured database record, paraphrased (2026-11-20).
      'lc-cell-jp-ai-promotion-act-q11',
    ]);
    // Chinese, Japanese and Korean quotations carry their translation in
    // its own field (the second round: Korean, Japanese, both Chinese rows).
    for (const prefix of [
      'lc-ev-cn-',
      'lc-ev-kr-ai-basic-act-',
      'lc-ev-jp-ai-promotion-act-',
    ]) {
      const quotes = data.evidence.filter(
        (e) => e.id.startsWith(prefix) && e.passageType === 'quote',
      );
      expect(quotes.length, prefix).toBeGreaterThan(0);
      for (const e of quotes) expect(e.translation, e.id).toBeTruthy();
    }
  });

  it('rejects a law cell with another kind, key, label or a second cell, and a stray paraphrase mark', () => {
    const id = 'lc-cell-ca-sb53-q01';
    let d = clone();
    cellAt(d, id).attributes!.provision!.kind = 'threshold';
    expect(issues(d)).toContain(
      'A law cell carries the provision kind of its question',
    );
    d = clone();
    cellAt(d, id).attributes!.provision!.key = 'comparison-law-q02';
    expect(issues(d)).toContain('A law cell carries its question’s key');
    d = clone();
    cellAt(d, id).object = { kind: 'literal', value: 'Covered' };
    expect(issues(d)).toContain('A law cell is named by its question’s label');
    d = clone();
    cellAt(d, 'lc-cell-ca-sb53-q02').attributes!.provision!.facet!.id = 'L.Q01';
    cellAt(d, 'lc-cell-ca-sb53-q02').attributes!.provision!.kind = 'statement';
    cellAt(d, 'lc-cell-ca-sb53-q02').attributes!.provision!.key =
      'comparison-law-q01';
    cellAt(d, 'lc-cell-ca-sb53-q02').object = {
      kind: 'literal',
      value: 'Who is covered',
    };
    expect(issues(d)).toContain(
      'One law cell per text and question: california-sb-53 L.Q01',
    );
    d = clone();
    delete cellAt(d, 'lc-cell-il-aisma-q10').attributes!.provision!.facet!
      .paraphrased;
    expect(issues(d)).toContain(
      'A law cell resting on a paraphrase is marked as paraphrased, and only then',
    );
    d = clone();
    const e = d.evidence.find((x) => x.id === 'lc-ev-ca-sb53-q01-1')!;
    e.translation = 'A translation of an English text';
    expect(issues(d)).toContain(
      'A translation belongs only to a quotation in another language',
    );
  });

  it('keeps law cells out of the frameworks-and-law page and states the shared sentences once', () => {
    const law = frameworksLawView(data, frameworksAndLaw);
    expect(law.claimIds.filter((id) => id.startsWith('lc-cell-'))).toEqual([]);
    for (const c of cells) {
      expect(lawCellNote(c)).not.toMatch(
        /A cell records what the text requires/,
      );
    }
  });

  it('registers the collection and records it whole in releases', () => {
    const registered = applicationCollections.find(
      (c) => c.definition.id === lawsCompared.id,
    )!;
    expect(registered.kind).toBe('compare');
    expect(collectionClaimIds(data, registered)).toEqual(view.claimIds);
    const whole = wholeCollections.find(
      (c) => c.definition.id === lawsCompared.id,
    )!;
    expect(whole.definition).toBe(lawsCompared);
  });

  it('writes one CSV row per text and question', () => {
    const csvRows = lawsComparedCsvRows(data, lawsCompared);
    expect(csvRows).toHaveLength(16 * 15);
    const cn = csvRows.find(
      (r) =>
        r.instrument.startsWith('China, generative') && r.question_id === 'Q01',
    )!;
    expect(cn.translation).not.toBe('');
    const q11 = csvRows.find(
      (r) => r.text.startsWith('S6953-B') && r.question_id === 'Q11',
    )!;
    expect(q11.date_kind).toBe('takes effect (computed)');
    expect(lawsComparedCsv(data, lawsCompared).split('\r\n')[0]).toContain(
      'instrument_standing',
    );
  });
});
