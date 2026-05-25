export default function AIIcon({ size = 48 }: { size?: number }) {
  const nodes = [
    // Input layer
    { id: "i1", cx: 8, cy: 16 },
    { id: "i2", cx: 8, cy: 24 },
    { id: "i3", cx: 8, cy: 32 },
    // Hidden layer 1
    { id: "h1", cx: 20, cy: 12 },
    { id: "h2", cx: 20, cy: 20 },
    { id: "h3", cx: 20, cy: 28 },
    { id: "h4", cx: 20, cy: 36 },
    // Hidden layer 2
    { id: "h5", cx: 32, cy: 16 },
    { id: "h6", cx: 32, cy: 24 },
    { id: "h7", cx: 32, cy: 32 },
    // Output layer
    { id: "o1", cx: 43, cy: 20 },
    { id: "o2", cx: 43, cy: 28 },
  ];

  const edges: [string, string, boolean][] = [
    // input → hidden1
    ["i1", "h1", false], ["i1", "h2", true], ["i1", "h3", false],
    ["i2", "h1", false], ["i2", "h2", false], ["i2", "h3", true], ["i2", "h4", false],
    ["i3", "h2", false], ["i3", "h3", false], ["i3", "h4", true],
    // hidden1 → hidden2
    ["h1", "h5", true], ["h1", "h6", false],
    ["h2", "h5", false], ["h2", "h6", true], ["h2", "h7", false],
    ["h3", "h5", false], ["h3", "h6", false], ["h3", "h7", true],
    ["h4", "h6", false], ["h4", "h7", false],
    // hidden2 → output
    ["h5", "o1", true], ["h5", "o2", false],
    ["h6", "o1", false], ["h6", "o2", true],
    ["h7", "o1", false], ["h7", "o2", false],
  ];

  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 51 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Connection lines */}
      {edges.map(([from, to, accent], i) => {
        const a = nodeMap[from];
        const b = nodeMap[to];
        return (
          <line
            key={i}
            x1={a.cx}
            y1={a.cy}
            x2={b.cx}
            y2={b.cy}
            stroke={accent ? "#4B7CF3" : "#2A2E36"}
            strokeWidth={accent ? "1" : "0.75"}
            opacity={accent ? 0.7 : 0.5}
          />
        );
      })}

      {/* Nodes */}
      {nodes.map((n) => {
        const isAccent = ["h2", "h3", "h6", "o2"].includes(n.id);
        const isOutput = n.id.startsWith("o");
        return (
          <circle
            key={n.id}
            cx={n.cx}
            cy={n.cy}
            r={isOutput ? 3.5 : 2.5}
            fill={isAccent ? "#4B7CF3" : "#1A1E28"}
            stroke={isAccent ? "#6B9CF7" : "#2A2E36"}
            strokeWidth="1"
            opacity={isAccent ? 1 : 0.8}
          />
        );
      })}

      {/* Accent glow on key node */}
      <circle cx={20} cy={20} r={4} fill="#4B7CF3" opacity="0.15" />
    </svg>
  );
}
