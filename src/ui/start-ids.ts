import { frontierSafetyFrameworksFrame } from '../reading/frontier-safety-frameworks-frame';
import { externalCommitmentsFrame } from '../reading/commitments-frame';
import { researchPaths } from '../domain/research-path';

/** The collection ids start-page actions open, for their link addresses. */
export const startIds = {
  history: frontierSafetyFrameworksFrame,
  commitments: externalCommitmentsFrame,
  reading: researchPaths[0],
};
