"use client";

export default function ObeliskHero() {
  return (
    <div
      aria-hidden="true"
      className="relative flex items-center justify-center w-full h-full min-h-[480px]"
    >
      <style>{`
        @keyframes kurz-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-14px); }
        }
        @keyframes kurz-float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(10px); }
        }
        @keyframes kurz-orbit {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes kurz-orbit-reverse {
          0% { transform: rotate(360deg); }
          100% { transform: rotate(0deg); }
        }
        @keyframes kurz-pulse {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.15); }
        }
        @keyframes kurz-twinkle {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 1; }
        }
      `}</style>

      <svg viewBox="0 0 500 500" className="w-full max-w-[500px] h-auto">
        <defs>
          <radialGradient id="planetShadow1" cx="30%" cy="30%">
            <stop offset="0%" stopColor="#FFD166" stopOpacity="0.3" />
            <stop offset="50%" stopColor="transparent" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.5)" />
          </radialGradient>
          <radialGradient id="planetShadow2" cx="35%" cy="35%">
            <stop offset="0%" stopColor="#B8A9FF" stopOpacity="0.3" />
            <stop offset="50%" stopColor="transparent" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.5)" />
          </radialGradient>
          <linearGradient id="screenGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2EC4B6" stopOpacity="0.3" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
          <radialGradient id="spaceGlow" cx="50%" cy="45%" r="45%">
            <stop offset="0%" stopColor="#4B7CF3" stopOpacity="0.08" />
            <stop offset="50%" stopColor="#7B68EE" stopOpacity="0.03" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        {/* Deep space background glow */}
        <circle cx="250" cy="240" r="220" fill="url(#spaceGlow)" />

        {/* Starburst stars — cross-shaped lens flares on select stars */}
        {[
          { cx: 30, cy: 40, r: 1.5, fill: "#FFD166", delay: "0s", cross: true },
          { cx: 80, cy: 15, r: 1, fill: "#E0E4EA", delay: "0.5s", cross: false },
          { cx: 140, cy: 60, r: 2, fill: "#4B7CF3", delay: "1s", cross: true },
          { cx: 200, cy: 20, r: 1, fill: "#FF6B6B", delay: "0.3s", cross: false },
          { cx: 320, cy: 35, r: 1.5, fill: "#E0E4EA", delay: "0.8s", cross: false },
          { cx: 400, cy: 55, r: 2, fill: "#2EC4B6", delay: "1.2s", cross: true },
          { cx: 460, cy: 25, r: 1, fill: "#FFD166", delay: "0.6s", cross: false },
          { cx: 50, cy: 120, r: 1, fill: "#7B68EE", delay: "0.4s", cross: false },
          { cx: 470, cy: 140, r: 1.5, fill: "#FF6B35", delay: "0.9s", cross: true },
          { cx: 25, cy: 250, r: 1.5, fill: "#E0E4EA", delay: "1.1s", cross: false },
          { cx: 480, cy: 280, r: 1, fill: "#4B7CF3", delay: "0.2s", cross: false },
          { cx: 15, cy: 380, r: 2, fill: "#2EC4B6", delay: "0.7s", cross: true },
          { cx: 485, cy: 400, r: 1.5, fill: "#FFD166", delay: "1.3s", cross: false },
          { cx: 60, cy: 450, r: 1, fill: "#E0E4EA", delay: "0.5s", cross: false },
          { cx: 440, cy: 460, r: 1.5, fill: "#FF6B6B", delay: "0.8s", cross: false },
          { cx: 350, cy: 480, r: 1, fill: "#7B68EE", delay: "1.0s", cross: false },
          { cx: 110, cy: 480, r: 2, fill: "#FF6B35", delay: "0.3s", cross: true },
          { cx: 250, cy: 10, r: 1, fill: "#E0E4EA", delay: "0.9s", cross: false },
          { cx: 490, cy: 200, r: 1, fill: "#FFD166", delay: "0.4s", cross: false },
          { cx: 10, cy: 190, r: 1.5, fill: "#FF6B6B", delay: "1.2s", cross: false },
        ].map((star, i) => (
          <g key={i} style={{ animation: `kurz-twinkle ${3 + (i % 4)}s ease-in-out ${star.delay} infinite` }}>
            <circle cx={star.cx} cy={star.cy} r={star.r} fill={star.fill} />
            {star.cross && (
              <>
                <line x1={star.cx} y1={star.cy - 8} x2={star.cx} y2={star.cy + 8} stroke={star.fill} strokeWidth="0.5" opacity="0.5" />
                <line x1={star.cx - 8} y1={star.cy} x2={star.cx + 8} y2={star.cy} stroke={star.fill} strokeWidth="0.5" opacity="0.5" />
                <circle cx={star.cx} cy={star.cy} r={star.r * 2.5} fill={star.fill} opacity="0.1" />
              </>
            )}
          </g>
        ))}

        {/* Planet — top left (orange with warm highlight & ring) */}
        <g style={{ animation: "kurz-float-slow 7s ease-in-out infinite" }}>
          <circle cx="70" cy="90" r="22" fill="#FF6B35" opacity="0.15" />
          <circle cx="70" cy="90" r="18" fill="#FF6B35" />
          <circle cx="70" cy="90" r="18" fill="url(#planetShadow1)" />
          <circle cx="63" cy="84" r="3" fill="#FFD166" opacity="0.2" />
          <circle cx="76" cy="93" r="2" fill="#FF8C5A" opacity="0.3" />
          <ellipse cx="70" cy="90" rx="26" ry="5" fill="none" stroke="#FF6B35" strokeWidth="1.5" opacity="0.25" strokeDasharray="3 4" />
        </g>

        {/* Planet — top right (purple with highlight crescent) */}
        <g style={{ animation: "kurz-float 9s ease-in-out 1s infinite" }}>
          <circle cx="430" cy="80" r="16" fill="#7B68EE" opacity="0.1" />
          <circle cx="430" cy="80" r="12" fill="#7B68EE" />
          <circle cx="430" cy="80" r="12" fill="url(#planetShadow2)" />
          <path d="M 425 70 A 12 12 0 0 1 425 90" fill="#B8A9FF" opacity="0.15" />
        </g>

        {/* Small teal planet — bottom left */}
        <g style={{ animation: "kurz-float 11s ease-in-out 2s infinite" }}>
          <circle cx="45" cy="420" r="8" fill="#2EC4B6" opacity="0.12" />
          <circle cx="45" cy="420" r="6" fill="#2EC4B6" />
          <circle cx="43" cy="418" r="2" fill="#5EEDDE" opacity="0.3" />
        </g>

        {/* Orbital rings */}
        <g style={{ transformOrigin: "250px 250px", animation: "kurz-orbit 60s linear infinite" }}>
          <circle cx="250" cy="250" r="180" fill="none" stroke="#1E2D4A" strokeWidth="1" strokeDasharray="4 8" />
        </g>
        <g style={{ transformOrigin: "250px 250px", animation: "kurz-orbit-reverse 45s linear infinite" }}>
          <circle cx="250" cy="250" r="140" fill="none" stroke="#1E2D4A" strokeWidth="1" strokeDasharray="3 10" />
        </g>

        {/* Main screen — central product dashboard */}
        <g style={{ animation: "kurz-float 6s ease-in-out infinite" }}>
          <rect x="178" y="178" width="150" height="110" rx="8" fill="#4B7CF3" opacity="0.05" />
          <rect x="175" y="175" width="150" height="110" rx="8" fill="#152038" stroke="#2EC4B6" strokeWidth="2" />
          <rect x="175" y="175" width="150" height="110" rx="8" fill="url(#screenGlow)" opacity="0.2" />
          <rect x="175" y="175" width="150" height="20" rx="8" fill="#2EC4B6" opacity="0.12" />
          <circle cx="190" cy="185" r="3" fill="#FF6B6B" />
          <circle cx="200" cy="185" r="3" fill="#FFD166" />
          <circle cx="210" cy="185" r="3" fill="#2EC4B6" />
          {/* Rainbow bar chart */}
          <rect x="190" y="255" width="10" height="20" rx="2" fill="#4B7CF3" opacity="0.8" />
          <rect x="205" y="245" width="10" height="30" rx="2" fill="#2EC4B6" opacity="0.8" />
          <rect x="220" y="250" width="10" height="25" rx="2" fill="#FFD166" opacity="0.8" />
          <rect x="235" y="240" width="10" height="35" rx="2" fill="#FF6B35" opacity="0.8" />
          <rect x="250" y="232" width="10" height="43" rx="2" fill="#7B68EE" opacity="0.8" />
          {/* Text lines */}
          <rect x="190" y="202" width="60" height="4" rx="2" fill="#E0E4EA" opacity="0.5" />
          <rect x="190" y="212" width="40" height="4" rx="2" fill="#E0E4EA" opacity="0.3" />
          <rect x="190" y="222" width="50" height="4" rx="2" fill="#2EC4B6" opacity="0.25" />
          {/* Metric cards */}
          <rect x="270" y="200" width="45" height="25" rx="4" fill="#4B7CF3" opacity="0.15" />
          <rect x="276" y="207" width="20" height="5" rx="2" fill="#4B7CF3" opacity="0.6" />
          <rect x="276" y="215" width="12" height="3" rx="1" fill="#E0E4EA" opacity="0.3" />
          <rect x="270" y="232" width="45" height="25" rx="4" fill="#FF6B35" opacity="0.15" />
          <rect x="276" y="239" width="20" height="5" rx="2" fill="#FF6B35" opacity="0.6" />
          <rect x="276" y="247" width="12" height="3" rx="1" fill="#E0E4EA" opacity="0.3" />
          <rect x="270" y="264" width="45" height="10" rx="3" fill="#2EC4B6" opacity="0.1" />
          <rect x="276" y="267" width="18" height="4" rx="2" fill="#2EC4B6" opacity="0.4" />
          {/* Stand */}
          <rect x="240" y="285" width="20" height="15" rx="0" fill="#152038" />
          <rect x="225" y="298" width="50" height="4" rx="2" fill="#1E2D4A" />
        </g>

        {/* Orbiting code bracket — left */}
        <g style={{ transformOrigin: "250px 250px", animation: "kurz-orbit 20s linear infinite" }}>
          <g transform="translate(85, 240)">
            <rect x="-20" y="-20" width="40" height="40" rx="10" fill="#4B7CF3" opacity="0.12" />
            <rect x="-16" y="-16" width="32" height="32" rx="8" fill="#152038" stroke="#4B7CF3" strokeWidth="1.5" />
            <text x="0" y="6" textAnchor="middle" fill="#4B7CF3" fontSize="18" fontFamily="monospace" fontWeight="bold">{"<>"}</text>
          </g>
        </g>

        {/* Orbiting AI brain — top */}
        <g style={{ transformOrigin: "250px 250px", animation: "kurz-orbit 20s linear infinite" }}>
          <g transform="translate(250, 75)">
            <circle r="22" fill="#7B68EE" opacity="0.1" />
            <circle r="18" fill="#152038" stroke="#7B68EE" strokeWidth="1.5" />
            <circle cx="-6" cy="-4" r="3" fill="#7B68EE" />
            <circle cx="6" cy="-4" r="3" fill="#B8A9FF" />
            <circle cx="0" cy="6" r="3" fill="#7B68EE" />
            <line x1="-6" y1="-4" x2="6" y2="-4" stroke="#7B68EE" strokeWidth="1" opacity="0.6" />
            <line x1="-6" y1="-4" x2="0" y2="6" stroke="#7B68EE" strokeWidth="1" opacity="0.6" />
            <line x1="6" y1="-4" x2="0" y2="6" stroke="#B8A9FF" strokeWidth="1" opacity="0.6" />
          </g>
        </g>

        {/* Orbiting gear — right */}
        <g style={{ transformOrigin: "250px 250px", animation: "kurz-orbit 20s linear infinite" }}>
          <g transform="translate(415, 240)">
            <circle r="20" fill="#FF6B35" opacity="0.1" />
            <circle r="16" fill="#152038" stroke="#FF6B35" strokeWidth="1.5" />
            <circle r="5" fill="none" stroke="#FF6B35" strokeWidth="1.5" />
            <circle r="2" fill="#FF6B35" />
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <rect
                key={angle}
                x="-2"
                y="-9"
                width="4"
                height="4"
                rx="1"
                fill="#FF6B35"
                transform={`rotate(${angle})`}
              />
            ))}
          </g>
        </g>

        {/* Orbiting rocket — bottom */}
        <g style={{ transformOrigin: "250px 250px", animation: "kurz-orbit 20s linear infinite" }}>
          <g transform="translate(250, 425)">
            <circle r="20" fill="#FF6B6B" opacity="0.1" />
            <circle r="16" fill="#152038" stroke="#FF6B6B" strokeWidth="1.5" />
            <path d="M0,-9 L4,1 L2,3 L0,2 L-2,3 L-4,1 Z" fill="#FF6B6B" />
            <rect x="-1.5" y="3" width="3" height="3" rx="1" fill="#FFD166" />
            <circle cx="0" cy="8" r="1.5" fill="#FFD166" opacity="0.6" />
          </g>
        </g>

        {/* Secondary orbit pulsing elements */}
        <g style={{ transformOrigin: "250px 250px", animation: "kurz-orbit-reverse 25s linear infinite" }}>
          <circle cx="250" cy="110" r="6" fill="#2EC4B6" style={{ animation: "kurz-pulse 3s ease-in-out infinite" }} />
          <circle cx="370" cy="350" r="5" fill="#FFD166" style={{ animation: "kurz-pulse 3s ease-in-out 1s infinite" }} />
          <circle cx="130" cy="360" r="4" fill="#FF6B6B" style={{ animation: "kurz-pulse 3s ease-in-out 2s infinite" }} />
        </g>

        {/* Floating code card — bottom left */}
        <g style={{ animation: "kurz-float-slow 8s ease-in-out 0.5s infinite" }}>
          <rect x="55" y="340" width="90" height="65" rx="8" fill="#152038" stroke="#1E2D4A" strokeWidth="1" />
          <rect x="55" y="340" width="90" height="2" rx="1" fill="#7B68EE" opacity="0.5" />
          <rect x="65" y="352" width="30" height="3" rx="1" fill="#7B68EE" opacity="0.7" />
          <rect x="65" y="360" width="50" height="3" rx="1" fill="#E0E4EA" opacity="0.3" />
          <rect x="75" y="368" width="40" height="3" rx="1" fill="#2EC4B6" opacity="0.5" />
          <rect x="75" y="376" width="35" height="3" rx="1" fill="#FFD166" opacity="0.4" />
          <rect x="65" y="384" width="25" height="3" rx="1" fill="#4B7CF3" opacity="0.5" />
          <rect x="65" y="392" width="45" height="3" rx="1" fill="#E0E4EA" opacity="0.2" />
        </g>

        {/* Floating terminal card — bottom right */}
        <g style={{ animation: "kurz-float 7s ease-in-out 1s infinite" }}>
          <rect x="370" y="350" width="85" height="55" rx="8" fill="#152038" stroke="#1E2D4A" strokeWidth="1" />
          <rect x="370" y="350" width="85" height="2" rx="1" fill="#2EC4B6" opacity="0.5" />
          <rect x="380" y="362" width="6" height="3" rx="1" fill="#2EC4B6" />
          <rect x="390" y="362" width="35" height="3" rx="1" fill="#E0E4EA" opacity="0.4" />
          <rect x="380" y="370" width="6" height="3" rx="1" fill="#2EC4B6" />
          <rect x="390" y="370" width="45" height="3" rx="1" fill="#E0E4EA" opacity="0.3" />
          <rect x="380" y="378" width="50" height="3" rx="1" fill="#2EC4B6" opacity="0.6" />
          <circle cx="385" cy="393" r="4" fill="#2EC4B6" opacity="0.2" />
          <path d="M382,393 L384,395 L388,391" stroke="#2EC4B6" strokeWidth="1.5" fill="none" />
        </g>

        {/* Decorative shapes */}
        <rect x="420" y="160" width="12" height="12" rx="2" fill="#FFD166" opacity="0.15" transform="rotate(45, 426, 166)" />
        <polygon points="90,300 97,286 104,300" fill="#2EC4B6" opacity="0.12" />
        <circle cx="400" cy="440" r="5" fill="#4B7CF3" opacity="0.08" />
        <rect x="50" y="170" width="8" height="8" rx="1" fill="#FF6B6B" opacity="0.12" transform="rotate(30, 54, 174)" />

        {/* Subtle connection lines */}
        <line x1="145" y1="372" x2="175" y2="280" stroke="#7B68EE" strokeWidth="0.5" opacity="0.1" strokeDasharray="3 5" />
        <line x1="370" y1="377" x2="325" y2="280" stroke="#2EC4B6" strokeWidth="0.5" opacity="0.1" strokeDasharray="3 5" />
      </svg>
    </div>
  );
}
