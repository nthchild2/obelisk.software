export default function ConsultingIcon({ size = 48 }: { size?: number }) {
  const cx = 24;
  const cy = 24;
  const outerR = 20;
  const innerR = 14;
  const coreR = 4;

  // 8 compass rose tick marks
  const ticks = Array.from({ length: 8 }, (_, i) => {
    const angle = (i * 360) / 8 - 90;
    const rad = (angle * Math.PI) / 180;
    const isCardinal = i % 2 === 0;
    const startR = isCardinal ? outerR - 5 : outerR - 3;
    return {
      x1: cx + Math.cos(rad) * startR,
      y1: cy + Math.sin(rad) * startR,
      x2: cx + Math.cos(rad) * outerR,
      y2: cy + Math.sin(rad) * outerR,
      isCardinal,
    };
  });

  // Cardinal direction diamonds (N/S/E/W)
  const cardinalAngles = [-90, 0, 90, 180];
  const diamonds = cardinalAngles.map((angle) => {
    const rad = (angle * Math.PI) / 180;
    const tip = { x: cx + Math.cos(rad) * (outerR + 2), y: cy + Math.sin(rad) * (outerR + 2) };
    const base = { x: cx + Math.cos(rad) * (outerR - 7), y: cy + Math.sin(rad) * (outerR - 7) };
    const perpRad = rad + Math.PI / 2;
    const side1 = { x: cx + Math.cos(rad) * (outerR - 3) + Math.cos(perpRad) * 2.5, y: cy + Math.sin(rad) * (outerR - 3) + Math.sin(perpRad) * 2.5 };
    const side2 = { x: cx + Math.cos(rad) * (outerR - 3) - Math.cos(perpRad) * 2.5, y: cy + Math.sin(rad) * (outerR - 3) - Math.sin(perpRad) * 2.5 };
    const isNorth = angle === -90;
    return { tip, base, side1, side2, isNorth };
  });

  // Blueprint grid lines (very subtle)
  const gridLines = [
    { x1: cx - outerR, y1: cy, x2: cx + outerR, y2: cy },
    { x1: cx, y1: cy - outerR, x2: cx, y2: cy + outerR },
  ];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Blueprint cross lines */}
      {gridLines.map((l, i) => (
        <line
          key={i}
          x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}
          stroke="#4B7CF3"
          strokeWidth="0.5"
          opacity="0.12"
          strokeDasharray="2 3"
        />
      ))}

      {/* Outer ring */}
      <circle cx={cx} cy={cy} r={outerR} stroke="#2A2E36" strokeWidth="1" />

      {/* Inner ring */}
      <circle cx={cx} cy={cy} r={innerR} stroke="#4B7CF3" strokeWidth="0.75" opacity="0.4" />

      {/* Inner ring fill */}
      <circle cx={cx} cy={cy} r={innerR} fill="#4B7CF3" opacity="0.04" />

      {/* Tick marks */}
      {ticks.map((t, i) => (
        <line
          key={i}
          x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2}
          stroke={t.isCardinal ? "#4B7CF3" : "#2A2E36"}
          strokeWidth={t.isCardinal ? "1.25" : "0.75"}
          opacity={t.isCardinal ? 0.8 : 0.5}
        />
      ))}

      {/* Cardinal diamonds */}
      {diamonds.map((d, i) => (
        <polygon
          key={i}
          points={`${d.tip.x},${d.tip.y} ${d.side1.x},${d.side1.y} ${d.base.x},${d.base.y} ${d.side2.x},${d.side2.y}`}
          fill={d.isNorth ? "#4B7CF3" : "#1A1E28"}
          stroke={d.isNorth ? "#6B9CF7" : "#4B7CF3"}
          strokeWidth="0.75"
          opacity={d.isNorth ? 1 : 0.7}
        />
      ))}

      {/* 45-degree diagonal lines */}
      {[45, 135].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <line
            key={i}
            x1={cx - Math.cos(rad) * innerR}
            y1={cy - Math.sin(rad) * innerR}
            x2={cx + Math.cos(rad) * innerR}
            y2={cy + Math.sin(rad) * innerR}
            stroke="#2A2E36"
            strokeWidth="0.5"
            opacity="0.4"
          />
        );
      })}

      {/* Core center */}
      <circle cx={cx} cy={cy} r={coreR} fill="#0F0F0F" stroke="#4B7CF3" strokeWidth="1.25" opacity="0.9" />
      <circle cx={cx} cy={cy} r={1.5} fill="#4B7CF3" opacity="0.9" />
    </svg>
  );
}
