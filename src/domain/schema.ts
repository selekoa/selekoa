import { z } from 'zod';
import {
  predicates,
  propositionStances,
  topics,
  type Predicate,
} from './predicates';
import {
  comparisonKey,
  facetById,
  isComparisonKey,
} from './framework-comparison';
import {
  cardFacetById,
  cardFacetKey,
  cardFacetKind,
  isCardFacetKey,
} from './model-cards';
import { isLawFacetKey, lawFacetById, lawFacetKey } from './law-questions';
import {
  isReleaseTermsFacetKey,
  releaseTermsFacetById,
  releaseTermsFacetKey,
  releaseTermsTextKind,
} from './release-terms-questions';
import {
  horizonKinds,
  normaliseWords,
  occasionKinds,
  predictionDisputes,
  predictionForms,
  predictionVerdictWords,
  predictorKinds,
  quotedFragments,
  unquoted,
  yearHorizonKinds,
} from './prediction-fields';

const id = z.string().regex(/^[a-z][a-z0-9-]+$/);
const text = z.string().trim().min(1);
const httpUrl = z
  .url()
  .refine(
    (s) => /^https?:\/\//.test(s),
    'Only HTTP(S) source URLs are allowed',
  );

// Precision is retained in the stored string; unknown month/day are never invented.
export const historicalDate = z
  .string()
  .regex(/^\d{4}(-\d{2}(-\d{2})?)?$/)
  .refine((s) => {
    const [year, month = 1, day = 1] = s.split('-').map(Number);
    const d = new Date(Date.UTC(year, month - 1, day));
    return (
      year >= 1000 &&
      d.getUTCFullYear() === year &&
      d.getUTCMonth() === month - 1 &&
      d.getUTCDate() === day
    );
  }, 'Invalid calendar date');
const checkDate = z.iso.date();
// BCP 47 language tag in canonical form with an ISO 639 primary language,
// for example "en", "zh-Hans", "zh-Hant".
const languageTag = z.string().refine((s) => {
  if (!/^[a-z]{2,3}(-|$)/.test(s)) return false;
  try {
    return Intl.getCanonicalLocales(s)[0] === s;
  } catch {
    return false;
  }
}, 'Language must be a canonical BCP 47 tag');
const wordCount = (s: string) => s.trim().split(/\s+/).length;
const monthNames = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
/** Days written out in a passage, as in “2 August 2025”, as ISO dates. */
const quotedDays = (passage: string) =>
  [
    ...passage.matchAll(
      new RegExp(`\\b(\\d{1,2}) (${monthNames.join('|')}) (\\d{4})\\b`, 'g'),
    ),
  ].map(
    ([, day, month, year]) =>
      `${year}-${String(monthNames.indexOf(month) + 1).padStart(2, '0')}-${day.padStart(2, '0')}`,
  );
/**
 * Quoted words allowed from one document (each edition counts separately) of
 * the given length (maintainer decision of 2026-10-15): about 10% under 2,000
 * words; otherwise 400 words or 5% of the document, whichever is larger, and
 * never more than 800.
 */
export const maxQuotedWords = (documentWords: number) =>
  documentWords < 2000
    ? Math.floor(documentWords / 10)
    : Math.min(800, Math.max(400, Math.floor(documentWords / 20)));
/**
 * Under 2,000 words, one complete sentence of up to 25 words may be quoted
 * where 10% would leave a misleading fragment: the source's only quoted
 * passage, ending in sentence punctuation (2026-10-15). A one-sentence post
 * quoted whole is complete without final punctuation: the passage is then
 * the whole document (maintainer decision 7 of 2026-11-17).
 */
export const shortTextSentenceWords = 25;
export const withinQuotationLimit = (
  documentWords: number,
  passages: readonly string[],
) => {
  const unique = [
    ...new Set(passages.map((p) => p.trim().replace(/\s+/g, ' '))),
  ];
  const total = unique.reduce((n, p) => n + wordCount(p), 0);
  if (total <= maxQuotedWords(documentWords)) return true;
  return (
    documentWords < 2000 &&
    unique.length === 1 &&
    total <= shortTextSentenceWords &&
    (/[.!?][’”'")\]]*$/.test(unique[0]) || total === documentWords)
  );
};
const waybackTimestamp =
  /^https:\/\/web\.archive\.org\/web\/(\d{4})(\d{2})(\d{2})\d{0,8}\//;

// Bounds are used only to reject impossible ordering; stored precision is unchanged.
function dateBoundary(value: string, latest: boolean): number {
  const [year, suppliedMonth, suppliedDay] = value.split('-').map(Number);
  const month = suppliedMonth ?? (latest ? 12 : 1);
  const day =
    suppliedDay ??
    (latest ? new Date(Date.UTC(year, month, 0)).getUTCDate() : 1);
  return Date.UTC(year, month - 1, day);
}

/** Roles a text holds for a proposition across the located texts (schema 2.11). */
/** Schema 2.21: what a capacity or power figure measures, as its source says. */
export const quantityMeasures = [
  'it_capacity',
  'facility_power',
  'grid_connection',
  'generation_capacity',
  'contracted_energy',
  'chips',
  'not_stated',
] as const;
/** Schema 2.21: kinds of stated dates (targets, deadlines, terms). */
export const statedDateKinds = [
  'target_operation',
  'target_completion',
  'construction_start_target',
  'delivery_target',
  'launch_target',
  'deadline',
  'contract_term',
  'construction_start_stated',
  'operational_stated',
] as const;
export const thoughtRoles = [
  'earliest-located',
  'earliest-located-term',
  'articulation',
  'most-developed',
  'contesting',
  'context',
  // Schema 2.12: a later restatement of a point the same author made before.
  'later-restatement',
  // Schema 2.13: the earliest located record among tier-2 texts, in a
  // collection that sorts its texts into tiers; shown beside the tier-1 role.
  'earliest-located-tier-2',
] as const;
export type ThoughtRole = (typeof thoughtRoles)[number];
/**
 * Schema 2.28. The earliest located headlines a proposition can show "under
 * re-check": the articulation's, the contesting text's and the usual name's.
 */
export const recheckHeadlines = [
  'earliest-located',
  'earliest-located-contesting',
  'earliest-located-term',
] as const;
export type RecheckHeadline = (typeof recheckHeadlines)[number];
type Stance = (typeof propositionStances)[keyof typeof propositionStances];
/** Roles each kind of proposition record may hold, and the one it must hold. */
const allowedRoles: Record<Stance, readonly ThoughtRole[]> = {
  articulates: [
    'earliest-located',
    'earliest-located-term',
    'articulation',
    'most-developed',
    'later-restatement',
    'earliest-located-tier-2',
  ],
  // Schema 2.12: a contesting record can be the earliest located one.
  contests: [
    'contesting',
    'earliest-located',
    'earliest-located-term',
    'later-restatement',
    'earliest-located-tier-2',
  ],
  bears_on: ['context', 'earliest-located-term', 'later-restatement'],
};
const mainRoles: Record<Stance, readonly ThoughtRole[]> = {
  articulates: [
    'earliest-located',
    'articulation',
    'most-developed',
    'earliest-located-tier-2',
  ],
  contests: ['contesting'],
  bears_on: ['context'],
};
/** The register of the passage a proposition record rests on (schema 2.11). */
export const registers = [
  'nonfiction',
  'fiction',
  'satirical',
  'dream',
  'relay',
] as const;
export type Register = (typeof registers)[number];
/**
 * How a contesting record engages the proposition (schema 2.12): its message
 * or dialogue turn gives a reason against a premise, or it states the
 * contrary conclusion only.
 */
export const engagements = ['engages-premise', 'contrary-only'] as const;
export type Engagement = (typeof engagements)[number];
/**
 * A source tier (schema 2.13), for a collection that sorts its texts by who
 * wrote them and in which form: tier 1 or tier 2 under the collection's own
 * rule, which the basis applies to the text.
 */
export const tiers = [1, 2] as const;
/** Records that may keep the activity stage `announced` (schema 2.15). */
const announcedStagePredicates = new Set<string>([
  'held_role',
  'co_founded',
  'departure_announced',
  'unit_of',
  'acquired',
  'combined_into',
  'licensing_hiring_agreement',
  'unit_disbanded',
  // Schema 2.19: an announced revocation or rescission, not yet formalised.
  'revoked',
  // Schema 2.23: a partnership as its parties announce it.
  'partnership_announced',
]);
/** Legislative and executive status records (schema 2.19). */
const statusPredicates = new Set<string>([
  'introduced',
  'passed',
  'vetoed',
  'revoked',
]);
export type Tier = (typeof tiers)[number];
/**
 * Schema 2.33. Who a text speaks for, in a collection that records it: the
 * institution that publishes it as its own, one official (a speech, remarks
 * or testimony), its staff authors (a working paper or staff note) or a
 * committee (a report issued in the committee's name).
 */
export const voices = [
  'institution',
  'official',
  'staff',
  'committee',
] as const;
export type Voice = (typeof voices)[number];
/**
 * Schema 2.26. How a naming record's use stands to its concept's criterion:
 * it meets it, it uses the name in another sense, or its sense could not be
 * checked (a title read only in an index).
 */
export const namingSenses = ['meets', 'other-sense', 'unverified'] as const;
/** Schema 2.26. A naming record is a use, or the earliest located use. */
export const namingRoles = ['use', 'earliest-located'] as const;
/** Schema 2.26. Kinds of defining statement about a family or a term. */
export const technicalKinds = [
  'definition',
  'description',
  'assessment',
  'method',
] as const;

export const entitySchema = z.strictObject({
  id,
  name: text,
  shortName: text.optional(),
  /** Person index form, "Family, Given"; a cataloguing convention, not a claim. */
  sortName: text.regex(/^[^,]+, [^,]+$/, 'Use "Family, Given" form').optional(),
  type: z.enum([
    'organisation',
    'person',
    'concept',
    'document',
    'infrastructure',
    'model',
    'public_body',
    'fund',
    // Schema 2.19: a state, keyed by its ISO 3166-1 alpha-2 code.
    'country',
  ]),
  subtype: text,
  aliases: z.array(text),
  /** Schema 2.19. A country's ISO 3166-1 alpha-2 code; its ID is `country-` and the code in lower case. */
  countryCode: z
    .string()
    .regex(/^[A-Z]{2}$/)
    .optional(),
  /**
   * Schema 2.19. The names an organisation or public body bore, each dated as
   * its source dates it, with the sources that name or announce it. A renaming
   * keeps one entity; the dates are of the names, not of any legal succession.
   */
  datedNames: z
    .array(
      z.strictObject({
        name: text,
        from: historicalDate.optional(),
        until: historicalDate.optional(),
        note: text,
        sourceIds: z.array(id).min(1),
      }),
    )
    .min(2)
    .optional(),
  // Schema 2.21. Where a site, campus or other infrastructure is, as its
  // sources word it: the country's ISO 3166-1 alpha-2 code, an admin area
  // and the place.
  location: z
    .strictObject({
      countryCode: z.string().regex(/^[A-Z]{2}$/),
      adminArea: text.optional(),
      place: text.optional(),
    })
    .optional(),
  // Schema 2.21. Who a source states operates or will operate the
  // infrastructure. Operation never implies ownership, and no operator is
  // inferred.
  operator: z
    .array(z.strictObject({ entityId: id, note: text }))
    .min(1)
    .optional(),
  description: text.max(600),
  sourceIds: z.array(id).min(1),
  externalIds: z.record(z.string(), text).optional(),
  documentVersion: z
    .strictObject({
      family: id,
      label: text,
      publisherId: id,
      publishedAt: historicalDate.optional(),
      effectiveAt: historicalDate.optional(),
      revisedAt: historicalDate.optional(),
      dateNote: text,
    })
    .optional(),
  // A proposition that texts articulate, contest or bear on (schema 2.11): its
  // code in the collection, the one criterion texts are classified against and
  // its usual names, if any.
  proposition: z
    .strictObject({
      // A letter suffix (M06a, M06b) splits a proposition from schema 2.13.
      code: z.string().regex(/^[A-Z][0-9]+[a-z]?$/),
      criterion: text,
      terms: z.array(text),
      // Schema 2.16. An earliest located role that no articulation holds
      // for now, by a recorded decision, while a lead is checked. The reason
      // names the lead; validation then expects no holder in that tier.
      withheld: z
        .array(
          z.strictObject({
            role: z.enum(['earliest-located', 'earliest-located-tier-2']),
            reason: text,
            recordedAt: checkDate,
          }),
        )
        .min(1)
        .optional(),
      // Schema 2.28. An earliest located headline withdrawn by a recorded
      // decision while a re-check runs: the articulation's role, the
      // contesting text's role or the earliest located use of a usual name.
      // No record holds that role meanwhile; the re-check that sets the role
      // again removes the entry. The reason names the finding.
      underRecheck: z
        .array(
          z.strictObject({
            headline: z.enum(recheckHeadlines),
            reason: text,
            recordedAt: checkDate,
          }),
        )
        .min(1)
        .optional(),
      // Schema 2.29. No earliest located use of a usual name is headlined,
      // by a recorded decision: the usual names are ordinary phrases rather
      // than names of this proposition. The names stay listed; no record
      // holds the earliest-located-term role.
      noTermHeadline: z
        .strictObject({ reason: text, recordedAt: checkDate })
        .optional(),
    })
    .optional(),
  // Schema 2.26. A family of methods or a name (term) in the technical
  // history of machine intelligence: the one criterion naming records are
  // classified against, the usual names, and an earliest located use that no
  // record holds for now, by a recorded decision, while leads are read.
  naming: z
    .strictObject({
      kind: z.enum(['family', 'term']),
      criterion: text,
      terms: z.array(text).min(1),
      withheld: z
        .array(z.strictObject({ reason: text, recordedAt: checkDate }))
        .length(1)
        .optional(),
    })
    .optional(),
});

const timeSchema = z.discriminatedUnion('kind', [
  z.strictObject({
    kind: z.literal('event'),
    date: historicalDate,
    basis: z
      .enum([
        'publication',
        'effective',
        'revision',
        'announcement',
        'signature',
      ])
      .optional(),
    note: text,
  }),
  z.strictObject({
    kind: z.literal('snapshot'),
    date: historicalDate,
    note: text,
  }),
  z.strictObject({
    kind: z.literal('interval'),
    from: historicalDate.optional(),
    until: historicalDate.optional(),
    note: text,
  }),
  z.strictObject({ kind: z.literal('unknown'), note: text }),
]);
const objectSchema = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('entity'), entityId: id }),
  z.strictObject({
    kind: z.literal('literal'),
    value: z.union([text, z.number().finite()]),
    unit: text.optional(),
  }),
]);

export const claimSchema = z.strictObject({
  id,
  subject: id,
  predicate: z.enum(Object.keys(predicates) as [Predicate, ...Predicate[]]),
  object: objectSchema,
  topic: z.enum(topics),
  statement: text.max(800),
  time: timeSchema,
  // `posed` (schema 2.10): Selekoa frames the proposition as a question that
  // sources take positions on; no source is recorded as stating it as framed.
  derivation: z.enum(['explicit', 'inferred', 'posed']),
  resolution: z.enum(['supported', 'contested', 'unresolved']),
  inferenceRationale: text.optional(),
  editorialState: z.enum(['seed', 'accepted']),
  qualification: text,
  evidenceIds: z.array(id).min(1),
  recordedAt: checkDate,
  supersedes: id.optional(),
  attributes: z
    .strictObject({
      method: text.optional(),
      activityStage: z
        .enum(['proposed', 'announced', 'reported_performed'])
        .optional(),
      evaluatedSystem: text.optional(),
      activityScope: text.optional(),
      // Schema 2.22. One stated result of one evaluation, as the report that
      // ran or commissioned it gives it: what was measured, by what kind of
      // method, the result in the report's words, and the caveats the report
      // itself states. It is the report's statement, never a verified finding.
      evaluation: z
        .strictObject({
          what: text,
          how: text,
          result: text,
          caveats: text,
        })
        .optional(),
      // Schema 2.24. A document's own description of its contribution that
      // contains a claim of priority or novelty ("the first …"): the claim
      // is the document's, flagged so that it is shown as such.
      priorityClaim: z.literal(true).optional(),
      // Schema 2.25. The kind of an attributed credit: the citing document
      // builds on the work, attributes a term or concept to it, summarises
      // an argument or finding of it, or attributes it and disputes it.
      attribution: z
        .enum([
          'builds_on',
          'attributes_term',
          'summarises',
          'attributes_and_disputes',
        ])
        .optional(),
      transitionScope: z
        .enum(['separation_announcement', 'name_announcement'])
        .optional(),
      changeBasis: z
        .enum([
          'publisher_statement',
          'changelog',
          'document_comparison',
          'assessment',
        ])
        .optional(),
      // One framework provision, aligned across editions of a family by key.
      provision: z
        .strictObject({
          // Schema 2.18 adds the kinds of the paraphrased comparison
          // questions: risk domains, evaluation timing, reporting, revision.
          kind: z.enum([
            'threshold',
            'required_action',
            'decision_authority',
            'exception',
            'risk_domain',
            'evaluation_timing',
            'reporting',
            'revision',
            // Schema 2.20: what a document with an exact expression states
            // that is not one of the provision kinds above, such as a licence
            // term, a prospectus statement or a press release's account.
            'statement',
            // Schema 2.22: a date a text states for its own application, and
            // the standing a text claims for itself (voluntary or binding).
            'date',
            'standing',
            // Schema 2.30: what a model card discloses on one of the card
            // questions (src/domain/model-cards.ts); card cells only.
            'disclosure',
          ]),
          key: id,
          parties: z
            .array(
              z.strictObject({
                role: z.enum([
                  'decides',
                  'recommends',
                  'can_overrule',
                  'informed',
                  'consulted',
                ]),
                actor: text,
              }),
            )
            .min(1)
            .optional(),
          // Schema 2.17. A framework comparison cell: the edition-neutral
          // question (facet) the record answers for this edition, and for a
          // stated cell whether the passage meets the question's criterion as
          // worded, only in a weaker form (Rule B, 2026-10-27), or is a
          // recorded passage the comparison could not re-check.
          facet: z
            .strictObject({
              id: text,
              status: z.enum(['stated', 'partly', 'recorded']).optional(),
              // Schema 2.31. A law cell (src/domain/law-questions.ts) that
              // rests on a paraphrase with its locator, where quoting would
              // pass the source's quotation limit or the source's length is
              // not known: marked on the cell, so the page says so.
              paraphrased: z.literal(true).optional(),
            })
            .optional(),
          // Schema 2.19. A date the edition does not state but that follows
          // from a rule it states (such as entry into force on the twentieth
          // day after publication): the record is inferred, quotes the rule
          // and is dated by the computed date.
          computed: z.literal(true).optional(),
          // Schema 2.36. A release-terms cell on a licence that rests on the
          // usage-policy edition the licence incorporates by reference: that
          // edition's ID (src/domain/release-terms-questions.ts).
          readWith: id.optional(),
        })
        .optional(),
      // A control relation or restructuring step (schema 2.9): the right
      // held, if any, the instrument it operates through, and whether the
      // arrangement was planned, announced, agreed in principle or effective.
      control: z
        .strictObject({
          right: z
            .enum([
              'controls',
              'sole_member',
              'general_partner',
              'voting_control',
              'elects_directors',
              'appoints_directors',
              'removes_directors',
              'approves_amendments',
              'veto',
            ])
            .optional(),
          instrument: text,
          stage: z.enum([
            'planned',
            'announced',
            'agreed_in_principle',
            'effective',
          ]),
        })
        .optional(),
      // A signatory, refusal or explicit link to a commitment text or legal
      // obligation (schema 2.9). None of these is evidence of compliance.
      commitment: z
        .strictObject({
          stage: z.enum(['intent_announced', 'signed', 'listed']).optional(),
          scope: text.optional(),
          link: z
            .enum([
              'fulfils',
              'implements',
              'responds_to',
              'designated_under',
              'complies_with',
              'names',
            ])
            .optional(),
        })
        .optional(),
      // Schema 2.19. A document-level list of participants (signatories,
      // endorsers, attendees or reporting organisations): how many entries
      // the list has, and whether the source states that number or Selekoa
      // counted the entries. A listing is not a signature or compliance.
      listing: z
        .strictObject({
          count: z.number().int().positive(),
          countBasis: z.enum(['stated', 'counted']),
        })
        .optional(),
      // Schema 2.27. One listed entity's entry in a participant list (a
      // regulator's list of filed services, for example): the dataset
      // organisation, public body or country the record maps the listed name
      // to. Valid only on a participant list counted by Selekoa as one entry;
      // the record's qualification states the basis of the mapping. Being
      // listed is not approval, signature or compliance, and no ownership or
      // group structure follows from the mapping.
      listedEntity: id.optional(),
      role: text.optional(),
      // Schema 2.15. A reason for the recorded event as stated by the person
      // or organisation concerned: who stated it (an entity), a neutral
      // paraphrase, and the evidence passage it rests on. Never an inferred
      // motive; a statement that mentions it attributes it.
      statedReason: z
        .strictObject({ by: id, text: text.max(400), evidenceId: id })
        .optional(),
      transactionType: z
        .enum([
          'investment',
          'equity_investment',
          'convertible_debt',
          'funding_round',
          'venture_equity',
          'infrastructure_spend',
          'cloud_services',
          'compute_capacity',
          'hardware_deployment',
          'infrastructure_use',
        ])
        .optional(),
      relationshipContext: z.enum(['external', 'internal']).optional(),
      period: text.optional(),
      conditions: text.optional(),
      transactionStage: z
        .enum([
          'announced',
          'planned',
          'committed',
          'contracted',
          'invested',
          'closed',
          'paid',
          'purchased',
          'delivered',
          'deployed',
          'operational',
          'completed',
          'undisclosed',
          // Schema 2.21.
          'letter_of_intent',
          'term_sheet',
        ])
        .optional(),
      amount: z
        .strictObject({
          value: z.number().nonnegative().finite(),
          currency: z.string().regex(/^[A-Z]{3}$/),
          bound: z.enum([
            'exact',
            'up_to',
            'at_least',
            'approximate',
            'more_than',
            'less_than',
          ]),
          // Schema 2.21 adds `project` and `programme` spending as stated,
          // with the source's stated basis in `scopeNote`.
          scope: z.enum([
            'transaction',
            'round_total',
            'cumulative',
            'project',
            'programme',
          ]),
          scopeNote: text.optional(),
        })
        .optional(),
      // How a text stands to a proposition (schema 2.11): its roles across the
      // located texts, the register of the passage, the usual name it uses (for
      // the earliest-located-term role), a short qualifier, the element a
      // context record lacks, and dates other than the work's own: an earlier
      // claimed date that does not date the wording, and the later date from
      // which the quoted wording is attested.
      thought: z
        .strictObject({
          roles: z.array(z.enum(thoughtRoles)).min(1),
          register: z.enum(registers),
          term: text.optional(),
          qualifier: text.optional(),
          missing: text.optional(),
          claimed: z
            .strictObject({ date: historicalDate, note: text })
            .optional(),
          attested: z
            .strictObject({ date: historicalDate.optional(), note: text })
            .optional(),
          // Schema 2.12. For a contesting record: whether its message or
          // dialogue turn gives a reason against a premise, with a
          // one-sentence rationale.
          engagement: z
            .strictObject({ kind: z.enum(engagements), rationale: text })
            .optional(),
          // Schema 2.12. The author reports an earlier belief of their own.
          // The record is dated by the report; `from` and `until` date the
          // belief reported, which never decides earliest located.
          retrospective: z
            .strictObject({
              from: historicalDate.optional(),
              until: historicalDate.optional(),
              note: text,
            })
            .optional(),
          // Schema 2.13. The text's tier under the collection's rule, with
          // the one-line basis that applies the rule to it.
          tier: z
            .strictObject({
              value: z.union([z.literal(1), z.literal(2)]),
              basis: text,
            })
            .optional(),
          // Schema 2.33. Who the text speaks for (`voices`). A speech is its
          // speaker's, a staff paper its authors', a committee report the
          // committee's; only an institution's own text is the institution's.
          voice: z.enum(voices).optional(),
          // Schema 2.13. The model assumptions or stated conditions under
          // which the passage holds; a conditional result is never an
          // unconditional forecast.
          conditions: text.optional(),
          // Schema 2.13. Each estimate the text states, as worded, with its
          // holder, horizon, definition and conditions. Estimates from
          // different texts are never converted or combined.
          estimates: z
            .array(
              z.strictObject({
                holder: text,
                value: text,
                horizon: text,
                definition: text,
                conditional: z.boolean(),
                conditions: text.optional(),
              }),
            )
            .min(1)
            .optional(),
        })
        .optional(),
      // Schema 2.32. A dated prediction a text states (`states_prediction`):
      // its form, who predicts (a survey's figure belongs to the survey; an
      // unnamed predictor has the reporting author beside it), the event and
      // the horizon in the text's words (years only where printed; a relative
      // horizon is never converted), the probability and confidence as
      // worded, conditions and hedges, and, by form, the survey, the bet or
      // the dated capture of a platform figure. There is no outcome field.
      prediction: z
        .strictObject({
          form: z.enum(predictionForms),
          // A statement that reads as a forecast or an aim ("should be able to").
          mode: z.literal('forecast-or-aim').optional(),
          predictor: z.strictObject({
            kind: z.enum(predictorKinds),
            label: text,
            entityIds: z.array(id).min(1).optional(),
            reporter: z
              .strictObject({ label: text, entityId: id.optional() })
              .optional(),
          }),
          event: z.strictObject({
            type: z.enum(['quote', 'paraphrase']),
            text,
            note: text.optional(),
          }),
          horizon: z.strictObject({
            asStated: text,
            // The horizon's own words, as they stand in a quoted passage.
            words: text.optional(),
            kind: z.enum(horizonKinds),
            years: z
              .array(z.number().int().min(1000).max(9999))
              .min(1)
              .optional(),
            interval: z
              .strictObject({ amount: text, unit: text, from: text })
              .optional(),
            relation: text.optional(),
            precision: text,
            note: text.optional(),
          }),
          // A dated occasion the horizon counts from (an address, a poll).
          occasion: z
            .strictObject({
              date: historicalDate,
              kind: z.enum(occasionKinds),
              note: text,
            })
            .optional(),
          probability: z
            .strictObject({ asStated: text, words: text })
            .optional(),
          confidence: z
            .strictObject({ asStated: text, words: text })
            .optional(),
          // Each probability with its own horizon, and its version and date
          // where a text gives two versions of an estimate.
          points: z
            .array(
              z.strictObject({
                probability: text.optional(),
                horizon: text,
                subject: text.optional(),
                version: text.optional(),
                date: historicalDate.optional(),
              }),
            )
            .min(2)
            .optional(),
          conditions: text.optional(),
          hedge: text.optional(),
          survey: z
            .strictObject({
              respondents: text.optional(),
              conducted: text,
              statistic: text.optional(),
              question: text.optional(),
            })
            .optional(),
          bet: z
            .strictObject({
              platform: text,
              parties: z
                .array(
                  z.strictObject({
                    label: text,
                    entityId: id.optional(),
                    position: text,
                  }),
                )
                .min(2),
              stakes: text,
            })
            .optional(),
          // The dated copy a platform figure is read from.
          capture: z
            .strictObject({
              date: checkDate,
              timestamp: z.string().regex(/^\d{14}$/),
              url: httpUrl,
              note: text,
            })
            .optional(),
          // The date from which the quoted wording is known, where it is
          // later than the text's own date (a live page, a later copy).
          attested: z
            .strictObject({ date: historicalDate.optional(), note: text })
            .optional(),
          // A later report of an earlier estimate: the record is dated by
          // the report; `estimateOf` dates the estimate reported.
          retrospective: z
            .strictObject({ estimateOf: historicalDate, note: text })
            .optional(),
          // A documentary dispute (wording, attribution or version) that makes
          // the record contested or unresolved; never a dispute about outcome.
          dispute: z
            .strictObject({ about: z.enum(predictionDisputes), note: text })
            .optional(),
        })
        .optional(),
      // Schema 2.26. A naming record: the string as the text prints it, how
      // the use stands to the concept's criterion, its role among the located
      // uses, the register, whether the text or only an indexed title was
      // read, and dates other than the work's own: an earlier claimed date
      // that does not date the wording, and the date from which the wording
      // is attested where it survives only in a later copy.
      naming: z
        .strictObject({
          string: text,
          sense: z.enum(namingSenses),
          role: z.enum(namingRoles),
          register: z.enum(registers),
          reading: z.enum(['text', 'indexed-title']),
          claimed: z
            .strictObject({ date: historicalDate, note: text })
            .optional(),
          attested: z
            .strictObject({ date: historicalDate.optional(), note: text })
            .optional(),
        })
        .optional(),
      // Schema 2.26. The kind of defining statement a `discusses` record
      // quotes about a family or a term. It says what a text says the family
      // is, never where it began.
      technical: z.strictObject({ kind: z.enum(technicalKinds) }).optional(),
      quantity: z
        .strictObject({
          value: z.number().nonnegative().finite(),
          unit: text,
          bound: z
            .enum([
              'exact',
              'up_to',
              'at_least',
              'approximate',
              'more_than',
              'less_than',
            ])
            .optional(),
          // Schema 2.21. What the figure measures, as its source says; a
          // figure whose source does not say is `not_stated` and is never
          // compared with another. `unit` keeps the source's wording.
          measures: z.enum(quantityMeasures).optional(),
          // Schema 2.21. A stated range ("1–4 GW"); `value` is its upper end.
          range: z
            .strictObject({
              from: z.number().nonnegative().finite(),
              to: z.number().nonnegative().finite(),
            })
            .optional(),
        })
        .optional(),
      // Schema 2.21. Dates a party states as a target, deadline or term,
      // or a date stated in passing, each with who stated it. A stated date
      // never dates the record; `date` is at the precision the source gives,
      // and `wording` keeps phrases such as "mid-2027" or "by the end of 2029"
      // that no date precision expresses (the date is then the year).
      statedDates: z
        .array(
          z.strictObject({
            kind: z.enum(statedDateKinds),
            date: historicalDate.optional(),
            wording: text.optional(),
            statedBy: id,
            note: text.optional(),
          }),
        )
        .min(1)
        .optional(),
      // Schema 2.21. A power agreement's technology and mechanism as stated.
      power: z
        .strictObject({
          technology: z.enum(['nuclear', 'fusion', 'gas', 'mixed', 'other']),
          mechanism: z.enum([
            'ppa',
            'restart',
            'smr_development',
            'supply',
            'onsite_generation',
            'interconnection',
            'other',
          ]),
        })
        .optional(),
      // Schema 2.21. A supply agreement's product and quantity as worded.
      supply: z.strictObject({ product: text, units: text }).optional(),
      // Schema 2.21. A contract term as stated ("20 years").
      term: text.optional(),
      // Schema 2.21. A government award's stage, and the source's own words
      // for a stage beside the coded one.
      awardStage: z.enum(['preliminary', 'final', 'disbursed']).optional(),
      stageWording: text.optional(),
    })
    .optional(),
});

/**
 * Assessment records: competent sources' characterisations of a version
 * change's effect, of a stated provision or of how an entity is controlled.
 */
export function isAssessment(c: Pick<Claim, 'predicate' | 'attributes'>) {
  return (
    c.attributes?.changeBasis === 'assessment' ||
    c.predicate === 'provision_assessed' ||
    c.predicate === 'control_assessed'
  );
}

export const sourceSchema = z.strictObject({
  id,
  documentId: id.optional(),
  title: text,
  authors: z.array(text).min(1),
  // Schema 2.14. The credited names in `authors`, one entry each and in the
  // same order, split for citation: a person's family and given names (and a
  // suffix such as "Jr."), or a literal name for an organisation, a group or
  // a pseudonym, which is never split. Omitted where a split is uncertain.
  authorNames: z
    .array(
      z.union([
        z.strictObject({ family: text, given: text, suffix: text.optional() }),
        z.strictObject({ literal: text }),
      ]),
    )
    .optional(),
  publisher: text,
  publisherId: id.optional(),
  publicationDate: historicalDate.nullable(),
  version: text,
  versionDate: historicalDate.optional(),
  canonicalUrl: httpUrl,
  evidenceUrl: httpUrl,
  // Language of the inspected expression, not of a translation or summary.
  language: languageTag.optional(),
  // An existing archive copy and its capture date. A capture authenticates
  // only the bytes held at that date, never an earlier expression.
  archivedUrl: httpUrl.optional(),
  archivedAt: checkDate.optional(),
  // Approximate length of the inspected document, so the per-document
  // quotation limit can be checked (schema 2.8): the count and how it was made.
  documentWords: z
    .strictObject({ count: z.number().int().positive(), basis: text })
    .optional(),
  kind: z.enum([
    'announcement',
    'paper',
    'report',
    'dataset',
    'article',
    'filing',
    // Schema 2.11: books, mailing-list and newsgroup messages, forum and blog posts.
    'book',
    'message',
    'post',
  ]),
  accessedAt: checkDate,
  reuse: z.strictObject({
    attribution: text,
    licence: text,
    note: text,
    // Schema 2.37. The basis on which the quotation word limits do not apply
    // (editorial policy, public-domain texts, maintainer decision of
    // 2026-11-23): an official text that the issuing jurisdiction's law
    // excludes from copyright, a work whose term has expired, or an EU
    // document reusable under Commission Decision 2011/833/EU. `rule` names
    // the provision or rule. Without it, every quotation from the source
    // keeps the limits.
    basis: z
      .strictObject({
        kind: z.enum(['official_text', 'term_expired', 'eu_reuse_decision']),
        rule: text,
      })
      .optional(),
  }),
  upstream: z
    .strictObject({
      dataset: text,
      version: text,
      retrievedAt: checkDate,
      recordLocator: text,
      termsUrl: httpUrl,
    })
    .optional(),
});

export const evidenceSchema = z.strictObject({
  id,
  claimId: id,
  sourceId: id,
  sourceRole: z.enum(['primary', 'secondary']),
  support: z.enum(['supports', 'contradicts', 'context']),
  locator: text,
  passage: text.max(700),
  passageType: z.enum(['quote', 'paraphrase']),
  verification: z.enum(['machine_checked', 'human_reviewed']),
  checkedAt: checkDate,
  reviewer: text.optional(),
  note: text,
  // Schema 2.15. How the passage was read for its machine check: directly
  // from the publisher, through a third-party reader relay that renders the
  // publisher's current page (not an archive copy), or through X's own
  // syndication endpoint for a post's text. Omitted on earlier records.
  retrievalRoute: z
    .enum(['direct', 'reader_relay', 'x_syndication'])
    .optional(),
  // Schema 2.31. Selekoa's working English translation of a quotation in
  // another language, kept beside the original; not verified by a person.
  translation: text.max(700).optional(),
  // Schema 2.12. A passage that misleads when shown alone: why, the context
  // it must be shown with, and the records that supply that context.
  contextOnly: z
    .strictObject({
      reason: text,
      requires: text,
      claimIds: z.array(id).optional(),
    })
    .optional(),
});

export const datasetSchema = z
  .strictObject({
    meta: z.strictObject({
      schemaVersion: z.enum([
        '2.0',
        '2.1',
        '2.2',
        '2.3',
        '2.4',
        '2.5',
        '2.6',
        '2.7',
        '2.8',
        '2.9',
        '2.10',
        '2.11',
        '2.12',
        '2.13',
        '2.14',
        '2.15',
        '2.16',
        '2.17',
        '2.18',
        '2.19',
        '2.20',
        '2.21',
        '2.22',
        '2.23',
        '2.24',
        '2.25',
        '2.26',
        '2.27',
        '2.28',
        '2.29',
        '2.30',
        '2.31',
        '2.32',
        '2.33',
        '2.34',
        '2.35',
        '2.36',
        '2.37',
      ]),
      updatedAt: checkDate,
      title: text,
      scope: text,
      anchors: z.array(id).min(1),
    }),
    entities: z.array(entitySchema).min(1),
    claims: z.array(claimSchema).min(1),
    sources: z.array(sourceSchema).min(1),
    evidence: z.array(evidenceSchema).min(1),
  })
  .superRefine((data, ctx) => {
    const issue = (path: (string | number)[], message: string) =>
      ctx.addIssue({ code: 'custom', path, message });
    for (const collection of [
      'entities',
      'claims',
      'sources',
      'evidence',
    ] as const) {
      const seen = new Set<string>();
      data[collection].forEach((r, i) => {
        if (seen.has(r.id))
          issue([collection, i, 'id'], `Duplicate ID: ${r.id}`);
        seen.add(r.id);
      });
    }
    // Required from schema 2.6; earlier datasets remain readable without it.
    const minor = Number(data.meta.schemaVersion.split('.')[1]);
    const sortNamesRequired = minor >= 6;
    // Required from schema 2.7.
    const languagesRequired = minor >= 7;
    // Quotation limits from schema 2.8 (editorial policy, short quotation).
    const quotationLimitsRequired = minor >= 8;
    // Posed questions and assessment dating from schema 2.10.
    const posedQuestions = minor >= 10;
    // Cross-record proposition roles from schema 2.11.
    const propositionRecords = minor >= 11;
    // Naming records of families and terms from schema 2.26.
    const namingRecords = minor >= 23;
    const propositionCodes = new Set<string>();
    data.entities.forEach((e, i) => {
      if (sortNamesRequired && e.type === 'person' && !e.sortName)
        issue(['entities', i, 'sortName'], `Person needs a sortName: ${e.id}`);
      if (e.type !== 'person' && e.sortName)
        issue(['entities', i, 'sortName'], `sortName is for persons: ${e.id}`);
      // Schema 2.19: a country is keyed by its ISO 3166-1 alpha-2 code.
      if ((e.type === 'country') !== Boolean(e.countryCode))
        issue(
          ['entities', i, 'countryCode'],
          `A country, and only a country, has an ISO 3166-1 code: ${e.id}`,
        );
      if (
        e.type === 'country' &&
        e.countryCode &&
        e.id !== `country-${e.countryCode.toLowerCase()}`
      )
        issue(
          ['entities', i, 'id'],
          `A country's ID is country- and its code: ${e.id}`,
        );
      if (e.datedNames) {
        if (!['organisation', 'public_body'].includes(e.type))
          issue(
            ['entities', i, 'datedNames'],
            'Dated names belong to organisations and public bodies',
          );
        e.datedNames.forEach((n, j) => {
          if (
            n.from &&
            n.until &&
            dateBoundary(n.until, true) < dateBoundary(n.from, false)
          )
            issue(
              ['entities', i, 'datedNames', j],
              'A dated name ends after it begins',
            );
          if (!n.from && !n.until)
            issue(
              ['entities', i, 'datedNames', j],
              'A dated name gives at least one date',
            );
        });
      }
      if (e.proposition) {
        if (e.type !== 'concept')
          issue(['entities', i], `A proposition is a concept: ${e.id}`);
        if (propositionCodes.has(e.proposition.code))
          issue(
            ['entities', i],
            `Duplicate proposition code: ${e.proposition.code}`,
          );
        propositionCodes.add(e.proposition.code);
        const withheld = e.proposition.withheld ?? [];
        if (new Set(withheld.map((w) => w.role)).size !== withheld.length)
          issue(['entities', i], 'A role is withheld at most once');
        const recheck = e.proposition.underRecheck ?? [];
        if (new Set(recheck.map((r) => r.headline)).size !== recheck.length)
          issue(['entities', i], 'A headline is under re-check at most once');
        if (
          recheck.some((r) => r.headline === 'earliest-located') &&
          withheld.some((w) => w.role === 'earliest-located')
        )
          issue(
            ['entities', i],
            'An earliest located role is either withheld or under re-check',
          );
      }
    });
    const entities = new Map(data.entities.map((r) => [r.id, r]));
    const sources = new Map(data.sources.map((r) => [r.id, r]));
    // Schema 2.37: a source whose reuse note records a basis is outside the
    // quotation word limits; a passage from it meets a cell's 50-word cap.
    const unlimited = (sourceId: string) =>
      !!sources.get(sourceId)?.reuse.basis;
    const withinQuoteCap = (e: { sourceId: string; passage: string }) =>
      wordCount(e.passage) <= 50 || unlimited(e.sourceId);
    const claims = new Map(data.claims.map((r) => [r.id, r]));
    const evidence = new Map(data.evidence.map((r) => [r.id, r]));
    const versionKeys = new Set<string>();
    const familyPublishers = new Map<string, string>();
    data.entities.forEach((entity, i) => {
      // Schema 2.21: location and stated operators belong to infrastructure.
      if (
        (entity.location || entity.operator) &&
        entity.type !== 'infrastructure'
      )
        issue(
          ['entities', i],
          'Location and operator belong to infrastructure',
        );
      for (const o of entity.operator ?? [])
        if (
          !['organisation', 'public_body'].includes(
            entities.get(o.entityId)?.type ?? '',
          )
        )
          issue(
            ['entities', i],
            'An operator is an organisation or public body',
          );
      const version = entity.documentVersion;
      if (!version) return;
      if (entity.type !== 'document')
        issue(['entities', i], 'Version metadata requires a document');
      // Frameworks have organisation publishers; commitment texts, statutes
      // and codes of practice may be issued by public bodies (schema 2.9).
      if (
        !['organisation', 'public_body'].includes(
          entities.get(version.publisherId)?.type ?? '',
        )
      )
        issue(
          ['entities', i],
          'A document version requires an organisation or public-body publisher',
        );
      const priorPublisher = familyPublishers.get(version.family);
      if (priorPublisher && priorPublisher !== version.publisherId)
        issue(
          ['entities', i],
          'A framework family must have one publisher identity',
        );
      familyPublishers.set(version.family, version.publisherId);
      const family = entities.get(version.family);
      if (
        family &&
        (family.type !== 'concept' || family.subtype !== 'Framework family')
      )
        issue(
          ['entities', i],
          'A family referent must be a framework-family concept',
        );
      const key = version.family + ':' + version.label;
      if (versionKeys.has(key))
        issue(['entities', i], 'Duplicate framework version identity');
      versionKeys.add(key);
      // A standard licence text that prints no date and has none recorded
      // (the MIT and CC BY-NC 4.0 texts of the release-terms collection,
      // 2026-11-27) is versioned without one: unknown dates stay unknown,
      // and its release-terms cells are undated (schema 2.36).
      if (
        !version.publishedAt &&
        !version.effectiveAt &&
        !version.revisedAt &&
        entity.subtype !== 'Licence'
      )
        issue(['entities', i], 'A version needs at least one sourced date');
    });
    data.sources.forEach((source, i) => {
      if (
        source.authorNames &&
        source.authorNames.length !== source.authors.length
      )
        issue(
          ['sources', i, 'authorNames'],
          `authorNames must give one entry per credited author: ${source.id}`,
        );
      if (
        source.publisherId &&
        !['organisation', 'public_body', 'person'].includes(
          entities.get(source.publisherId)?.type ?? '',
        )
      )
        issue(
          ['sources', i],
          'Source publisher identity must identify an institutional or personal author',
        );
      if (
        source.documentId &&
        entities.get(source.documentId)?.type !== 'document'
      )
        issue(['sources', i], 'Source expression requires a document identity');
      if (languagesRequired && !source.language)
        issue(
          ['sources', i, 'language'],
          `Source needs a language: ${source.id}`,
        );
      if (source.archivedAt && !source.archivedUrl)
        issue(
          ['sources', i, 'archivedAt'],
          'A capture date requires an archive URL',
        );
      const wayback = source.archivedUrl?.match(waybackTimestamp);
      if (
        wayback &&
        source.archivedAt &&
        wayback.slice(1, 4).join('-') !== source.archivedAt
      )
        issue(
          ['sources', i, 'archivedAt'],
          'Capture date must match the archive timestamp',
        );
    });
    if (quotationLimitsRequired) {
      // At most 50 words per quote; per source document (edition), the
      // length-scaled limit of maxQuotedWords, with the one-sentence allowance
      // for short texts (2026-10-15). A passage quoted for several claims
      // counts once (clarified in schema 2.11). Schema 2.37: the limits do
      // not apply to a source whose reuse note records a basis (editorial
      // policy, public-domain texts, 2026-11-23); every other source keeps
      // them.
      const quoted = new Map<string, string[]>();
      data.evidence.forEach((e, i) => {
        if (e.passageType !== 'quote' || unlimited(e.sourceId)) return;
        if (wordCount(e.passage) > 50)
          issue(['evidence', i, 'passage'], 'A quote is at most 50 words');
        quoted.set(e.sourceId, [...(quoted.get(e.sourceId) ?? []), e.passage]);
      });
      data.sources.forEach((source, i) => {
        const basis = source.reuse.basis;
        if (
          basis?.kind === 'eu_reuse_decision' &&
          !basis.rule.includes('2011/833/EU')
        )
          issue(
            ['sources', i, 'reuse', 'basis'],
            `An EU reuse basis names Commission Decision 2011/833/EU: ${source.id}`,
          );
        const passages = quoted.get(source.id);
        if (!passages) return;
        const length = source.documentWords?.count;
        if (!length)
          issue(
            ['sources', i, 'documentWords'],
            `A quoted source records its approximate length: ${source.id}`,
          );
        else if (!withinQuotationLimit(length, passages)) {
          const words = [
            ...new Set(passages.map((p) => p.trim().replace(/\s+/g, ' '))),
          ].reduce((n, p) => n + wordCount(p), 0);
          issue(
            ['sources', i],
            `Quoted words (${words}) exceed the limit for a ${length}-word document: ${source.id}`,
          );
        }
      });
    }
    // Only explicit replacement claims create a version chain. Other relations do not.
    const predecessors = new Map<string, string[]>();
    for (const claim of data.claims) {
      if (
        claim.predicate === 'supersedes_document' &&
        claim.object.kind === 'entity'
      ) {
        const prior = predecessors.get(claim.subject) ?? [];
        prior.push(claim.object.entityId);
        predecessors.set(claim.subject, prior);
      }
    }
    const visited = new Set<string>();
    const visiting = new Set<string>();
    const visit = (id: string): boolean => {
      if (visiting.has(id)) return true;
      if (visited.has(id)) return false;
      visiting.add(id);
      for (const prior of predecessors.get(id) ?? [])
        if (visit(prior)) return true;
      visiting.delete(id);
      visited.add(id);
      return false;
    };
    if ([...predecessors.keys()].some(visit))
      issue(['claims'], 'Document supersession cycle');
    data.meta.anchors.forEach((r) => {
      if (!entities.has(r)) issue(['meta', 'anchors'], `Missing anchor ${r}`);
    });
    data.entities.forEach((r, i) => {
      r.sourceIds.forEach((s) => {
        if (!sources.has(s))
          issue(['entities', i, 'sourceIds'], `Missing source ${s}`);
      });
      r.datedNames?.forEach((n, j) =>
        n.sourceIds.forEach((s) => {
          if (!sources.has(s))
            issue(
              ['entities', i, 'datedNames', j, 'sourceIds'],
              `Missing source ${s}`,
            );
        }),
      );
    });
    const comparisonCells = new Set<string>();
    const textVoices = new Map<string, Voice | null>();
    data.claims.forEach((c, i) => {
      const path = ['claims', i];
      const subject = entities.get(c.subject);
      const objectType =
        c.object.kind === 'entity'
          ? entities.get(c.object.entityId)?.type
          : 'literal';
      const p = predicates[c.predicate];
      if (!subject || !(p.subjects as readonly string[]).includes(subject.type))
        issue(
          [...path, 'subject'],
          'Missing or invalid subject type for predicate',
        );
      if (!objectType || !(p.objects as readonly string[]).includes(objectType))
        issue(
          [...path, 'object'],
          'Missing or invalid object type for predicate',
        );
      if (c.object.kind === 'entity' && c.object.entityId === c.subject)
        issue(path, 'Self relationships require editorial schema extension');
      const links = c.evidenceIds.map((e) => evidence.get(e));
      const engagement = c.predicate === 'evaluation_engagement';
      const evaluationResult = c.predicate === 'states_evaluation_result';
      const transition = [
        'separation_announced',
        'name_transition_announced',
      ].includes(c.predicate);
      if (engagement || transition) {
        if (
          c.derivation !== 'explicit' ||
          !links.some(
            (e) => e?.support === 'supports' && e.sourceRole === 'primary',
          )
        )
          issue(
            path,
            'Evaluation and transition records require explicit derivation and supporting primary evidence for the scoped statement',
          );
        if (
          c.attributes?.transactionStage ||
          c.attributes?.transactionType ||
          c.attributes?.amount ||
          c.attributes?.quantity
        )
          issue(
            path,
            'Activity and institutional announcements are not transaction stages or amounts',
          );
      }
      if (engagement) {
        if (
          !c.attributes?.activityStage ||
          !c.attributes.evaluatedSystem ||
          !c.attributes.activityScope
        )
          issue(
            path,
            'Evaluation engagement requires activity stage, evaluated system and activity scope',
          );
        const parties = [
          c.subject,
          ...(c.object.kind === 'entity' ? [c.object.entityId] : []),
        ];
        if (
          !links.some(
            (e) =>
              e?.support === 'supports' &&
              e.sourceRole === 'primary' &&
              parties.includes(sources.get(e.sourceId)?.publisherId ?? ''),
          )
        )
          issue(
            path,
            'Evaluation engagement requires supporting evidence attributed to an identified evaluator or developer publisher',
          );
      } else if (
        (c.attributes?.evaluatedSystem && !evaluationResult) ||
        c.attributes?.activityScope
      ) {
        issue(
          path,
          'Activity scope belongs only to evaluation_engagement, and an evaluated system to that or to a stated evaluation result',
        );
      }
      // Schema 2.22: one stated result of one evaluation, as its report
      // gives it.
      if (evaluationResult) {
        const evaluation = c.attributes?.evaluation;
        if (!evaluation)
          issue(
            path,
            'A stated evaluation result carries what was measured, how, the result and the report’s caveats',
          );
        if (c.derivation !== 'explicit' || c.resolution !== 'supported')
          issue(
            path,
            'A stated evaluation result documents what the report says: explicit and supported',
          );
        const expressions = data.sources.filter(
          (x) => x.documentId === c.subject,
        );
        const version = entities.get(c.subject)?.documentVersion;
        const dates = [
          ...expressions.flatMap((x) => [x.publicationDate, x.versionDate]),
          version?.publishedAt,
          version?.effectiveAt,
          version?.revisedAt,
        ].filter(Boolean);
        // The report dates the result. A report that states no date of its
        // own gives an unknown date, or a snapshot of the copy served.
        if (dates.length) {
          if (c.time.kind !== 'event' || !dates.includes(c.time.date))
            issue(path, 'A stated evaluation result is dated by its report');
        } else if (!['unknown', 'snapshot'].includes(c.time.kind))
          issue(
            path,
            'A report that states no date of its own gives an unknown date or a snapshot',
          );
        if (
          !links.some(
            (e) =>
              e?.support === 'supports' &&
              e.sourceRole === 'primary' &&
              sources.get(e.sourceId)?.documentId === c.subject,
          )
        )
          issue(
            path,
            'A stated evaluation result rests on a supporting primary passage of the report',
          );
      } else if (c.attributes?.evaluation) {
        issue(
          path,
          'An evaluation block belongs only to a stated evaluation result',
        );
      }
      // Schema 2.24 and 2.25: a document's own description of its
      // contribution, and a document's attribution of an idea to another
      // work. Each rests on a supporting primary passage of an expression of
      // the subject document: a source naming it, or one of its own sources.
      const expressionOf = (sourceId: string, documentId: string) =>
        sources.get(sourceId)?.documentId === documentId ||
        !!entities.get(documentId)?.sourceIds.includes(sourceId);
      if (c.predicate === 'states_contribution') {
        if (c.derivation !== 'explicit' || c.resolution !== 'supported')
          issue(
            path,
            'A stated contribution documents what the text says: explicit and supported',
          );
        const quoted = links.filter(
          (e) =>
            e?.support === 'supports' &&
            e.sourceRole === 'primary' &&
            e.passageType === 'quote' &&
            expressionOf(e.sourceId, c.subject),
        );
        if (!quoted.length)
          issue(
            path,
            'A stated contribution rests on a supporting primary quotation of the document',
          );
        // Dated by the expression it quotes; an undated expression gives an
        // unknown date.
        const dates = quoted.flatMap((e) => {
          const s = sources.get(e!.sourceId);
          return [s?.publicationDate, s?.versionDate].filter(Boolean);
        });
        if (dates.length) {
          if (c.time.kind !== 'event' || !dates.includes(c.time.date))
            issue(
              path,
              'A stated contribution is dated by the expression it quotes',
            );
        } else if (c.time.kind !== 'unknown')
          issue(
            path,
            'A stated contribution quoting an undated expression has an unknown date',
          );
      } else if (c.attributes?.priorityClaim) {
        issue(path, 'A priority flag belongs only to a stated contribution');
      }
      if (c.predicate === 'credits_work') {
        if (c.derivation !== 'explicit' || c.resolution !== 'supported')
          issue(
            path,
            'An attributed credit documents what the citing text says: explicit and supported',
          );
        if (!c.attributes?.attribution)
          issue(path, 'An attributed credit names its kind of attribution');
        if (
          !links.some(
            (e) =>
              e?.support === 'supports' &&
              e.sourceRole === 'primary' &&
              expressionOf(e.sourceId, c.subject),
          )
        )
          issue(
            path,
            'An attributed credit rests on a supporting primary passage of the citing document',
          );
      } else if (c.attributes?.attribution) {
        issue(path, 'An attribution kind belongs only to an attributed credit');
      }
      if (transition) {
        const scope =
          c.predicate === 'separation_announced'
            ? 'separation_announcement'
            : 'name_announcement';
        if (
          c.attributes?.transitionScope !== scope ||
          c.attributes.activityStage !== 'announced'
        )
          issue(
            path,
            'Institutional transitions require announcement-only scope and stage; legal succession is not represented',
          );
        if (
          c.time.kind !== 'unknown' &&
          !(c.time.kind === 'event' && c.time.basis === 'announcement')
        )
          issue(
            path,
            'Institutional transitions require announcement event time or an explicitly unknown date',
          );
      } else if (c.attributes?.transitionScope) {
        issue(
          path,
          'Transition scope belongs only to institutional announcement predicates',
        );
      }
      // Schema 2.15: a prospective appointment, founding credit, departure or
      // organisational change keeps the stage `announced`.
      const announcedStage =
        announcedStagePredicates.has(c.predicate) &&
        c.attributes?.activityStage === 'announced';
      if (
        !engagement &&
        !transition &&
        !announcedStage &&
        c.attributes?.activityStage
      )
        issue(
          path,
          'Activity stage belongs only to evaluation or institutional announcement predicates, or is announced on a personnel or organisational record',
        );
      if (c.predicate === 'uses_method_from') {
        if (c.derivation !== 'explicit' || !c.attributes?.method)
          issue(
            path,
            'Reported method use requires explicit derivation and a named method',
          );
        if (
          !links.some(
            (e) =>
              e?.sourceRole === 'primary' &&
              e.support === 'supports' &&
              (sources.get(e.sourceId)?.documentId === c.subject ||
                subject?.sourceIds.includes(e.sourceId)),
          )
        )
          issue(
            path,
            'Reported method use requires supporting primary evidence from the reporting document',
          );
      } else if (c.attributes?.method) {
        issue(path, 'Method-use attributes belong only to uses_method_from');
      }
      if (['supersedes_document', 'changes_from'].includes(c.predicate)) {
        const later = subject?.documentVersion;
        const earlier =
          c.object.kind === 'entity'
            ? entities.get(c.object.entityId)?.documentVersion
            : undefined;
        if (
          !later ||
          !earlier ||
          later.family !== earlier.family ||
          later.publisherId !== earlier.publisherId
        )
          issue(
            path,
            'Version relations require two versions of the same publisher and framework',
          );
        if (later && earlier) {
          const laterDate =
            later.effectiveAt ?? later.revisedAt ?? later.publishedAt;
          const earlierDate =
            earlier.effectiveAt ?? earlier.revisedAt ?? earlier.publishedAt;
          if (
            laterDate &&
            earlierDate &&
            dateBoundary(laterDate, true) < dateBoundary(earlierDate, false)
          )
            issue(
              path,
              'Version relation must point from later version to predecessor',
            );
        }
      }
      if (c.predicate === 'applies_framework' && c.object.kind === 'entity') {
        const target = entities.get(c.object.entityId);
        if (
          !target?.documentVersion &&
          !(target?.type === 'concept' && target.subtype === 'Framework family')
        )
          issue(
            path,
            'Framework application requires a version or a framework-family referent',
          );
      }
      if (c.predicate === 'changes_from') {
        if (!c.attributes?.changeBasis)
          issue(path, 'Version changes require an evidence mode');
        const comparison = c.attributes?.changeBasis === 'document_comparison';
        if (comparison !== (c.derivation === 'inferred'))
          issue(
            path,
            'Document comparisons must be inferred; publisher change statements must be explicit',
          );
        if (comparison && c.object.kind === 'entity') {
          const sourceVersions = new Set(
            links
              .filter((e) => e?.support === 'supports')
              .map((e) => sources.get(e!.sourceId)?.documentId),
          );
          if (
            !sourceVersions.has(c.subject) ||
            !sourceVersions.has(c.object.entityId)
          )
            issue(
              path,
              'Derived comparison requires supporting evidence from both exact document versions',
            );
        }
      } else if (c.attributes?.changeBasis) {
        issue(
          path,
          'Change evidence mode belongs only to version change claims',
        );
      }
      // Framework provisions (schema 2.8).
      const provision = c.attributes?.provision;
      const provisionClaim = [
        'states_provision',
        'provision_not_found',
      ].includes(c.predicate);
      if (
        provision &&
        !provisionClaim &&
        !['changes_from', 'provision_assessed'].includes(c.predicate)
      )
        issue(
          path,
          'Provision attributes belong only to provision and version change claims',
        );
      // Model-card cells (schema 2.30): a card is a document with an exact
      // expression, not a framework edition, so its cells follow their own
      // rules below instead of the edition rules.
      const card = cardFacetById(provision?.facet?.id ?? '');
      if (provision?.kind === cardFacetKind && !card)
        issue(path, 'A disclosure belongs only to model-card cells');
      if (provision && isCardFacetKey(provision.key) && !card)
        issue(path, 'A model-card key belongs only to model-card cells');
      if (card) {
        const facet = provision!.facet!;
        const expressions = data.sources.filter(
          (s) => s.documentId === c.subject,
        );
        if (!provisionClaim)
          issue(path, 'A model-card question belongs only to provision claims');
        if (subject?.type !== 'document' || !expressions.length)
          issue(
            path,
            'A model-card cell belongs to a document with an exact expression',
          );
        if (provision!.kind !== cardFacetKind)
          issue(path, 'A model-card cell carries the disclosure kind');
        if (provision!.key !== cardFacetKey(facet.id))
          issue(path, 'A model-card cell carries its question’s key');
        if (c.object.kind !== 'literal' || c.object.value !== card.label)
          issue(path, 'A model-card cell is named by its question’s label');
        if (provision!.parties || provision!.computed)
          issue(
            path,
            'A model-card cell names no parties and computes no date',
          );
        // Dated by the card read: one of its expressions' or its version's
        // own dates, or unknown when the card prints no date of its own.
        const v = subject?.documentVersion;
        const dates = [
          ...expressions.flatMap((s) => [s.publicationDate, s.versionDate]),
          v?.publishedAt,
          v?.revisedAt,
        ].filter(Boolean);
        if (
          dates.length
            ? c.time.kind !== 'event' ||
              !['publication', 'revision'].includes(c.time.basis ?? '') ||
              !dates.includes(c.time.date)
            : c.time.kind !== 'unknown'
        )
          issue(
            path,
            'A model-card cell is dated by a publication or revision date of the card read, or is undated when the card prints none',
          );
        const fromCard = links.filter(
          (e) =>
            e &&
            e.support === 'supports' &&
            e.sourceRole === 'primary' &&
            sources.get(e.sourceId)?.documentId === c.subject,
        );
        if (c.predicate === 'states_provision') {
          if (c.derivation !== 'explicit' || c.resolution !== 'supported')
            issue(path, 'A stated model-card cell is explicit and supported');
          if (facet.status !== 'stated' && facet.status !== 'partly')
            issue(path, 'A stated model-card cell is stated or partly');
          // Quoted in at most 50 words, or paraphrased with its locator
          // where the card's quotation limit would be exceeded (2026-11-03).
          if (!fromCard.some((e) => withinQuoteCap(e!)))
            issue(
              path,
              'A stated model-card cell requires a supporting passage of the card, quoted or paraphrased in at most 50 words',
            );
        } else if (c.predicate === 'provision_not_found') {
          if (c.derivation !== 'inferred')
            issue(
              path,
              'A recorded absence is a negative proposition and must be inferred',
            );
          if (facet.status)
            issue(path, 'A recorded absence has no stated status');
          if (!fromCard.length)
            issue(
              path,
              'A recorded absence requires evidence giving the inspected scope of the card',
            );
        }
        const cell = `${c.subject} ${facet.id}`;
        if (comparisonCells.has(cell))
          issue(path, `One model-card cell per card and question: ${cell}`);
        comparisonCells.add(cell);
      }
      // Law cells (schema 2.31): one per instrument text and law question,
      // in "Laws compared". Their passages may come from any source the
      // instrument is read with (an amending regulation, an official record
      // of its adoption), so they follow their own rules below instead of
      // the edition rules.
      const law = card ? undefined : lawFacetById(provision?.facet?.id ?? '');
      if (provision && isLawFacetKey(provision.key) && !law)
        issue(path, 'A law-question key belongs only to law cells');
      // Release-terms cells (schema 2.36), copied from law cells: one per
      // text and question, in "Model release terms compared".
      const terms =
        card || law
          ? undefined
          : releaseTermsFacetById(provision?.facet?.id ?? '');
      if (provision?.facet?.paraphrased && !law && !terms)
        issue(path, 'Only a law cell is marked as paraphrased');
      if (provision && isReleaseTermsFacetKey(provision.key) && !terms)
        issue(path, 'A release-terms key belongs only to release-terms cells');
      if (provision?.readWith && !terms)
        issue(path, 'Only a release-terms cell is read with another text');
      if (terms) {
        const facet = provision!.facet!;
        const v = subject?.documentVersion;
        if (!provisionClaim)
          issue(
            path,
            'A release-terms question belongs only to provision claims',
          );
        if (subject?.type !== 'document' || !v)
          issue(path, 'A release-terms cell belongs to a versioned document');
        if (
          subject &&
          !(terms.appliesTo as readonly string[]).includes(
            releaseTermsTextKind(subject.subtype),
          )
        )
          issue(
            path,
            'A release-terms question is put only to the kinds of text it applies to',
          );
        if (provision!.kind !== terms.kind)
          issue(
            path,
            'A release-terms cell carries the provision kind of its question',
          );
        if (provision!.key !== releaseTermsFacetKey(facet.id))
          issue(path, 'A release-terms cell carries its question’s key');
        if (c.object.kind !== 'literal' || c.object.value !== terms.label)
          issue(path, 'A release-terms cell is named by its question’s label');
        if (provision!.parties || provision!.computed)
          issue(
            path,
            'A release-terms cell names no parties and computes no date',
          );
        // Dated by the text compared: one of its version's own dates.
        const dates = v
          ? ([
              ['publication', v.publishedAt],
              ['announcement', v.publishedAt],
              ['effective', v.effectiveAt],
              ['revision', v.revisedAt],
            ].filter(([, d]) => d) as [string, string][])
          : [];
        if (
          dates.length
            ? c.time.kind !== 'event' ||
              !dates.some(
                ([basis, d]) =>
                  c.time.kind === 'event' &&
                  (c.time.basis ?? '') === basis &&
                  c.time.date === d,
              )
            : c.time.kind !== 'unknown'
        )
          issue(
            path,
            'A release-terms cell is dated by a date of its text’s version, or is undated when the version has none',
          );
        // A licence cell may rest on the usage-policy edition the licence
        // incorporates: a versioned usage policy with an exact expression.
        const readWith = provision!.readWith
          ? entities.get(provision!.readWith)
          : undefined;
        if (
          provision!.readWith &&
          (releaseTermsTextKind(subject?.subtype) !== 'licence' ||
            readWith?.subtype !== 'Usage policy' ||
            !readWith.documentVersion ||
            !data.sources.some((s) => s.documentId === readWith.id))
        )
          issue(
            path,
            'A licence cell is read with a versioned usage policy that has an exact expression',
          );
        const readable = new Set(
          [c.subject, provision!.readWith].filter(Boolean),
        );
        const supporting = links.filter(
          (e) => e && e.support === 'supports' && e.sourceRole === 'primary',
        );
        if (
          supporting.some(
            (e) => !readable.has(sources.get(e!.sourceId)?.documentId ?? ''),
          )
        )
          issue(
            path,
            'A release-terms cell rests on passages of its own text or of the policy it is read with',
          );
        if (
          provision!.readWith &&
          !supporting.some(
            (e) => sources.get(e!.sourceId)?.documentId === provision!.readWith,
          )
        )
          issue(
            path,
            'A cell read with a policy cites a passage of that policy',
          );
        if (c.predicate === 'states_provision') {
          if (c.derivation !== 'explicit' || c.resolution !== 'supported')
            issue(
              path,
              'A stated release-terms cell is explicit and supported',
            );
          if (facet.status !== 'stated' && facet.status !== 'partly')
            issue(path, 'A stated release-terms cell is stated or partly');
          const paraphrased = supporting.some(
            (e) => e!.passageType === 'paraphrase',
          );
          if (!!facet.paraphrased !== paraphrased)
            issue(
              path,
              'A release-terms cell resting on a paraphrase is marked as paraphrased, and only then',
            );
          if (!supporting.some((e) => withinQuoteCap(e!)))
            issue(
              path,
              'A stated release-terms cell requires a supporting primary passage of at most 50 words',
            );
        } else if (c.predicate === 'provision_not_found') {
          if (c.derivation !== 'inferred')
            issue(
              path,
              'A recorded absence is a negative proposition and must be inferred',
            );
          if (facet.status || facet.paraphrased)
            issue(path, 'A recorded absence has no stated status');
          if (
            !supporting.some(
              (e) => sources.get(e!.sourceId)?.documentId === c.subject,
            )
          )
            issue(
              path,
              'A recorded absence requires evidence giving the inspected scope of the text',
            );
        }
        const cell = `${c.subject} ${facet.id}`;
        if (comparisonCells.has(cell))
          issue(path, `One release-terms cell per text and question: ${cell}`);
        comparisonCells.add(cell);
      }
      if (law) {
        const facet = provision!.facet!;
        const v = subject?.documentVersion;
        if (!provisionClaim)
          issue(path, 'A law question belongs only to provision claims');
        if (subject?.type !== 'document' || !v)
          issue(path, 'A law cell belongs to a versioned document');
        if (provision!.kind !== law.kind)
          issue(path, 'A law cell carries the provision kind of its question');
        if (provision!.key !== lawFacetKey(facet.id))
          issue(path, 'A law cell carries its question’s key');
        if (c.object.kind !== 'literal' || c.object.value !== law.label)
          issue(path, 'A law cell is named by its question’s label');
        if (provision!.parties || provision!.computed)
          issue(path, 'A law cell names no parties and computes no date');
        // Dated by the text compared: one of its version's own dates.
        // Schema 2.34: the version's date of issue (`publishedAt`) may be a
        // signature or approval date, kind `signature`, or a date of issue
        // whose kind the text does not show, with no basis.
        const dates = v
          ? ([
              ['publication', v.publishedAt],
              ['signature', v.publishedAt],
              ['', v.publishedAt],
              ['effective', v.effectiveAt],
              ['revision', v.revisedAt],
            ].filter(([, d]) => d) as [string, string][])
          : [];
        if (
          dates.length
            ? c.time.kind !== 'event' ||
              !dates.some(
                ([basis, d]) =>
                  c.time.kind === 'event' &&
                  (c.time.basis ?? '') === basis &&
                  c.time.date === d,
              )
            : c.time.kind !== 'unknown'
        )
          issue(
            path,
            'A law cell is dated by a date of its text’s version, or is undated when the version has none',
          );
        const supporting = links.filter(
          (e) => e && e.support === 'supports' && e.sourceRole === 'primary',
        );
        if (c.predicate === 'states_provision') {
          if (c.derivation !== 'explicit' || c.resolution !== 'supported')
            issue(path, 'A stated law cell is explicit and supported');
          if (facet.status !== 'stated' && facet.status !== 'partly')
            issue(path, 'A stated law cell is stated or partly');
          // Quoted in at most 50 words (or more from a source with a reuse
          // basis, schema 2.37); or, marked on the cell, paraphrased with its
          // locator where a quotation would pass the source's limit or the
          // source's length is unknown (2026-11-05).
          const paraphrased = supporting.some(
            (e) => e!.passageType === 'paraphrase',
          );
          if (!!facet.paraphrased !== paraphrased)
            issue(
              path,
              'A law cell resting on a paraphrase is marked as paraphrased, and only then',
            );
          if (!supporting.some((e) => withinQuoteCap(e!)))
            issue(
              path,
              'A stated law cell requires a supporting primary passage of at most 50 words',
            );
        } else if (c.predicate === 'provision_not_found') {
          if (c.derivation !== 'inferred')
            issue(
              path,
              'A recorded absence is a negative proposition and must be inferred',
            );
          if (facet.status || facet.paraphrased)
            issue(path, 'A recorded absence has no stated status');
          if (
            !supporting.some(
              (e) => sources.get(e!.sourceId)?.documentId === c.subject,
            )
          )
            issue(
              path,
              'A recorded absence requires evidence giving the inspected scope of the text',
            );
        }
        const cell = `${c.subject} ${facet.id}`;
        if (comparisonCells.has(cell))
          issue(path, `One law cell per text and question: ${cell}`);
        comparisonCells.add(cell);
      }
      if (provisionClaim && !card && !law && !terms) {
        const edition = subject?.documentVersion;
        // Schema 2.20: a stated provision may also belong to any document
        // with an exact expression, a source whose documentId is the
        // document; it is then dated by one of that expression's dates.
        const expressions = data.sources.filter(
          (s) => s.documentId === c.subject,
        );
        if (!provision)
          issue(path, 'Provision claims require a provision kind and key');
        if (
          !edition &&
          !(c.predicate === 'states_provision' && expressions.length)
        )
          issue(
            path,
            'Provisions belong to an exact framework edition or, when stated, to a document with an exact expression',
          );
        if (
          provision?.kind === 'statement' &&
          c.predicate !== 'states_provision'
        )
          issue(path, 'A statement is recorded only as stated');
        if (c.object.kind !== 'literal' || typeof c.object.value !== 'string')
          issue(path, 'A provision is named by a text label');
        const computed = provision?.computed === true;
        if (computed) {
          // Schema 2.19: dated by the date computed from the quoted rule.
          if (
            c.predicate !== 'states_provision' ||
            c.derivation !== 'inferred' ||
            !c.inferenceRationale ||
            c.time.kind !== 'event' ||
            c.time.basis !== 'effective'
          )
            issue(
              path,
              'A computed date is an inferred provision record with its rationale, dated by the computed effective date',
            );
        } else if (
          c.time.kind !== 'event' ||
          // Schema 2.34: an edition's own date may carry no basis, where the
          // text shows a date of issue but not its kind.
          (!c.time.basis && !edition) ||
          c.time.basis === 'announcement' ||
          !(
            edition
              ? [edition.publishedAt, edition.effectiveAt, edition.revisedAt]
              : expressions.flatMap((s) => [s.publicationDate, s.versionDate])
          )
            .filter(Boolean)
            .concat(
              // A provision that sets its own date of application may be
              // dated, as effective, by a day its supporting quotation from
              // the document states (2026-10-29).
              c.time.basis === 'effective'
                ? links
                    .filter(
                      (e) =>
                        e &&
                        e.support === 'supports' &&
                        e.passageType === 'quote' &&
                        sources.get(e.sourceId)?.documentId === c.subject,
                    )
                    .flatMap((e) => quotedDays(e!.passage))
                : [],
            )
            .includes(c.time.date)
        )
          issue(
            path,
            'Provision claims carry one of the edition’s own publication, effective or revision dates, a date of the document’s exact expression, or a date of application its supporting quotation states',
          );
        const fromEdition = links.filter(
          (e) => e && sources.get(e.sourceId)?.documentId === c.subject,
        );
        if (c.predicate === 'states_provision') {
          if (c.derivation !== 'explicit' && !computed)
            issue(path, 'A stated provision must be explicit in the edition');
          // What the text says is quoted; disputes about what it requires or
          // whether it is adequate are separate assessment records.
          if (c.resolution !== 'supported')
            issue(
              path,
              'A stated provision records the quoted text and is supported; record disagreement as a provision assessment',
            );
          // A comparison question given by paraphrase (schema 2.18) is
          // supported by paraphrases with page locators and quotes nothing.
          const paraphrased =
            facetById(provision?.facet?.id ?? '')?.dimension.passages ===
            'paraphrase';
          if (paraphrased) {
            if (
              !fromEdition.some(
                (e) =>
                  e!.support === 'supports' &&
                  e!.sourceRole === 'primary' &&
                  e!.passageType === 'paraphrase' &&
                  wordCount(e!.passage) <= 50,
              ) ||
              fromEdition.some((e) => e!.passageType === 'quote')
            )
              issue(
                path,
                'A paraphrased comparison cell requires supporting paraphrases of at most 50 words from the cited edition, and no quotation',
              );
          } else if (provision?.kind === 'statement') {
            // Schema 2.20: a statement rests on a supporting passage of the
            // cited expression, quoted (at most 50 words) or paraphrased.
            if (
              !fromEdition.some(
                (e) =>
                  e!.support === 'supports' &&
                  e!.sourceRole === 'primary' &&
                  (e!.passageType === 'paraphrase' || withinQuoteCap(e!)),
              )
            )
              issue(
                path,
                'A stated statement requires a supporting primary passage from the cited expression',
              );
          } else if (
            !fromEdition.some(
              (e) =>
                e!.support === 'supports' &&
                e!.sourceRole === 'primary' &&
                e!.passageType === 'quote' &&
                withinQuoteCap(e!),
            )
          )
            issue(
              path,
              'A stated provision requires a supporting verbatim quote of at most 50 words from the cited edition',
            );
        } else {
          if (c.derivation !== 'inferred')
            issue(
              path,
              'A recorded absence is a negative proposition and must be inferred',
            );
          if (!fromEdition.some((e) => e!.support === 'supports'))
            issue(
              path,
              'A recorded absence requires evidence giving the inspected scope of the cited edition',
            );
        }
      }
      // Framework comparison cells (schema 2.17).
      const facet = card || law || terms ? undefined : provision?.facet;
      if (facet && provision) {
        const definition = facetById(facet.id);
        if (!provisionClaim)
          issue(path, 'A comparison question belongs only to provision claims');
        if (!definition)
          issue(path, `Unknown comparison question: ${facet.id}`);
        else {
          if (provision.kind !== definition.dimension.kind)
            issue(
              path,
              'A comparison cell carries the provision kind of its question',
            );
          if (provision.key !== comparisonKey(facet.id))
            issue(path, 'A comparison cell carries its question’s key');
          if (
            c.object.kind === 'literal' &&
            c.object.value !== definition.label
          )
            issue(path, 'A comparison cell is named by its question’s label');
        }
        if (provision.parties)
          issue(path, 'A comparison cell names no parties');
        if (c.predicate === 'states_provision' && !facet.status)
          issue(path, 'A stated comparison cell records its status');
        if (c.predicate === 'provision_not_found' && facet.status)
          issue(path, 'A recorded absence has no stated status');
        const cell = `${c.subject} ${facet.id}`;
        if (comparisonCells.has(cell))
          issue(path, `One comparison cell per edition and question: ${cell}`);
        comparisonCells.add(cell);
      } else if (provision && isComparisonKey(provision.key) && !law && !terms)
        issue(path, 'A comparison key belongs only to comparison cells');
      if (c.predicate === 'changes_from' && provision) {
        const stated = (doc: string) =>
          data.claims.some(
            (o) =>
              o.predicate === 'states_provision' &&
              o.subject === doc &&
              o.attributes?.provision?.key === provision.key,
          );
        if (
          c.object.kind !== 'entity' ||
          !stated(c.subject) ||
          !stated(c.object.entityId)
        )
          issue(
            path,
            'A provision change requires the provision to be stated in both inspected editions',
          );
        if (provision.parties)
          issue(path, 'Parties belong to provision claims, not to changes');
      }
      if (
        c.predicate === 'control_assessed' &&
        (c.object.kind !== 'literal' || typeof c.object.value !== 'string')
      )
        issue(path, 'A control assessment is named by a text label');
      if (c.predicate === 'provision_assessed') {
        if (!provision || provision.parties)
          issue(
            path,
            'A provision assessment names the assessed provision by kind and key, without parties',
          );
        if (c.object.kind !== 'literal' || typeof c.object.value !== 'string')
          issue(path, 'A provision assessment is named by a text label');
        if (
          provision &&
          !data.claims.some(
            (o) =>
              o.predicate === 'states_provision' &&
              o.subject === c.subject &&
              o.attributes?.provision?.key === provision.key,
          )
        )
          issue(
            path,
            'A provision assessment requires the assessed provision to be stated in that edition',
          );
      }
      // Participant lists and legislative status (schema 2.19).
      const listing = c.attributes?.listing;
      if (c.predicate === 'lists_participants') {
        if (!listing)
          issue(path, 'A participant list states its count and count basis');
        if (c.object.kind !== 'literal' || typeof c.object.value !== 'string')
          issue(path, 'A participant list is given as a text label');
        if (
          c.derivation !== 'explicit' ||
          !links.some(
            (e) => e?.support === 'supports' && e.sourceRole === 'primary',
          )
        )
          issue(
            path,
            'A participant list is explicit and rests on supporting primary evidence',
          );
        if (!['event', 'snapshot'].includes(c.time.kind))
          issue(path, 'A participant list is dated by its list or its source');
      } else if (listing) {
        issue(path, 'A count of entries belongs only to participant lists');
      }
      // One listed entity's entry (schema 2.27).
      const listedEntity = c.attributes?.listedEntity;
      if (listedEntity) {
        const listed = entities.get(listedEntity);
        if (
          c.predicate !== 'lists_participants' ||
          listing?.count !== 1 ||
          listing.countBasis !== 'counted'
        )
          issue(
            path,
            'A listed entity belongs only to a participant list counted as one entry',
          );
        if (
          !listed ||
          !['organisation', 'public_body', 'country'].includes(listed.type)
        )
          issue(
            path,
            'A listed entity is an organisation, public body or country in the dataset',
          );
      }
      if (statusPredicates.has(c.predicate)) {
        if (
          c.derivation !== 'explicit' ||
          !links.some(
            (e) => e?.support === 'supports' && e.sourceRole === 'primary',
          )
        )
          issue(
            path,
            'A legislative or executive status record is explicit and rests on supporting primary evidence',
          );
        if (c.time.kind !== 'event')
          issue(path, 'A legislative or executive status record is an event');
        if (
          c.attributes?.activityStage === 'announced' &&
          !(c.time.kind === 'event' && c.time.basis === 'announcement')
        )
          issue(
            path,
            'An announced revocation is dated by its announcement, not by a formal act',
          );
      }
      // Control structures and external commitments (schema 2.9).
      const controlClaim = [
        'holds_control_right',
        'formed_entity',
        'converted_into',
      ].includes(c.predicate);
      const control = c.attributes?.control;
      if (controlClaim) {
        if (c.predicate !== 'formed_entity' && !control)
          issue(
            path,
            'Control rights and conversions require an instrument and a stage',
          );
        if (c.predicate === 'holds_control_right' && control && !control.right)
          issue(path, 'A control right names the right held');
        if (c.predicate !== 'holds_control_right' && control?.right)
          issue(path, 'Only control-right claims name a right');
        if (control && control.stage !== 'effective') {
          // A plan, announcement or agreement in principle is dated by its
          // announcement, never by an inferred effective date.
          if (
            c.time.kind !== 'unknown' &&
            !(c.time.kind === 'event' && c.time.basis === 'announcement')
          )
            issue(
              path,
              'A planned, announced or agreed arrangement carries its announcement date or an unknown date',
            );
        } else if (
          control &&
          c.time.kind === 'event' &&
          c.time.basis === 'announcement'
        )
          issue(
            path,
            'An effective arrangement is not dated by its announcement',
          );
        if (
          c.predicate === 'formed_entity' &&
          !['event', 'unknown'].includes(c.time.kind)
        )
          issue(path, 'Formation claims require an event or unknown date');
      } else if (control) {
        issue(
          path,
          'Control attributes belong only to control-right, formation and conversion claims',
        );
      }
      const commitment = c.attributes?.commitment;
      const commitmentClaim = [
        'signed_commitment',
        'declined_commitment',
        'references_commitment',
      ].includes(c.predicate);
      if (commitmentClaim) {
        if (
          c.derivation !== 'explicit' ||
          !links.some((e) => e?.support === 'supports')
        )
          issue(
            path,
            'Signatory, refusal and commitment-link records must be explicit and supported',
          );
        if (c.predicate === 'signed_commitment' && !commitment?.stage)
          issue(
            path,
            'A signatory record states whether intent was announced, a signature made or a listing published',
          );
        if (c.predicate !== 'signed_commitment' && commitment?.stage)
          issue(path, 'Only signatory records carry a signing stage');
        if (c.predicate === 'references_commitment') {
          if (!commitment?.link)
            issue(
              path,
              'A commitment link states how the document links itself',
            );
          // The link is the document's own words, quoted from it.
          if (
            !links.some(
              (e) =>
                e?.support === 'supports' &&
                e.sourceRole === 'primary' &&
                e.passageType === 'quote' &&
                (sources.get(e.sourceId)?.documentId === c.subject ||
                  subject?.sourceIds.includes(e.sourceId)),
            )
          )
            issue(
              path,
              'A commitment link requires a supporting quote from the linking document',
            );
        } else if (commitment?.link) {
          issue(path, 'Only commitment links carry a link kind');
        }
        if (
          c.predicate === 'declined_commitment' &&
          !(c.time.kind === 'event' && c.time.basis === 'announcement')
        )
          issue(path, 'A refusal to sign is dated by its announcement');
      } else if (commitment) {
        issue(
          path,
          'Commitment attributes belong only to signatory, refusal and commitment-link claims',
        );
      }
      // Proposition records (schema 2.11): how a text stands to a proposition.
      const thought = c.attributes?.thought;
      const stance =
        propositionStances[c.predicate as keyof typeof propositionStances];
      if (stance) {
        const target =
          c.object.kind === 'entity'
            ? entities.get(c.object.entityId)
            : undefined;
        if (!target?.proposition)
          issue(
            path,
            'A proposition record points to a concept carrying a proposition',
          );
        if (!thought)
          issue(path, 'A proposition record states its roles and register');
        if (c.derivation !== 'explicit' || c.resolution !== 'supported')
          issue(
            path,
            'A proposition record documents what the text says: explicit and supported',
          );
        if (c.time.kind !== 'event')
          issue(path, 'A proposition record is dated by its text');
        if (thought) {
          const roles = new Set<ThoughtRole>(thought.roles);
          const allowed = allowedRoles[stance];
          const main = mainRoles[stance];
          if (roles.size !== thought.roles.length)
            issue(path, 'Duplicate proposition role');
          if (thought.roles.some((r) => !allowed.includes(r)))
            issue(path, 'A role does not match the record’s predicate');
          if (!thought.roles.some((r) => main.includes(r)))
            issue(
              path,
              'A proposition record needs its articulation, contesting or context role',
            );
          if (
            roles.has('articulation') &&
            (roles.has('earliest-located') ||
              roles.has('most-developed') ||
              roles.has('earliest-located-tier-2'))
          )
            issue(
              path,
              'An articulation is neither earliest located nor most developed',
            );
          if ((stance === 'bears_on') !== Boolean(thought.missing))
            issue(
              path,
              'A context record, and only a context record, names the missing element',
            );
          if (roles.has('earliest-located-term') !== Boolean(thought.term))
            issue(
              path,
              'The earliest-located-term role names its term, and only that role does',
            );
          if (thought.term) {
            const term = thought.term.toLowerCase();
            if (
              !target?.proposition?.terms.some((t) => t.toLowerCase() === term)
            )
              issue(path, 'The term is one of the proposition’s usual names');
            if (!links.some((e) => e?.passage.toLowerCase().includes(term)))
              issue(path, 'The term appears in the record’s evidence');
          }
          if (thought.engagement && stance !== 'contests')
            issue(path, 'Engagement belongs only to a contesting record');
          // Schema 2.13: the tier-2 earliest role belongs to a tier-2 text, and
          // a tiered text is earliest located only within tier 1.
          if (roles.has('earliest-located-tier-2') && thought.tier?.value !== 2)
            issue(path, 'The tier-2 earliest located role needs a tier-2 text');
          if (roles.has('earliest-located') && thought.tier?.value === 2)
            issue(path, 'A tier-2 text is earliest located only within tier 2');
          if (
            roles.has('earliest-located-tier-2') &&
            roles.has('earliest-located')
          )
            issue(path, 'A record holds one earliest located role');
          // A retrospective reports an earlier belief in later wording, so an
          // articulation that reports one is never earliest located
          // (2026-10-17).
          if (
            stance === 'articulates' &&
            thought.retrospective &&
            (roles.has('earliest-located') ||
              roles.has('earliest-located-tier-2'))
          )
            issue(path, 'A retrospective articulation is not earliest located');
          if (
            thought.engagement &&
            /[.!?][”"’)]?\s+[A-Z“"]/.test(thought.engagement.rationale)
          )
            issue(path, 'An engagement rationale is one sentence');
          const retro = thought.retrospective;
          if (
            retro?.from &&
            retro.until &&
            dateBoundary(retro.from, false) > dateBoundary(retro.until, true)
          )
            issue(path, 'A reported belief starts before it ends');
          if (c.time.kind === 'event') {
            const reported = retro?.until ?? retro?.from;
            if (
              reported &&
              dateBoundary(reported, false) > dateBoundary(c.time.date, true)
            )
              issue(path, 'A retrospective reports a belief held before it');
            if (
              thought.claimed &&
              dateBoundary(thought.claimed.date, false) >
                dateBoundary(c.time.date, true)
            )
              issue(path, 'A claimed date is not later than the work’s date');
            if (
              thought.attested?.date &&
              dateBoundary(thought.attested.date, true) <
                dateBoundary(c.time.date, false)
            )
              issue(
                path,
                'An attested date is not earlier than the work’s date',
              );
          }
        }
        // Schema 2.33: a text speaks with one voice in every record of it.
        if (thought) {
          const voice = thought.voice ?? null;
          const seen = textVoices.get(c.subject);
          if (seen !== undefined && seen !== voice)
            issue(
              path,
              'Every proposition record of a text gives the same voice',
            );
          textVoices.set(c.subject, voice);
        }
      } else if (thought) {
        issue(path, 'Thought attributes belong only to proposition records');
      }
      // Prediction records (schema 2.32).
      const prediction = c.attributes?.prediction;
      if ((c.predicate === 'states_prediction') !== !!prediction)
        issue(
          path,
          'A prediction record carries its prediction attributes, and only it',
        );
      if (prediction) {
        const pr = prediction;
        const supporting = links.filter(
          (e) => e?.support === 'supports' && e.sourceRole === 'primary',
        );
        const quoted = supporting
          .filter((e) => e!.passageType === 'quote')
          .map((e) => normaliseWords(e!.passage));
        const paraphrased = supporting
          .filter((e) => e!.passageType === 'paraphrase')
          .flatMap((e) => quotedFragments(e!.passage).map(normaliseWords));
        // Words a record gives as the text's: inside a quoted passage, or
        // inside the quoted words of a labelled paraphrase.
        const inText = (words: string) => {
          const w = normaliseWords(words);
          return (
            quoted.some((q) => q.includes(w)) ||
            paraphrased.some((q) => q.includes(w))
          );
        };
        if (c.derivation !== 'explicit')
          issue(path, 'A prediction record documents what a text states');
        if (c.object.kind !== 'literal' || c.object.value !== pr.event.text)
          issue(path, 'A prediction record is named by its predicted event');
        if (c.time.kind !== 'event')
          issue(path, 'A prediction record is dated by its text');
        if ((c.resolution !== 'supported') !== !!pr.dispute)
          issue(
            path,
            'A prediction record is contested or unresolved only with a documentary dispute about wording, attribution or version',
          );
        if (!supporting.length)
          issue(
            path,
            'A prediction record rests on a supporting primary passage',
          );
        if (pr.event.type === 'quote' && !inText(pr.event.text))
          issue(path, 'A quoted predicted event lies in a quoted passage');
        if (pr.event.type === 'paraphrase' && !pr.event.note)
          issue(path, 'A paraphrased predicted event carries a note');
        const h = pr.horizon;
        if (h.kind !== 'figure' && (!h.words || !inText(h.words)))
          issue(path, 'The horizon’s words lie in a quoted passage');
        if (pr.probability && !inText(pr.probability.words))
          issue(path, 'The probability’s words lie in a quoted passage');
        if (pr.confidence && !inText(pr.confidence.words))
          issue(path, 'The confidence’s words lie in a quoted passage');
        // Years only where printed, and only for printed-year kinds.
        if (h.years && !yearHorizonKinds.includes(h.kind))
          issue(path, 'Only a printed-year horizon carries years');
        if (h.kind === 'absolute' && !h.years)
          issue(path, 'An absolute horizon carries its printed years');
        for (const y of h.years ?? [])
          if (
            !h.asStated.includes(String(y)) ||
            !supporting.some((e) => e!.passage.includes(String(y)))
          )
            issue(path, `A horizon year is printed in the text: ${y}`);
        if (h.kind === 'relative' && !h.interval)
          issue(path, 'A relative horizon keeps its interval');
        if (h.interval && h.kind !== 'relative' && h.kind !== 'quantile')
          issue(
            path,
            'Only a relative horizon, or probabilities over a stated span, keep an interval',
          );
        if (h.interval?.from === 'occasion' && !pr.occasion)
          issue(path, 'A horizon that counts from an occasion names it');
        if (
          pr.occasion &&
          c.time.kind === 'event' &&
          dateBoundary(pr.occasion.date, false) >
            dateBoundary(c.time.date, true)
        )
          issue(path, 'An occasion is not later than the text');
        if (h.kind === 'quantile' && (h.years?.length ?? 0) > 1 && !pr.points)
          issue(path, 'A record with several points lists each point');
        // Form and predictor.
        const k = pr.predictor.kind;
        if ((pr.form === 'expert-survey') !== (k === 'survey'))
          issue(path, 'A survey’s figure belongs to the survey');
        if ((pr.form === 'expert-survey') !== !!pr.survey)
          issue(path, 'A survey record, and only it, describes its survey');
        if ((pr.form === 'platform-question') !== (k === 'platform'))
          issue(path, 'A platform figure belongs to the platform');
        if ((pr.form === 'platform-question') !== !!pr.capture)
          issue(path, 'A platform figure, and only it, has a dated capture');
        if ((pr.form === 'public-bet') !== !!pr.bet)
          issue(path, 'A public bet, and only it, names its parties');
        // Schema 2.35: a reported statement may name its predictor (a person
        // a text quotes), and then names its reporter too. Not gated by the
        // version: no earlier dataset holds such a record.
        if (k === 'unnamed' && pr.form !== 'reported-statement')
          issue(path, 'An unnamed predictor belongs to a reported statement');
        if (
          pr.form === 'reported-statement' &&
          k !== 'unnamed' &&
          k !== 'person' &&
          k !== 'persons'
        )
          issue(path, 'A reported statement has an unnamed or named person');
        if ((pr.form === 'reported-statement') !== !!pr.predictor.reporter)
          issue(path, 'A reported statement, and only it, has a reporter');
        if (pr.mode && pr.form !== 'stated-forecast')
          issue(path, 'Only a stated forecast is marked as forecast or aim');
        if (k === 'person' && (pr.predictor.entityIds?.length ?? 0) > 1)
          issue(path, 'A person predictor names one person');
        for (const e of [
          ...(pr.predictor.entityIds ?? []),
          ...(pr.predictor.reporter?.entityId
            ? [pr.predictor.reporter.entityId]
            : []),
          ...(pr.bet?.parties.flatMap((p) =>
            p.entityId ? [p.entityId] : [],
          ) ?? []),
        ])
          if (!entities.has(e))
            issue(path, `A predictor or party is not a record: ${e}`);
        if (c.time.kind === 'event') {
          if (
            pr.attested?.date &&
            dateBoundary(pr.attested.date, true) <
              dateBoundary(c.time.date, false)
          )
            issue(path, 'An attested date is not earlier than the text’s date');
          if (
            pr.retrospective &&
            dateBoundary(pr.retrospective.estimateOf, false) >
              dateBoundary(c.time.date, true)
          )
            issue(path, 'A retrospective reports an estimate made before it');
        }
        // No verdict, ranking or priority in the record's own words.
        for (const t of [
          c.statement,
          c.qualification,
          c.time.note,
          pr.event.note,
          pr.horizon.note,
          pr.hedge,
          pr.conditions,
          pr.attested?.note,
          pr.retrospective?.note,
          pr.capture?.note,
          pr.occasion?.note,
          ...links.map((e) => e?.note),
        ])
          if (t && predictionVerdictWords.test(unquoted(t)))
            issue(
              path,
              `A prediction record does not judge fulfilment, rank or claim priority: ${unquoted(t).match(predictionVerdictWords)![0]}`,
            );
      }
      if (c.predicate === 'enacted' && c.time.kind !== 'event')
        issue(path, 'Enactment requires an event date');
      const assessment = isAssessment(c);
      if (posedQuestions) {
        // An assessment frames a question that sources take positions on, and
        // an unresolved record has context evidence only: neither is a
        // proposition that a source states.
        if (assessment && c.derivation !== 'posed')
          issue(path, 'An assessment is a question posed by Selekoa');
        if (c.resolution === 'unresolved' && c.derivation === 'explicit')
          issue(
            path,
            'An unresolved record is not stated by a source; record it as posed or inferred',
          );
        if (c.derivation === 'posed' && c.resolution === 'supported')
          issue(
            path,
            'A posed question is contested or unresolved; a settled proposition is explicit or inferred',
          );
        // An interval is a validity period; the publication dates of the
        // sources that discuss a question are not one.
        if (assessment && c.time.kind === 'interval')
          issue(
            path,
            'An assessment is dated by what it assesses or left undated, never by an interval',
          );
      }
      if (assessment) {
        if (c.resolution === 'supported')
          issue(
            path,
            'An assessment is recorded as contested or unresolved, never supported',
          );
        if (
          c.resolution === 'contested' &&
          !(
            links.some((e) => e?.support === 'supports') &&
            links.some((e) => e?.support === 'contradicts')
          )
        )
          issue(path, 'A contested assessment keeps evidence on both sides');
        const publishers = new Set(
          links.map((e) => (e ? sources.get(e.sourceId)?.publisher : '')),
        );
        if (publishers.size < 2)
          issue(
            path,
            'An assessed effect requires sources from at least two publishers',
          );
      }
      if (c.predicate === 'founding_stated') {
        // The object gives the date as the source words it ("late 2013");
        // an event record carries it at the precision stated, and its year
        // must be the one the wording names.
        const value = c.object.kind === 'literal' ? c.object.value : null;
        if (typeof value !== 'string')
          issue(path, 'A stated founding date is a text literal');
        if (c.time.kind !== 'unknown' && c.time.kind !== 'event')
          issue(path, 'A stated founding date is an event or unknown');
        if (
          c.time.kind === 'event' &&
          typeof value === 'string' &&
          !value.includes(c.time.date.slice(0, 4))
        )
          issue(
            path,
            'A stated founding date’s event year must be the year the wording names',
          );
      }
      if (
        ['licensing_hiring_agreement', 'unit_disbanded'].includes(
          c.predicate,
        ) &&
        (c.attributes?.transactionStage ||
          c.attributes?.transactionType ||
          c.attributes?.amount)
      )
        issue(
          path,
          'Licensing-and-hiring agreements and disbanded units carry no transaction stage or amount',
        );
      if (c.predicate === 'licensing_hiring_agreement') {
        if (c.derivation !== 'explicit')
          issue(path, 'A licensing and hiring agreement must be explicit');
        if (!['event', 'unknown'].includes(c.time.kind))
          issue(
            path,
            'A licensing and hiring agreement is dated by its announcement or left unknown',
          );
      }
      const reason = c.attributes?.statedReason;
      if (reason) {
        if (
          !['person', 'organisation'].includes(
            entities.get(reason.by)?.type ?? '',
          )
        )
          issue(
            path,
            'A stated reason names the person or organisation that stated it',
          );
        const passage = evidence.get(reason.evidenceId);
        if (
          !c.evidenceIds.includes(reason.evidenceId) ||
          !passage ||
          passage.support === 'contradicts'
        )
          issue(
            path,
            'A stated reason rests on a supporting or context passage of the same record',
          );
      }
      if (
        c.predicate === 'departure_announced' &&
        (c.time.kind !== 'event' || !c.attributes?.role)
      )
        issue(
          path,
          'Departure announcements require an event date and a specified role',
        );
      // Schema 2.23: a partnership and an award, each as the announcing party
      // states it. An announced partnership is not a contract performed, and
      // an "up to" amount stays in the statement, never a recorded amount.
      if (c.predicate === 'partnership_announced') {
        if (c.attributes?.activityStage !== 'announced')
          issue(path, 'An announced partnership keeps the stage announced');
        if (
          c.time.kind !== 'unknown' &&
          !(c.time.kind === 'event' && c.time.basis === 'announcement')
        )
          issue(
            path,
            'An announced partnership is dated by its announcement or left unknown',
          );
        if (c.attributes?.amount?.bound === 'up_to')
          issue(
            path,
            'An “up to” amount of an announced partnership stays in its statement',
          );
      }
      if (c.predicate === 'award_announced') {
        if (!(c.time.kind === 'event' && c.time.basis === 'announcement'))
          issue(path, 'An announced award is dated by its announcement');
        if (c.attributes?.amount)
          issue(path, 'An announced award records no amount');
      }
      if (
        ['partnership_announced', 'award_announced'].includes(c.predicate) &&
        (c.derivation !== 'explicit' ||
          c.resolution !== 'supported' ||
          !links.some(
            (e) => e?.support === 'supports' && e.sourceRole === 'primary',
          ))
      )
        issue(
          path,
          'An announced partnership or award is explicit, supported and rests on a supporting primary passage of the announcement',
        );
      if (
        ['co_founded', 'launched', 'acquired'].includes(c.predicate) &&
        !['event', 'unknown'].includes(c.time.kind)
      )
        issue(
          path,
          'Founding, launch and acquisition claims require an event or unknown date',
        );
      if (new Set(c.evidenceIds).size !== c.evidenceIds.length)
        issue(path, 'Duplicate evidence reference');
      links.forEach((e) => {
        if (!e || e.claimId !== c.id)
          issue(path, 'Evidence must exist and link back to this claim');
      });
      const supporting = links.filter((e) => e?.support === 'supports');
      if (c.resolution !== 'unresolved' && !supporting.length)
        issue(
          path,
          'Supported and contested claims require supporting evidence',
        );
      if (
        c.resolution === 'contested' &&
        !links.some((e) => e?.support === 'contradicts')
      )
        issue(path, 'Contested resolution requires counterevidence');
      // Supporting or contradicting evidence makes a record supported or
      // contested; an unresolved question carries context evidence only.
      if (
        c.resolution === 'unresolved' &&
        links.some((e) => e && e.support !== 'context')
      )
        issue(path, 'Unresolved records carry context evidence only');
      if (c.derivation === 'inferred' && !c.inferenceRationale)
        issue(path, 'Inferences require an explicit rationale and premises');
      if (c.derivation !== 'inferred' && c.inferenceRationale)
        issue(
          path,
          'Only inferred claims carry an inference rationale and premises',
        );
      if (
        c.editorialState === 'accepted' &&
        !links.some((e) => e?.verification === 'human_reviewed')
      )
        issue(path, 'Accepted claims require human-reviewed evidence');
      if (c.time.kind === 'interval') {
        if (!c.time.from && !c.time.until)
          issue(path, 'An interval needs a boundary; otherwise use unknown');
        if (
          c.time.from &&
          c.time.until &&
          dateBoundary(c.time.from, false) > dateBoundary(c.time.until, true)
        )
          issue(path, 'Interval ends before it begins');
      }
      if (c.supersedes && (!claims.has(c.supersedes) || c.supersedes === c.id))
        issue(path, 'Invalid supersedes reference');
      const attrs = c.attributes;
      if (attrs?.transactionType) {
        if (!attrs.transactionStage || !attrs.relationshipContext)
          issue(
            path,
            'Typed transactions require stage and relationship context',
          );
        if (!['capital', 'compute'].includes(c.topic))
          issue(path, 'Typed transactions require capital or compute topic');
        if (attrs.quantity && !attrs.quantity.bound)
          issue(path, 'Typed quantities require an explicit bound');
        if (
          attrs.relationshipContext === 'internal' &&
          (attrs.amount ||
            [
              'investment',
              'equity_investment',
              'convertible_debt',
              'funding_round',
              'venture_equity',
              'cloud_services',
            ].includes(attrs.transactionType))
        )
          issue(
            path,
            'Internal resource use is not an external financial transaction',
          );
      }
      if (
        [
          'invested_in',
          'extended_credit_to',
          'compute_capacity',
          'cloud_terms',
          'plans_infrastructure_spend',
          'plans_capacity',
        ].includes(c.predicate) &&
        !attrs?.transactionType
      )
        issue(path, 'Transaction predicates require typed attributes');
      if (
        c.predicate === 'invested_in' &&
        !['invested', 'closed', 'paid', 'completed'].includes(
          attrs?.transactionStage ?? '',
        )
      )
        issue(path, 'Realised investment requires a realised stage');
      if (
        c.predicate === 'investment_announced' &&
        attrs?.transactionType &&
        ![
          'announced',
          'committed',
          'planned',
          'letter_of_intent',
          'term_sheet',
        ].includes(attrs.transactionStage ?? '')
      )
        issue(path, 'Investment announcement is not a realised investment');
      if (
        ['plans_capacity', 'plans_infrastructure_spend'].includes(
          c.predicate,
        ) &&
        attrs?.transactionStage !== 'planned'
      )
        issue(path, 'Plans require planned stage');
      if (attrs?.amount?.scope === 'round_total' && c.object.kind !== 'literal')
        issue(path, 'Round totals must remain literal claims');
      if (
        c.predicate === 'announced_funding' &&
        attrs?.amount &&
        (attrs.amount.scope !== 'round_total' ||
          c.object.kind !== 'literal' ||
          c.object.value !== attrs.amount.value ||
          c.object.unit !== attrs.amount.currency)
      )
        issue(path, 'Funding literal must match its round total and currency');
      if (
        c.attributes?.amount &&
        !c.attributes.transactionStage &&
        !c.attributes.awardStage
      )
        issue(path, 'Amounts require a transaction or award stage');
      if (c.attributes?.awardStage && c.predicate !== 'government_award')
        issue(path, 'An award stage belongs to a government award');
      if (
        (c.attributes?.power &&
          ![
            'power_agreement',
            'regulator_decision',
            'announced_plan',
            'government_award',
          ].includes(c.predicate)) ||
        (c.attributes?.supply &&
          !['supply_agreement', 'compute_capacity'].includes(c.predicate))
      )
        issue(path, 'Power and supply terms belong to their agreements');
      const range = c.attributes?.quantity?.range;
      if (
        range &&
        (range.from > range.to || c.attributes!.quantity!.value !== range.to)
      )
        issue(path, 'A range runs upwards and its upper end is the value');
      for (const d of c.attributes?.statedDates ?? [])
        if (!d.date && !d.wording)
          issue(path, 'A stated date needs a date or its wording');
      if (
        c.predicate === 'participated_in_round' &&
        c.attributes?.amount?.scope === 'round_total'
      )
        issue(path, 'Do not attribute round total to a participating investor');
      if (c.recordedAt > data.meta.updatedAt)
        issue(path, 'Record date is after dataset update');
    });
    if (propositionRecords) {
      // Roles across the located texts: one earliest located articulation per
      // proposition, decided by the date of its wording (the attested date
      // where the wording survives only in a later copy); at most one most
      // developed record; one earliest located use of a usual name. One record
      // per text, proposition and stance.
      const wording = (c: Claim) => {
        const attested = c.attributes?.thought?.attested;
        if (attested) return attested.date;
        return c.time.kind === 'event' ? c.time.date : undefined;
      };
      const earlier = (a: string, b: string) =>
        dateBoundary(a, true) < dateBoundary(b, false);
      const has = (c: Claim, role: ThoughtRole) =>
        !!c.attributes?.thought?.roles.includes(role);
      const byProposition = new Map<string, Claim[]>();
      const seen = new Set<string>();
      data.claims.forEach((c, i) => {
        if (!(c.predicate in propositionStances) || c.object.kind !== 'entity')
          return;
        const key = [c.subject, c.object.entityId, c.predicate].join('|');
        if (seen.has(key))
          issue(['claims', i], 'One record per text, proposition and stance');
        seen.add(key);
        byProposition.set(c.object.entityId, [
          ...(byProposition.get(c.object.entityId) ?? []),
          c,
        ]);
      });
      for (const [id, list] of byProposition) {
        const proposition = entities.get(id)?.proposition;
        if (!proposition) continue;
        // Schema 2.13: in a tiered collection each rule applies within a
        // tier. Tier-1 and untiered records share the earliest-located role;
        // tier-2 records have their own.
        const tierGroups: [ThoughtRole, Claim[]][] = [
          [
            'earliest-located',
            list.filter((c) => c.attributes?.thought?.tier?.value !== 2),
          ],
          [
            'earliest-located-tier-2',
            list.filter((c) => c.attributes?.thought?.tier?.value === 2),
          ],
        ];
        for (const [role, group] of tierGroups) {
          const tier = role === 'earliest-located' ? '' : ' in tier 2';
          // In a tiered collection a relay record reports a view its author
          // does not state as their own: it never holds earliest located, and
          // its date does not decide which record does (2026-10-16). Schema
          // 2.33: the same holds where a collection records each text's voice
          // (decision 6a of "AI and money", 2026-11-03).
          const own = (c: Claim) =>
            !(
              c.attributes?.thought?.register === 'relay' &&
              (c.attributes.thought.tier || c.attributes.thought.voice)
            );
          for (const c of group)
            if (!own(c) && has(c, role))
              issue(
                ['claims'],
                `${id}: ${c.id} is a relay record and cannot be earliest located`,
              );
          const articulations = group.filter(
            (c) =>
              c.predicate === 'articulates_proposition' &&
              own(c) &&
              !c.attributes?.thought?.retrospective,
          );
          const earliest = articulations.filter((c) => has(c, role));
          // Schema 2.16: a withheld role has no holder until the decision
          // that withheld it is revisited.
          // Schema 2.28: a headline under re-check has no holder either.
          const rechecked = (headline: RecheckHeadline) =>
            role === 'earliest-located' &&
            !!proposition.underRecheck?.some((r) => r.headline === headline);
          if (rechecked('earliest-located') && earliest.length)
            issue(
              ['claims'],
              `${id}: the earliest located role is under re-check, so no articulation holds it`,
            );
          const withheld =
            proposition.withheld?.some((w) => w.role === role) ||
            rechecked('earliest-located');
          if (withheld && earliest.length)
            issue(
              ['claims'],
              `${id}: the earliest located role${tier} is withheld, so no articulation holds it`,
            );
          if (!withheld && articulations.length && earliest.length !== 1)
            issue(
              ['claims'],
              `${id}: exactly one articulation is earliest located${tier}`,
            );
          if (earliest.length === 1) {
            const date = wording(earliest[0]);
            if (!date)
              issue(
                ['claims'],
                `${id}: the earliest located record needs dated wording`,
              );
            else
              for (const c of articulations) {
                const other = wording(c);
                if (c !== earliest[0] && other && earlier(other, date))
                  issue(
                    ['claims'],
                    `${id}: ${c.id} is dated before the earliest located record${tier}`,
                  );
              }
          }
          // Schema 2.12: at most one earliest located contesting record, under
          // the same date rule as for articulations.
          const contesting = group.filter(
            (c) => c.predicate === 'contests_proposition' && own(c),
          );
          const earliestContest = contesting.filter((c) => has(c, role));
          if (
            rechecked('earliest-located-contesting') &&
            earliestContest.length
          )
            issue(
              ['claims'],
              `${id}: the earliest located contesting role is under re-check, so no contesting record holds it`,
            );
          if (earliestContest.length > 1)
            issue(
              ['claims'],
              `${id}: at most one contesting record is earliest located${tier}`,
            );
          if (earliestContest.length === 1) {
            const date = wording(earliestContest[0]);
            if (!date)
              issue(
                ['claims'],
                `${id}: the earliest located contesting record needs dated wording`,
              );
            else
              for (const c of contesting) {
                const other = wording(c);
                if (c !== earliestContest[0] && other && earlier(other, date))
                  issue(
                    ['claims'],
                    `${id}: ${c.id} is dated before the earliest located contesting record${tier}`,
                  );
              }
          }
        }
        if (list.filter((c) => has(c, 'most-developed')).length > 1)
          issue(['claims'], `${id}: at most one record is most developed`);
        const terms = proposition.terms.map((t) => t.toLowerCase());
        const usesTerm = (c: Claim) =>
          c.evidenceIds.some((e) =>
            terms.some((t) =>
              evidence.get(e)?.passage.toLowerCase().includes(t),
            ),
          );
        const termRecords = list.filter((c) => has(c, 'earliest-located-term'));
        const users = list.filter(usesTerm);
        const termRechecked = !!proposition.underRecheck?.some(
          (r) => r.headline === 'earliest-located-term',
        );
        // Schema 2.29: a dropped name headline has no holder, and is neither
        // under re-check nor set on a proposition without usual names.
        const termDropped = !!proposition.noTermHeadline;
        if (termDropped && (termRechecked || !proposition.terms.length))
          issue(
            ['claims'],
            `${id}: a dropped name headline needs usual names and is not under re-check`,
          );
        if (termDropped && termRecords.length)
          issue(
            ['claims'],
            `${id}: the name headline is dropped, so no record is the earliest located use of a usual name`,
          );
        else if (termRechecked && termRecords.length)
          issue(
            ['claims'],
            `${id}: the earliest located use of a usual name is under re-check, so no record holds it`,
          );
        else if (
          termRecords.length > 1 ||
          (users.length &&
            !termRecords.length &&
            !termRechecked &&
            !termDropped)
        )
          issue(
            ['claims'],
            `${id}: exactly one record is the earliest located use of a usual name`,
          );
        if (termRecords.length === 1) {
          const date = wording(termRecords[0]);
          for (const c of users) {
            const other = wording(c);
            if (c !== termRecords[0] && other && date && earlier(other, date))
              issue(
                ['claims'],
                `${id}: ${c.id} uses a usual name before the earliest located term record`,
              );
          }
        }
      }
    }
    if (namingRecords) {
      // Schema 2.26. A naming record is a `uses_term` record of a concept with
      // a naming criterion. One record per concept is the earliest located
      // use, unless the role is withheld, decided by the date of the wording
      // (the attested date where it survives only in a later copy); no use
      // that meets the criterion is dated definitely before it.
      data.entities.forEach((e, i) => {
        if (e.naming && e.type !== 'concept')
          issue(['entities', i], `A naming criterion is a concept's: ${e.id}`);
      });
      const wording = (c: Claim) => {
        const attested = c.attributes?.naming?.attested;
        if (attested) return attested.date;
        return c.time.kind === 'event' ? c.time.date : undefined;
      };
      const byConcept = new Map<string, Claim[]>();
      data.claims.forEach((c, i) => {
        const naming = c.attributes?.naming;
        if ((c.predicate === 'uses_term') !== Boolean(naming))
          issue(
            ['claims', i],
            'A uses_term record, and only one, carries naming attributes',
          );
        if (c.attributes?.technical && c.predicate !== 'discusses')
          issue(
            ['claims', i],
            'A defining-statement kind belongs to discusses',
          );
        if (c.predicate !== 'uses_term' || c.object.kind !== 'entity') return;
        if (!entities.get(c.object.entityId)?.naming)
          issue(
            ['claims', i],
            'A naming record names a concept with a criterion',
          );
        if (naming?.role === 'earliest-located' && naming.sense !== 'meets')
          issue(
            ['claims', i],
            'Only a use that meets the criterion is earliest located',
          );
        byConcept.set(c.object.entityId, [
          ...(byConcept.get(c.object.entityId) ?? []),
          c,
        ]);
      });
      for (const [id, list] of byConcept) {
        const naming = entities.get(id)?.naming;
        if (!naming) continue;
        const meets = list.filter(
          (c) => c.attributes?.naming?.sense === 'meets',
        );
        const earliest = meets.filter(
          (c) => c.attributes?.naming?.role === 'earliest-located',
        );
        if (naming.withheld && earliest.length)
          issue(
            ['claims'],
            `${id}: the earliest located use is withheld, so no record holds it`,
          );
        if (!naming.withheld && meets.length && earliest.length !== 1)
          issue(['claims'], `${id}: exactly one use is earliest located`);
        if (earliest.length !== 1) continue;
        const date = wording(earliest[0]);
        if (!date) {
          issue(
            ['claims'],
            `${id}: the earliest located use needs dated wording`,
          );
          continue;
        }
        for (const c of meets) {
          const other = wording(c);
          if (
            c !== earliest[0] &&
            other &&
            dateBoundary(other, true) < dateBoundary(date, false)
          )
            issue(
              ['claims'],
              `${id}: ${c.id} is dated before the earliest located use`,
            );
        }
      }
    }
    data.evidence.forEach((e, i) => {
      if (!claims.get(e.claimId)?.evidenceIds.includes(e.id))
        issue(['evidence', i], 'Orphaned evidence');
      if (!sources.has(e.sourceId)) issue(['evidence', i], 'Missing source');
      if (e.verification === 'human_reviewed' && !e.reviewer)
        issue(['evidence', i], 'Human review requires a reviewer');
      if (e.verification === 'machine_checked' && e.reviewer)
        issue(['evidence', i], 'Machine checks cannot carry a human reviewer');
      if (e.checkedAt > data.meta.updatedAt)
        issue(['evidence', i], 'Evidence checked after dataset update');
      // Schema 2.31: a translation belongs beside a quotation in another
      // language than English.
      if (
        e.translation &&
        (e.passageType !== 'quote' ||
          (sources.get(e.sourceId)?.language ?? 'en').startsWith('en'))
      )
        issue(
          ['evidence', i],
          'A translation belongs only to a quotation in another language',
        );
      for (const id of e.contextOnly?.claimIds ?? []) {
        if (!claims.has(id))
          issue(['evidence', i], `Required context is not a record: ${id}`);
        if (id === e.claimId)
          issue(['evidence', i], 'Required context is another record');
      }
    });
  });

export type Entity = z.infer<typeof entitySchema>;
export type Claim = z.infer<typeof claimSchema>;
export type Source = z.infer<typeof sourceSchema>;
export type Evidence = z.infer<typeof evidenceSchema>;
export type Dataset = z.infer<typeof datasetSchema>;
