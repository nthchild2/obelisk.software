"use client";

const stars = [
  { left: "3%", top: "8%", size: 3, color: "#FFD166", delay: 0, burst: true },
  { left: "12%", top: "25%", size: 2, color: "#4B7CF3", delay: 1.2, burst: false },
  { left: "8%", top: "55%", size: 2.5, color: "#2EC4B6", delay: 0.5, burst: false },
  { left: "5%", top: "78%", size: 2, color: "#FF6B6B", delay: 2, burst: false },
  { left: "18%", top: "42%", size: 1.5, color: "#E0E4EA", delay: 0.8, burst: false },
  { left: "25%", top: "12%", size: 2.5, color: "#7B68EE", delay: 1.5, burst: true },
  { left: "35%", top: "5%", size: 1.5, color: "#FF6B35", delay: 0.3, burst: false },
  { left: "45%", top: "92%", size: 2, color: "#FFD166", delay: 1.8, burst: false },
  { left: "55%", top: "8%", size: 3, color: "#2EC4B6", delay: 0.6, burst: true },
  { left: "65%", top: "88%", size: 2, color: "#4B7CF3", delay: 1, burst: false },
  { left: "72%", top: "15%", size: 1.5, color: "#FF6B6B", delay: 2.2, burst: false },
  { left: "78%", top: "45%", size: 2.5, color: "#E0E4EA", delay: 0.4, burst: true },
  { left: "82%", top: "72%", size: 2, color: "#7B68EE", delay: 1.7, burst: false },
  { left: "88%", top: "28%", size: 2, color: "#FFD166", delay: 0.9, burst: false },
  { left: "92%", top: "60%", size: 1.5, color: "#2EC4B6", delay: 1.3, burst: false },
  { left: "95%", top: "85%", size: 2.5, color: "#FF6B35", delay: 0.7, burst: true },
  { left: "97%", top: "10%", size: 2.5, color: "#4B7CF3", delay: 2.5, burst: false },
  { left: "15%", top: "90%", size: 2, color: "#E0E4EA", delay: 1.1, burst: false },
  { left: "40%", top: "35%", size: 1.5, color: "#FF6B6B", delay: 0.2, burst: false },
  { left: "60%", top: "50%", size: 2.5, color: "#7B68EE", delay: 1.6, burst: true },
];

export default function FloatingStars() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <style>{`
        @keyframes star-twinkle {
          0%, 100% { opacity: 0.12; transform: scale(1); }
          50% { opacity: 0.55; transform: scale(1.3); }
        }
        @keyframes star-burst {
          0%, 100% { opacity: 0.25; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(1.15); }
        }
      `}</style>
      {stars.map((star, i) =>
        star.burst ? (
          <svg
            key={i}
            className="absolute"
            width={star.size * 8}
            height={star.size * 8}
            viewBox="0 0 32 32"
            style={{
              left: star.left,
              top: star.top,
              animation: `star-burst ${4 + (i % 3)}s ease-in-out ${star.delay}s infinite`,
            }}
          >
            {/* Center glow */}
            <circle cx="16" cy="16" r="3" fill={star.color} opacity="0.2" />
            {/* Core */}
            <circle cx="16" cy="16" r="1.5" fill={star.color} />
            {/* Cross rays */}
            <line x1="16" y1="4" x2="16" y2="28" stroke={star.color} strokeWidth="0.6" opacity="0.4" />
            <line x1="4" y1="16" x2="28" y2="16" stroke={star.color} strokeWidth="0.6" opacity="0.4" />
            {/* Diagonal rays (fainter) */}
            <line x1="7" y1="7" x2="25" y2="25" stroke={star.color} strokeWidth="0.4" opacity="0.2" />
            <line x1="25" y1="7" x2="7" y2="25" stroke={star.color} strokeWidth="0.4" opacity="0.2" />
          </svg>
        ) : (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              backgroundColor: star.color,
              boxShadow: `0 0 ${star.size * 3}px ${star.color}50`,
              animation: `star-twinkle ${3 + (i % 3)}s ease-in-out ${star.delay}s infinite`,
            }}
          />
        )
      )}
    </div>
  );
}
