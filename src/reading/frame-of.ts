/**
 * A collection's frame: the collection without its reader text, which only
 * its own page, its research starter, search and the release read. Shared
 * code (every page's download) holds the frames, written out in the
 * `*-frame.ts` modules beside each collection; ./frames.test.ts checks that
 * each written frame equals the frame of its whole collection, so a change
 * to a collection's records shows up there. Not imported by the application.
 */
import type {
  ControlStructureCollection,
  ControlStructureFrame,
} from '../domain/control-structures';
import type {
  CommitmentsCollection,
  CommitmentsFrame,
} from '../domain/commitments';
import type {
  DocumentHistoryCollection,
  DocumentHistoryFrame,
} from '../domain/document-history';
import type {
  QuestionStarterDefinition,
  QuestionStarterFrame,
} from '../domain/question-starter';
import type {
  FrameworksLawCollection,
  FrameworksLawFrame,
} from '../domain/frameworks-law';
import type {
  ComputeBuildoutCollection,
  ComputeBuildoutFrame,
} from '../domain/compute-buildout';
import type {
  FrameworkChangesCollection,
  FrameworkChangesFrame,
} from '../domain/framework-changes';

/** An object without some of its fields; every other field is kept. */
function without<T extends object, K extends keyof T>(
  value: T,
  keys: readonly K[],
): Omit<T, K> {
  return Object.fromEntries(
    Object.entries(value).filter(([k]) => !keys.includes(k as K)),
  ) as Omit<T, K>;
}

const withoutText = <T extends { text: string }>(items: readonly T[]) =>
  items.map((item) => without(item, ['text']));

export const controlFrameOf = (
  c: ControlStructureCollection,
): ControlStructureFrame => ({
  ...without(c, ['introduction', 'limits', 'openQuestions', 'stops']),
  openQuestions: withoutText(c.openQuestions),
  stops: withoutText(c.stops),
});

export const commitmentsFrameOf = (
  c: CommitmentsCollection,
): CommitmentsFrame => ({
  ...without(c, ['introduction', 'limits', 'openQuestions', 'stops']),
  openQuestions: withoutText(c.openQuestions),
  stops: withoutText(c.stops),
});

export const historyFrameOf = (
  c: DocumentHistoryCollection,
): DocumentHistoryFrame => ({
  ...without(c, ['introduction', 'limits', 'openQuestions', 'rowNotes']),
  openQuestions: withoutText(c.openQuestions),
  ...(c.rowNotes ? { rowNotes: withoutText(c.rowNotes) } : {}),
});

export const starterFrameOf = (
  d: QuestionStarterDefinition,
): QuestionStarterFrame => ({
  ...without(d, ['scope', 'limits', 'sections', 'gaps']),
  sections: d.sections.map((s) => without(s, ['title', 'description'])),
  gaps: d.gaps.map((g) => without(g, ['area', 'text', 'task'])),
});

export const frameworksLawFrameOf = (
  c: FrameworksLawCollection,
): FrameworksLawFrame => ({
  ...without(c, [
    'coverage',
    'orientation',
    'sections',
    'notCovered',
    'limits',
  ]),
  orientation: withoutText(c.orientation),
  sections: c.sections.map((s) =>
    without(s, ['title', 'note', 'relatedHeading']),
  ),
  notCovered: withoutText(c.notCovered),
});

export const computeFrameOf = (
  c: ComputeBuildoutCollection,
): ComputeBuildoutFrame => ({
  ...without(c, [
    'bounds',
    'orientation',
    'sections',
    'orbit',
    'notCovered',
    'limits',
  ]),
  orientation: withoutText(c.orientation),
  sections: c.sections.map((s) => ({
    ...without(s, ['title', 'note', 'groups']),
    groups: s.groups.map((g) => without(g, ['heading'])),
  })),
  orbit: without(c.orbit, ['text']),
  notCovered: withoutText(c.notCovered),
});

export const changesFrameOf = (
  c: FrameworkChangesCollection,
): FrameworkChangesFrame => ({
  ...without(c, ['reading', 'notCovered', 'limits']),
  notCovered: withoutText(c.notCovered),
});
