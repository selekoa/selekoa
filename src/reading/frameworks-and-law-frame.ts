/**
 * The guide "Frontier AI frameworks and law" (./frameworks-and-law.ts)
 * without its reader text: what shared code reads (identity, period,
 * families, the texts of each section and the records the guide selects).
 * The text loads with the page (src/ui/FrameworksLaw.tsx). Kept equal to the
 * whole guide by ./frames.test.ts; change both together.
 */
import type { FrameworksLawFrame } from '../domain/frameworks-law';

export const frontierFrameworksAndLawFrame: FrameworksLawFrame = {
  id: 'frontier-frameworks-and-law',
  version: 2,
  title: 'Frontier AI frameworks and law, 2023–2026',
  question:
    'What did frontier AI developers’ safety frameworks say, what did laws and government texts on frontier or general-purpose models state, with what standing and when, and which frameworks name which texts?',
  editorialStatus: 'machine-proposed',
  period: {
    from: 2023,
    to: 2026,
  },
  families: [
    'anthropic-rsp',
    'deepmind-fsf',
    'meta-frontier-ai',
    'microsoft-frontier-governance',
    'openai-frontier-governance',
    'openai-preparedness',
    'xai-faif',
  ],
  commitmentTextIds: [
    'wh-voluntary-ai-commitments-2023-07',
    'wh-voluntary-ai-commitments-2023-09',
    'frontier-ai-safety-commitments-2024',
    'gpai-code-of-practice-2025',
    'california-sb-53',
  ],
  orientation: [
    {
      id: 'binding',
      claimIds: [
        'aia-enacted',
        'aia-art113-chapter-v-applies',
        'aia-art113-general-date',
        'aia-art53-technical-documentation',
        'aia-art55-model-evaluation',
        'cn-genai-measures-issued',
        'fl-cn-genai-art7-training-data',
        'fl-cn-labelling-explicit-duty',
      ],
    },
    {
      id: 'framework-laws',
      claimIds: [
        'sb-framework-duty',
        'fl-us-ny-2025-safety-protocol-duty',
        'ny-ch96-framework-duty',
        'ny-ch96-effective-date',
      ],
    },
    {
      id: 'compliance-route',
      claimIds: [
        'fl-eu-aia-art53-4-code-reliance',
        'aia-art55-code-reliance',
        'cm-eu-code-published',
        'fl-eu-opinion-issued',
      ],
    },
    {
      id: 'us-federal',
      claimIds: [
        'fl-us-eo14110-revoked',
        'fl-us-bis-ai-diffusion-rescission-announced',
        'fl-us-eo14365-litigation-task-force',
        'fl-us-legislative-recommendations-ai-development',
      ],
    },
    {
      id: 'voluntary',
      claimIds: [
        'fl-uk-anthropic-mou-not-binding',
        'fl-uk-cohere-mou-not-binding',
        'fl-uk-openai-mou-not-binding',
        'fl-intl-g7-code-scope-voluntary',
        'fl-uk-kings-speech-2024-frontier-legislation',
        'fl-uk-kings-speech-2026-no-frontier-bill',
      ],
    },
  ],
  sections: [
    {
      id: 'eu',
      tag: 'EU',
      instruments: [
        {
          documentId: 'eu-ai-act-2024',
          standing: 'binding',
          standingClaimIds: [
            'aia-enacted',
            'fl-eu-aia-art113-entry-into-force',
          ],
        },
        {
          documentId: 'gpai-code-of-practice-draft1-2024',
          standing: 'proposed',
          standingClaimIds: ['fl-eu-cop-draft1-published'],
        },
        {
          documentId: 'gpai-code-of-practice-2025',
          standing: 'compliance-route',
          standingClaimIds: [
            'cm-eu-code-published',
            'fl-eu-aia-art53-4-code-reliance',
            'aia-art55-code-reliance',
          ],
        },
        {
          documentId: 'eu-gpai-guidelines-communication-2025',
          standing: 'guidance',
          standingClaimIds: ['eugl-communication-published'],
        },
        {
          documentId: 'eu-gpai-training-summary-template-2025',
          standing: 'guidance',
          standingClaimIds: ['eutm-summary-updates'],
        },
        {
          documentId: 'eu-commission-opinion-code-2025',
          standing: 'guidance',
          standingClaimIds: ['fl-eu-opinion-issued'],
        },
        {
          documentId: 'eu-gpai-guidelines-2025',
          standing: 'guidance',
          standingClaimIds: ['eugl-guidelines-dated'],
        },
        {
          documentId: 'eu-draft-implementing-regulation-gpai-proceedings-2026',
          standing: 'proposed',
          standingClaimIds: ['eudraft-proceedings-published'],
        },
        {
          documentId: 'eu-digital-omnibus-ai-2026',
          standing: 'binding',
          standingClaimIds: ['omni-enacted'],
        },
      ],
    },
    {
      id: 'china',
      tag: 'China',
      instruments: [
        {
          documentId: 'cn-generative-ai-interim-measures-2023',
          standing: 'binding',
          standingClaimIds: ['cn-genai-measures-issued'],
        },
        {
          documentId: 'cn-cac-genai-filings-announcement-2024',
          standing: 'statement',
          standingClaimIds: ['fl-cn-filings-2024-published'],
        },
        {
          documentId: 'cn-cac-genai-filings-announcement-2025',
          standing: 'statement',
          standingClaimIds: ['fl-cn-filings-2025-count'],
        },
        {
          documentId: 'cn-gb-45438-2025',
          standing: 'binding',
          standingClaimIds: ['fl-cn-gb45438-published'],
        },
        {
          documentId: 'cn-ai-content-labelling-measures-2025',
          standing: 'binding',
          standingClaimIds: ['fl-cn-labelling-issued'],
        },
        {
          documentId: 'cn-gbt-45654-2025',
          standing: 'guidance',
          standingClaimIds: ['fl-cn-gbt45654-published'],
        },
        {
          documentId: 'cn-cybersecurity-law-amendment-2025',
          standing: 'binding',
          standingClaimIds: ['fl-cn-csl-amendment-adopted'],
        },
      ],
    },
    {
      id: 'us-federal',
      tag: 'US federal',
      instruments: [
        {
          documentId: 'wh-voluntary-ai-commitments-2023-07',
          standing: 'voluntary',
          standingClaimIds: ['prov-wh-2023-07-duration'],
          laterVersion: 'second-round',
        },
        {
          documentId: 'wh-voluntary-ai-commitments-2023-09',
          standing: 'voluntary',
          standingClaimIds: ['cm-wh-2023-09-published'],
        },
        {
          documentId: 'us-eo-14110-2023',
          standing: 'executive-order',
          standingClaimIds: ['fl-us-eo14110-signed'],
        },
        {
          documentId: 'nist-ai-800-1-ipd-2024',
          standing: 'proposed',
          standingClaimIds: ['fl-us-nist-ai-800-1-ipd-published'],
        },
        {
          documentId: 'us-bis-ai-reporting-nprm-2024',
          standing: 'proposed',
          standingClaimIds: ['fl-us-bis-reporting-nprm-published'],
        },
        {
          documentId: 'us-uk-aisi-preeval-claude-35-sonnet-2024',
          standing: 'guidance',
          standingClaimIds: ['fl-us-aisi-preeval-claude35-published'],
        },
        {
          documentId: 'us-uk-aisi-preeval-o1-2024',
          standing: 'guidance',
          standingClaimIds: ['fl-us-aisi-preeval-o1-published'],
        },
        {
          documentId: 'us-bis-ai-diffusion-ifr-2025',
          standing: 'binding',
          standingClaimIds: ['fl-us-bis-ai-diffusion-ifr-published'],
        },
        {
          documentId: 'nist-ai-800-1-2pd-2025',
          standing: 'proposed',
          standingClaimIds: ['fl-us-nist-ai-800-1-2pd-published'],
        },
        {
          documentId: 'us-eo-14148-2025',
          standing: 'executive-order',
          standingClaimIds: ['fl-us-eo14148-signed'],
        },
        {
          documentId: 'us-eo-14179-2025',
          standing: 'executive-order',
          standingClaimIds: ['fl-us-eo14179-signed'],
        },
        {
          documentId: 'us-ai-action-plan-2025',
          standing: 'guidance',
          standingClaimIds: ['fl-us-ai-action-plan-published'],
        },
        {
          documentId: 'us-eo-14365-2025',
          standing: 'executive-order',
          standingClaimIds: ['fl-us-eo14365-signed'],
        },
        {
          documentId: 'us-national-ai-legislative-recommendations-2026',
          standing: 'proposed',
          standingClaimIds: ['fl-us-legislative-recommendations-published'],
        },
        {
          documentId: 'us-eo-14409-2026',
          standing: 'executive-order',
          standingClaimIds: ['fl-us-eo14409-signed'],
        },
      ],
      relatedClaimIds: [
        'fl-us-aisi-agreement-anthropic-announced',
        'fl-us-aisi-agreement-openai-announced',
        'fl-us-caisi-security-work-anthropic',
        'fl-us-caisi-security-work-openai',
      ],
    },
    {
      id: 'us-states',
      tag: 'US states',
      instruments: [
        {
          documentId: 'ca-sb1047-2024',
          standing: 'proposed',
          standingClaimIds: ['fl-us-ca-sb1047-vetoed'],
        },
        {
          documentId: 'ca-frontier-ai-policy-report-2025',
          standing: 'guidance',
          standingClaimIds: ['fl-us-ca-frontier-report-published'],
        },
        {
          documentId: 'california-sb-53',
          standing: 'requires-framework',
          standingClaimIds: ['sb-enactment-2025-09-29', 'sb-framework-duty'],
        },
        {
          documentId: 'mi-hb-4668-2025',
          standing: 'proposed',
          standingClaimIds: ['fl-us-mi-hb4668-introduced'],
        },
        {
          documentId: 'ny-raise-act-chapter-699-2025',
          standing: 'requires-framework',
          standingClaimIds: [
            'fl-us-ny-s6953b-signed-chapter-699',
            'fl-us-ny-2025-safety-protocol-duty',
          ],
        },
        {
          documentId: 'new-york-raise-act',
          standing: 'announced',
          standingClaimIds: ['ny-raise-signing-announced'],
        },
        {
          documentId: 'new-york-raise-act-chapter-96-2026',
          standing: 'requires-framework',
          standingClaimIds: ['ny-chapter96-signed', 'ny-ch96-framework-duty'],
        },
        {
          documentId: 'il-ai-safety-measures-act',
          standing: 'announced',
          standingClaimIds: ['fl-us-il-ai-safety-measures-act-signed-stated'],
        },
      ],
    },
    {
      id: 'uk',
      tag: 'UK',
      instruments: [
        {
          documentId: 'uk-us-ai-safety-mou-2024',
          standing: 'announced',
          standingClaimIds: ['fl-uk-us-aisi-mou-signed'],
        },
        {
          documentId: 'uk-kings-speech-2024',
          standing: 'statement',
          standingClaimIds: ['fl-uk-kings-speech-2024-frontier-legislation'],
        },
        {
          documentId: 'uk-anthropic-mou-2025',
          standing: 'voluntary',
          standingClaimIds: ['fl-uk-anthropic-mou-not-binding'],
        },
        {
          documentId: 'uk-aisi-rename-press-release-2025',
          standing: 'statement',
          standingClaimIds: ['fl-uk-aisi-renamed'],
        },
        {
          documentId: 'uk-cohere-mou-2025',
          standing: 'voluntary',
          standingClaimIds: ['fl-uk-cohere-mou-not-binding'],
        },
        {
          documentId: 'uk-openai-mou-2025',
          standing: 'voluntary',
          standingClaimIds: ['fl-uk-openai-mou-not-binding'],
        },
        {
          documentId: 'uk-google-deepmind-mou-2025',
          standing: 'agreement',
          standingClaimIds: ['fl-uk-gdm-mou-published', 'fl-uk-gdm-mou-term'],
        },
        {
          documentId: 'uk-kings-speech-2026-notes',
          standing: 'statement',
          standingClaimIds: ['fl-uk-kings-speech-2026-no-frontier-bill'],
        },
        {
          documentId: 'uk-ai-defences-press-release-2026',
          standing: 'statement',
          standingClaimIds: ['fl-uk-csr-bill-ai-incidents'],
        },
      ],
    },
    {
      id: 'international',
      tag: 'International',
      instruments: [
        {
          documentId: 'g7-leaders-statement-haip-2023',
          standing: 'statement',
          standingClaimIds: ['fl-intl-g7-haip-leaders-call'],
        },
        {
          documentId: 'g7-hiroshima-code-of-conduct-2023',
          standing: 'voluntary',
          standingClaimIds: ['fl-intl-g7-code-scope-voluntary'],
        },
        {
          documentId: 'bletchley-declaration-2023',
          standing: 'statement',
          standingClaimIds: ['fl-intl-bletchley-published'],
        },
        {
          documentId: 'bletchley-chair-safety-testing-2023',
          standing: 'statement',
          standingClaimIds: ['fl-intl-bletchley-chair-testing-published'],
        },
        {
          documentId: 'seoul-declaration-2024',
          standing: 'statement',
          standingClaimIds: ['fl-intl-seoul-declaration-published'],
        },
        {
          documentId: 'frontier-ai-safety-commitments-2024',
          standing: 'voluntary',
          standingClaimIds: [
            'cm-seoul-published',
            'prov-fasc-2024-publish-framework',
          ],
        },
        {
          documentId: 'seoul-ministerial-statement-2024',
          standing: 'statement',
          standingClaimIds: ['fl-intl-seoul-ministerial-published'],
        },
        {
          documentId: 'haip-reporting-framework-2025',
          standing: 'voluntary',
          standingClaimIds: ['fl-intl-haip-reporting-framework-launched'],
        },
        {
          documentId: 'paris-ai-action-statement-2025-web',
          standing: 'statement',
          standingClaimIds: ['fl-intl-paris-statement-published'],
        },
        {
          documentId: 'paris-ai-action-statement-2025-pdf',
          standing: 'statement',
          standingClaimIds: ['fl-intl-paris-statement-signatories-pdf'],
        },
        {
          documentId: 'oecd-how-are-ai-developers-managing-risks-2025',
          standing: 'guidance',
          standingClaimIds: ['fl-intl-haip-first-round-listed'],
        },
        {
          documentId: 'new-delhi-declaration-2026',
          standing: 'statement',
          standingClaimIds: [
            'fl-intl-new-delhi-published',
            'fl-intl-new-delhi-endorsers',
          ],
        },
      ],
    },
  ],
  notCovered: [
    {
      id: 'compliance',
      category: 'scope',
      claimIds: [
        'sb-large-frontier-developer-threshold',
        'aia-art51-compute-presumption',
      ],
    },
    {
      id: 'selection',
      category: 'scope',
      claimIds: [],
    },
    {
      id: 'jurisdictions',
      category: 'scope',
      claimIds: ['fl-intl-new-delhi-published'],
    },
    {
      id: 'compliance-documents',
      category: 'gap',
      claimIds: ['sb-anthropic-fcf-published'],
    },
    {
      id: 'michigan-status',
      category: 'gap',
      claimIds: ['fl-us-mi-hb4668-introduced'],
    },
    {
      id: 'illinois-text',
      category: 'gap',
      claimIds: ['fl-us-il-ai-safety-measures-act-signed-stated'],
    },
    {
      id: 'texts-not-inspected',
      category: 'gap',
      claimIds: [
        'fl-uk-us-aisi-mou-signed',
        'fl-us-aisi-agreement-anthropic-announced',
        'fl-uk-csr-bill-ai-incidents',
        'fl-us-bis-ai-diffusion-rescission-announced',
      ],
    },
    {
      id: 'declarations-as-citations',
      category: 'gap',
      claimIds: [
        'fl-intl-seoul-declaration-notes-fasc',
        'fl-intl-g7-haip-leaders-welcome',
      ],
    },
    {
      id: 'eu-retrieval',
      category: 'retrieval',
      claimIds: [
        'fl-eu-aia-art113-entry-into-force',
        'fl-eu-cop-draft1-published',
      ],
    },
    {
      id: 'archive-retrieval',
      category: 'retrieval',
      claimIds: [
        'fl-us-bis-ai-diffusion-ifr-model-weights',
        'fl-us-mi-hb4668-introduced',
      ],
    },
    {
      id: 'china-retrieval',
      category: 'retrieval',
      claimIds: ['fl-cn-filings-2025-count'],
    },
  ],
};
