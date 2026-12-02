/**
 * The control-structure collections (./control-structures.ts) without their
 * reader text: what shared code reads (identity, the entities and records
 * each page selects, its open questions' and stopped items' records). The
 * text loads with the page (src/ui/ControlStructure.tsx). Kept equal to the
 * whole collections by ./frames.test.ts; change both together.
 */
import type { ControlStructureFrame } from '../domain/control-structures';

export const openaiControlFrame: ControlStructureFrame = {
  id: 'openai',
  version: 2,
  title: 'OpenAI’s control structure, 2015–2026',
  organisationId: 'openai',
  question:
    'Which entity has controlled OpenAI’s for-profit business, through which instrument and from when, and how did its boards change from November 2023?',
  editorialStatus: 'machine-proposed',
  entityIds: [
    'openai-inc',
    'openai-lp',
    'openai-gp-llc',
    'openai-opco-llc',
    'openai-global-llc',
    'openai-group-pbc',
    'delaware-attorney-general',
    'openai-lp-announcement',
    'openai-structure-evolve-2024',
    'openai-pbc-plan',
    'openai-recapitalization',
    'openai-group-pbc-certificate-2025',
    'delaware-ag-openai-statement-2025',
  ],
  extraClaimIds: ['atlas-altman-departure', 'atlas-altman-return'],
  openQuestions: [
    {
      id: 'openai-general-partner',
      claimIds: [
        'cs-openai-lp-board-control-2019',
        'cs-openai-990-2019-gp-llc-controls-lp',
      ],
    },
    {
      id: 'openai-holding-company',
      claimIds: ['cs-openai-990-2024-gp-llc-controls-global'],
    },
    {
      id: 'openai-microsoft-observer',
      claimIds: [
        'cs-taylor-chair-initial-board-2023',
        'cs-openai-gp-llc-manages-opco',
      ],
    },
    {
      id: 'openai-safety-committee-contract',
      claimIds: ['prov-delaware-ag-ssc-authority'],
    },
  ],
  stops: [
    {
      id: 'openai-ag-representations',
      category: 'legal_effect',
      claimIds: [
        'cs-delaware-ag-openai-statement-2025',
        'prov-delaware-ag-nfp-control',
        'prov-delaware-ag-ssc-authority',
      ],
    },
    {
      id: 'openai-control-in-law',
      category: 'legal_effect',
      claimIds: [
        'cs-openai-foundation-elects-pbc-directors',
        'cs-openai-group-pbc-legal-form-2025',
      ],
    },
    {
      id: 'openai-safety-clause-wording',
      category: 'legal_effect',
      claimIds: [
        'prov-openai-group-pbc-cert-safety-mission',
        'prov-delaware-ag-ssc-authority',
      ],
    },
    {
      id: 'openai-board-separation',
      category: 'legal_effect',
      claimIds: ['cs-christiano-openai-foundation-board-2026'],
    },
    {
      id: 'openai-lp-to-opco',
      category: 'legal_effect',
      claimIds: ['cs-openai-lp-to-opco-2023'],
    },
    {
      id: 'openai-november-2023-reasons',
      category: 'living_person',
      claimIds: [
        'cs-altman-board-departure-2023',
        'cs-brockman-chair-departure-2023',
      ],
    },
  ],
};

export const anthropicControlFrame: ControlStructureFrame = {
  id: 'anthropic',
  version: 1,
  title: 'Anthropic’s control structure, 2021–2026',
  organisationId: 'anthropic',
  question:
    'How do Anthropic’s certificates of incorporation allocate the right to elect directors, which powers does the Long-Term Benefit Trust hold, and how have these changed?',
  editorialStatus: 'machine-proposed',
  entityIds: [
    'anthropic',
    'anthropic-ltbc',
    'anthropic-ltbt',
    'anthropic-coi-2021-01-26',
    'anthropic-coi-2021-05-24',
    'anthropic-coi-2023-03-31',
    'anthropic-coi-2023-09-21',
    'anthropic-coi-2024-01-29',
    'anthropic-coi-2025-07-03',
    'anthropic-ltbt-announcement-2023',
  ],
  extraClaimIds: [],
  openQuestions: [
    {
      id: 'anthropic-board-size',
      claimIds: [
        'cs-narasimhan-anthropic-board-2026',
        'cs-anthropic-ltbt-elects-directors',
      ],
    },
    {
      id: 'anthropic-private-agreements',
      claimIds: [
        'cs-anthropic-ltbt-described-2023',
        'cs-assessed-anthropic-ltbt-independence',
      ],
    },
    {
      id: 'anthropic-committee-to-trust',
      claimIds: [
        'cs-anthropic-ltbc-director-approval-2021',
        'cs-anthropic-ltbt-elects-directors',
      ],
    },
  ],
  stops: [
    {
      id: 'anthropic-stockholder-failsafe',
      category: 'legal_effect',
      claimIds: [
        'cs-anthropic-ltbt-described-2023',
        'cs-anthropic-ltbt-class-t-consent',
      ],
    },
    {
      id: 'anthropic-trust-control',
      category: 'legal_effect',
      claimIds: ['cs-anthropic-ltbt-elects-directors'],
    },
    {
      id: 'anthropic-phase-in-dates',
      category: 'conflicting_dates',
      claimIds: [
        'prov-anthropic-coi-2024-01-29-class-t-phase-in',
        'cs-narasimhan-anthropic-board-2026',
      ],
    },
    {
      id: 'anthropic-investor-approval-clause',
      category: 'legal_effect',
      claimIds: [],
    },
  ],
};

export const controlStructureFrames: ControlStructureFrame[] = [
  openaiControlFrame,
  anthropicControlFrame,
];
