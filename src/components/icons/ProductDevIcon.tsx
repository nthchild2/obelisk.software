export default function ProductDevIcon({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      {/* Monitor body */}
      <rect x="6" y="6" width="36" height="26" rx="3" fill="#152038" stroke="#2EC4B6" strokeWidth="1.5" />
      {/* Screen top bar */}
      <rect x="6" y="6" width="36" height="7" rx="3" fill="#2EC4B6" opacity="0.12" />
      <circle cx="12" cy="9.5" r="1.5" fill="#FF6B6B" />
      <circle cx="17" cy="9.5" r="1.5" fill="#FFD166" />
      <circle cx="22" cy="9.5" r="1.5" fill="#2EC4B6" />
      {/* Dashboard bars */}
      <rect x="11" y="26" width="5" height="3" rx="1" fill="#4B7CF3" />
      <rect x="18" y="23" width="5" height="6" rx="1" fill="#2EC4B6" />
      <rect x="25" y="20" width="5" height="9" rx="1" fill="#FFD166" />
      <rect x="32" y="17" width="5" height="12" rx="1" fill="#FF6B35" />
      {/* Text lines */}
      <rect x="11" y="15" width="18" height="2" rx="1" fill="#E0E4EA" opacity="0.3" />
      {/* Stand */}
      <rect x="20" y="32" width="8" height="4" fill="#152038" />
      <rect x="16" y="36" width="16" height="2" rx="1" fill="#1E2D4A" />
      {/* Small floating element */}
      <rect x="36" y="34" width="8" height="8" rx="2" fill="#7B68EE" opacity="0.2" />
      <text x="40" y="40" textAnchor="middle" fill="#7B68EE" fontSize="6" fontFamily="monospace">✦</text>
    </svg>
  );
}
