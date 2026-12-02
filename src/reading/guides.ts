// Frames: the guides without their reader text, which loads with each
// guide's page (./frame-of.ts). Search and the release read them whole.
import { frontierFrameworksAndLawFrame } from './frameworks-and-law-frame';
import { frameworkChangesFrame } from './framework-changes-frame';
import { computeBuildoutFrame } from './compute-buildout-frame';
import {
  kindsGuideId,
  kindsGuideQuestion,
  kindsGuideTitle,
} from './kinds-of-ai-page';

/** Guided readings: pages that bring several collections' records together. */
export const guides = [frontierFrameworksAndLawFrame];

/**
 * Guided readings of the framework comparison, edition by edition. Not yet a
 * release collection: registering one changes the release input.
 */
export const editionGuides = [frameworkChangesFrame];

/**
 * Guided readings of the compute, power and chip records. Not yet a release
 * collection, for the same reason.
 */
export const computeGuides = [computeBuildoutFrame];

/**
 * The reader's guide over "Kinds of AI", by its address, title and question
 * only: its steps (./kinds-of-ai-guide.ts) load with its page. Not a release
 * collection.
 */
export const kindsGuides = [
  { id: kindsGuideId, title: kindsGuideTitle, question: kindsGuideQuestion },
];

const allGuides: { id: string; title: string; question: string }[] = [
  ...guides,
  ...editionGuides,
  ...computeGuides,
  ...kindsGuides,
];

/** Every guided reading's address id, in page order. */
export const guideIds = allGuides.map((g) => g.id);

/** A guided reading's title and question, for page metadata. */
export const guideById = (id: string) => allGuides.find((g) => g.id === id);
