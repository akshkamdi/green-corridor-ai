import MetricCard from '../components/MetricCard';
import MapPanel, { MapLegend } from '../components/MapPanel';

const HEAT_BARS = [42, 68, 85, 55, 72, 90, 48];
const HEAT_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const VEG_BARS = [22, 18, 30, 15, 25, 12, 28];
const VEG_LABELS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W'];

export default function Dashboard() {
  return (
    <div className="page">
      <div className="container-wide">
        <div className="eyebrow">
          Urban Green Intelligence
          <span className="badge badge-demo">Demonstration Data</span>
        </div>
        <h1 className="section-title">Urban Green Intelligence</h1>
        <p className="section-sub">
          Government-style overview of priority, heat risk, vegetation and corridor opportunities.
        </p>
        <p className="note" style={{ marginTop: '-1rem', marginBottom: '2rem' }}>
          Values shown are demonstration data for prototype evaluation and will be replaced by
          field-validated data during the study.
        </p>

        <div className="grid-4" style={{ marginBottom: '1.5rem' }}>
          <MetricCard label="Maximum observed heat" value="42.6°C" hint="Demonstration Data" />
          <MetricCard label="Estimated tree coverage" value="18%" hint="Demonstration Data" />
          <MetricCard label="Priority locations" value="73" hint="Demonstration Data" />
          <MetricCard label="Candidate corridor length" value="8.4 km" hint="Demonstration Data" />
        </div>

        <div className="dash-grid">
          <div className="dash-stack">
            <div className="panel">
              <div className="panel-header">
                <h3 className="panel-title">Priority Map</h3>
                <span className="badge badge-demo">Demo</span>
              </div>
              <MapPanel title="Priority overview" compact />
              <MapLegend />
            </div>

            <div className="panel">
              <div className="panel-header">
                <h3 className="panel-title">Candidate Corridors</h3>
              </div>
              <div style={{ display: 'grid', gap: '0.65rem' }}>
                {[
                  { name: 'School–Hospital spine', len: '2.1 km', pri: 'High' },
                  { name: 'Transit boulevard edge', len: '3.4 km', pri: 'High' },
                  { name: 'Residential loop feeder', len: '2.9 km', pri: 'Medium' },
                ].map((c) => (
                  <div
                    key={c.name}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      padding: '0.75rem 0',
                      borderBottom: '1px solid var(--border)',
                      fontSize: '0.9rem',
                    }}
                  >
                    <span>{c.name}</span>
                    <span style={{ color: 'var(--text-dim)' }}>
                      {c.len} · {c.pri}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="dash-stack">
            <div className="panel">
              <div className="panel-header">
                <h3 className="panel-title">Heat Risk</h3>
                <span className="badge badge-demo">Demo</span>
              </div>
              <div className="mini-chart">
                {HEAT_BARS.map((h, i) => (
                  <div key={HEAT_LABELS[i]} className="mini-bar" style={{ height: `${h}%` }} title={`${HEAT_LABELS[i]}: relative`} />
                ))}
              </div>
              <div className="chart-labels">
                {HEAT_LABELS.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </div>
              <p className="note">Relative heat-risk illustration — not sensor measurements.</p>
            </div>

            <div className="panel">
              <div className="panel-header">
                <h3 className="panel-title">Existing Vegetation</h3>
              </div>
              <div className="mini-chart">
                {VEG_BARS.map((h, i) => (
                  <div
                    key={VEG_LABELS[i]}
                    className="mini-bar"
                    style={{ height: `${h * 2.5}%`, opacity: 0.7 }}
                  />
                ))}
              </div>
              <div className="chart-labels">
                {VEG_LABELS.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </div>
              <p className="note">Sectoral coverage sketch for prototype evaluation.</p>
            </div>

            <div className="panel">
              <div className="panel-header">
                <h3 className="panel-title">Plantation Opportunities</h3>
              </div>
              <ul className="approach-list">
                <li>Road-edge planting strips — 28 candidate segments</li>
                <li>Institutional frontages — 14 sites</li>
                <li>Open-space densification — 19 sites</li>
                <li>Median / verge retrofit — 12 segments</li>
              </ul>
              <p className="note">Counts are demonstration placeholders.</p>
            </div>

            <div className="panel">
              <div className="panel-header">
                <h3 className="panel-title">Environmental Indicators</h3>
              </div>
              <div style={{ display: 'grid', gap: '0.75rem' }}>
                {[
                  { k: 'Shade continuity', v: 'Low' },
                  { k: 'Hardscape intensity', v: 'High' },
                  { k: 'Pedestrian exposure corridors', v: 'Elevated' },
                  { k: 'Water access for planting', v: 'Variable' },
                ].map((row) => (
                  <div
                    key={row.k}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.88rem',
                      paddingBottom: '0.5rem',
                      borderBottom: '1px solid var(--border)',
                    }}
                  >
                    <span style={{ color: 'var(--text-muted)' }}>{row.k}</span>
                    <span style={{ color: 'var(--accent-soft)', fontWeight: 600 }}>{row.v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
