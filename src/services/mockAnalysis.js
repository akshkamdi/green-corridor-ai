/**
 * Mock analysis scenarios for the GreenCorridor prototype.
 * Replace with real CV / GIS / ML pipelines in a later phase.
 */

const SCENARIOS = {
  highHeat: {
    id: 'highHeat',
    label: 'High heat / low greenery',
    score: 87,
    priority: 'HIGH PRIORITY',
    indicators: [
      {
        id: 'heat',
        title: 'Heat Risk',
        level: 'HIGH',
        explanation:
          'Visible hardscape and limited shade indicate elevated heat exposure potential.',
      },
      {
        id: 'green',
        title: 'Existing Green Cover',
        level: 'LOW',
        explanation:
          'Limited canopy and vegetation visible in the uploaded location image.',
      },
      {
        id: 'feasibility',
        title: 'Planting Feasibility',
        level: 'GOOD',
        explanation:
          'Road edge and open verge appear suitable for planting intervention.',
      },
      {
        id: 'shade',
        title: 'Shade Availability',
        level: 'LOW',
        explanation:
          'Few shade-producing elements observed along the visible corridor.',
      },
      {
        id: 'exposure',
        title: 'Public Exposure',
        level: 'HIGH',
        explanation:
          'Pedestrian or public-facing frontage suggests higher exposure potential.',
      },
      {
        id: 'surface',
        title: 'Surface Hardness',
        level: 'HIGH',
        explanation:
          'Predominant hard surfaces (asphalt/concrete) visible in the scene.',
      },
    ],
    factors: [
      { name: 'Heat exposure', score: 88 },
      { name: 'Shade deficiency', score: 81 },
      { name: 'Planting potential', score: 84 },
      { name: 'Public exposure', score: 86 },
      { name: 'Hard-surface exposure', score: 90 },
    ],
    reasons: [
      'High visible hard-surface exposure',
      'Limited existing shade',
      'Potential pedestrian exposure',
      'Available plantation edge/space',
      'Potential for environmental improvement',
    ],
    interventions: [
      { code: '01', title: 'Shade-Producing Vegetation', status: 'Recommended' },
      { code: '02', title: 'Native / Climate-Appropriate Trees', status: 'Recommended' },
      { code: '03', title: 'Permeable Green Edge', status: 'Recommended' },
      { code: '04', title: 'Low-Maintenance Ground Cover', status: 'Optional' },
    ],
    species: [
      {
        name: 'Azadirachta indica (Neem)',
        canopy: 'Broad, dense canopy',
        water: 'Low to moderate',
        maintenance: 'Low',
        suitability: 'Roadside / urban verge',
        why: 'Widely planted in Indian urban contexts; offers shade and drought tolerance once established.',
      },
      {
        name: 'Pongamia pinnata (Karanj)',
        canopy: 'Medium, rounded canopy',
        water: 'Low',
        maintenance: 'Low',
        suitability: 'Avenue / corridor planting',
        why: 'Native-range option often considered for urban avenues and green belts.',
      },
      {
        name: 'Cassia fistula (Amaltas)',
        canopy: 'Open, medium canopy',
        water: 'Moderate',
        maintenance: 'Moderate',
        suitability: 'Streetscape accent',
        why: 'May contribute seasonal canopy and visual amenity along public routes.',
      },
    ],
  },

  moderate: {
    id: 'moderate',
    label: 'Moderate heat / moderate greenery',
    score: 64,
    priority: 'MEDIUM PRIORITY',
    indicators: [
      {
        id: 'heat',
        title: 'Heat Risk',
        level: 'MODERATE',
        explanation:
          'Mixed hardscape and partial vegetation suggest moderate heat exposure potential.',
      },
      {
        id: 'green',
        title: 'Existing Green Cover',
        level: 'MODERATE',
        explanation:
          'Some vegetation is visible; coverage appears uneven across the scene.',
      },
      {
        id: 'feasibility',
        title: 'Planting Feasibility',
        level: 'GOOD',
        explanation:
          'Gaps between existing vegetation may allow targeted planting.',
      },
      {
        id: 'shade',
        title: 'Shade Availability',
        level: 'MODERATE',
        explanation:
          'Partial shade present; continuous shaded routes are not yet achieved.',
      },
      {
        id: 'exposure',
        title: 'Public Exposure',
        level: 'MODERATE',
        explanation:
          'Public use is likely but not as intense as high-traffic corridors.',
      },
      {
        id: 'surface',
        title: 'Surface Hardness',
        level: 'MODERATE',
        explanation:
          'Combination of paved surfaces and softer edge zones observed.',
      },
    ],
    factors: [
      { name: 'Heat exposure', score: 62 },
      { name: 'Shade deficiency', score: 58 },
      { name: 'Planting potential', score: 72 },
      { name: 'Public exposure', score: 65 },
      { name: 'Hard-surface exposure', score: 60 },
    ],
    reasons: [
      'Partial hard-surface exposure',
      'Uneven shade along the corridor',
      'Opportunity to densify existing vegetation',
      'Feasible planting gaps identified',
      'Potential to strengthen corridor continuity',
    ],
    interventions: [
      { code: '01', title: 'Shade-Producing Vegetation', status: 'Recommended' },
      { code: '02', title: 'Native / Climate-Appropriate Trees', status: 'Recommended' },
      { code: '03', title: 'Permeable Green Edge', status: 'Optional' },
      { code: '04', title: 'Low-Maintenance Ground Cover', status: 'Recommended' },
    ],
    species: [
      {
        name: 'Ficus religiosa (Peepal)',
        canopy: 'Large, spreading canopy',
        water: 'Moderate',
        maintenance: 'Moderate',
        suitability: 'Open spaces / setbacks',
        why: 'Often considered where space allows a large canopy contribution.',
      },
      {
        name: 'Lagerstroemia speciosa (Pride of India)',
        canopy: 'Medium canopy',
        water: 'Moderate',
        maintenance: 'Moderate',
        suitability: 'Urban streetscape',
        why: 'May support shade and amenity value in mixed urban settings.',
      },
      {
        name: 'Terminalia catappa (Indian Almond)',
        canopy: 'Layered, broad canopy',
        water: 'Moderate',
        maintenance: 'Low to moderate',
        suitability: 'Parks / wider verges',
        why: 'Useful where broader canopy and coastal/urban adaptability are valued.',
      },
    ],
  },

  highFeasibility: {
    id: 'highFeasibility',
    label: 'High plantation feasibility',
    score: 78,
    priority: 'HIGH PRIORITY',
    indicators: [
      {
        id: 'heat',
        title: 'Heat Risk',
        level: 'MODERATE',
        explanation:
          'Open space with limited canopy suggests room for heat-mitigation planting.',
      },
      {
        id: 'green',
        title: 'Existing Green Cover',
        level: 'LOW',
        explanation:
          'Sparse vegetation presents a clear opportunity for new plantation.',
      },
      {
        id: 'feasibility',
        title: 'Planting Feasibility',
        level: 'HIGH',
        explanation:
          'Available ground and edge space appear favourable for intervention.',
      },
      {
        id: 'shade',
        title: 'Shade Availability',
        level: 'LOW',
        explanation:
          'Current shade cover is limited relative to exposed surfaces.',
      },
      {
        id: 'exposure',
        title: 'Public Exposure',
        level: 'HIGH',
        explanation:
          'Open public or institutional frontage increases intervention value.',
      },
      {
        id: 'surface',
        title: 'Surface Hardness',
        level: 'MODERATE',
        explanation:
          'Mix of paved and plantable surfaces increases implementation options.',
      },
    ],
    factors: [
      { name: 'Heat exposure', score: 70 },
      { name: 'Shade deficiency', score: 76 },
      { name: 'Planting potential', score: 92 },
      { name: 'Public exposure', score: 80 },
      { name: 'Hard-surface exposure', score: 55 },
    ],
    reasons: [
      'Strong planting feasibility indicators',
      'Limited existing shade',
      'Clear edge/open-space availability',
      'High public exposure potential',
      'Opportunity for corridor linkage',
    ],
    interventions: [
      { code: '01', title: 'Shade-Producing Vegetation', status: 'Recommended' },
      { code: '02', title: 'Native / Climate-Appropriate Trees', status: 'Recommended' },
      { code: '03', title: 'Permeable Green Edge', status: 'Recommended' },
      { code: '04', title: 'Low-Maintenance Ground Cover', status: 'Recommended' },
    ],
    species: [
      {
        name: 'Madhuca longifolia (Mahua)',
        canopy: 'Dense, rounded canopy',
        water: 'Low to moderate',
        maintenance: 'Low',
        suitability: 'Avenue / institutional grounds',
        why: 'Native-range tree often considered for shade and ecological value.',
      },
      {
        name: 'Bauhinia variegata (Kachnar)',
        canopy: 'Medium, open canopy',
        water: 'Moderate',
        maintenance: 'Low to moderate',
        suitability: 'Street / campus planting',
        why: 'Compact form may suit constrained urban planting strips.',
      },
      {
        name: 'Syzygium cumini (Jamun)',
        canopy: 'Dense, evergreen canopy',
        water: 'Moderate',
        maintenance: 'Moderate',
        suitability: 'Parks / wider corridors',
        why: 'Provides shade and may support biodiversity in urban green networks.',
      },
    ],
  },
};

function hashString(str) {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

/**
 * Select a demonstration scenario from filename / metadata.
 */
export function selectScenario(imageMeta = {}) {
  const name = (imageMeta.name || '').toLowerCase();

  if (/park|garden|green|tree|lawn/.test(name)) return SCENARIOS.moderate;
  if (/road|street|highway|asphalt|concrete|parking/.test(name)) {
    return SCENARIOS.highHeat;
  }
  if (/open|field|vacant|plot|campus|school/.test(name)) {
    return SCENARIOS.highFeasibility;
  }

  const keys = Object.keys(SCENARIOS);
  const idx = hashString(name || String(Date.now())) % keys.length;
  return SCENARIOS[keys[idx]];
}

export function mockAnalysis(imageMeta = {}) {
  const scenario = selectScenario(imageMeta);

  return {
    isPrototype: true,
    disclaimer:
      'Demonstration output — not field validated. Score is based on the proposed assessment framework.',
    scenarioId: scenario.id,
    scenarioLabel: scenario.label,
    score: scenario.score,
    priority: scenario.priority,
    indicators: scenario.indicators,
    factors: scenario.factors,
    reasons: scenario.reasons,
    interventions: scenario.interventions,
    species: scenario.species,
    analyzedAt: new Date().toISOString(),
    imageMeta: {
      name: imageMeta.name || 'uploaded-image',
      width: imageMeta.width || null,
      height: imageMeta.height || null,
      size: imageMeta.size || null,
    },
  };
}

export { SCENARIOS };
