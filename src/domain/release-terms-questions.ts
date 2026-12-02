/**
 * Release-terms questions (schema 2.36). A release-terms question is
 * Selekoa's question put to every text under which a developer releases or
 * offers a model: a model licence, a usage policy, or a developer's
 * statement that qualifies a policy for named users such as government or
 * defence users. One claim per text and question records what the text
 * states on it, or that no passage was found within a recorded search. The
 * set is copied from the law questions (./law-questions.ts) with its own
 * identifiers (`RT.Q01`…) and keys (`comparison-terms-q01`…), which cannot
 * collide with the framework comparison's facets, the card questions or the
 * law questions. Labels and kinds come from the adjudicated candidate pack
 * (`research/model-release-terms/questions.json`); each question's wording
 * and criterion are in the collection definition
 * (src/reading/release-terms.ts).
 *
 * A licence cell may rest on the usage-policy edition the licence
 * incorporates by reference: the provision names it in `readWith`
 * (scoping decision 5 of 2026-11-24).
 */

/** The kinds of text the questions are put to. */
export type ReleaseTermsTextKind =
  'licence' | 'policy' | 'qualifying statement';

/** The nineteen release-terms questions, in the pack's order. */
export const releaseTermsFacets = [
  {
    id: 'RT.Q01',
    label: 'Edition date',
    kind: 'date',
    appliesTo: ['licence', 'policy', 'qualifying statement'],
  },
  {
    id: 'RT.Q02',
    label: 'Rights granted',
    kind: 'statement',
    appliesTo: ['licence'],
  },
  {
    id: 'RT.Q03',
    label: 'Commercial use',
    kind: 'statement',
    appliesTo: ['licence', 'policy'],
  },
  {
    id: 'RT.Q04',
    label: 'Size threshold',
    kind: 'threshold',
    appliesTo: ['licence'],
  },
  {
    id: 'RT.Q05',
    label: 'Attribution and naming',
    kind: 'required_action',
    appliesTo: ['licence'],
  },
  {
    id: 'RT.Q06',
    label: 'Passing terms on',
    kind: 'required_action',
    appliesTo: ['licence'],
  },
  {
    id: 'RT.Q07',
    label: 'Derivative models',
    kind: 'statement',
    appliesTo: ['licence'],
  },
  {
    id: 'RT.Q08',
    label: 'Training other models',
    kind: 'statement',
    appliesTo: ['licence', 'policy'],
  },
  {
    id: 'RT.Q09',
    label: 'Rights in outputs',
    kind: 'statement',
    appliesTo: ['licence', 'policy'],
  },
  {
    id: 'RT.Q10',
    label: 'Usage policy',
    kind: 'statement',
    appliesTo: ['licence'],
  },
  {
    id: 'RT.Q11',
    label: 'Weapons',
    kind: 'statement',
    appliesTo: ['licence', 'policy', 'qualifying statement'],
  },
  {
    id: 'RT.Q12',
    label: 'Military and warfare',
    kind: 'statement',
    appliesTo: ['licence', 'policy', 'qualifying statement'],
  },
  {
    id: 'RT.Q13',
    label: 'Surveillance and policing',
    kind: 'statement',
    appliesTo: ['licence', 'policy', 'qualifying statement'],
  },
  {
    id: 'RT.Q14',
    label: 'Government users',
    kind: 'exception',
    appliesTo: ['licence', 'policy', 'qualifying statement'],
  },
  {
    id: 'RT.Q15',
    label: 'Places and persons excluded',
    kind: 'statement',
    appliesTo: ['licence', 'policy'],
  },
  {
    id: 'RT.Q16',
    label: 'Termination',
    kind: 'statement',
    appliesTo: ['licence', 'policy'],
  },
  {
    id: 'RT.Q17',
    label: 'Changes to the terms',
    kind: 'revision',
    appliesTo: ['licence', 'policy', 'qualifying statement'],
  },
  {
    id: 'RT.Q18',
    label: 'Governing law',
    kind: 'statement',
    appliesTo: ['licence', 'policy'],
  },
  {
    id: 'RT.Q19',
    label: 'Training data',
    kind: 'statement',
    appliesTo: ['licence', 'policy'],
  },
] as const satisfies readonly {
  id: string;
  label: string;
  kind: string;
  appliesTo: readonly ReleaseTermsTextKind[];
}[];

export type ReleaseTermsFacetId = (typeof releaseTermsFacets)[number]['id'];

export const releaseTermsFacetById = (id: string) =>
  releaseTermsFacets.find((f) => f.id === id);

/** A question's number as the criteria cite it: `RT.Q05` → `Q05`. */
export const releaseTermsFacetNumber = (facetId: string) => facetId.slice(3);

/** The provision key a release-terms cell carries: `comparison-terms-q01` for `RT.Q01`. */
export const releaseTermsFacetKey = (facetId: string) =>
  'comparison-terms-' + releaseTermsFacetNumber(facetId).toLowerCase();

export const isReleaseTermsFacetKey = (key: string) =>
  key.startsWith('comparison-terms-');

/** A release-terms cell: a claim answering one question for one text. */
export const isReleaseTermsCell = (claim: {
  attributes?: { provision?: { facet?: { id: string } } };
}) => !!releaseTermsFacetById(claim.attributes?.provision?.facet?.id ?? '');

/**
 * The kind of text a document is, by its subtype: a licence, a usage
 * policy, or (any other subtype) a qualifying statement.
 */
export const releaseTermsTextKind = (subtype: string | undefined) =>
  subtype === 'Licence'
    ? ('licence' as const)
    : subtype === 'Usage policy'
      ? ('policy' as const)
      : ('qualifying statement' as const);

/**
 * The kinds of text "Model release terms compared" compares, for the address
 * resolver, which builds a page for each question put to one of them.
 * Checked against the collection's frame in src/domain/release-terms.test.ts.
 */
export const releaseTermsKindsCompared: readonly ReleaseTermsTextKind[] = [
  'licence',
  'policy',
  'qualifying statement',
];

/**
 * The questions put to at least one of the given kinds of text, in order:
 * the rows of a page whose texts are of those kinds. Questions on licences
 * alone have no row until licences are compared.
 */
export const releaseTermsFacetsFor = (kinds: readonly ReleaseTermsTextKind[]) =>
  releaseTermsFacets.filter((f) =>
    (f.appliesTo as readonly ReleaseTermsTextKind[]).some((k) =>
      kinds.includes(k),
    ),
  );
