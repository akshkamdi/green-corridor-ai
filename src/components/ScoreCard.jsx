export default function ScoreCard({ score, priority, disclaimer }) {
  const badgeClass =
    priority?.includes('HIGH')
      ? 'badge-high'
      : priority?.includes('MEDIUM')
        ? 'badge-medium'
        : 'badge-low';

  return (
    <div className="score-card">
      <div>
        <div className="score-value">
          {score} <small>/ 100</small>
        </div>
        <div className="score-label">Green Priority Score</div>
      </div>
      <div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
          <span className="badge badge-demo">Prototype Analysis</span>
          <span className={`badge ${badgeClass}`}>{priority}</span>
        </div>
        <p className="note" style={{ marginTop: 0 }}>
          {disclaimer ||
            'Demonstration score based on the proposed assessment framework.'}
        </p>
      </div>
    </div>
  );
}
