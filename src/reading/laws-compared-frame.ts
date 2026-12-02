import type { LawsComparedFrame } from '../domain/law-comparison';
import {
  lawsComparedId,
  lawsComparedQuestion,
  lawsComparedTitle,
} from './laws-compared-page';

// The identity, columns and standing records of "Laws compared", which
// shared code reads (src/release/collections.ts). Its reader text is in
// ./laws-compared.ts.
export const lawsComparedFrame: LawsComparedFrame = {
  id: lawsComparedId,
  version: 4,
  title: lawsComparedTitle,
  question: lawsComparedQuestion,
  editorialStatus: 'machine-proposed',
  // By jurisdiction, then date; the revoked and rescission-announced texts
  // after the laws in force (maintainer decision 4a), and Colorado's laws on
  // AI in consequential decisions in a group of their own after them
  // (decision 1 of 2026-11-20). Never by any count. The second reading's
  // columns show their standing through their own Q10 and Q11 cells.
  columns: [
    {
      id: 'eu-ai-act',
      family: 'eu-ai-act',
      texts: ['eu-ai-act-2024'],
      standingClaimIds: ['aia-enacted'],
    },
    {
      id: 'eu-code-ss',
      family: 'eu-gpai-code-of-practice',
      texts: ['gpai-code-of-practice-2025'],
      standingClaimIds: [
        'aia-art55-code-reliance',
        'prov-eu-code-ss-adherence-not-conclusive',
        'omni-art56-adequacy-assessment',
      ],
    },
    {
      id: 'ca-sb53',
      family: 'ca-sb-53',
      texts: ['california-sb-53'],
      standingClaimIds: ['sb-enactment-2025-09-29'],
    },
    {
      id: 'ny-raise-act',
      family: 'ny-raise-act',
      texts: [
        'ny-raise-act-chapter-699-2025',
        'new-york-raise-act-chapter-96-2026',
      ],
      standingClaimIds: [
        'fl-us-ny-s6953b-signed-chapter-699',
        'ny-chapter96-signed',
        'ny-ch96-effective-date',
      ],
    },
    {
      id: 'il-aisma',
      family: 'il-public-act-104-0538',
      texts: ['il-ai-safety-measures-act'],
      standingClaimIds: ['fl-us-il-ai-safety-measures-act-signed-stated'],
    },
    {
      id: 'cn-algorithm-recommendation',
      family: 'cn-algorithmic-recommendation-provisions',
      texts: ['cn-algorithmic-recommendation-provisions-2021'],
      standingClaimIds: [
        'lc-cell-cn-algorithm-recommendation-q10',
        'lc-cell-cn-algorithm-recommendation-q11',
      ],
    },
    {
      id: 'cn-deep-synthesis',
      family: 'cn-deep-synthesis-provisions',
      texts: ['cn-deep-synthesis-provisions-2022'],
      standingClaimIds: [
        'lc-cell-cn-deep-synthesis-q10',
        'lc-cell-cn-deep-synthesis-q11',
      ],
    },
    {
      id: 'cn-genai-measures',
      family: 'cn-generative-ai-interim-measures',
      texts: ['cn-generative-ai-interim-measures-2023'],
      standingClaimIds: ['cn-genai-measures-issued'],
    },
    {
      id: 'cn-labelling-measures',
      family: 'cn-ai-content-labelling-measures',
      texts: ['cn-ai-content-labelling-measures-2025'],
      standingClaimIds: ['fl-cn-labelling-issued'],
    },
    {
      id: 'kr-ai-basic-act',
      family: 'kr-ai-basic-act',
      texts: ['kr-ai-basic-act-2025'],
      standingClaimIds: [
        'lc-cell-kr-ai-basic-act-q10',
        'lc-cell-kr-ai-basic-act-q11',
      ],
    },
    {
      id: 'jp-ai-promotion-act',
      family: 'jp-ai-promotion-act',
      texts: ['jp-ai-promotion-act-2025'],
      standingClaimIds: [
        'lc-cell-jp-ai-promotion-act-q10',
        'lc-cell-jp-ai-promotion-act-q11',
      ],
    },
    {
      id: 'us-eo14110',
      family: 'us-eo-14110',
      texts: ['us-eo-14110-2023'],
      standingClaimIds: ['fl-us-eo14110-revoked'],
    },
    {
      id: 'us-bis-ifr',
      family: 'us-bis-ai-diffusion-rule',
      texts: ['us-bis-ai-diffusion-ifr-2025'],
      standingClaimIds: [
        'fl-us-bis-ai-diffusion-ifr-published',
        'fl-us-bis-ai-diffusion-rescission-announced',
      ],
    },
    {
      id: 'co-consequential-decisions',
      family: 'colorado-ai-part-17',
      texts: ['colorado-sb-24-205', 'colorado-sb-26-189'],
      standingClaimIds: [
        'lc-cell-co-sb24-205-q10',
        'lc-cell-co-sb24-205-q11',
        'lc-cell-co-sb26-189-q10',
        'lc-cell-co-sb26-189-q11',
      ],
    },
  ],
  // New York Chapter 699, Q11: the effect rule admitted on 2026-11-04 with
  // its computed date (decision 9a), cited instead of a second record.
  cited: [
    {
      textId: 'ny-raise-act-chapter-699-2025',
      facetId: 'L.Q11',
      claimId: 'lc-ny-ch699-effect-computed',
      status: 'stated',
    },
  ],
};
