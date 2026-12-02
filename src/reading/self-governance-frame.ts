/**
 * The question starter (./self-governance.ts) without its reader text: what
 * shared code reads (identity and the records each group selects). The text
 * loads with the page (src/ui/QuestionStarter.tsx). Kept equal to the whole
 * definition by ./frames.test.ts; change both together.
 */
import type { QuestionStarterFrame } from '../domain/question-starter';

export const selfGovernanceFrame: QuestionStarterFrame = {
  id: 'frameworks-to-obligations',
  version: 2,
  title: 'Frameworks, commitments and legal obligations, 2023–2026',
  question:
    'Frontier-AI frameworks and legal obligations, 2023–2026: what changed in developers’ self-governance and in the law?',
  editorialStatus: 'machine-proposed',
  organisationIds: [
    'anthropic',
    'openai',
    'google',
    'google-deepmind',
    'microsoft',
    'meta',
    'xai',
  ],
  families: [
    'anthropic-rsp',
    'deepmind-fsf',
    'openai-preparedness',
    'openai-frontier-governance',
    'xai-faif',
    'meta-frontier-ai',
    'microsoft-frontier-governance',
  ],
  earliestEditionIds: [
    'rsp-2023',
    'fsf-2024',
    'preparedness-beta-2023',
    'frontier-governance-2026',
    'faif-2025',
    'meta-faf-v1-1',
    'ms-fgf-2025',
  ],
  keyRevisionIds: [
    'rsp-v2-0',
    'rsp-v3-0',
    'fsf-v2-0',
    'fsf-v3-0',
    'preparedness-v2',
    'faif-2026',
    'meta-aasf-v2-0',
    'ms-fgf-2026',
  ],
  commitmentIds: [
    'wh-voluntary-ai-commitments-2023-07',
    'wh-voluntary-ai-commitments-2023-09',
    'frontier-ai-safety-commitments-2024',
    'gpai-code-of-practice-2025',
    'california-sb-53',
  ],
  sections: [
    {
      id: 'frameworks',
      groups: [
        {
          title: 'Earliest recorded edition of each framework',
          match: [
            {
              predicates: ['published'],
              objects: [
                'rsp-2023',
                'fsf-2024',
                'preparedness-beta-2023',
                'frontier-governance-2026',
                'faif-2025',
                'meta-faf-v1-1',
                'ms-fgf-2025',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'shared-commitments',
      groups: [
        {
          title: 'Texts issued',
          match: [
            {
              predicates: ['published'],
              objects: [
                'wh-voluntary-ai-commitments-2023-07',
                'wh-voluntary-ai-commitments-2023-09',
                'frontier-ai-safety-commitments-2024',
              ],
            },
          ],
        },
        {
          title: 'Developers listed as signatories',
          match: [
            {
              predicates: ['signed_commitment'],
              subjects: [
                'anthropic',
                'openai',
                'google',
                'google-deepmind',
                'microsoft',
                'meta',
                'xai',
              ],
              objects: [
                'wh-voluntary-ai-commitments-2023-07',
                'wh-voluntary-ai-commitments-2023-09',
                'frontier-ai-safety-commitments-2024',
              ],
            },
          ],
        },
        {
          title: 'Quoted provisions',
          claimIds: [
            'prov-wh-2023-07-scope',
            'prov-wh-2023-07-duration',
            'prov-wh-2023-07-red-teaming',
            'prov-wh-2023-07-model-weights',
            'prov-wh-2023-07-public-reporting',
            'prov-wh-2023-09-scope',
            'provchange-wh-2023-09-scope',
            'prov-fasc-2024-intolerable-thresholds',
            'prov-fasc-2024-threshold-input',
            'prov-fasc-2024-no-development',
            'prov-fasc-2024-transparency-exception',
          ],
        },
      ],
    },
    {
      id: 'pointing',
      groups: [
        {
          title: 'Texts that ask for a framework',
          claimIds: [
            'prov-fasc-2024-publish-framework',
            'prov-eu-code-ss-framework',
            'sb-framework-duty',
          ],
        },
        {
          title: 'Framework editions that name the shared commitments',
          match: [
            {
              predicates: ['references_commitment'],
              objects: [
                'wh-voluntary-ai-commitments-2023-07',
                'wh-voluntary-ai-commitments-2023-09',
                'frontier-ai-safety-commitments-2024',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'law-and-code',
      groups: [
        {
          title: 'EU AI Act: adoption',
          claimIds: ['aia-enacted'],
        },
        {
          title:
            'EU AI Act: definitions, classification and duties of general-purpose AI model providers',
          claimIds: [
            'aia-art3-systemic-risk-definition',
            'aia-art51-compute-presumption',
            'aia-art52-notification',
            'aia-art53-technical-documentation',
            'aia-art53-open-source-exception',
            'aia-art55-model-evaluation',
            'aia-art55-assess-mitigate',
            'aia-art55-incident-reporting',
            'aia-art55-cybersecurity',
          ],
        },
        {
          title: 'EU AI Act: codes of practice, fines and dates of application',
          claimIds: [
            'aia-art55-code-reliance',
            'aia-art56-code-deadline',
            'aia-art56-adequacy-assessment',
            'aia-art56-fallback-implementing-acts',
            'aia-art101-gpai-fines',
            'aia-art113-general-date',
            'aia-art113-chapter-v-date',
            'aia-art111-earlier-models',
          ],
        },
        {
          title: 'EU Digital Omnibus on AI (2026): amendments to the AI Act',
          match: [
            {
              subjects: ['eu-digital-omnibus-ai-2026'],
              predicates: ['states_provision'],
            },
          ],
          claimIds: ['omni-enacted'],
        },
        {
          title: 'EU Commission guidelines on general-purpose AI models (2025)',
          claimIds: ['eugl-communication-published', 'eugl-guidelines-dated'],
          match: [
            {
              subjects: ['eu-gpai-guidelines-2025'],
              predicates: ['states_provision'],
            },
          ],
        },
        {
          title: 'EU template for the public summary of training content',
          match: [
            {
              subjects: ['eu-gpai-training-summary-template-2025'],
              predicates: ['states_provision'],
            },
          ],
        },
        {
          title:
            'EU AI Office procedure: a draft implementing regulation (2026)',
          claimIds: ['eudraft-proceedings-published'],
          match: [
            {
              subjects: [
                'eu-draft-implementing-regulation-gpai-proceedings-2026',
              ],
              predicates: ['states_provision'],
            },
          ],
        },
        {
          title:
            'EU Code of Practice: issue, signatures, a refusal and the Signatory Taskforce',
          claimIds: ['cm-eu-code-published', 'cm-eu-code-taskforce'],
          match: [
            {
              predicates: ['signed_commitment', 'declined_commitment'],
              subjects: [
                'anthropic',
                'openai',
                'google',
                'google-deepmind',
                'microsoft',
                'meta',
                'xai',
              ],
              objects: ['gpai-code-of-practice-2025'],
            },
          ],
        },
        {
          title:
            'EU Code of Practice: quoted provisions (Safety and Security, Transparency and Copyright chapters)',
          match: [
            {
              predicates: ['states_provision'],
              subjects: ['gpai-code-of-practice-2025'],
              except: ['prov-eu-code-ss-framework'],
            },
          ],
        },
        {
          title: 'EU Code of Practice: framework editions that name it',
          match: [
            {
              predicates: ['references_commitment'],
              objects: ['gpai-code-of-practice-2025'],
            },
          ],
        },
        {
          title: 'California SB 53: enactment',
          claimIds: ['sb-enactment-2025-09-29'],
        },
        {
          title: 'California SB 53: quoted provisions',
          match: [
            {
              predicates: ['states_provision'],
              subjects: ['california-sb-53'],
              except: ['sb-framework-duty'],
            },
          ],
        },
        {
          title: 'California SB 53: documents that name it',
          claimIds: ['sb-anthropic-fcf-published'],
          match: [
            {
              predicates: ['references_commitment'],
              objects: ['california-sb-53'],
            },
          ],
        },
        {
          title: 'New York RAISE Act: signing announced, and Chapter 96 (2026)',
          claimIds: ['ny-raise-signing-announced', 'ny-chapter96-signed'],
          match: [
            {
              subjects: ['new-york-raise-act-chapter-96-2026'],
              predicates: ['states_provision'],
            },
          ],
        },
        {
          title: 'China: Interim Measures on generative AI services (2023)',
          claimIds: ['cn-genai-measures-issued'],
          match: [
            {
              subjects: ['cn-generative-ai-interim-measures-2023'],
              predicates: ['states_provision'],
            },
          ],
        },
      ],
    },
    {
      id: 'revisions',
      groups: [
        {
          title: 'Key revisions and what they replace',
          claimIds: ['fgf-applies-preparedness'],
          match: [
            {
              predicates: ['published'],
              objects: [
                'rsp-v2-0',
                'rsp-v3-0',
                'fsf-v2-0',
                'fsf-v3-0',
                'preparedness-v2',
                'faif-2026',
                'meta-aasf-v2-0',
                'ms-fgf-2026',
              ],
            },
            {
              predicates: ['supersedes_document'],
              subjects: [
                'rsp-v2-0',
                'rsp-v3-0',
                'fsf-v2-0',
                'fsf-v3-0',
                'preparedness-v2',
                'faif-2026',
                'meta-aasf-v2-0',
                'ms-fgf-2026',
              ],
              resolutions: ['supported'],
            },
          ],
        },
        {
          title: 'Recorded changes from the previous edition',
          match: [
            {
              predicates: ['changes_from'],
              subjects: [
                'rsp-v2-0',
                'rsp-v3-0',
                'fsf-v2-0',
                'fsf-v3-0',
                'preparedness-v2',
                'faif-2026',
                'meta-aasf-v2-0',
                'ms-fgf-2026',
              ],
              resolutions: ['supported'],
            },
          ],
        },
        {
          title: 'Provisions not found in the inspected text',
          match: [
            {
              predicates: ['provision_not_found'],
              subjects: [
                'rsp-v2-0',
                'rsp-v3-0',
                'fsf-v2-0',
                'fsf-v3-0',
                'preparedness-v2',
                'faif-2026',
                'meta-aasf-v2-0',
                'ms-fgf-2026',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'open',
      groups: [
        {
          title: 'Contested and unresolved records',
          match: [
            {
              subjects: [
                'rsp-2023',
                'fsf-2024',
                'preparedness-beta-2023',
                'frontier-governance-2026',
                'faif-2025',
                'meta-faf-v1-1',
                'ms-fgf-2025',
                'rsp-v2-0',
                'rsp-v3-0',
                'fsf-v2-0',
                'fsf-v3-0',
                'preparedness-v2',
                'faif-2026',
                'meta-aasf-v2-0',
                'ms-fgf-2026',
              ],
              resolutions: ['contested', 'unresolved'],
            },
          ],
        },
      ],
    },
  ],
  gaps: [
    {
      id: 'implementation',
      claimIds: [],
    },
    {
      id: 'compliance',
      claimIds: [
        'cm-link-rsp-v2-0-wh',
        'cm-link-rsp-v2-0-seoul',
        'cm-link-frontier-governance-2026-eu-code',
        'eugl-code-adherence-enforcement-focus',
        'sb-link-openai-fgf',
        'sb-link-faif-2025',
      ],
    },
    {
      id: 'enforcement',
      claimIds: [
        'sb-attorney-general-enforcement',
        'sb-civil-penalty-cap',
        'aia-art101-gpai-fines',
        'aia-art113-chapter-v-date',
        'eugl-enforcement-timing',
        'eudraft-proceedings-published',
      ],
    },
    {
      id: 'eu-ai-act',
      claimIds: [
        'aia-art55-code-reliance',
        'omni-art56-adequacy-assessment',
        'prov-eu-code-ss-adherence-not-conclusive',
        'eugl-non-binding',
      ],
    },
    {
      id: 'jurisdictions',
      claimIds: [],
      computed: {
        kind: 'enacted-laws',
      },
    },
    {
      id: 'reception',
      claimIds: [
        'rsp-v2-0-assessed-weakening',
        'rsp-v3-0-assessed-weakening',
        'assessed-preparedness-v2-high-deployment-mitigation',
      ],
    },
    {
      id: 'causation',
      claimIds: ['sb-link-rsp-v3-0', 'faif-2026-compliance-sentence'],
    },
    {
      id: 'framework-links',
      claimIds: [],
      computed: {
        kind: 'frameworks-without-links',
      },
    },
    {
      id: 'other-signatories',
      claimIds: ['prov-fasc-2024-publish-framework'],
      computed: {
        kind: 'signatories-without-framework',
        textIds: ['frontier-ai-safety-commitments-2024'],
      },
    },
    {
      id: 'earliest-editions',
      claimIds: [],
    },
    {
      id: 'uninspected',
      claimIds: ['sb-anthropic-fcf-published', 'sb-link-openai-fgf'],
    },
  ],
};

export const questionStarterFrames: QuestionStarterFrame[] = [
  selfGovernanceFrame,
];
