import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="page">
      <div className="container">
        <div className="eyebrow">Project</div>
        <h1 className="section-title">About GreenCorridor</h1>
        <p className="section-sub">
          Context for the Societal Engineering Internship prototype at PCCoE.
        </p>

        <dl className="about-dl">
          <div>
            <dt>Project</dt>
            <dd>GreenCorridor</dd>
          </div>
          <div>
            <dt>Type</dt>
            <dd>AI-Assisted Urban Green Infrastructure Planning System</dd>
          </div>
          <div>
            <dt>Purpose</dt>
            <dd>Support evidence-based urban plantation and green corridor planning.</dd>
          </div>
          <div>
            <dt>Current stage</dt>
            <dd>Prototype / Concept Validation</dd>
          </div>
          <div>
            <dt>Future stage</dt>
            <dd>Field Data + GIS + AI/ML + Spatial Optimization</dd>
          </div>
          <div>
            <dt>Framework</dt>
            <dd>PCCoE Societal Engineering Internship (SEI)</dd>
          </div>
        </dl>

        <div className="panel" style={{ marginTop: '2rem' }}>
          <h3 className="panel-title">Internship alignment</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '0.75rem 0 0' }}>
            The eventual project is designed to demonstrate problem identification, field engagement,
            data collection, engineering analysis, practical solution development, documentation,
            presentation / viva and a technical prototype. This website is the current digital
            prototype only — it does not claim completed fieldwork, validated measurements or live
            government datasets.
          </p>
        </div>

        <div className="cta-band">
          <div>
            <h3>Explore the demo</h3>
            <p>Start with a location assessment or review the proposed methodology.</p>
          </div>
          <div className="btn-row" style={{ marginTop: 0 }}>
            <Link to="/analyze" className="btn btn-primary">
              Analyze a Location
            </Link>
            <Link to="/methodology" className="btn btn-secondary">
              Methodology
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
