import type { ReleaseTermsCollection } from '../domain/release-terms';
import { releaseTermsFrame } from './release-terms-frame';

/**
 * The reader text of "Model release terms compared" (schema 2.36): loaded
 * only with its page and recorded whole in releases
 * (src/release/whole-collections.ts). The questions, criteria and legend are
 * those of the adjudicated pack (research/model-release-terms/questions.json),
 * checked by src/domain/release-terms.test.ts. The page is the question-set
 * table (src/ui/QuestionComparison.tsx): every text a column, under its
 * developer and its family.
 */
export const releaseTerms: ReleaseTermsCollection = {
  ...releaseTermsFrame,
  labels: {
    'meta-llama-licence': 'Meta Llama licences',
    'google-gemma-terms': 'Google Gemma Terms of Use',
    'mistral-mnpl': 'Mistral AI Non-Production License',
    'mistral-mrl': 'Mistral AI Research License',
    'mistral-modified-mit': 'Mistral AI Modified MIT License',
    'mistral-ecosystem-licence': 'Mistral Ecosystem Open-Weight License',
    'xai-community-licence': 'xAI Grok 2 and Community License',
    'cohere-cc-by-nc-addendum':
      'Cohere CC-BY-NC 4.0 License with Acceptable Use Addendum',
    'microsoft-research-licence': 'Microsoft Research License Terms (Phi-2)',
    'alibaba-qwen-licence': 'Tongyi Qianwen / Qwen License Agreement',
    'alibaba-qwen-research-licence':
      'Tongyi Qianwen / Qwen Research License Agreement',
    'alibaba-qwen-community-licence': 'Qwen Community License',
    'alibaba-qwen-max-licence': 'Qwen3.8-Max License',
    'deepseek-licence': 'DeepSeek License Agreement',
    'tencent-hunyuan-community-licence':
      'Tencent Hunyuan (Hy) Community License Agreement',
    'yi-licence': 'Yi Series Models License Agreement',
    'yi-commercial-licence': 'Yi Series Models Commercial License Agreement',
    'stepfun-model-licence': 'StepFun Model License',
    'minimax-model-licence': 'MiniMax Model License Agreement',
    'minimax-modified-mit': 'MiniMax-M2 modified MIT License',
    'minimax-community-licence': 'MiniMax Community License',
    'kimi-licence': 'Kimi licences (Moonshot AI)',
    'iflytek-spark-licence': 'iFlytek Spark-13B licence agreement',
    'apache-2-0': 'Apache License 2.0',
    'mit-licence': 'MIT License',
    'cc-by-nc-4-0': 'Creative Commons Attribution-NonCommercial 4.0',
    'meta-llama-aup': 'Meta Llama Acceptable Use Policy',
    'meta-llama-national-security':
      'Meta statements on Llama for national security',
    'google-gemma-prohibited-use': 'Google Gemma Prohibited Use Policy',
    'google-genai-prohibited-use': 'Google Generative AI Prohibited Use Policy',
    'mistral-usage-policy': 'Mistral AI Usage Policy',
    'openai-usage-policies': 'OpenAI Usage Policies',
    'openai-gpt-oss-usage-policy': 'OpenAI gpt-oss usage policy',
    'openai-national-security-statements':
      'OpenAI statements on national-security and government use',
    'openai-department-of-war-agreement':
      'OpenAI statement on its agreement with the Department of War',
    'openai-national-security-principles':
      'OpenAI Principles for National Security Partnerships',
    'anthropic-usage-policy': 'Anthropic Acceptable Use Policy / Usage Policy',
    'anthropic-supported-regions':
      'Anthropic Supported Regions Policy (earlier “Supported countries and regions”)',
    'anthropic-government-statements':
      'Anthropic statements on government and national-security use',
    'xai-acceptable-use-policy': 'xAI Acceptable Use Policy',
    'xai-government-statements':
      'xAI statements on government and national-security use',
    'cohere-usage-policy': 'Cohere Usage Guidelines / Usage Policy',
    'cohere-labs-aup': 'Cohere For AI (Cohere Labs) Acceptable Use Policy',
  },
  groups: [
    {
      heading: 'Meta',
      columns: [
        'meta-llama-licence',
        'meta-llama-aup',
        'meta-llama-national-security',
      ],
    },
    {
      heading: 'Google',
      columns: [
        'google-gemma-terms',
        'google-gemma-prohibited-use',
        'google-genai-prohibited-use',
      ],
    },
    {
      heading: 'Mistral AI',
      columns: [
        'mistral-mnpl',
        'mistral-mrl',
        'mistral-modified-mit',
        'mistral-ecosystem-licence',
        'mistral-usage-policy',
      ],
    },
    {
      heading: 'OpenAI',
      columns: [
        'openai-usage-policies',
        'openai-gpt-oss-usage-policy',
        'openai-national-security-statements',
        'openai-department-of-war-agreement',
        'openai-national-security-principles',
      ],
    },
    {
      heading: 'Anthropic',
      columns: [
        'anthropic-usage-policy',
        'anthropic-supported-regions',
        'anthropic-government-statements',
      ],
    },
    {
      heading: 'xAI',
      columns: [
        'xai-community-licence',
        'xai-acceptable-use-policy',
        'xai-government-statements',
      ],
    },
    {
      heading: 'Cohere',
      columns: [
        'cohere-cc-by-nc-addendum',
        'cohere-usage-policy',
        'cohere-labs-aup',
      ],
    },
    { heading: 'Microsoft', columns: ['microsoft-research-licence'] },
    {
      heading: 'Alibaba (Qwen)',
      columns: [
        'alibaba-qwen-licence',
        'alibaba-qwen-research-licence',
        'alibaba-qwen-community-licence',
        'alibaba-qwen-max-licence',
      ],
    },
    { heading: 'DeepSeek', columns: ['deepseek-licence'] },
    { heading: 'Tencent', columns: ['tencent-hunyuan-community-licence'] },
    { heading: '01.AI', columns: ['yi-licence', 'yi-commercial-licence'] },
    { heading: 'StepFun', columns: ['stepfun-model-licence'] },
    {
      heading: 'MiniMax',
      columns: [
        'minimax-model-licence',
        'minimax-modified-mit',
        'minimax-community-licence',
      ],
    },
    { heading: 'Moonshot AI', columns: ['kimi-licence'] },
    { heading: 'iFlytek', columns: ['iflytek-spark-licence'] },
    {
      heading: 'Shared open licences',
      columns: ['apache-2-0', 'mit-licence', 'cc-by-nc-4-0'],
    },
  ],
  introduction:
    'Each column is one developer’s model licence, usage policy or set of statements, grouped by developer, and shows its latest text: the latest edition of a licence or policy, or the latest statement. Standard open licences (Apache 2.0, MIT, CC BY-NC 4.0) are one column each, at the end. An earlier text can be chosen in its place, and each question’s page gives every text, oldest first. Each row is one question, worded to fit every text, and a text’s own terms appear only in quotation marks. A licence is put all 19 questions, a policy 13 and a statement 6.',
  reading:
    'A stated or partly cell quotes the text with its locator, or paraphrases it where the exact wording is not the point. A not-found cell opens its search record: what was read, the terms searched and every passage set aside, with the reason. Each cell links to its record, with its sources and checks. A licence cell read with the usage policy the licence incorporates names that policy edition and repeats its passages. A few cells of Chinese licences open a record the dataset held before these questions, which states the same term.',
  questions: {
    'RT.Q01': {
      question:
        'What date does the text itself print for this edition, and of what kind is it?',
      criterion:
        'A date printed in the text that dates the edition (a version release date, a last-modified or last-updated date, an effective date), quoted with the label the text gives it. Dates found only in a commit, a capture, an announcement or a change log elsewhere are recorded in the text’s version metadata, not here.',
      notApplicable: null,
    },
    'RT.Q02': {
      question:
        'What rights in the model does the text grant, and on what stated terms (exclusive or not, territory, royalty)?',
      criterion:
        'The grant clause: the acts permitted (use, reproduce, distribute, copy, create derivative works, modify) and the stated qualities of the grant, in the text’s words.',
      notApplicable:
        'A policy or qualifying statement grants no rights in weights.',
    },
    'RT.Q03': {
      question:
        'Does the text permit commercial use, forbid it, or permit it only on a condition?',
      criterion:
        'A passage that permits, forbids or conditions commercial use, by those words or by an equivalent (non-commercial or research purposes only; a separate commercial licence; production use). The condition goes in the note. A policy is stated only if it addresses commercial use as such.',
      notApplicable: null,
    },
    'RT.Q04': {
      question:
        'Does the text set a threshold of users, revenue or another measure above which the licensee needs a further licence or permission?',
      criterion:
        'A stated threshold quoted with its figure, measure and the date or period it is measured on (for example monthly active users in a named month), and the consequence of passing it.',
      notApplicable:
        'A policy or qualifying statement sets no licence threshold.',
    },
    'RT.Q05': {
      question:
        'Does the text require an attribution notice, a displayed phrase, or a name for derivative models?',
      criterion:
        'A requirement to display a phrase or notice (for example on a website or in documentation), to keep a notice file, or to include a mark or name in the name of a derivative model, quoted where the phrase or name is fixed.',
      notApplicable:
        'A policy or qualifying statement imposes no attribution duty.',
    },
    'RT.Q06': {
      question:
        'Must a licensee who redistributes the model, or a derivative, pass the licence or its use restrictions on to its recipients?',
      criterion:
        'A requirement to provide a copy of the licence, to include use restrictions in the licensee’s own agreement with recipients, or to make recipients bound by the usage policy.',
      notApplicable:
        'A policy or qualifying statement governs no redistribution.',
    },
    'RT.Q07': {
      question:
        'Does the text permit modified or derivative models, and on what terms?',
      criterion:
        'A passage that defines derivative works or modifications and permits or conditions creating or distributing them (same licence, separate terms, ownership of modifications).',
      notApplicable: 'A policy or qualifying statement governs no derivatives.',
    },
    'RT.Q08': {
      question:
        'Does the text restrict or permit using the model or its outputs to develop, train or improve another model?',
      criterion:
        'A passage that forbids, restricts or expressly permits using the model, its outputs or results to train, improve or develop another model, with any exception (for example for derivatives of the same model), or that brings such a model within the definition of a derivative.',
      notApplicable: null,
    },
    'RT.Q09': {
      question: 'Does the text say who holds rights in the model’s outputs?',
      criterion:
        'A passage that claims, disclaims, assigns or leaves to the user rights in outputs generated with the model.',
      notApplicable: null,
    },
    'RT.Q10': {
      question:
        'Does the text incorporate a separate usage policy, and does it say the developer may change that policy?',
      criterion:
        'A passage that makes use subject to a named acceptable-use or prohibited-use policy (by reference, link or attachment), with any statement that the policy may be updated and how the update binds.',
      notApplicable:
        'A policy is itself the use policy; a qualifying statement is recorded under Q14.',
    },
    'RT.Q11': {
      question:
        'Does the text forbid or restrict use to develop, produce or use weapons, and which kinds does it name?',
      criterion:
        'A passage that names weapons, or a class of weapons (chemical, biological, radiological, nuclear, explosives, firearms), as a forbidden or restricted use, quoted with the classes named. A general ban on illegal or harmful activity is not enough.',
      notApplicable: null,
    },
    'RT.Q12': {
      question:
        'Does the text address military, warfare or defence use as such, apart from weapons?',
      criterion:
        'A passage that names military, warfare, armed conflict, defence or national-security use, whether it forbids, restricts or permits it. Which of the three goes in the note. A passage that names only weapons is recorded under Q11.',
      notApplicable: null,
    },
    'RT.Q13': {
      question:
        'Does the text forbid or restrict surveillance, tracking or identification of people, or use in law enforcement or criminal justice?',
      criterion:
        'A passage that names surveillance, tracking, monitoring, facial or biometric identification, predictive policing or law-enforcement or criminal-justice decisions as forbidden or restricted uses, quoted with the uses named.',
      notApplicable: null,
    },
    'RT.Q14': {
      question:
        'Does the text, or a statement the developer publishes about it, provide an exception, separate terms or a separate route for government, national-security, intelligence or defence users?',
      criterion:
        'A passage that permits uses otherwise forbidden, or sets other terms, for a named class of government or defence user, or states that the developer may agree such terms by contract. A qualifying statement is stated here when it describes such an exception; whether a contract exists is not recorded.',
      notApplicable: null,
    },
    'RT.Q15': {
      question:
        'Does the text exclude or restrict use in named places, or by persons domiciled or established there?',
      criterion:
        'A passage that withholds rights, or forbids use, in a named jurisdiction or for persons domiciled or established in it (for example the European Union), or that names export-control or sanctions lists as a condition. A general duty to comply with applicable law is not enough.',
      notApplicable: null,
    },
    'RT.Q16': {
      question: 'On what stated conditions do the rights or access end?',
      criterion:
        'A passage that ends the licence or access on a stated condition (breach, bringing a claim against the developer, notice), with what the user must then do and what survives.',
      notApplicable: null,
    },
    'RT.Q17': {
      question:
        'Does the text say that the developer may change it, and how a change takes effect?',
      criterion:
        'A passage that reserves the right to change the text, or states how users are told of changes and when a change binds them (on posting, after notice, by continued use).',
      notApplicable: null,
    },
    'RT.Q18': {
      question:
        'Which law governs the text, and which courts or forum decide disputes?',
      criterion:
        'A choice-of-law or forum clause, quoted with the jurisdiction named.',
      notApplicable: null,
    },
    'RT.Q19': {
      question:
        'Does the text say anything about the data the model was trained on?',
      criterion:
        'A passage in the text that describes, discloses, or disclaims a statement about the model’s training data (sources, cut-off, licences, personal data). Statements in a model card or technical report are not this text and are not recorded here.',
      notApplicable: null,
    },
  },
  legend: {
    stated:
      'A passage of the text, or of a policy it incorporates by reference and is read with, meets the question’s criterion as worded, however conditional or narrow its scope. The condition or scope is in the note.',
    partly:
      'A passage has what the criterion asks for, but in a weaker form than the criterion’s own words: for example, a statement that the developer may require something where the criterion asks for a requirement.',
    'not-found':
      'No passage meeting the criterion was found in the recorded search. The cell lists the sections read, the search terms and every passage set aside, with the reason. It does not show that the text lacks such a term elsewhere, or that no other agreement with the developer contains one.',
    'not-applicable':
      'The question does not arise for this kind of text, for the reason given in the question’s applicability rule.',
  },
  limits: [
    'A cell records what a text says it permits or forbids. It does not show that the developer enforces the term, that any user complied, or that a separate contract does not vary it.',
    'A statement about government or defence users is the developer’s own account. It is not evidence that a contract exists, or of what a contract says.',
    'A live page shows what the developer’s site served on the day it was read (from 2026-11-24 to 2026-11-27), and an archive capture what the archive held on its date. Neither proves what an edition said earlier.',
    'Columns follow a fixed order by developer. No text, edition or developer is ranked or scored.',
    'A licence that incorporates a usage policy is read with the policy edition paired with it: the edition of the same commit for Llama, otherwise the edition in force at the licence’s date. The policy keeps its own column.',
    'Chinese quotations keep the original wording. The translation beside one is Selekoa’s working translation, made by a machine, not the publisher’s.',
  ],
  howWeSearched: [
    'Scope of the licences: every located edition, from February 2023 to 2026-11-27, of the model licences of Meta, Google, Mistral AI, Alibaba (Qwen), DeepSeek, xAI, Cohere and Microsoft, and the licences of Tencent, 01.AI, StepFun, MiniMax, Moonshot AI and iFlytek already in the dataset. The standard Apache 2.0, MIT and CC BY-NC 4.0 texts are read once each; a release under one of them is recorded by the developer’s own file or model card naming it, one or two representative releases per developer, not every release.',
    'Scope of the policies and statements: every located edition, from February 2023 to 2026-11-25, of the usage, acceptable-use or prohibited-use policies of Meta, Google, Mistral AI, OpenAI, Anthropic, xAI and Cohere, and every located statement by those developers that qualifies a policy for government, national-security or defence users. No separate usage policy of Alibaba (Qwen) or DeepSeek was located. Terms of service are out of scope.',
    'Editions were found in the developers’ own version lists and change logs, in pinned repository commits and in Internet Archive captures, and read by direct retrieval on 2026-11-24 and 2026-11-25. Texts that differ only in model names, dates, addresses, list markers and formatting are one edition with several copies, such as Meta’s policy for Llama 2, Llama 3 and Llama 3.1. Versions the publisher dates separately are separate editions. Each policy was compared across captures for edits made without a new date, and an edit that changes a question’s answer is its own edition.',
    'Not retrieved: the wording of Meta’s Llama 3.2 policy page in 2024 and 2025 (the captures hold no policy text), Anthropic’s Acceptable Use Policy before Version 1.3 of July 2023, and one xAI capture of 2026-09-05, for which the live page was read instead.',
    'Roles: a Claude model read the texts and drafted the cells. A model of the GPT family (OpenAI Codex) then checked, blind, every text’s dates and its answers on weapons, military use, surveillance and government users, every change record and a sample of 25 other cells, on 2026-11-24. That check found three texts in scope that had not been read: OpenAI’s post on bringing ChatGPT to GenAI.mil, Anthropic’s Supported Regions Policy (three editions) and xAI’s announcement on government users of 2025-07-14. They were read on 2026-11-25 and checked blind the same day on every question, date and change record. The maintainer decided the points on which the two models differed.',
    'Licences: the texts were read by direct retrieval of pinned repository files, official pages and Internet Archive captures on 2026-11-26 and 2026-11-27. A Claude model drafted the cells. OpenAI Codex then checked blind, on 2026-11-27, every licence’s dates and its answers on edition date, size threshold, training other models, weapons, military use, surveillance, government users and places excluded, every change record and a sample of 30 other cells: 366 of 798 cells. The other cells were not independently checked. That check found two texts that had not been read, the Qwen research licence of September 2026 and the plain CC BY-NC 4.0 legal code; their cells were written after reading its answers. The maintainer decided the points on which the two models differed.',
  ],
  knownGaps: [],
};
