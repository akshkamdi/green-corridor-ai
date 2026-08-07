export default function Impact() {
  return (
    <div className="page">
      <div className="container">
        <div className="eyebrow">Outcomes</div>
        <h1 className="section-title">Potential Impact</h1>
        <p className="section-sub">
          Anticipated benefits if the proposed system is developed, field-validated and adopted for
          municipal green infrastructure planning. These are potential outcomes — not achieved results.
        </p>

        <div className="impact-cols">
          <div className="impact-col">
            <h3>Environmental</h3>
            <ul>
              <li>Reduced urban heat exposure</li>
              <li>Increased vegetation</li>
              <li>Improved shade</li>
              <li>Biodiversity support</li>
              <li>Potential carbon benefits</li>
            </ul>
          </div>
          <div className="impact-col">
            <h3>Social</h3>
            <ul>
              <li>Better pedestrian comfort</li>
              <li>Shaded walking routes</li>
              <li>Improved public spaces</li>
              <li>More equitable access to greenery</li>
            </ul>
          </div>
          <div className="impact-col">
            <h3>Government</h3>
            <ul>
              <li>Evidence-based plantation planning</li>
              <li>Better resource allocation</li>
              <li>Location-level prioritization</li>
              <li>Maintenance planning</li>
            </ul>
          </div>
        </div>

        <p className="note" style={{ marginTop: '2rem' }}>
          Potential impact statements for prototype evaluation. Measured outcomes require field study,
          implementation and monitoring.
        </p>
      </div>
    </div>
  );
}
