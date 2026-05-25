export default function AIIcon({ size = 48 }: { size?: number }) {
  const nodes = [
    { cx: 8, cy: 16, color: "#FF6B35" },
    { cx: 8, cy: 24, color: "#FF6B35" },
    { cx: 8, cy: 32, color: "#FF6B35" },
    { cx: 20, cy: 12, color: "#7B68EE" },
    { cx: 20, cy: 20, color: "#7B68EE" },
    { cx: 20, cy: 28, color: "#7B68EE" },
    { cx: 20, cy: 36, color: "#7B68EE" },
    { cx: 32, cy: 16, color: "#2EC4B6" },
    { cx: 32, cy: 24, color: "#2EC4B6" },
    { cx: 32, cy: 32, color: "#2EC4B6" },
    { cx: 43, cy: 20, color: "#FFD166" },
    { cx: 43, cy: 28, color: "#FFD166" },
  ];

  const edges = [
    [0,3],[0,4],[1,3],[1,4],[1,5],[1,6],[2,4],[2,5],[2,6],
    [3,7],[3,8],[4,7],[4,8],[4,9],[5,8],[5,9],[6,8],[6,9],
    [7,10],[7,11],[8,10],[8,11],[9,10],[9,11],
  ];

  return (
    <svg width={size} height={size} viewBox="0 0 51 48" fill="none">
      {/* Glow backgrounds */}
      <circle cx="20" cy="24" r="18" fill="#7B68EE" opacity="0.04" />
      <circle cx="32" cy="24" r="14" fill="#2EC4B6" opacity="0.04" />
      {/* Connection lines */}
      {edges.map(([from, to], i) => {
        const a = nodes[from];
        const b = nodes[to];
        return (
          <line
            key={i}
            x1={a.cx} y1={a.cy} x2={b.cx} y2={b.cy}
            stroke={a.color}
            strokeWidth="0.8"
            opacity="0.35"
          />
        );
      })}
      {/* Nodes */}
      {nodes.map((n, i) => (
        <g key={i}>
          <circle cx={n.cx} cy={n.cy} r={i >= 10 ? 4 : 3} fill={n.color} opacity="0.2" />
          <circle cx={n.cx} cy={n.cy} r={i >= 10 ? 2.5 : 2} fill={n.color} />
        </g>
      ))}
    </svg>
  );
}
