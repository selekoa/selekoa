/**
 * The commitments collection (./commitments.ts) without its reader text:
 * what shared code reads. The text loads with the page
 * (src/ui/Commitments.tsx). Kept equal to the whole collection by
 * ./frames.test.ts; change both together.
 */
import type { CommitmentsFrame } from '../domain/commitments';

export const externalCommitmentsFrame: CommitmentsFrame = {
  id: 'external-commitments',
  version: 3,
  title: 'External commitments and obligations',
  question:
    'What do external safety commitments and laws on frontier AI require, who signed them, when and in what scope, and which published frameworks link themselves to them in their own words?',
  editorialStatus: 'machine-proposed',
  documentIds: [
    'wh-voluntary-ai-commitments-2023-07',
    'wh-voluntary-ai-commitments-2023-09',
    'frontier-ai-safety-commitments-2024',
    'gpai-code-of-practice-2025',
    'california-sb-53',
  ],
  openQuestions: [
    {
      id: 'wh-apple-2024',
      documentId: 'wh-voluntary-ai-commitments-2023-07',
      claimIds: ['cm-wh-2023-07-published', 'cm-wh-2023-09-published'],
    },
    {
      id: 'wh-scope-change',
      documentId: 'wh-voluntary-ai-commitments-2023-09',
      claimIds: ['provchange-wh-2023-09-scope'],
    },
    {
      id: 'seoul-google-identity',
      documentId: 'frontier-ai-safety-commitments-2024',
      claimIds: ['cm-seoul-google'],
    },
    {
      id: 'seoul-framework-deadline',
      documentId: 'frontier-ai-safety-commitments-2024',
      claimIds: ['prov-fasc-2024-publish-framework'],
    },
    {
      id: 'eu-chapters',
      documentId: 'gpai-code-of-practice-2025',
      claimIds: ['cm-eu-code-xai', 'cm-eu-code-intent-xai'],
    },
    {
      id: 'eu-list-changes',
      documentId: 'gpai-code-of-practice-2025',
      claimIds: ['cm-eu-code-published'],
    },
    {
      id: 'anthropic-fcf-text',
      documentId: 'california-sb-53',
      claimIds: ['sb-anthropic-fcf-published'],
    },
    {
      id: 'sb53-rsp-separate-documentation',
      documentId: 'california-sb-53',
      claimIds: ['sb-link-rsp-v3-0', 'sb-anthropic-fcf-published'],
    },
    {
      id: 'sb53-faif-compliance-sentence',
      documentId: 'california-sb-53',
      claimIds: ['sb-link-faif-2025', 'faif-2026-compliance-sentence'],
    },
  ],
  stops: [
    {
      id: 'wh-status-and-effect',
      category: 'legal_effect',
      claimIds: ['prov-wh-2023-07-duration'],
    },
    {
      id: 'seoul-effect',
      category: 'legal_effect',
      claimIds: ['cm-seoul-published'],
    },
    {
      id: 'eu-signing-effect',
      category: 'legal_effect',
      claimIds: [
        'cm-eu-code-published',
        'cm-eu-code-xai',
        'cm-eu-code-declined-meta',
      ],
    },
    {
      id: 'eu-provider-status',
      category: 'legal_effect',
      claimIds: ['prov-eu-code-ss-scope'],
    },
    {
      id: 'sb53-applicability',
      category: 'legal_effect',
      claimIds: [
        'sb-frontier-developer-definition',
        'sb-large-frontier-developer-threshold',
      ],
    },
    {
      id: 'sb53-alleged-violations',
      category: 'legal_effect',
      claimIds: ['sb-link-openai-fgf', 'sb-framework-duty'],
    },
    {
      id: 'sb53-company-designations',
      category: 'legal_effect',
      claimIds: [
        'sb-link-openai-fgf',
        'sb-link-faif-2025',
        'sb-anthropic-fcf-published',
      ],
    },
    {
      id: 'sb53-preemption-carve-outs',
      category: 'legal_effect',
      claimIds: ['sb-federal-equivalence-pathway'],
    },
    {
      id: 'sb53-own-framework-compliance',
      category: 'legal_effect',
      claimIds: [
        'sb-framework-duty',
        'sb-framework-modification-30-days',
        'sb-civil-penalty-cap',
      ],
    },
  ],
};

export const commitmentFrames: CommitmentsFrame[] = [externalCommitmentsFrame];
