export default function FactorBar({ name, score }) {
  return (
    <div className="factor-row">
      <div className="factor-name">{name}</div>
      <div className="factor-track">
        <div className="factor-fill" style={{ width: `${score}%` }} />
      </div>
      <div className="factor-score">{score}</div>
    </div>
  );
}
