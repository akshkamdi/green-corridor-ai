export default function AnalysisLoader({ step }) {
  return (
    <div className="analysis-loader panel">
      <div className="loader-ring" aria-hidden />
      <div className="loader-step">{step || 'Preparing analysis…'}</div>
      <div className="loader-sub">Prototype assessment workflow — simulated processing</div>
      <div className="loader-dots" aria-hidden>
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}
