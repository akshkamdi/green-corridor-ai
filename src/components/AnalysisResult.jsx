import { Link } from 'react-router-dom';
import ScoreCard from './ScoreCard';
import IndicatorCard from './IndicatorCard';
import FactorBar from './FactorBar';
import RecommendationCard from './RecommendationCard';
import SpeciesCard from './SpeciesCard';

export default function AnalysisResult({ result }) {
  if (!result) return null;

  return (
    <div className="analysis-result">
      <div className="panel-header" style={{ marginBottom: '1.5rem' }}>
        <div>
          <div className="eyebrow">
            Location Assessment
            <span className="badge badge-demo">Prototype Analysis</span>
          </div>
          <h2 className="section-title" style={{ marginBottom: 0 }}>
            Assessment Results
          </h2>
        </div>
      </div>

      <p className="note" style={{ marginBottom: '1.5rem' }}>
        Demonstration output — not field validated. Scenario: {result.scenarioLabel}.
      </p>

      <ScoreCard
        score={result.score}
        priority={result.priority}
        disclaimer={result.disclaimer}
      />

      <section className="results-section">
        <h2>Environmental Indicators</h2>
        <p className="section-sub">
          Demonstration outputs derived from the proposed visual–environmental assessment workflow.
        </p>
        <div className="grid-6">
          {result.indicators.map((ind) => (
            <IndicatorCard key={ind.id} {...ind} />
          ))}
        </div>
      </section>

      <section className="results-section">
        <h2>Why was this location prioritized?</h2>
        <p className="section-sub">
          Factor scores illustrate how the proposed framework weighs observed conditions.
        </p>
        <div className="panel">
          <div className="factor-list">
            {result.factors.map((f) => (
              <FactorBar key={f.name} name={f.name} score={f.score} />
            ))}
          </div>
          <ul className="reason-list">
            {result.reasons.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="results-section">
        <h2>Recommended Intervention</h2>
        <p className="section-sub">
          Intervention categories first — species are illustrative examples only.
        </p>
        <div className="intervention-grid">
          {result.interventions.map((item) => (
            <RecommendationCard key={item.code} {...item} />
          ))}
        </div>
        <h3 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-muted)' }}>
          Example species shortlist
        </h3>
        <div className="species-grid">
          {result.species.map((s) => (
            <SpeciesCard key={s.name} {...s} />
          ))}
        </div>
      </section>

      <div className="cta-band">
        <div>
          <h3>Explore Green Corridor</h3>
          <p>Connect high-priority locations into continuous green infrastructure.</p>
        </div>
        <Link to="/corridor" className="btn btn-primary btn-lg">
          Explore Green Corridor
        </Link>
      </div>
    </div>
  );
}
