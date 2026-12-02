import { describe, expect, it } from 'vitest';
import { repository } from './repository';
import { datasetSchema, type Dataset } from './schema';
import {
  isReleaseTermsCell,
  releaseTermsFacetById,
  releaseTermsFacetKey,
  releaseTermsFacets,
} from './release-terms-questions';
import { releaseTermsView, releaseTermsCellNote } from './release-terms-view';
import {
  releaseTermsFacetsFor,
  releaseTermsKindsCompared,
  releaseTermsTextKind,
} from './release-terms-questions';
import { releaseTermsCsv, releaseTermsCsvRows } from './release-terms-csv';
import { resolveReference } from './deep-links';
import { pagePaths, pageMeta } from '../prerender/pages';
import { referencePath } from './addresses';
import { isLawCell, lawFacetKey, lawFacets } from './law-questions';
import {
  comparisonFacets,
  comparisonKey,
  facetById,
} from './framework-comparison';
import { cardFacetById, cardFacets } from './model-card-facets';
import { cardFacetKey } from './model-cards';
import { familyHistory } from './document-history';
import { documentRecord } from './document-record';
import { releaseTerms } from '../reading/release-terms';
import { releaseTermsFrame } from '../reading/release-terms-frame';
import {
  applicationCollections,
  collectionClaimIds,
} from '../release/collections';
import { wholeCollections } from '../release/whole-collections';
import pack1 from '../../research/model-release-terms/pack-1/pack.json';
import supplement from '../../research/model-release-terms/pack-1-supplement/pack.json';
import pack2 from '../../research/model-release-terms/pack-2/pack.json';
import questions from '../../research/model-release-terms/questions.json';

const data = repository.data;
// The table's view (each family's latest text) and a question page's (every text).
const view = releaseTermsView(data, releaseTerms);
const everyText = releaseTermsView(data, releaseTerms, { every: true });
const cells = data.claims.filter(isReleaseTermsCell);
const clone = () => structuredClone(data) as Dataset;
const issues = (d: Dataset) => {
  const result = datasetSchema.safeParse(d);
  return result.success ? [] : result.error.issues.map((i) => i.message);
};
const cellAt = (d: Dataset, id: string) => d.claims.find((c) => c.id === id)!;

describe('model release terms compared (schema 2.36)', () => {
  it('has one record per text and applicable question of Packs 1 and 2 and the supplement, with the adjudicated status', () => {
    const packCells = [...pack1.cells, ...supplement.cells, ...pack2.cells];
    expect(packCells).toHaveLength(476 + 51 + 836);
    // Pack 2 cites 27 claims the dataset held before (R17c).
    expect(cells).toHaveLength(476 + 51 + 836 - 27);
    expect(releaseTerms.cited).toHaveLength(27);
    expect(everyText.texts()).toHaveLength(42 + 5 + 44);
    expect(view.columns).toHaveLength(17 + 26);
    for (const c of packCells)
      expect(everyText.cell(c.text, 'RT.' + c.question).status).toBe(c.status);
    // Every question, shown or not, against every text.
    const all = everyText
      .texts()
      .flatMap((col) =>
        releaseTermsFacets.map((f) => everyText.cell(col.text, f.id)),
      );
    const counts = (s: string) => all.filter((c) => c.status === s).length;
    expect([counts('stated'), counts('partly'), counts('not-found')]).toEqual([
      185 + 8 + 427,
      12 + 2 + 7,
      279 + 41 + 402,
    ]);
    // Licences are put all 19 questions, policies 13 and statements 6.
    expect(counts('not-applicable')).toBe((32 + 3) * 6 + (10 + 2) * 13);
    expect(all.every((c) => (c.claim === null) === !!c.reason)).toBe(true);
    // A cited cell opens the claim it cites, on the same text.
    for (const c of releaseTerms.cited) {
      const cell = everyText.cell(c.textId, c.facetId);
      expect(cell.claim?.id).toBe(c.claimId);
      expect(cell.claim?.subject).toBe(c.textId);
    }
    expect([...view.claimIds].sort()).toEqual(
      [
        ...new Set([
          ...cells.map((c) => c.id),
          ...releaseTerms.cited.map((c) => c.claimId),
        ]),
      ].sort(),
    );
  });

  it('puts the pack’s questions and criteria verbatim, with labels and non-colliding identifiers', () => {
    for (const q of questions.questions) {
      const f = releaseTermsFacetById('RT.' + q.id)!;
      expect(f.label).toBe(q.short);
      expect(f.kind).toBe(q.kind);
      expect([...f.appliesTo]).toEqual(q.appliesTo);
      expect(releaseTerms.questions[f.id]).toEqual({
        question: q.question,
        criterion: q.criterion,
        notApplicable: q.notApplicable,
      });
    }
    expect(releaseTerms.legend).toEqual({
      stated: questions.legend.stated,
      partly: questions.legend.partly,
      'not-found': questions.legend['not-found'],
      'not-applicable': questions.legend['not-applicable'],
    });
    const others = [
      ...comparisonFacets.map((c) => comparisonKey(c.id)),
      ...cardFacets.map((c) => cardFacetKey(c.id)),
      ...lawFacets.map((c) => lawFacetKey(c.id)),
    ];
    for (const f of releaseTermsFacets) {
      expect(facetById(f.id)).toBeUndefined();
      expect(cardFacetById(f.id)).toBeUndefined();
      expect(others).not.toContain(releaseTermsFacetKey(f.id));
    }
    expect(cells.some(isLawCell)).toBe(false);
  });

  it('is a release collection whose frame matches its reader text', () => {
    const app = applicationCollections.find(
      (c) => c.definition.id === releaseTermsFrame.id,
    )!;
    expect(app.kind).toBe('compare');
    expect(collectionClaimIds(data, app)).toEqual(view.claimIds);
    const whole = wholeCollections.find(
      (c) => c.definition.id === releaseTermsFrame.id,
    )!;
    expect(whole.definition).toBe(releaseTerms);
    expect(releaseTerms.groups.flatMap((g) => g.columns).sort()).toEqual(
      releaseTerms.columns.map((c) => c.id).sort(),
    );
    for (const col of releaseTerms.columns) {
      expect(releaseTerms.labels[col.id]).toBeTruthy();
      for (const t of col.texts) {
        const e = data.entities.find((x) => x.id === t)!;
        expect(e.documentVersion?.family).toBe(col.family);
        expect(e.documentVersion?.publisherId).toBe(col.developer);
      }
    }
  });

  it('keeps cells out of document histories and lists them on the text’s page', () => {
    const history = familyHistory(data, 'openai-usage-policies');
    expect(
      history.editions.flatMap((e) => [...e.provisions, ...e.absences]),
    ).toEqual([]);
    const record = documentRecord(data, 'openai-usage-policies-2024-01')!;
    expect(record.other.filter(isReleaseTermsCell)).toHaveLength(13);
    expect(record.edition?.changes.length).toBeGreaterThan(0);
  });

  it('strips the shared sentences from a cell’s note', () => {
    const c = cellAt(data, 'rt-cell-meta-llama-aup-2023-07-q12');
    expect(releaseTermsCellNote(c)).toMatch(/^Forbids: the items are listed/);
    expect(releaseTermsCellNote(c)).not.toMatch(/What the text states/);
  });

  it('rejects a cell that breaks the release-terms rules', () => {
    expect(issues(data)).toEqual([]);
    const expectIssue = (edit: (d: Dataset) => void, message: string) => {
      const d = clone();
      edit(d);
      expect(issues(d)).toContain(message);
    };
    const id = 'rt-cell-meta-llama-aup-2023-07-q12';
    expectIssue((d) => {
      cellAt(d, id).attributes!.provision!.key = 'comparison-terms-q11';
    }, 'A release-terms cell carries its question’s key');
    expectIssue((d) => {
      cellAt(d, id).attributes!.provision!.kind = 'exception';
    }, 'A release-terms cell carries the provision kind of its question');
    expectIssue((d) => {
      cellAt(d, id).object = { kind: 'literal', value: 'Weapons' };
    }, 'A release-terms cell is named by its question’s label');
    expectIssue((d) => {
      const c = cellAt(d, id);
      c.attributes!.provision!.facet!.id = 'RT.Q02';
      c.attributes!.provision!.key = releaseTermsFacetKey('RT.Q02');
      c.object = { kind: 'literal', value: 'Rights granted' };
    }, 'A release-terms question is put only to the kinds of text it applies to');
    expectIssue((d) => {
      d.claims.push({
        ...structuredClone(cellAt(d, id)),
        id: id + '-copy',
      });
    }, 'One release-terms cell per text and question: meta-llama-aup-2023-07 RT.Q12');
    expectIssue((d) => {
      cellAt(d, id).attributes!.provision!.readWith = 'meta-llama-aup-2024-09';
    }, 'A licence cell is read with a versioned usage policy that has an exact expression');
    expectIssue((d) => {
      const c = cellAt(d, 'rt-cell-meta-llama-aup-2023-07-q09');
      c.derivation = 'explicit';
    }, 'A recorded absence is a negative proposition and must be inferred');
    expectIssue((d) => {
      const c = d.claims.find(
        (x) =>
          x.predicate === 'states_provision' &&
          !isReleaseTermsCell(x) &&
          x.attributes?.provision,
      )!;
      c.attributes!.provision!.key = 'comparison-terms-q01';
    }, 'A release-terms key belongs only to release-terms cells');
  });

  it('reads as one table: a column per family, by developer, licences before policies before statements, each showing its latest text', () => {
    // Each developer's columns are its families in the frame's order, each
    // showing its latest text.
    for (const g of view.groups) {
      expect(g.columns.map((c) => c.id)).toEqual(
        g.families.map((f) => f.family.id),
      );
      expect(g.columns.map((c) => c.text)).toEqual(
        g.families.map((f) => f.family.texts.at(-1)),
      );
      const kinds = g.families.map((f) => f.family.kind);
      const rank = (k: string) =>
        ['licence', 'policy', 'qualifying statement'].indexOf(k);
      expect(kinds).toEqual([...kinds].sort((a, b) => rank(a) - rank(b)));
      for (const f of g.families) {
        const dates = f.family.texts.map((t) => {
          const v = data.entities.find((e) => e.id === t)!.documentVersion!;
          return v.effectiveAt ?? v.publishedAt ?? '';
        });
        expect(dates).toEqual([...dates].sort());
      }
    }
    expect(view.columns.map((c) => c.id)).toEqual(
      view.groups.flatMap((g) => g.columns.map((c) => c.id)),
    );
    // A text's kind is its frame column's, and agrees with its subtype.
    for (const t of view.texts())
      expect(releaseTermsTextKind(t.entity.subtype)).toBe(t.kind);
    expect(view.texts()).toHaveLength(91);
    // The rows are the questions put to the kinds compared: all 19 once
    // licences are compared (Pack 2).
    expect(view.kinds.sort()).toEqual([...releaseTermsKindsCompared].sort());
    expect(view.facets.map((f) => f.id)).toEqual(
      releaseTermsFacetsFor(releaseTermsKindsCompared).map((f) => f.id),
    );
    expect(view.facets).toHaveLength(19);
  });

  it('shows a chosen earlier text in its family’s column, and reads the cells of the texts shown', () => {
    const chosen = releaseTermsView(data, releaseTerms, {
      editions: ['openai-usage-policies-2024-01'],
    });
    const openai = chosen.columns.find(
      (c) => c.id === 'openai-usage-policies',
    )!;
    expect(openai).toMatchObject({
      text: 'openai-usage-policies-2024-01',
      earlier: true,
    });
    expect(chosen.columns.filter((c) => c.earlier)).toEqual([openai]);
    expect(chosen.cell(openai.text, 'RT.Q12').status).toBe('not-found');
    // The table's view holds the shown texts' cells only; a question's page
    // reads every text.
    expect(() =>
      view.cell('openai-usage-policies-2024-01', 'RT.Q12'),
    ).toThrow();
    for (const t of everyText.texts())
      for (const f of everyText.facets)
        expect(() => everyText.cell(t.text, f.id)).not.toThrow();
  });

  it('gives a reason in every cell whose question does not arise for its text', () => {
    const statement = view.columns.find(
      (c) => c.kind === 'qualifying statement',
    )!;
    const policy = view.columns.find((c) => c.kind === 'policy')!;
    expect(view.cell(statement.text, 'RT.Q03')).toEqual({
      status: 'not-applicable',
      claim: null,
      reason:
        'The question is put to licences and usage policies, not to statements on government and defence users.',
    });
    expect(view.cell(policy.text, 'RT.Q02').reason).toBe(
      releaseTerms.questions['RT.Q02'].notApplicable,
    );
    expect(() => view.cell(policy.text, 'RT.Q99')).toThrow();
  });

  it('builds a page per question shown, licence questions included', () => {
    const paths = pagePaths(data).filter((p) =>
      p.startsWith('/compare/model-release-terms'),
    );
    expect(paths).toEqual([
      '/compare/model-release-terms',
      ...view.facets.map((f) =>
        referencePath({ kind: 'compare', id: releaseTerms.id, facet: f.id }),
      ),
    ]);
    expect(paths[1]).toBe('/compare/model-release-terms/rt-q01');
    expect(
      resolveReference('/compare/model-release-terms/rt-q12', data).target,
    ).toMatchObject({ kind: 'compare', id: releaseTerms.id, facet: 'RT.Q12' });
    for (const bad of [
      '/compare/model-release-terms/rt-q20',
      '/compare/model-release-terms/l-q01',
      '/compare/model-release-terms?facet=RT.Q01',
      // A family's latest text is shown without being chosen.
      '/compare/model-release-terms?edition=xai-aup-2026-08',
      // At most one text per family, in the table's order.
      '/compare/model-release-terms?edition=xai-aup-2024-09,xai-aup-2025-01',
      '/compare/model-release-terms?edition=xai-aup-2024-09,meta-llama-aup-2023-07',
      '/compare/model-release-terms?edition=nyc-local-law-144',
    ])
      expect(resolveReference(bad, data).target).toBeNull();
    expect(
      resolveReference(
        '/compare/model-release-terms?edition=meta-llama-aup-2023-07,xai-aup-2024-09',
        data,
      ).target,
    ).toMatchObject({
      kind: 'compare',
      id: releaseTerms.id,
      editions: ['meta-llama-aup-2023-07', 'xai-aup-2024-09'],
    });
    expect(
      pageMeta(data, '/compare/model-release-terms/rt-q12')!.title,
    ).toMatch(/^Model release terms compared: Q12 military and warfare/);
  });

  it('writes one CSV row per text and question shown, as the table has them', () => {
    const csvRows = releaseTermsCsvRows(data, releaseTerms);
    // 91 texts by 19 questions; a statement is not put 13 of them and a
    // policy 6.
    expect(csvRows).toHaveLength(91 * 19);
    expect(csvRows.filter((r) => r.record !== '')).toHaveLength(
      91 * 19 - 12 * 13 - 35 * 6,
    );
    const q12 = csvRows.find(
      (r) =>
        r.text.startsWith('Updated 10 January 2024') && r.question_id === 'Q12',
    )!;
    expect(q12).toMatchObject({
      developer: 'OpenAI',
      terms: 'OpenAI Usage Policies',
      text_kind: 'policy',
      text_date: '2024-01-10',
      status: 'Not found in the recorded search',
      record: '/claim/rt-cell-openai-usage-policies-2024-01-q12',
    });
    expect(q12.search_notes).toMatch(/^Read: /);
    const header = releaseTermsCsv(data, releaseTerms).split('\r\n')[0];
    expect(header.split(',').slice(0, 7)).toEqual([
      'developer',
      'terms',
      'text_kind',
      'text',
      'text_date',
      'text_effective',
      'question_id',
    ]);
  });
});
