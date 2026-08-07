import MapPanel, { MapLegend } from '../components/MapPanel';

export default function Corridor() {
  return (
    <div className="page">
      <div className="container-wide">
        <div className="eyebrow">
          Spatial planning
          <span className="badge badge-demo">Illustrative</span>
        </div>
        <h1 className="section-title">Green Corridor Opportunities</h1>
        <p className="section-sub">
          Connect high-priority locations to create continuous green infrastructure.
        </p>

        <MapPanel title="Illustrative corridor" />
        <MapLegend />

        <div className="grid-3" style={{ marginTop: '2rem' }}>
          <div className="panel">
            <h3 className="panel-title">Sample route</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '0.75rem 0 0' }}>
              School → Bus Stop → Hospital → Park
            </p>
            <p className="note">
              Illustrative corridor linking public facilities along a high-exposure path.
            </p>
          </div>
          <div className="panel">
            <h3 className="panel-title">Planning intent</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '0.75rem 0 0' }}>
              Continuous shade and vegetation along pedestrian and transit-oriented routes to
              improve comfort and environmental performance.
            </p>
          </div>
          <div className="panel">
            <h3 className="panel-title">Future GIS layer</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '0.75rem 0 0' }}>
              This stylized map will later be replaced with Leaflet / OpenStreetMap, GeoJSON layers
              and field-validated priority polygons.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
