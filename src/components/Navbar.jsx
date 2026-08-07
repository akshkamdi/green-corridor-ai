import { NavLink, Link } from 'react-router-dom';
import { useState } from 'react';

const LINKS = [
  { to: '/', label: 'Overview', end: true },
  { to: '/analyze', label: 'Analyze' },
  { to: '/corridor', label: 'Corridor' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/methodology', label: 'Methodology' },
  { to: '/impact', label: 'Impact' },
  { to: '/about', label: 'About' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <svg className="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden>
            <rect width="32" height="32" rx="6" fill="#13201a" stroke="rgba(143,188,154,0.25)" />
            <path d="M8 22c4-8 6-12 8-14 2 2 4 6 8 14" stroke="#5a8f6c" strokeWidth="2" strokeLinecap="round" />
            <path d="M16 8v14" stroke="#8fbc9a" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span className="brand-text">
            Green<span>Corridor</span>
          </span>
        </Link>

        <nav aria-label="Primary">
          <ul className={`nav-links${open ? ' open' : ''}`}>
            {LINKS.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => (isActive ? 'active' : undefined)}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-right">
          <span
            className="demo-pill"
            title="This interface demonstrates the proposed GreenCorridor workflow. Environmental predictions shown here are illustrative and will be replaced by field-validated models and datasets."
          >
            Demo Mode
          </span>
          <Link to="/analyze" className="btn btn-primary" style={{ padding: '0.5rem 0.9rem', fontSize: '0.8rem' }}>
            Analyze Location
          </Link>
          <button
            type="button"
            className="nav-toggle"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
              {open ? (
                <path d="M4 4l10 10M14 4L4 14" />
              ) : (
                <>
                  <path d="M3 5h12M3 9h12M3 13h12" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
