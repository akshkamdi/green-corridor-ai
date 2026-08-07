export default function RecommendationCard({ code, title, status }) {
  const badge = status === 'Recommended' ? 'badge-rec' : 'badge-opt';
  return (
    <div className="intervention-card">
      <div>
        <div className="intervention-code">{code}</div>
        <h3 className="intervention-title">{title}</h3>
      </div>
      <span className={`badge ${badge}`}>{status}</span>
    </div>
  );
}
