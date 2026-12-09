// Abstract "network" mark: orbiting rings and a small graph of nodes.
const nodes = [
  [200, 60], [320, 120], [350, 250], [280, 345], [150, 340], [70, 240], [95, 125], [200, 200],
];
const edges = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0], [7, 0], [7, 2], [7, 4], [7, 6], [1, 7], [3, 7]];

export default function HeroVisual() {
  return (
    <svg className="hero-visual" viewBox="0 0 400 400" role="img" aria-label="Abstract network of connected nodes">
      <g fill="none" stroke="var(--accent)" strokeWidth="1">
        <circle cx="200" cy="200" r="190" opacity=".14" />
        <circle cx="200" cy="200" r="150" opacity=".2" strokeDasharray="2 7" className="spin-slow" />
        <circle cx="200" cy="200" r="110" opacity=".28" />
      </g>
      <g className="drift" stroke="var(--accent)" strokeWidth="1" opacity=".5">
        {edges.map(([a, b], i) => (
          <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} className="edge" style={{ animationDelay: `${i * 90}ms` }} />
        ))}
      </g>
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 7 ? 11 : 5} className="node" style={{ animationDelay: `${600 + i * 110}ms` }} fill={i === 7 ? "var(--accent)" : "var(--bg)"} stroke="var(--accent)" strokeWidth="1.5" />
      ))}
    </svg>
  );
}
