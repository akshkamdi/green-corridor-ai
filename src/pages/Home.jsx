import { Link } from 'react-router-dom';

function HeroMap() {
  return (
    <div className="hero-visual">
      <svg className="hero-map-svg" viewBox="0 0 400 420" aria-hidden>
        <rect width="400" height="420" fill="#0a1210" />
        <path d="M0 210 H400" stroke="rgba(120,140,130,0.3)" strokeWidth="12" />
        <path d="M140 0 V420" stroke="rgba(120,140,130,0.25)" strokeWidth="10" />
        <path d="M260 0 V420" stroke="rgba(120,140,130,0.2)" strokeWidth="8" />
        <ellipse cx="320" cy="320" rx="55" ry="40" fill="rgba(90,143,108,0.28)" stroke="#5a8f6c" />
        <ellipse cx="60" cy="80" rx="40" ry="28" fill="rgba(90,143,108,0.22)" stroke="#5a8f6c" />
        <circle cx="100" cy="210" r="8" fill="#c4785a" opacity="0.85" />
        <circle cx="140" cy="150" r="7" fill="#c4785a" opacity="0.8" />
        <circle cx="200" cy="210" r="8" fill="#c4785a" opacity="0.85" />
        <circle cx="260" cy="260" r="7" fill="#c4a35a" opacity="0.8" />
        <circle cx="300" cy="290" r="8" fill="#c4785a" opacity="0.85" />
        <path
          d="M100 210 C130 210, 140 150, 140 150 S180 210, 200 210 S240 260, 260 260 S290 290, 300 290"
          fill="none"
          stroke="#8fbc9a"
          strokeWidth="3"
        />
        <text x="20" y="30" fill="#6d8274" fontSize="9" fontFamily="DM Sans, sans-serif" letterSpacing="0.1em">
          ILLUSTRATIVE SPATIAL VIEW
        </text>
      </svg>
      <div className="hero-caption">
        Proposed decision-support interface for plantation priority and green corridor design.
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div>
      <section className="hero">
        <div className="container-wide hero-grid">
          <div>
            <div className="eyebrow">
              PCCoE · Societal Engineering Internship
              <span className="badge badge-demo">Prototype</span>
            </div>
            <h1 className="hero-title">
              GREEN
              <br />
              <span className="line2">CORRIDOR</span>
            </h1>
            <p className="hero-subtitle">Data-driven urban green infrastructure planning.</p>
            <p className="lede">
              An AI-assisted decision-support platform for identifying plantation priorities,
              recommending suitable interventions and designing connected green corridors.
            </p>
            <div className="btn-row">
              <Link to="/analyze" className="btn btn-primary btn-lg">
                Analyze a Location
              </Link>
              <Link to="/methodology" className="btn btn-secondary btn-lg">
                Explore Methodology
              </Link>
            </div>
          </div>
          <HeroMap />
        </div>
      </section>

      <section className="content-block">
        <div className="container split">
          <div>
            <div className="eyebrow">01 — Problem</div>
            <h2 className="section-title">The Problem</h2>
            <p className="lede" style={{ maxWidth: '100%' }}>
              Urban areas do not experience heat uniformly.
            </p>
            <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>
              Road surfaces, concrete, lack of shade, traffic, pedestrian exposure and limited
              vegetation can create localized environmental stress. Traditional plantation
              planning may not consider all these factors together.
            </p>
          </div>
          <div>
            <div className="eyebrow">02 — Approach</div>
            <h2 className="section-title">Our Approach</h2>
            <p style={{ color: 'var(--text-muted)' }}>
              GreenCorridor combines multiple evidence streams to support evidence-based green
              infrastructure planning:
            </p>
            <ul className="approach-list">
              <li>Environmental observations</li>
              <li>Geographic information</li>
              <li>Urban characteristics</li>
              <li>Existing vegetation</li>
              <li>Image-based observations</li>
              <li>Spatial analysis</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="content-block">
        <div className="container">
          <div className="eyebrow">Faculty briefing</div>
          <h2 className="section-title">What this prototype demonstrates</h2>
          <p className="section-sub">
            Five questions the platform is designed to answer for municipal decision-makers.
          </p>
          <div className="five-qs">
            <div className="five-q">
              <strong>Problem</strong>
              <span>Where environmental stress and plantation need concentrate in the city.</span>
            </div>
            <div className="five-q">
              <strong>Solution</strong>
              <span>AI-assisted multi-indicator prioritization and corridor design.</span>
            </div>
            <div className="five-q">
              <strong>Data</strong>
              <span>Environmental, urban, vegetation, geographic and image inputs.</span>
            </div>
            <div className="five-q">
              <strong>System</strong>
              <span>Collection → analysis → scoring → recommendation → optimization.</span>
            </div>
            <div className="five-q">
              <strong>Outcome</strong>
              <span>Evidence-based plantation and green corridor decision support.</span>
            </div>
          </div>
          <p className="note">
            This interface demonstrates the proposed GreenCorridor workflow. Environmental
            predictions shown here are illustrative and will be replaced by field-validated models
            and datasets.
          </p>
        </div>
      </section>

      <section className="content-block" style={{ paddingBottom: '4rem' }}>
        <div className="container">
          <div className="cta-band">
            <div>
              <h3>Try the assessment workflow</h3>
              <p>Upload a road or open-space image to explore the prototype analysis.</p>
            </div>
            <Link to="/analyze" className="btn btn-primary btn-lg">
              Analyze a Location
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
