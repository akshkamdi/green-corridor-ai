export default function MethodologyStep({ number, title, children }) {
  return (
    <div className="workflow-step">
      <div className="step-rail">
        <div className="step-num">{String(number).padStart(2, '0')}</div>
      </div>
      <div className="step-body">
        <h3>{title}</h3>
        <p>{children}</p>
      </div>
    </div>
  );
}
