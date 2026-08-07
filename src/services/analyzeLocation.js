/**
 * GreenCorridor location analysis service.
 *
 * Current: analyzeLocation(image) → mockAnalysis()
 *
 * Future (field-validated pipeline):
 *   analyzeLocation(image)
 *     → computerVisionModel()
 *     → GISData()
 *     → environmentalModel()
 *     → recommendationEngine()
 */

import { mockAnalysis } from './mockAnalysis';

const ANALYSIS_STEPS = [
  'Analyzing visual environment...',
  'Assessing surface characteristics...',
  'Estimating vegetation conditions...',
  'Generating plantation recommendations...',
];

function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

/**
 * Analyze a location image.
 * @param {Object} imageMeta - { name, width, height, size, file? }
 * @param {Object} options - { onStep?: (step, index) => void, useMock?: boolean }
 * @returns {Promise<Object>} analysis result
 */
export async function analyzeLocation(imageMeta, options = {}) {
  const { onStep, useMock = true } = options;

  for (let i = 0; i < ANALYSIS_STEPS.length; i += 1) {
    if (typeof onStep === 'function') onStep(ANALYSIS_STEPS[i], i);
    await delay(550 + Math.random() * 200);
  }

  if (useMock) {
    return mockAnalysis(imageMeta);
  }

  // Placeholder for future real pipeline
  throw new Error(
    'Live analysis pipeline is not connected. Enable useMock or integrate CV/GIS/ML modules.',
  );
}

export { ANALYSIS_STEPS };
