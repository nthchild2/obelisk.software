export default function ConsultingIcon({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      {/* Outer ring */}
      <circle cx="24" cy="24" r="20" stroke="#1E2D4A" strokeWidth="1" />
      <circle cx="24" cy="24" r="20" fill="#FF6B6B" opacity="0.03" />
      {/* Inner ring */}
      <circle cx="24" cy="24" r="14" stroke="#FF6B6B" strokeWidth="0.75" opacity="0.3" />
      {/* Cross lines */}
      <line x1="4" y1="24" x2="44" y2="24" stroke="#FF6B6B" strokeWidth="0.5" opacity="0.15" strokeDasharray="2 3" />
      <line x1="24" y1="4" x2="24" y2="44" stroke="#FF6B6B" strokeWidth="0.5" opacity="0.15" strokeDasharray="2 3" />
      {/* Cardinal points */}
      {/* North — coral */}
      <polygon points="24,4 21,16 24,14 27,16" fill="#FF6B6B" />
      {/* South — teal */}
      <polygon points="24,44 21,32 24,34 27,32" fill="#2EC4B6" opacity="0.6" />
      {/* East — amber */}
      <polygon points="44,24 32,21 34,24 32,27" fill="#FFD166" opacity="0.6" />
      {/* West — purple */}
      <polygon points="4,24 16,21 14,24 16,27" fill="#7B68EE" opacity="0.6" />
      {/* Tick marks */}
      {[45, 135, 225, 315].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <line
            key={angle}
            x1={24 + Math.cos(rad) * 17}
            y1={24 + Math.sin(rad) * 17}
            x2={24 + Math.cos(rad) * 20}
            y2={24 + Math.sin(rad) * 20}
            stroke="#1E2D4A"
            strokeWidth="1"
          />
        );
      })}
      {/* Center */}
      <circle cx="24" cy="24" r="4" fill="#111A2E" stroke="#FF6B6B" strokeWidth="1.5" />
      <circle cx="24" cy="24" r="1.5" fill="#FF6B6B" />
    </svg>
  );
}
