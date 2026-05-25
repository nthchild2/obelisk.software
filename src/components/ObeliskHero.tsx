"use client";

export default function ObeliskHero() {
  return (
    <div
      aria-hidden="true"
      className="relative flex items-center justify-center w-full h-full min-h-[480px]"
    >
      <style>{`
        @keyframes hero-float-1 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes hero-float-2 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(10px); }
        }
        @keyframes hero-float-3 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes hero-pulse {
          0%, 100% { opacity: 0.15; }
          50% { opacity: 0.35; }
        }
        @keyframes hero-cursor {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes hero-data {
          0% { transform: translateY(0); opacity: 0.6; }
          100% { transform: translateY(-8px); opacity: 0; }
        }
        .hero-float-1 { animation: hero-float-1 6s ease-in-out infinite; will-change: transform; }
        .hero-float-2 { animation: hero-float-2 8s ease-in-out infinite 1s; will-change: transform; }
        .hero-float-3 { animation: hero-float-3 7s ease-in-out infinite 2s; will-change: transform; }
        .hero-pulse { animation: hero-pulse 4s ease-in-out infinite; }
        .hero-cursor { animation: hero-cursor 1s step-end infinite; }
        .hero-data { animation: hero-data 3s ease-out infinite; will-change: transform, opacity; }
      `}</style>

      <svg
        viewBox="0 0 480 500"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-[440px] h-auto"
        fill="none"
      >
        <defs>
          <linearGradient id="card-fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#161A24" />
            <stop offset="100%" stopColor="#0F1118" />
          </linearGradient>
          <linearGradient id="screen-fill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1A1E28" />
            <stop offset="100%" stopColor="#0D0F14" />
          </linearGradient>
          <linearGradient id="bar-blue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4B7CF3" />
            <stop offset="100%" stopColor="#6B9CF7" />
          </linearGradient>
          <linearGradient id="bar-blue-dim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4B7CF3" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#6B9CF7" stopOpacity="0.2" />
          </linearGradient>
          <filter id="card-shadow" x="-10%" y="-5%" width="120%" height="120%">
            <feDropShadow dx="0" dy="4" stdDeviation="12" floodColor="#4B7CF3" floodOpacity="0.08" />
          </filter>
          <filter id="glow-sm" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* ── Connection lines between cards ──────────────── */}
        <g stroke="#4B7CF3" strokeWidth="0.75" opacity="0.12" strokeDasharray="4 4">
          <line x1="240" y1="280" x2="120" y2="320" />
          <line x1="310" y1="280" x2="380" y2="310" />
          <line x1="180" y1="180" x2="120" y2="310" />
        </g>

        {/* ── Floating dots / particles ───────────────────── */}
        <g className="hero-pulse">
          <circle cx="60" cy="140" r="2" fill="#4B7CF3" opacity="0.3" />
          <circle cx="420" cy="180" r="1.5" fill="#6B9CF7" opacity="0.25" />
          <circle cx="440" cy="400" r="2" fill="#4B7CF3" opacity="0.2" />
          <circle cx="40" cy="380" r="1.5" fill="#6B9CF7" opacity="0.2" />
          <circle cx="240" cy="60" r="1.5" fill="#4B7CF3" opacity="0.25" />
        </g>

        {/* ── MAIN CARD: Dashboard / App Window ──────────── */}
        <g className="hero-float-1" filter="url(#card-shadow)">
          <rect x="100" y="80" width="280" height="200" rx="6" fill="url(#card-fill)" stroke="#2A2E36" strokeWidth="1" />

          {/* Title bar */}
          <rect x="100" y="80" width="280" height="32" rx="6" fill="#1A1E28" />
          <rect x="100" y="106" width="280" height="6" fill="#1A1E28" />
          {/* Window dots */}
          <circle cx="118" cy="96" r="4" fill="#3A3E46" />
          <circle cx="132" cy="96" r="4" fill="#3A3E46" />
          <circle cx="146" cy="96" r="4" fill="#3A3E46" />
          {/* Tab labels */}
          <rect x="168" y="90" width="40" height="10" rx="2" fill="#4B7CF3" opacity="0.5" />
          <rect x="214" y="90" width="32" height="10" rx="2" fill="#2A2E36" />
          <rect x="252" y="90" width="36" height="10" rx="2" fill="#2A2E36" />

          {/* Content area — chart mockup */}
          <rect x="116" y="124" width="120" height="80" rx="3" fill="url(#screen-fill)" stroke="#2A2E36" strokeWidth="0.5" />
          {/* Bar chart */}
          <rect x="126" y="176" width="12" height="20" rx="1" fill="url(#bar-blue)" opacity="0.5" />
          <rect x="142" y="164" width="12" height="32" rx="1" fill="url(#bar-blue)" opacity="0.7" />
          <rect x="158" y="152" width="12" height="44" rx="1" fill="url(#bar-blue)" opacity="0.9" />
          <rect x="174" y="160" width="12" height="36" rx="1" fill="url(#bar-blue)" opacity="0.65" />
          <rect x="190" y="144" width="12" height="52" rx="1" fill="url(#bar-blue)" opacity="0.85" />
          <rect x="206" y="136" width="12" height="60" rx="1" fill="url(#bar-blue)" />
          {/* Chart label */}
          <rect x="126" y="130" width="48" height="6" rx="1" fill="#7A8494" opacity="0.3" />

          {/* Right side — metrics */}
          <rect x="248" y="124" width="120" height="36" rx="3" fill="url(#screen-fill)" stroke="#2A2E36" strokeWidth="0.5" />
          <rect x="258" y="132" width="36" height="5" rx="1" fill="#7A8494" opacity="0.3" />
          <rect x="258" y="143" width="52" height="10" rx="1" fill="#4B7CF3" opacity="0.4" />

          <rect x="248" y="168" width="120" height="36" rx="3" fill="url(#screen-fill)" stroke="#2A2E36" strokeWidth="0.5" />
          <rect x="258" y="176" width="42" height="5" rx="1" fill="#7A8494" opacity="0.3" />
          <rect x="258" y="187" width="68" height="10" rx="1" fill="#6B9CF7" opacity="0.35" />

          {/* Bottom row — list items */}
          <rect x="116" y="212" width="252" height="8" rx="2" fill="#2A2E36" opacity="0.6" />
          <rect x="116" y="226" width="252" height="8" rx="2" fill="#2A2E36" opacity="0.4" />
          <rect x="116" y="240" width="180" height="8" rx="2" fill="#2A2E36" opacity="0.3" />
          {/* Accent dot on first row */}
          <circle cx="122" cy="216" r="2" fill="#4B7CF3" opacity="0.6" />
          <circle cx="122" cy="230" r="2" fill="#4B7CF3" opacity="0.4" />
          <circle cx="122" cy="244" r="2" fill="#4B7CF3" opacity="0.3" />

          {/* Subtle blue top border glow */}
          <rect x="100" y="80" width="280" height="1" fill="#4B7CF3" opacity="0.3" />
        </g>

        {/* ── CARD 2: Code Editor (bottom left, behind) ───── */}
        <g className="hero-float-2" filter="url(#card-shadow)">
          <rect x="40" y="300" width="200" height="140" rx="6" fill="url(#card-fill)" stroke="#2A2E36" strokeWidth="1" />

          {/* Title bar */}
          <rect x="40" y="300" width="200" height="28" rx="6" fill="#1A1E28" />
          <rect x="40" y="322" width="200" height="6" fill="#1A1E28" />
          <circle cx="56" cy="314" r="3.5" fill="#3A3E46" />
          <circle cx="68" cy="314" r="3.5" fill="#3A3E46" />
          <circle cx="80" cy="314" r="3.5" fill="#3A3E46" />
          {/* File name */}
          <rect x="96" y="308" width="56" height="9" rx="2" fill="#2A2E36" />

          {/* Code lines */}
          {/* Line numbers */}
          <text x="54" y="346" fontSize="7" fill="#7A8494" opacity="0.3" fontFamily="monospace">1</text>
          <text x="54" y="358" fontSize="7" fill="#7A8494" opacity="0.3" fontFamily="monospace">2</text>
          <text x="54" y="370" fontSize="7" fill="#7A8494" opacity="0.3" fontFamily="monospace">3</text>
          <text x="54" y="382" fontSize="7" fill="#7A8494" opacity="0.3" fontFamily="monospace">4</text>
          <text x="54" y="394" fontSize="7" fill="#7A8494" opacity="0.3" fontFamily="monospace">5</text>
          <text x="54" y="406" fontSize="7" fill="#7A8494" opacity="0.3" fontFamily="monospace">6</text>
          <text x="54" y="418" fontSize="7" fill="#7A8494" opacity="0.3" fontFamily="monospace">7</text>

          {/* Code blocks — colored syntax */}
          <rect x="68" y="338" width="24" height="6" rx="1" fill="#6B9CF7" opacity="0.5" />
          <rect x="96" y="338" width="48" height="6" rx="1" fill="#E0E4EA" opacity="0.2" />
          <rect x="148" y="338" width="16" height="6" rx="1" fill="#4B7CF3" opacity="0.4" />

          <rect x="76" y="350" width="32" height="6" rx="1" fill="#4B7CF3" opacity="0.4" />
          <rect x="112" y="350" width="56" height="6" rx="1" fill="#E0E4EA" opacity="0.15" />

          <rect x="76" y="362" width="20" height="6" rx="1" fill="#6B9CF7" opacity="0.45" />
          <rect x="100" y="362" width="40" height="6" rx="1" fill="#E0E4EA" opacity="0.15" />
          <rect x="144" y="362" width="28" height="6" rx="1" fill="#4B7CF3" opacity="0.35" />

          <rect x="76" y="374" width="44" height="6" rx="1" fill="#E0E4EA" opacity="0.12" />
          <rect x="124" y="374" width="20" height="6" rx="1" fill="#6B9CF7" opacity="0.4" />

          <rect x="76" y="386" width="36" height="6" rx="1" fill="#4B7CF3" opacity="0.3" />
          <rect x="116" y="386" width="60" height="6" rx="1" fill="#E0E4EA" opacity="0.1" />

          <rect x="68" y="398" width="16" height="6" rx="1" fill="#6B9CF7" opacity="0.4" />

          <rect x="68" y="410" width="28" height="6" rx="1" fill="#4B7CF3" opacity="0.3" />
          <rect x="100" y="410" width="44" height="6" rx="1" fill="#E0E4EA" opacity="0.12" />

          {/* Cursor blink */}
          <rect x="148" y="410" width="1.5" height="8" fill="#4B7CF3" className="hero-cursor" />

          {/* Blue top border */}
          <rect x="40" y="300" width="200" height="1" fill="#4B7CF3" opacity="0.2" />
        </g>

        {/* ── CARD 3: Terminal / Deploy (bottom right) ────── */}
        <g className="hero-float-3" filter="url(#card-shadow)">
          <rect x="260" y="310" width="190" height="120" rx="6" fill="url(#card-fill)" stroke="#2A2E36" strokeWidth="1" />

          {/* Title bar */}
          <rect x="260" y="310" width="190" height="26" rx="6" fill="#1A1E28" />
          <rect x="260" y="330" width="190" height="6" fill="#1A1E28" />
          <circle cx="276" cy="323" r="3" fill="#3A3E46" />
          <circle cx="286" cy="323" r="3" fill="#3A3E46" />
          <circle cx="296" cy="323" r="3" fill="#3A3E46" />

          {/* Terminal output */}
          <rect x="274" y="344" width="8" height="6" rx="1" fill="#4B7CF3" opacity="0.5" />
          <rect x="286" y="344" width="64" height="6" rx="1" fill="#E0E4EA" opacity="0.15" />

          <rect x="274" y="356" width="8" height="6" rx="1" fill="#4B7CF3" opacity="0.5" />
          <rect x="286" y="356" width="80" height="6" rx="1" fill="#E0E4EA" opacity="0.12" />

          <rect x="274" y="368" width="8" height="6" rx="1" fill="#4B7CF3" opacity="0.5" />
          <rect x="286" y="368" width="52" height="6" rx="1" fill="#E0E4EA" opacity="0.15" />

          {/* Success indicator */}
          <rect x="274" y="384" width="8" height="6" rx="1" fill="#34D399" opacity="0.6" />
          <rect x="286" y="384" width="44" height="6" rx="1" fill="#34D399" opacity="0.25" />

          {/* Deploy status bar */}
          <rect x="274" y="400" width="160" height="14" rx="3" fill="#1A1E28" stroke="#2A2E36" strokeWidth="0.5" />
          <rect x="276" y="402" width="120" height="10" rx="2" fill="url(#bar-blue)" opacity="0.5" />

          {/* Rising data particles */}
          <g className="hero-data">
            <circle cx="350" cy="340" r="1.5" fill="#4B7CF3" opacity="0.5" />
            <circle cx="370" cy="345" r="1" fill="#6B9CF7" opacity="0.4" />
            <circle cx="390" cy="342" r="1.5" fill="#4B7CF3" opacity="0.3" />
          </g>

          {/* Blue top border */}
          <rect x="260" y="310" width="190" height="1" fill="#4B7CF3" opacity="0.2" />
        </g>

        {/* ── Decorative grid dots behind everything ──────── */}
        <g opacity="0.06" fill="#4B7CF3">
          {Array.from({ length: 8 }, (_, row) =>
            Array.from({ length: 10 }, (_, col) => (
              <circle key={`${row}-${col}`} cx={48 + col * 44} cy={70 + row * 56} r="1" />
            ))
          )}
        </g>

        {/* ── Corner frame accents ────────────────────────── */}
        <g stroke="#4B7CF3" strokeWidth="0.75" opacity="0.1">
          <polyline points="20,60 20,40 40,40" />
          <polyline points="460,60 460,40 440,40" />
          <polyline points="20,450 20,470 40,470" />
          <polyline points="460,450 460,470 440,470" />
        </g>
      </svg>
    </div>
  );
}
