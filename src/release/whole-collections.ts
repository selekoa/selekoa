/**
 * The collection definitions as releases record them: those the application
 * reads (src/release/collections.ts), each propositions collection whole,
 * with its reader text. Not part of the browser's shared code.
 */
import { propositionCollections } from '../reading/human-thought';
import { modelCards } from '../reading/model-cards';
import { lawsCompared } from '../reading/laws-compared';
import { releaseTerms } from '../reading/release-terms';
import { predictionsOnRecord } from '../reading/predictions';
import { peopleAndLabs } from '../reading/people-and-labs';
import { technicalHistory } from '../reading/technical-history';
import { keyPapers } from '../reading/key-papers';
import { keyPapersText } from '../reading/key-papers-text';
import { documentHistories } from '../reading/frontier-safety-frameworks';
import { controlStructures } from '../reading/control-structures';
import { commitmentCollections } from '../reading/commitments';
import { frontierFrameworksAndLaw } from '../reading/frameworks-and-law';
import { computeBuildout } from '../reading/compute-buildout';
import {
  applicationCollections,
  type CollectionDefinition,
} from './collections';

const whole = new Map(propositionCollections.map((c) => [c.id, c]));
/**
 * Document histories, control structures, commitments and guides, whole: the
 * application reads their frames (src/reading/frame-of.ts).
 */
const framed: Partial<
  Record<CollectionDefinition['kind'], CollectionDefinition['definition'][]>
> = {
  documents: documentHistories,
  control: controlStructures,
  commitments: commitmentCollections,
  guide: [frontierFrameworksAndLaw, computeBuildout],
};
const wholeOf = (c: CollectionDefinition): CollectionDefinition => {
  const found = framed[c.kind]?.find((d) => d.id === c.definition.id);
  return found ? { kind: c.kind, definition: found } : c;
};

export const wholeCollections: CollectionDefinition[] =
  applicationCollections.map((c) =>
    c.kind === 'propositions'
      ? { kind: c.kind, definition: whole.get(c.definition.id)! }
      : c.kind === 'compare' && c.definition.id === modelCards.id
        ? { kind: c.kind, definition: modelCards }
        : c.kind === 'compare' && c.definition.id === lawsCompared.id
          ? { kind: c.kind, definition: lawsCompared }
          : c.kind === 'compare' && c.definition.id === releaseTerms.id
            ? { kind: c.kind, definition: releaseTerms }
            : c.kind === 'predictions' &&
                c.definition.id === predictionsOnRecord.id
              ? { kind: c.kind, definition: predictionsOnRecord }
              : c.kind === 'labs' && c.definition.id === peopleAndLabs.id
                ? { kind: c.kind, definition: peopleAndLabs }
                : c.kind === 'kinds' && c.definition.id === technicalHistory.id
                  ? { kind: c.kind, definition: technicalHistory }
                  : c.kind === 'papers' && c.definition.id === keyPapers.id
                    ? {
                        kind: c.kind,
                        definition: { ...keyPapers, ...keyPapersText },
                      }
                    : wholeOf(c),
  );
