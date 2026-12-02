/**
 * The compute guide (./compute-buildout.ts) without its reader text: what
 * shared code reads (identity, period and the records each section's groups
 * select). The text loads with the page (src/ui/ComputeBuildout.tsx). Kept
 * equal to the whole guide by ./frames.test.ts; change both together.
 */
import type { ComputeBuildoutFrame } from '../domain/compute-buildout';

export const computeBuildoutFrame: ComputeBuildoutFrame = {
  id: 'ai-compute-2023-2026',
  version: 4,
  title: 'AI compute: data centres, power, chips and rules, 2023–2026',
  question:
    'Which data-centre sites, power agreements, chip supply agreements, government measures, export-control rules and plans for computing in orbit do the records document from 2023 to 2026, with what figures, at what stage and dated by what?',
  editorialStatus: 'machine-proposed',
  period: {
    from: 2023,
    to: 2026,
  },
  orientation: [
    {
      id: 'sites',
      claimIds: [
        'cpo-dc-stargate-aggregate-sept-2025',
        'cpo-dc-meta-hyperion-5gw-2025',
        'cpo-dc-crusoe-abilene-energized-2026',
        'cpo-dc-fairwater-wi-operational',
      ],
    },
    {
      id: 'power',
      claimIds: [
        'cpo-pw-msft-constellation-crane-ppa',
        'cpo-pw-google-kairos-agreement',
        'cpo-pw-ferc-susquehanna-isa-rejected',
        'cpo-pw-entergy-lpsc-meta-gas',
      ],
    },
    {
      id: 'chips',
      claimIds: [
        'cpo-ch-openai-nvidia-loi',
        'cpo-ch-openai-broadcom-term-sheet',
        'cpo-ch-openai-amd-agreement',
      ],
    },
    {
      id: 'government',
      claimIds: [
        'cpo-pw-us-eo14141-signed',
        'cpo-pw-tx-sb6-enacted',
        'cpo-dc-uk-aigz-culham',
        'cpo-pw-cn-dc-plan-issued',
        'cpo-ch-bis-acr-2023-published',
        'cpo-ch-cn-ga-ge-2023-issued',
      ],
    },
    {
      id: 'orbit',
      claimIds: [
        'cpo-orb-spacex-fcc-filed',
        'cpo-orb-starcloud-1-launch-stated',
        'cpo-orb-axiom-arc-operating',
      ],
    },
  ],
  sections: [
    {
      id: 'projects',
      tag: 'Sites',
      groups: [
        {
          id: 'sites',
          claimIds: [
            'cpo-dc-meta-richland-announced',
            'cpo-dc-uae-us-campus-unveiled',
            'cpo-dc-stargate-uae-announced',
            'cpo-dc-stargate-norway-announced',
            'cpo-dc-nscale-loughton-microsoft',
            'cpo-dc-stargate-uk-established',
            'cpo-dc-stargate-dona-ana-announced',
            'cpo-dc-stargate-milam-announced',
            'cpo-dc-stargate-shackelford-announced',
            'cpo-dc-google-vizag-campus',
            'cpo-dc-meta-el-paso-announced',
            'cpo-dc-stargate-port-washington-announced',
            'cpo-dc-stargate-saline-announced',
            'cpo-dc-fairwater-atlanta-unveiled',
            'cpo-dc-xai-southaven-announced',
            'cpo-dc-crusoe-microsoft-campus-announced',
          ],
        },
        {
          id: 'capacity',
          claimIds: [
            'cpo-dc-crusoe-abilene-1-2gw',
            'cpo-dc-meta-hyperion-5gw-2025',
            'cpo-dc-meta-prometheus-2026',
            'cpo-dc-stargate-norway-230mw',
            'cpo-dc-stargate-uk-openai-offtake',
            'cpo-dc-stargate-aggregate-sept-2025',
            'cpo-dc-stargate-oracle-sites-capacity',
            'cpo-dc-stargate-softbank-sites-capacity',
            'cpo-dc-stargate-port-washington-capacity',
            'cpo-dc-aws-gov-1-3gw',
            'cpo-dc-xai-colossus-2gw-stated',
            'cpo-dc-crusoe-abilene-total-2-1gw',
          ],
        },
        {
          id: 'status',
          claimIds: [
            'cpo-dc-crusoe-abilene-initial-phase',
            'cpo-dc-stargate-lordstown-construction',
            'cpo-dc-stargate-uae-construction-2025',
            'cpo-dc-fairwater-atlanta-operational',
            'cpo-dc-crusoe-abilene-energized-2026',
            'cpo-dc-fairwater-wi-operational',
          ],
        },
        {
          id: 'spending',
          claimIds: [
            'cpo-dc-microsoft-fy2025-80bn',
            'cpo-dc-amazon-pennsylvania-20bn',
            'cpo-dc-google-vizag-15bn',
            'cpo-dc-vantage-port-washington-spend',
            'cpo-dc-anthropic-50bn',
            'cpo-dc-google-texas-40bn',
            'cpo-dc-aws-gov-50bn',
            'cpo-dc-xai-southaven-20bn',
            'cpo-dc-meta-richland-50bn-2026',
          ],
        },
      ],
    },
    {
      id: 'power',
      tag: 'Power',
      groups: [
        {
          id: 'agreements',
          claimIds: [
            'cpo-pw-helion-microsoft',
            'cpo-pw-talen-aws-cumulus-sale',
            'cpo-pw-msft-constellation-crane-ppa',
            'cpo-pw-google-kairos-agreement',
            'cpo-pw-amazon-dominion-north-anna',
            'cpo-pw-amazon-energy-northwest',
            'cpo-pw-amazon-talen-colocation',
            'cpo-pw-meta-constellation-clinton',
            'cpo-pw-talen-amazon-1920mw-ppa',
            'cpo-pw-google-cfs-offtake',
            'cpo-pw-tva-kairos-hermes2-ppa',
            'cpo-pw-google-nextera-duane-arnold',
            'cpo-pw-meta-oklo',
            'cpo-pw-meta-terrapower',
            'cpo-pw-meta-vistra',
            'cpo-pw-amazon-constellation-calvert',
            'cpo-pw-google-constellation-890mw',
            'cpo-pw-google-constellation-2700mw-supply',
            'cpo-pw-amazon-xenergy-aep-indiana',
          ],
        },
        {
          id: 'regulators',
          claimIds: [
            'cpo-pw-ferc-susquehanna-isa-rejected',
            'cpo-pw-shelby-xai-turbine-permit',
            'cpo-pw-entergy-lpsc-meta-gas',
            'cpo-pw-crane-nrc-fuel-amendment',
          ],
        },
        {
          id: 'plans',
          claimIds: [
            'cpo-pw-meta-nuclear-rfp',
            'cpo-pw-uae-campus-energy-mix',
            'cpo-pw-constellation-crane-restart-target-2027',
          ],
        },
      ],
    },
    {
      id: 'chips',
      tag: 'Chips',
      groups: [
        {
          id: 'supply',
          claimIds: [
            'cpo-ch-humain-amd',
            'cpo-ch-humain-nvidia',
            'cpo-ch-openai-nvidia-loi',
            'cpo-ch-samsung-openai-loi',
            'cpo-ch-skhynix-openai-loi',
            'cpo-ch-openai-amd-agreement',
            'cpo-ch-openai-broadcom-collaboration',
            'cpo-ch-openai-broadcom-term-sheet',
          ],
        },
        {
          id: 'commitments',
          claimIds: [
            'cpo-ch-nvidia-openai-investment-intent',
            'cpo-ch-amd-openai-warrant',
            'cpo-ch-anthropic-azure-commitment',
            'cpo-ch-anthropic-nvidia-capacity',
            'cpo-ch-microsoft-anthropic-investment',
            'cpo-ch-nvidia-anthropic-investment',
          ],
        },
        {
          id: 'manufacturing',
          claimIds: [
            'cpo-ch-tsmc-chips-preliminary',
            'cpo-ch-tsmc-chips-final-award',
            'cpo-ch-tsmc-us-investment-2025',
            'cpo-ch-nvidia-blackwell-tsmc-arizona',
            'cpo-ch-nvidia-us-production-plan',
            'cpo-ch-usg-intel-announced',
            'cpo-ch-usg-intel-agreement',
            'cpo-ch-intel-usg-warrant',
            'cpo-ch-usg-intel-closing',
            'cpo-ch-nvidia-intel-investment',
            'cpo-ch-huawei-ascend-roadmap',
          ],
        },
      ],
    },
    {
      id: 'government',
      tag: 'Government',
      groups: [
        {
          id: 'us',
          claimIds: [
            'cpo-pw-us-eo14141-signed',
            'cpo-pw-us-eo14141-federal-sites',
            'cpo-pw-us-eo14141-clean-power-hourly',
            'cpo-pw-us-eo14299-ai-dc-defense',
            'cpo-pw-us-eo14299-reactors-for-ai',
            'cpo-pw-doe-ai-site-selection',
            'cpo-pw-us-eo14318-signed',
            'cpo-pw-us-eo14318-revokes-14141',
            'cpo-pw-us-eo14318-data-center-project',
            'cpo-pw-doe-403-large-loads',
            'cpo-pw-us-proc11014-ratepayer-pledge',
            'cpo-pw-nnsa-amentum-srs',
          ],
        },
        {
          id: 'texas',
          claimIds: ['cpo-pw-tx-sb6-enacted', 'cpo-pw-tx-sb6-75mw-threshold'],
        },
        {
          id: 'uk',
          claimIds: [
            'cpo-pw-uk-aiop-growth-zones-power',
            'cpo-dc-uk-aigz-culham',
            'cpo-pw-uk-ai-energy-council',
            'cpo-dc-uk-ne-aigz-designated',
            'cpo-dc-uk-aigz-five-designated',
          ],
        },
        {
          id: 'eu',
          claimIds: [
            'cpo-dc-eu-investai-published',
            'cpo-dc-eu-investai-four-gigafactories',
            'cpo-dc-eurohpc-aigf-76-eoi',
            'cpo-pw-eu-ai-energy-roadmap',
          ],
        },
        {
          id: 'china',
          claimIds: [
            'cpo-pw-cn-dc-plan-issued',
            'cpo-pw-cn-dc-plan-green-power-2025',
            'cpo-pw-cn-ai-energy-plan-issued',
            'cpo-pw-cn-ai-energy-plan-gw-pilots',
          ],
        },
      ],
    },
    {
      id: 'export-controls',
      tag: 'Export controls',
      groups: [
        {
          id: 'us-bis',
          claimIds: [
            'cpo-ch-bis-acr-2023-published',
            'cpo-ch-bis-acr-2023-3a090-thresholds',
            'cpo-ch-bis-fdp-hbm-2024-published',
            'cpo-ch-bis-fdp-hbm-2024-hbm',
            'cpo-ch-bis-foundry-dd-2025-published',
            'cpo-ch-bis-foundry-dd-2025-transistor-attestation',
            'cpo-ch-bis-foundry-dd-2025-cites-diffusion',
            'cpo-ch-bis-h20-licence-requirement',
            'cpo-ch-bis-gp10-guidance-issued',
            'cpo-ch-bis-gp10-guidance-ascend-list',
            'cpo-ch-bis-license-policy-2026-published',
            'cpo-ch-bis-license-policy-2026-case-by-case',
            'cpo-ch-bis-uae-2026-published',
            'cpo-ch-bis-uae-2026-advanced-computing',
            'cpo-ch-bis-uae-2026-diffusion-enforcement',
          ],
        },
        {
          id: 'cn-mofcom',
          claimIds: [
            'cpo-ch-cn-ga-ge-2023-issued',
            'cpo-ch-cn-ga-ge-2023-items',
            'cpo-ch-cn-mofcom-2024-46-us',
            'cpo-ch-cn-mofcom-2025-61-issued',
            'cpo-ch-cn-mofcom-2025-61-chips-ai',
            'cpo-ch-cn-mofcom-2025-70-suspension',
          ],
        },
      ],
    },
    {
      id: 'orbit',
      tag: 'Orbit',
      groups: [
        {
          id: 'orbit-plans',
          claimIds: [
            'cpo-orb-ascend-1gw-aim',
            'cpo-orb-axiom-odc-plan',
            'cpo-orb-starcloud-5gw-plan',
            'cpo-orb-suncatcher-announced',
            'cpo-orb-suncatcher-prototype-plan',
            'cpo-orb-spacex-odc-plan',
            'cpo-orb-three-body-thousand-plan',
            'cpo-orb-nvidia-space-1-module',
            'cpo-orb-spacexai-starmind-plan',
            'cpo-orb-cowboy-stampede-plan',
            'cpo-orb-starcloud-2-plan',
          ],
        },
        {
          id: 'orbit-launches',
          claimIds: [
            'cpo-orb-three-body-launch-stated',
            'cpo-orb-three-body-composition',
            'cpo-orb-starcloud-1-launch-stated',
            'cpo-orb-axiom-odc-launch-stated',
            'cpo-orb-three-body-capacity-stated',
            'cpo-orb-axiom-arc-operating',
            'cpo-orb-landspace-zq2e-y4-launch-stated',
            'cpo-orb-starcloud-1-training-stated',
          ],
        },
        {
          id: 'orbit-filings',
          claimIds: [
            'cpo-orb-spacex-fcc-filed',
            'cpo-orb-fcc-accepts-spacex',
            'cpo-orb-starcloud-fcc-filed',
            'cpo-orb-blue-origin-fcc-filed',
          ],
        },
        {
          id: 'orbit-publications',
          claimIds: [
            'cpo-orb-ascend-results',
            'cpo-orb-lumen-wp-published',
            'cpo-orb-suncatcher-paper-published',
          ],
        },
      ],
    },
  ],
  orbit: {
    sectionId: 'orbit',
    collectionId: 'orbital-compute-arguments',
  },
  notCovered: [
    {
      id: 'ascend-2022',
      category: 'scope',
      claimIds: ['cpo-orb-ascend-study-chosen'],
    },
    {
      id: 'earlier-records',
      category: 'scope',
      claimIds: [
        'openai-oracle-capacity-2025',
        'abilene-nvidia-gb200-2025',
        'openai-coreweave-contract-2025',
      ],
    },
    {
      id: 'diffusion-rule',
      category: 'scope',
      claimIds: [
        'fl-us-bis-ai-diffusion-ifr-published',
        'fl-us-bis-ai-diffusion-rescission-announced',
      ],
    },
    {
      id: 'outcomes',
      category: 'scope',
      claimIds: [],
    },
    {
      id: 'h20',
      category: 'held',
      claimIds: [],
    },
    {
      id: 'captures',
      category: 'retrieval',
      claimIds: [
        'cpo-pw-shelby-xai-turbine-permit',
        'cpo-pw-talen-aws-cumulus-sale',
        'cpo-pw-talen-amazon-1920mw-ppa',
      ],
    },
    {
      id: 'measures',
      category: 'coding',
      claimIds: [],
    },
    {
      id: 'not-stated',
      category: 'coding',
      claimIds: [],
    },
  ],
};
