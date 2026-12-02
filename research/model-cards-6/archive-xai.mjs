import path from 'node:path';
import { dir, root, read, save, source } from './tools.mjs';
const draft = (file) => path.join(dir, 'drafts', file + '.json');
const pop = read(path.join(dir, 'population-update.json'));
const g = 'xai';
const original = read(
  path.join(root, 'research/model-cards-3/drafts/xai.json'),
);
const id = 'xai-grok-1';
const row = pop.rows.find((r) => r.id === id);
const s = source(id, 'Grok-1 model card', 'xAI', 'model card', []);
const card = {
  id,
  developer: 'xAI',
  model: 'Grok-1',
  year: 2023,
  source: id,
  earliestLocated: row.earliestLocated,
  dateKind: row.dateKind,
  frameworkEditions: [],
  frameworkEditionNote:
    'Historical card available by the 2023-11-05 capture, before the 2025 framework editions.',
};
const cells = original.cells
  .filter((x) => x.card === id)
  .map((c) =>
    c.status !== 'not-applicable'
      ? c
      : {
          ...c,
          status: 'not-found',
          search: {
            read: 'Full archived page: Model details, Intended uses, Limitations, Training data and Evaluation',
            terms: [
              'framework',
              'Risk Management Framework',
              'Frontier Artificial Intelligence Framework',
              'RMF',
              'threshold',
              'classification',
            ],
            setAside: [],
          },
        },
  );
save(draft(g), {
  group: g,
  drafter:
    'Codex (GPT family), 2026-11-16; prior pack 3 draft re-read against the saved replay.',
  cards: [card],
  cells,
  retrievalFailures: [
    'Direct raw Wayback replay returned HTTP 429 in the same-day retrieval work; the normal archived replay returned HTTP 200.',
  ],
  openQuestions: [
    'Cross-family check: use this exact historical Grok-1 copy rather than the live wording for Q02.',
  ],
});
save(draft('sources-' + g), [s]);
save(draft('inventory-' + g), {
  group: g,
  searched:
    'Full saved 2023-11-05 replay; current xAI safety and developer release indexes for November additions.',
  cards: [
    {
      ...row,
      url: s.url,
      kind: s.kind,
      retrieved: 'yes (archive)',
      compared: true,
    },
  ],
  noCardLocated: [],
});
