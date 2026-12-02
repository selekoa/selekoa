/**
 * The edition guide (./framework-changes.ts) without its reader text: what
 * shared code reads. The text loads with the page
 * (src/ui/FrameworkChanges.tsx). Kept equal to the whole guide by
 * ./frames.test.ts; change both together.
 */
import type { FrameworkChangesFrame } from '../domain/framework-changes';

export const frameworkChangesFrame: FrameworkChangesFrame = {
  id: 'frontier-frameworks-by-edition',
  version: 1,
  title: 'Frontier AI safety frameworks, edition by edition, 2023–2026',
  question:
    'What did each edition of each developer’s safety framework state on the comparison’s questions, and where do the recorded cells of consecutive editions differ?',
  editorialStatus: 'machine-proposed',
  notCovered: [
    {
      id: 'practice',
      category: 'scope',
      claimIds: [],
    },
    {
      id: 'other-provisions',
      category: 'scope',
      claimIds: [],
    },
    {
      id: 'openai-frameworks',
      category: 'scope',
      claimIds: ['fgf-applies-preparedness'],
    },
    {
      id: 'assessments',
      category: 'scope',
      claimIds: ['rsp-v2-0-assessed-weakening', 'rsp-v3-0-assessed-weakening'],
    },
    {
      id: 'reasons',
      category: 'scope',
      claimIds: [],
    },
    {
      id: 'meta-v1-1-archive',
      category: 'archive',
      claimIds: ['cmp-meta-faf-v1-1-d3-halt'],
    },
    {
      id: 'xai-2026-archive',
      category: 'archive',
      claimIds: ['cmp-faif-2026-d4-determination'],
    },
    {
      id: 'paraphrases',
      category: 'retrieval',
      claimIds: [],
    },
  ],
};
