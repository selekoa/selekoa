import { keyPapersFrame } from './key-papers-frame';

/**
 * Papers the record cites (maintainer decisions 1 and 8 of 2026-10-28, on the
 * key papers pack; review/key-papers-pack-2026-10-28.md). Each work entered on
 * a stated basis, never on a judgement of importance. Basis 1: cited by at
 * least five dataset documents on the check date; the count shown is
 * recomputed from the stored citation records at each release. Basis 2: a
 * citation count stated by a named index, with the query and the date. Its
 * page is `/papers/<id>` (src/ui/KeyPapers.tsx), with reader text in
 * ./key-papers-text.ts; shared code reads only its frame
 * (./key-papers-frame.ts). Release collection from 0.37.0 (kind `papers`).
 */
export const keyPapers = {
  ...keyPapersFrame,
  checkDate: '2026-10-28',
  basis1: {
    threshold: 5,
    definition:
      'Cited by at least five dataset documents: the work’s arXiv identifier, DOI or full title appears in the retrieved text of each, outside the work’s own text. A count is a lower bound and a property of the dataset, not of the work.',
    documentIds: [
      'attention-all-you-need',
      'kp-language-models-few-shot-learners-2020',
      'kp-evaluating-large-language-models-trained-2021',
      'kp-measuring-massive-multitask-language-understanding-2020',
      'kp-superintelligence-paths-dangers-strategies-2014',
      'adam-paper',
      'kp-bert-pre-training-deep-bidirectional-2019',
      'human-preferences-paper',
      'kp-language-models-unsupervised-multitask-learners-2019',
      'instructgpt-paper',
      'aghion-jones-jones-2017-ai-and-economic-growth',
      'ai-positive-negative-factor-global-risk',
      'kp-improving-language-understanding-by-generative-2018',
      'scaling-laws',
      'kp-ai-risk-management-framework-2023',
      'concrete-problems-paper',
      'deepseek-r1-report',
      'compute-optimal-language-models',
      'kp-exploring-limits-transfer-learning-unified-2019',
      'kp-hellaswag-can-machine-really-finish-2019',
      'kp-opportunities-risks-foundation-models-2021',
      'kp-basic-ai-drives-2008',
      'autor-2015-why-are-there-still-so-many-jobs',
      'kp-gpt-4-technical-report-2023',
      'kp-livecodebench-holistic-contamination-free-evaluation-2024',
      'kp-measuring-mathematical-problem-solving-math-2021',
      'kp-program-synthesis-large-language-models-2021',
      'ppo-paper',
      'kp-switch-transformers-scaling-trillion-parameter-2021',
      'kp-training-helpful-harmless-assistant-reinforcement-2022',
      'kp-training-verifiers-solve-math-word-2021',
      'kp-zero-memory-optimizations-toward-training-2019',
      'debate-paper',
      'kp-algorithms-inverse-reinforcement-learning-2000',
      'nordhaus-2015-economic-singularity',
      'kp-challenging-big-bench-tasks-whether-2022',
      'kp-constitutional-ai-harmlessness-from-ai-2022',
      'kp-deep-contextualized-word-representations-2018',
      'kp-imagenet-classification-deep-convolutional-neural-2012',
      'kp-llama-2-open-foundation-fine-2023',
      'kp-megatron-lm-training-multi-billion-2019',
      'kp-mmlu-pro-more-robust-challenging-2024',
      'kp-natural-questions-benchmark-question-answering-2019',
      'kp-neural-machine-translation-rare-words-2015',
      'kp-robots-jobs-evidence-from-us-2019',
      'acemoglu-restrepo-2016-race-between-machine-and-man',
      'kp-think-you-have-solved-question-2018',
      'kp-triviaqa-large-scale-distantly-supervised-2017',
      'kp-adversarial-winograd-schema-challenge-at-2019',
      'kp-boolq-exploring-surprising-difficulty-natural-2019',
      'kp-c-eval-multi-level-multi-2023',
      'kp-chain-thought-prompting-elicits-reasoning-2022',
      'kp-cmmlu-measuring-massive-multitask-language-2023',
      'kp-decoupled-weight-decay-regularization-2017',
      'kp-deep-residual-learning-image-recognition-2015',
      'hanson-economic-growth-given-machine-intelligence',
      'kp-ethical-social-risks-harm-from-2021',
      'kp-gpipe-efficient-training-giant-neural-2018',
      'kp-gpqa-graduate-level-google-proof-2023',
      'kp-gshard-scaling-giant-models-conditional-2020',
      'kp-guided-cost-learning-deep-inverse-2016',
      'kp-human-level-control-through-deep-2015',
      'kp-humanity-s-last-exam-2025',
      'kp-instruction-following-evaluation-large-language-2023',
      'kp-lamda-language-models-dialog-applications-2022',
      'kp-mastering-game-go-deep-neural-2016',
      'kp-mathvista-evaluating-mathematical-reasoning-foundation-2023',
      'kp-palm-scaling-language-modeling-pathways-2022',
      'kp-piqa-reasoning-about-physical-commonsense-2019',
      'kp-race-large-scale-reading-comprehension-2017',
      'kp-roberta-robustly-optimized-bert-pretraining-2019',
      'kp-roformer-enhanced-transformer-rotary-position-2021',
      'reward-modeling-paper',
      'kp-scaling-language-models-methods-analysis-2021',
      'kp-self-consistency-improves-chain-thought-2022',
      'good-1965',
      'amplification-paper',
      'kp-alignment-problem-from-deep-learning-2022',
      'frey-osborne-2013-future-of-employment',
      'acemoglu-restrepo-2018-race-between-man-and-machine',
      'kp-truthfulqa-measuring-how-models-mimic-2021',
    ],
  },
  basis2: {
    index: 'Semantic Scholar',
    query:
      '"machine learning" | "neural network" | "neural networks" | "deep learning" | "reinforcement learning" | "language model" | "language models"',
    filters:
      'fieldsOfStudy=Computer Science; publicationTypes=JournalArticle,Conference; sort=citationCount:desc',
    retrievedAt: '2026-10-28',
    definition:
      'The most cited machine-learning papers in the index that basis 1 does not hold, as the index counts citations on the retrieval date. The count measures citations in that index, not quality or influence.',
    papers: [
      { documentId: 'kp-random-forests-2001', rank: 4, citationCount: 127570 },
      {
        documentId: 'kp-faster-r-cnn-towards-real-2015',
        rank: 7,
        citationCount: 76824,
      },
      {
        documentId: 'kp-xgboost-scalable-tree-boosting-system-2016',
        rank: 9,
        citationCount: 64954,
      },
      {
        documentId: 'kp-gradient-based-learning-applied-document-1998',
        rank: 10,
        citationCount: 63607,
      },
      {
        documentId: 'kp-you-only-look-once-unified-2015',
        rank: 12,
        citationCount: 49196,
      },
      {
        documentId: 'kp-going-deeper-convolutions-2014',
        rank: 13,
        citationCount: 48393,
      },
      {
        documentId: 'batch-normalization-paper',
        rank: 14,
        citationCount: 48185,
      },
      {
        documentId: 'kp-dropout-simple-way-prevent-neural-2014',
        rank: 17,
        citationCount: 44812,
      },
      {
        documentId: 'kp-unified-approach-interpreting-model-predictions-2017',
        rank: 18,
        citationCount: 44356,
      },
      {
        documentId:
          'kp-semi-supervised-classification-graph-convolutional-2016',
        rank: 22,
        citationCount: 38073,
      },
      {
        documentId: 'kp-squeeze-excitation-networks-2017',
        rank: 23,
        citationCount: 37490,
      },
      {
        documentId: 'kp-ssd-single-shot-multibox-detector-2015',
        rank: 25,
        citationCount: 36588,
      },
      {
        documentId: 'kp-efficient-estimation-word-representations-vector-2013',
        rank: 26,
        citationCount: 35395,
      },
      {
        documentId: 'kp-grad-cam-visual-explanations-from-2016',
        rank: 30,
        citationCount: 30631,
      },
      {
        documentId: 'kp-neural-machine-translation-by-jointly-2014',
        rank: 31,
        citationCount: 30288,
      },
      {
        documentId: 'kp-rich-feature-hierarchies-accurate-object-2013',
        rank: 33,
        citationCount: 29715,
      },
      {
        documentId: 'kp-graph-attention-networks-2017',
        rank: 34,
        citationCount: 29243,
      },
      {
        documentId: 'kp-communication-efficient-learning-deep-networks-2016',
        rank: 35,
        citationCount: 28206,
      },
      {
        documentId: 'kp-learning-phrase-representations-using-rnn-2014',
        rank: 36,
        citationCount: 28132,
      },
      {
        documentId: 'kp-distilling-knowledge-neural-network-2015',
        rank: 37,
        citationCount: 27137,
      },
      {
        documentId:
          'kp-efficientnet-rethinking-model-scaling-convolutional-2019',
        rank: 38,
        citationCount: 27104,
      },
      {
        documentId: 'kp-cbam-convolutional-block-attention-module-2018',
        rank: 39,
        citationCount: 26721,
      },
      {
        documentId:
          'kp-mobilenets-efficient-convolutional-neural-networks-2017',
        rank: 40,
        citationCount: 26492,
      },
      {
        documentId: 'kp-why-should-i-trust-you-2016',
        rank: 42,
        citationCount: 25114,
      },
      {
        documentId: 'kp-lora-low-rank-adaptation-large-2021',
        rank: 43,
        citationCount: 24949,
      },
      {
        documentId: 'kp-explaining-harnessing-adversarial-examples-2014',
        rank: 45,
        citationCount: 23499,
      },
      {
        documentId: 'kp-sequence-sequence-learning-neural-networks-2014',
        rank: 48,
        citationCount: 22572,
      },
      { documentId: 'llama-paper', rank: 50, citationCount: 22221 },
      {
        documentId: 'kp-deeplab-semantic-image-segmentation-deep-2016',
        rank: 51,
        citationCount: 21861,
      },
      {
        documentId: 'kp-delving-deep-into-rectifiers-surpassing-2015',
        rank: 53,
        citationCount: 21178,
      },
      {
        documentId: 'kp-unreasonable-effectiveness-deep-features-as-2018',
        rank: 54,
        citationCount: 21014,
      },
    ],
  },
} as const;
