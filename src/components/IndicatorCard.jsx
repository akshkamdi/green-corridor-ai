export default function IndicatorCard({ title, level, explanation }) {
  return (
    <div className="indicator-card">
      <h4>{title}</h4>
      <div className={`indicator-level level-${level}`}>{level}</div>
      <p>{explanation}</p>
    </div>
  );
}
