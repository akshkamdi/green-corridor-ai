import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container-wide footer-inner">
        <div>
          <div className="footer-brand">GreenCorridor</div>
          <p className="footer-meta">
            AI-assisted urban green infrastructure planning prototype. Developed under the PCCoE Societal Engineering Internship framework.
          </p>
        </div>
        <div className="footer-links">
          <Link to="/analyze">Analyze</Link>
          <Link to="/corridor">Corridor</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/methodology">Methodology</Link>
          <Link to="/about">About</Link>
        </div>
      </div>
      <div className="container-wide footer-bottom">
        <span>Prototype / Concept Validation — Demonstration data only</span>
        <span>PCCoE · Societal Engineering Internship</span>
      </div>
    </footer>
  );
}
