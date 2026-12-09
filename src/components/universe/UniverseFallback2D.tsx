import React from 'react';
import { UniverseNode, UNIVERSE_CONNECTIONS } from '../../data/universeData';
import { useTheme } from '../../services/themeStore';

interface UniverseFallback2DProps {
  nodes: UniverseNode[];
  selectedNode: UniverseNode | null;
  onSelectNode: (node: UniverseNode) => void;
  reason?: 'no-webgl' | 'manual';
}

const NODE_POSITIONS: Record<string, { x: number; y: number }> = {
  'delhi-immersion': { x: 50, y: 24 },
  'nexus-arena': { x: 25, y: 50 },
  'signal-grid': { x: 46, y: 74 },
  'stage-collective': { x: 56, y: 48 },
  'founders-node': { x: 69, y: 72 },
  'campus-bridge': { x: 78, y: 40 },
  'industry-interface': { x: 32, y: 31 },
};

export const UniverseFallback2D: React.FC<UniverseFallback2DProps> = ({
  nodes,
  selectedNode,
  onSelectNode,
  reason = 'no-webgl',
}) => {
  const { isDark } = useTheme();
  const ringStroke = isDark ? 'rgba(255,255,255,0.09)' : 'rgba(15,23,42,0.12)';
  const labelFill = isDark ? '#CBD5E1' : '#334155';

  return (
    <div className="surface-card relative h-full w-full overflow-hidden rounded-3xl border p-4 sm:p-6">
      <svg
        viewBox="0 0 100 100"
        className="h-full w-full select-none"
        role="img"
        aria-label="2D Interactive Network Schematic of the InteractUp Universe"
      >
        <defs>
          <radialGradient id="u-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7C3AED" stopOpacity={isDark ? '0.28' : '0.14'} />
            <stop offset="65%" stopColor="#7C3AED" stopOpacity="0.05" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="46" fill="url(#u-glow)" />
        <circle cx="50" cy="50" r="40" fill="none" stroke={ringStroke} strokeDasharray="1.5 2" />
        <circle cx="50" cy="50" r="28" fill="none" stroke="rgba(132,204,22,0.3)" strokeWidth="0.3" />
        <circle cx="50" cy="50" r="15" fill="none" stroke="rgba(124,58,237,0.35)" strokeWidth="0.3" />

        {UNIVERSE_CONNECTIONS.map((conn, idx) => {
          const from = NODE_POSITIONS[conn.from];
          const to = NODE_POSITIONS[conn.to];
          if (!from || !to) return null;
          const isHighlighted =
            selectedNode && (selectedNode.id === conn.from || selectedNode.id === conn.to);
          return (
            <line
              key={`${conn.from}-${conn.to}-${idx}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={isHighlighted ? '#84CC16' : 'rgba(124, 58, 237, 0.38)'}
              strokeWidth={isHighlighted ? '0.6' : '0.32'}
              strokeDasharray={isHighlighted ? undefined : '1.4 1.4'}
            />
          );
        })}

        {nodes.map((node) => {
          const pos = NODE_POSITIONS[node.id] ?? { x: 50, y: 50 };
          const isSelected = selectedNode?.id === node.id;
          return (
            <g
              key={node.id}
              onClick={() => onSelectNode(node)}
              className="cursor-pointer"
              tabIndex={0}
              role="button"
              aria-label={`Select ${node.label}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectNode(node);
                }
              }}
            >
              <circle
                cx={pos.x}
                cy={pos.y}
                r={isSelected ? 4.4 : 3.2}
                fill={node.accentColor}
                fillOpacity={isSelected ? 0.28 : 0.16}
              />
              <circle
                cx={pos.x}
                cy={pos.y}
                r={isSelected ? 2 : 1.35}
                fill={node.accentColor}
                stroke={isDark ? '#050814' : '#FFFFFF'}
                strokeWidth="0.4"
              />
              <text
                x={pos.x}
                y={pos.y + 4.8}
                textAnchor="middle"
                fill={isSelected ? (isDark ? '#C8FF00' : '#3F6212') : labelFill}
                fontSize="2.4"
                fontFamily="Bricolage Grotesque, sans-serif"
                fontWeight={isSelected ? '700' : '500'}
              >
                {node.label.split('—')[0].trim()}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="pointer-events-none absolute left-4 top-4 rounded-full border border-theme surface-input px-3 py-1 font-mono-tech text-[10px] tracking-wider text-ink-secondary">
        {reason === 'no-webgl'
          ? '2D NETWORK SCHEMATIC FALLBACK // WEBGL UNAVAILABLE'
          : '2D SCHEMATIC MODE ACTIVE'}
      </div>
    </div>
  );
};
