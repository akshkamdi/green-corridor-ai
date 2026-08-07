import MethodologyStep from '../components/MethodologyStep';
import FactorBar from '../components/FactorBar';

const STEPS = [
  {
    title: 'Data Collection',
    body: 'Gather environmental observations, urban characteristics, vegetation inventories, geographic layers and location imagery from surveys and open datasets.',
  },
  {
    title: 'Data Processing',
    body: 'Clean, georeference and structure inputs into analysis-ready features suitable for scoring and spatial modelling.',
  },
  {
    title: 'Environmental Analysis',
    body: 'Assess heat, shade, hardscape, exposure and vegetation conditions using image-based and spatial indicators.',
  },
  {
    title: 'Priority Scoring',
    body: 'Combine weighted indicators into a Green Priority Score to rank locations for plantation intervention.',
  },
  {
    title: 'Species / Intervention Recommendation',
    body: 'Shortlist intervention types and climate-appropriate species candidates subject to local ecological validation.',
  },
  {
    title: 'Green Corridor Optimization',
    body: 'Identify connected high-impact routes that link priority sites into continuous green infrastructure.',
  },
  {
    title: 'Government Dashboard',
    body: 'Present priorities, corridors and recommendations in a decision-support interface for municipal planning.',
  },
];

const INPUTS = [
  {
    title: 'Environmental',
    items: ['Temperature', 'Humidity', 'Surface temperature', 'Shade availability', 'Soil / environmental conditions'],
  },
  {
    title: 'Urban',
    items: ['Road type', 'Surface type', 'Footpath width', 'Traffic', 'Pedestrian movement', 'Buildings', 'Utilities'],
  },
  {
    title: 'Vegetation',
    items: ['Existing tree count', 'Tree species', 'Canopy', 'Vegetation density', 'Tree health'],
  },
  {
    title: 'Geographic',
    items: ['GPS', 'Roads', 'Public facilities', 'Land use', 'Water sources'],
  },
  {
    title: 'Image Data',
    items: ['Road / location photographs', 'Surface observations', 'Vegetation observations'],
  },
];

const WEIGHTS = [
  { name: 'Heat intensity', pct: 30 },
  { name: 'Pedestrian exposure', pct: 20 },
  { name: 'Pollution / traffic', pct: 15 },
  { name: 'Lack of shade', pct: 15 },
  { name: 'Planting feasibility', pct: 10 },
  { name: 'Water availability', pct: 10 },
];

export default function Methodology() {
  return (
    <div className="page">
      <div className="container">
        <div className="eyebrow">System design</div>
        <h1 className="section-title">Methodology</h1>
        <p className="section-sub">
          Proposed workflow for the GreenCorridor decision-support system. Stages below describe the
          intended engineering pipeline — not a completed production deployment.
        </p>

        <div className="panel" style={{ marginBottom: '3rem' }}>
          <div className="workflow">
            {STEPS.map((s, i) => (
              <MethodologyStep key={s.title} number={i + 1} title={s.title}>
                {s.body}
              </MethodologyStep>
            ))}
          </div>
        </div>

        <hr className="divider" />

        <div className="eyebrow">Proposed future data inputs</div>
        <h2 className="section-title">Data Inputs</h2>
        <p className="section-sub">
          Inputs the eventual system is designed to ingest. Clearly marked as proposed — not yet collected for this prototype.
        </p>
        <div className="input-cats" style={{ marginBottom: '0.5rem' }}>
          {INPUTS.map((cat) => (
            <div className="input-cat" key={cat.title}>
              <h4>{cat.title}</h4>
              <ul>
                {cat.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="note">Proposed future data inputs.</p>

        <hr className="divider" />

        <div className="eyebrow">Proposed architecture</div>
        <h2 className="section-title">Proposed AI System</h2>
        <p className="section-sub">
          Four future modules. These are proposed capabilities — not trained or validated models.
        </p>
        <div className="module-grid">
          <div className="module-card">
            <div className="eyebrow">Module 1</div>
            <h3>Image Analysis</h3>
            <div className="module-io">
              <div>
                <strong>Input</strong>
                <p>Location image</p>
              </div>
              <div>
                <strong>Output</strong>
                <ul>
                  <li>Surface characteristics</li>
                  <li>Visible vegetation</li>
                  <li>Shade conditions</li>
                  <li>Built-up / hardscape indicators</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="module-card">
            <div className="eyebrow">Module 2</div>
            <h3>Environmental Priority</h3>
            <div className="module-io">
              <div>
                <strong>Input</strong>
                <p>Environmental + geographic + urban features</p>
              </div>
              <div>
                <strong>Output</strong>
                <p>Plantation priority score</p>
              </div>
            </div>
          </div>
          <div className="module-card">
            <div className="eyebrow">Module 3</div>
            <h3>Species Recommendation</h3>
            <div className="module-io">
              <div>
                <strong>Input</strong>
                <ul>
                  <li>Climate</li>
                  <li>Soil</li>
                  <li>Water</li>
                  <li>Space</li>
                  <li>Maintenance requirements</li>
                </ul>
              </div>
              <div>
                <strong>Output</strong>
                <p>Suitable species / intervention shortlist</p>
              </div>
            </div>
          </div>
          <div className="module-card">
            <div className="eyebrow">Module 4</div>
            <h3>Green Corridor Optimization</h3>
            <div className="module-io">
              <div>
                <strong>Approach</strong>
                <p>
                  Spatial / network analysis to identify connected high-impact routes between priority locations.
                </p>
              </div>
              <div>
                <strong>Output</strong>
                <p>Candidate corridor geometries and ranking</p>
              </div>
            </div>
          </div>
        </div>
        <p className="note">
          Proposed future modules. Do not interpret these as already trained or field-validated.
        </p>

        <hr className="divider" />

        <div className="eyebrow">Scoring</div>
        <h2 className="section-title">Proposed Green Priority Framework</h2>
        <p className="section-sub">
          This weighting is a conceptual starting framework. Final weights will be refined using field
          observations, literature and validation.
        </p>
        <div className="panel">
          <div className="weight-list">
            {WEIGHTS.map((w) => (
              <div key={w.name}>
                <div className="weight-row">
                  <span style={{ color: 'var(--text-muted)' }}>{w.name}</span>
                  <span className="weight-pct">{w.pct}%</span>
                </div>
                <div className="weight-bar-wrap">
                  <div className="weight-bar">
                    <div className="weight-fill" style={{ width: `${w.pct * 3}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '1.75rem' }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginBottom: '1rem' }}>
              Example factor visualisation (demonstration):
            </p>
            <div className="factor-list">
              <FactorBar name="Heat intensity" score={90} />
              <FactorBar name="Pedestrian exposure" score={80} />
              <FactorBar name="Lack of shade" score={75} />
              <FactorBar name="Planting feasibility" score={70} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
