export default function MapPanel({ title = 'Illustrative corridor', compact = false }) {
  return (
    <div className="map-panel" style={compact ? { minHeight: 280 } : undefined}>
      <svg
        className="map-svg"
        viewBox="0 0 800 480"
        style={compact ? { minHeight: 280 } : undefined}
        role="img"
        aria-label="Stylized urban map showing illustrative green corridor"
      >
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="rgba(143,188,154,0.06)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="800" height="480" fill="#0a1210" />
        <rect width="800" height="480" fill="url(#grid)" />

        {/* Existing greenery patches */}
        <ellipse cx="120" cy="100" rx="70" ry="45" fill="rgba(90,143,108,0.25)" stroke="#5a8f6c" strokeWidth="1" />
        <ellipse cx="680" cy="380" rx="90" ry="55" fill="rgba(90,143,108,0.3)" stroke="#5a8f6c" strokeWidth="1.5" />
        <ellipse cx="720" cy="80" rx="50" ry="35" fill="rgba(90,143,108,0.2)" stroke="#5a8f6c" strokeWidth="1" />

        {/* Roads */}
        <path d="M0 240 H800" stroke="rgba(120,140,130,0.35)" strokeWidth="18" />
        <path d="M0 240 H800" stroke="rgba(180,200,190,0.15)" strokeWidth="1" strokeDasharray="12 10" />
        <path d="M280 0 V480" stroke="rgba(120,140,130,0.3)" strokeWidth="14" />
        <path d="M520 0 V480" stroke="rgba(120,140,130,0.25)" strokeWidth="12" />
        <path d="M0 120 H800" stroke="rgba(120,140,130,0.2)" strokeWidth="10" />
        <path d="M0 360 H800" stroke="rgba(120,140,130,0.22)" strokeWidth="10" />

        {/* Medium priority zones */}
        <circle cx="200" cy="180" r="18" fill="rgba(196,163,90,0.35)" stroke="#c4a35a" strokeWidth="1.5" />
        <circle cx="450" cy="300" r="16" fill="rgba(196,163,90,0.3)" stroke="#c4a35a" strokeWidth="1.5" />
        <circle cx="600" cy="160" r="14" fill="rgba(196,163,90,0.3)" stroke="#c4a35a" strokeWidth="1.5" />

        {/* High priority zones */}
        <circle cx="160" cy="240" r="14" fill="rgba(196,120,90,0.45)" stroke="#c4785a" strokeWidth="2" />
        <circle cx="280" cy="180" r="12" fill="rgba(196,120,90,0.4)" stroke="#c4785a" strokeWidth="2" />
        <circle cx="400" cy="240" r="13" fill="rgba(196,120,90,0.4)" stroke="#c4785a" strokeWidth="2" />
        <circle cx="520" cy="300" r="12" fill="rgba(196,120,90,0.4)" stroke="#c4785a" strokeWidth="2" />
        <circle cx="640" cy="340" r="14" fill="rgba(196,120,90,0.45)" stroke="#c4785a" strokeWidth="2" />

        {/* Proposed corridor path */}
        <path
          d="M160 240 C220 240, 250 180, 280 180 S360 240, 400 240 S480 300, 520 300 S600 340, 640 340"
          fill="none"
          stroke="#8fbc9a"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="0"
          opacity="0.95"
        />
        <path
          d="M160 240 C220 240, 250 180, 280 180 S360 240, 400 240 S480 300, 520 300 S600 340, 640 340"
          fill="none"
          stroke="#a8d4b4"
          strokeWidth="1.5"
          strokeDasharray="6 8"
          opacity="0.7"
        />

        {/* Facility markers */}
        <g>
          <rect x="130" y="210" width="60" height="22" rx="3" fill="#13201a" stroke="rgba(143,188,154,0.4)" />
          <text x="160" y="225" textAnchor="middle" fill="#e8efe9" fontSize="10" fontFamily="DM Sans, sans-serif">School</text>
        </g>
        <g>
          <rect x="250" y="150" width="60" height="22" rx="3" fill="#13201a" stroke="rgba(143,188,154,0.4)" />
          <text x="280" y="165" textAnchor="middle" fill="#e8efe9" fontSize="10" fontFamily="DM Sans, sans-serif">Bus Stop</text>
        </g>
        <g>
          <rect x="490" y="270" width="60" height="22" rx="3" fill="#13201a" stroke="rgba(143,188,154,0.4)" />
          <text x="520" y="285" textAnchor="middle" fill="#e8efe9" fontSize="10" fontFamily="DM Sans, sans-serif">Hospital</text>
        </g>
        <g>
          <rect x="650" y="355" width="50" height="22" rx="3" fill="#13201a" stroke="rgba(143,188,154,0.4)" />
          <text x="675" y="370" textAnchor="middle" fill="#e8efe9" fontSize="10" fontFamily="DM Sans, sans-serif">Park</text>
        </g>

        {/* Planting zones along corridor */}
        <rect x="210" y="200" width="28" height="14" rx="2" fill="rgba(90,143,108,0.35)" stroke="#5a8f6c" strokeWidth="1" />
        <rect x="340" y="225" width="28" height="14" rx="2" fill="rgba(90,143,108,0.35)" stroke="#5a8f6c" strokeWidth="1" />
        <rect x="455" y="275" width="28" height="14" rx="2" fill="rgba(90,143,108,0.35)" stroke="#5a8f6c" strokeWidth="1" />
        <rect x="575" y="315" width="28" height="14" rx="2" fill="rgba(90,143,108,0.35)" stroke="#5a8f6c" strokeWidth="1" />

        <text x="24" y="36" fill="#9aafa1" fontSize="12" fontFamily="DM Sans, sans-serif" letterSpacing="0.08em">
          {title.toUpperCase()}
        </text>
        <text x="24" y="54" fill="#6d8274" fontSize="10" fontFamily="DM Sans, sans-serif">
          Stylized map · demonstration geometry · not a live GIS layer
        </text>
      </svg>
    </div>
  );
}

export function MapLegend() {
  return (
    <div className="map-legend">
      <div className="legend-item">
        <span className="dot dot-high" /> High priority
      </div>
      <div className="legend-item">
        <span className="dot dot-med" /> Medium priority
      </div>
      <div className="legend-item">
        <span className="dot dot-green" /> Existing greenery
      </div>
      <div className="legend-item">
        <span className="line-corridor" /> Proposed corridor
      </div>
    </div>
  );
}
