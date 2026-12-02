/**
 * The frontier safety frameworks history (./frontier-safety-frameworks.ts)
 * without its reader text: what shared code reads. The text loads with the
 * page (src/ui/DocumentHistory.tsx). Kept equal to the whole collection by
 * ./frames.test.ts; change both together.
 */
import type { DocumentHistoryFrame } from '../domain/document-history';

export const frontierSafetyFrameworksFrame: DocumentHistoryFrame = {
  id: 'frontier-safety-frameworks',
  version: 5,
  title: 'Frontier safety frameworks',
  question:
    'What did each developer’s published safety framework say, when, what replaced it, and what changed between editions?',
  editorialStatus: 'machine-proposed',
  families: [
    'anthropic-rsp',
    'deepmind-fsf',
    'openai-preparedness',
    'openai-frontier-governance',
    'xai-faif',
    'meta-frontier-ai',
    'microsoft-frontier-governance',
  ],
  openQuestions: [
    {
      id: 'pf-v2-replacement',
      family: 'openai-preparedness',
      claimIds: [
        'supersedes-pf-2',
        'assessed-preparedness-v2-high-deployment-mitigation',
      ],
    },
    {
      id: 'meta-v1-1-expressions',
      family: 'meta-frontier-ai',
      claimIds: ['issued-meta-faf-v1-1'],
    },
    {
      id: 'ms-fgf-2026-date',
      family: 'microsoft-frontier-governance',
      claimIds: ['issued-ms-fgf-2026'],
    },
    {
      id: 'rsp-assessed-changes',
      family: 'anthropic-rsp',
      claimIds: ['rsp-v2-0-assessed-weakening', 'rsp-v3-0-assessed-weakening'],
    },
    {
      id: 'xai-faif-succession',
      family: 'xai-faif',
      claimIds: [
        'faif-2026-compliance-sentence',
        'issued-faif-2025',
        'issued-faif-2026',
      ],
    },
    {
      id: 'xai-faif-dates',
      family: 'xai-faif',
      claimIds: ['issued-faif-2025', 'issued-faif-2026'],
    },
    {
      id: 'fgf-preparedness-version',
      family: 'openai-frontier-governance',
      claimIds: ['fgf-applies-preparedness'],
    },
    {
      id: 'rsp-publication-days',
      family: 'anthropic-rsp',
      claimIds: [
        'issued-rsp-2-0',
        'issued-rsp-2-1',
        'issued-rsp-2-2',
        'issued-rsp-3-1',
        'issued-rsp-3-2',
        'issued-rsp-3-3',
        'issued-rsp-3-4',
      ],
    },
  ],
  rowNotes: [
    {
      id: 'rsp-ai-rd-v2',
      family: 'anthropic-rsp',
      key: 'rsp-automated-rd-threshold',
      editionIds: ['rsp-v2-0', 'rsp-v2-1', 'rsp-v2-2'],
      claimIds: [
        'cmp-rsp-v2-0-d1-autonomy',
        'cmp-rsp-v2-1-d1-autonomy',
        'cmp-rsp-v2-2-d1-autonomy',
      ],
    },
  ],
};

export const documentHistoryFrames: DocumentHistoryFrame[] = [
  frontierSafetyFrameworksFrame,
];
