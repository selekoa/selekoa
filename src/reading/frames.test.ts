import { describe, expect, it } from 'vitest';
import {
  changesFrameOf,
  commitmentsFrameOf,
  computeFrameOf,
  controlFrameOf,
  frameworksLawFrameOf,
  historyFrameOf,
  starterFrameOf,
} from './frame-of';
import { frontierFrameworksAndLaw } from './frameworks-and-law';
import { frontierFrameworksAndLawFrame } from './frameworks-and-law-frame';
import { computeBuildout } from './compute-buildout';
import { computeBuildoutFrame } from './compute-buildout-frame';
import { frameworkChanges } from './framework-changes';
import { frameworkChangesFrame } from './framework-changes-frame';
import { controlStructures } from './control-structures';
import { controlStructureFrames } from './control-structures-frame';
import { commitmentCollections } from './commitments';
import { commitmentFrames } from './commitments-frame';
import { documentHistories } from './frontier-safety-frameworks';
import { documentHistoryFrames } from './frontier-safety-frameworks-frame';
import { questionStarters } from './self-governance';
import { questionStarterFrames } from './self-governance-frame';

// Shared code reads a collection's frame and its own page the whole
// collection (./frame-of.ts). A frame that drifts from its collection would
// count or link other records than the page shows.
describe('collection frames', () => {
  it('equal their whole collections without the reader text', () => {
    expect(controlStructureFrames).toEqual(
      controlStructures.map(controlFrameOf),
    );
    expect(commitmentFrames).toEqual(
      commitmentCollections.map(commitmentsFrameOf),
    );
    expect(documentHistoryFrames).toEqual(
      documentHistories.map(historyFrameOf),
    );
    expect(questionStarterFrames).toEqual(questionStarters.map(starterFrameOf));
    expect(frontierFrameworksAndLawFrame).toEqual(
      frameworksLawFrameOf(frontierFrameworksAndLaw),
    );
    expect(computeBuildoutFrame).toEqual(computeFrameOf(computeBuildout));
    expect(frameworkChangesFrame).toEqual(changesFrameOf(frameworkChanges));
  });
});
