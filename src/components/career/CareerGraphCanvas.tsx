import React from 'react';
import { analyzeSkillGap, CAREER_PATHS, CareerPathNode } from '../../data/careerGraphData';
import { MATCHABLE_CATALOG } from '../../data/matchmakerData';
import { useTheme } from '../../services/themeStore';

export type GraphSelectedNode =
  | { kind: 'path'; path: CareerPathNode }
  | { kind: 'skill'; name: string; owned: boolean }
  | { kind: 'interest'; name: string; active: boolean }
  | { kind: 'opportunity'; id: string; title: string; oppKind: string }
  | { kind: 'milestone'; unlockedCount: number; totalCount: number; progressPct: number };

interface CareerGraphCanvasProps {
  selectedPath: CareerPathNode;
  selectedNode?: GraphSelectedNode;
  onSelectPath: (path: CareerPathNode) => void;
  onSelectNode?: (node: GraphSelectedNode) => void;
  userSkills: string[];
  userInterests: string[];
  userGoal: string;
  unlockedMilestonesCount?: number;
  totalMilestonesCount?: number;
  passportProgressPct?: number;
  compact?: boolean;
}

const CENTER = { x: 500, y: 315 };

export const CareerGraphCanvas: React.FC<CareerGraphCanvasProps> = ({
  selectedPath,
  selectedNode,
  onSelectPath,
  onSelectNode,
  userSkills,
  userInterests,
  userGoal,
  unlockedMilestonesCount = 1,
  totalMilestonesCount = 5,
  passportProgressPct = 20,
  compact = false,
}) => {
  const { isDark } = useTheme();

  const surfaceStroke = isDark ? 'rgba(167,165,197,0.18)' : 'rgba(15,23,42,0.14)';
  const nodeFill = isDark ? '#0E1328' : '#FFFFFF';
  const centerFill = isDark ? '#080B18' : '#FFFFFF';
  const labelColor = isDark ? '#F5F5F0' : '#080B18';
  const subLabelColor = isDark ? '#A7A5C5' : '#475569';

  const linkedOpps = MATCHABLE_CATALOG.filter((m) =>
    selectedPath.linkedOpportunityIds.includes(m.id)
  ).slice(0, 2);

  const primaryInterest = selectedPath.relatedInterests[0];
  const hasInterest = userInterests.includes(primaryInterest);

  return (
    <div className="glass-panel relative overflow-hidden rounded-3xl p-3 sm:p-5">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-lime-accent">
          INTERACTIVE CAREER GRAPH // TAP ANY NODE TO EXPLORE
        </span>
        <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[10px] text-ink-muted">
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#C8FF45]" /> Skills / Owned
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#8657FF]" /> Gap / Interest / Opp
          </span>
        </div>
      </div>

      {/* Mobile node map: readable, full-width controls instead of a shrunken SVG. */}
      <div className="sm:hidden">
        <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-lime-accent">
          MOBILE NODE MAP // TAP TO EXPLORE
        </p>
        <div className="mt-2 grid grid-cols-1 gap-2">
          {CAREER_PATHS.map((path) => {
            const gap = analyzeSkillGap(path, userSkills, userInterests);
            const active = path.id === selectedPath.id;
            const goal = userGoal === path.title;

            return (
              <button
                key={`mobile-path-${path.id}`}
                type="button"
                onClick={() => {
                  onSelectPath(path);
                  onSelectNode?.({ kind: 'path', path });
                }}
                className={`flex min-h-[52px] w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition ${
                  active ? 'border-[#84CC16] bg-[#C8FF45]/16' : 'border-theme surface-card'
                }`}
              >
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-ink">{path.title}</span>
                  <span className="mt-0.5 block font-mono-tech text-[10px] uppercase text-ink-muted">
                    {gap.readinessPct}% fit{goal ? ' · current goal' : ''}
                  </span>
                </span>
                <span className="shrink-0 rounded-full border border-theme px-2.5 py-1 font-mono-tech text-[10px] font-bold text-ink-secondary">
                  {active ? 'OPEN' : 'EXPLORE'}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-3 rounded-2xl border border-theme surface-input p-4">
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-lime-accent">
            {selectedPath.title} · connected nodes
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {selectedPath.requiredSkills.map((skill) => {
              const owned = userSkills.includes(skill);
              return (
                <button
                  key={`mobile-skill-${skill}`}
                  type="button"
                  onClick={() => onSelectNode?.({ kind: 'skill', name: skill, owned })}
                  className={`min-h-[44px] rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                    owned
                      ? 'border-[#84CC16] bg-[#C8FF45]/18 text-ink'
                      : 'border-[#8657FF]/50 surface-card text-ink-secondary'
                  }`}
                >
                  {owned ? '✓' : '+'} {skill}
                </button>
              );
            })}
            {primaryInterest && (
              <button
                type="button"
                onClick={() =>
                  onSelectNode?.({ kind: 'interest', name: primaryInterest, active: hasInterest })
                }
                className={`min-h-[44px] rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                  hasInterest
                    ? 'border-[#8657FF] bg-[#8657FF] text-white'
                    : 'border-[#8657FF]/50 surface-card text-ink-secondary'
                }`}
              >
                ★ {primaryInterest}
              </button>
            )}
            {linkedOpps.map((opp) => (
              <button
                key={`mobile-opp-${opp.id}`}
                type="button"
                onClick={() =>
                  onSelectNode?.({
                    kind: 'opportunity',
                    id: opp.id,
                    title: opp.title,
                    oppKind: opp.kind,
                  })
                }
                className="min-h-[44px] rounded-full border border-sky-400/60 surface-card px-3.5 py-2 text-xs font-semibold text-ink-secondary transition"
              >
                {opp.kind}: {opp.title}
              </button>
            ))}
            <button
              type="button"
              onClick={() =>
                onSelectNode?.({
                  kind: 'milestone',
                  unlockedCount: unlockedMilestonesCount,
                  totalCount: totalMilestonesCount,
                  progressPct: passportProgressPct,
                })
              }
              className="min-h-[44px] rounded-full border border-[#84CC16]/60 bg-[#C8FF45]/12 px-3.5 py-2 text-xs font-semibold text-ink-secondary transition"
            >
              Milestones {unlockedMilestonesCount}/{totalMilestonesCount} ({passportProgressPct}%)
            </button>
          </div>
        </div>
      </div>

      <div className="hidden sm:block">
      <svg
        viewBox="0 0 1000 620"
        className={`w-full select-none ${compact ? 'max-h-[340px] sm:max-h-[390px]' : 'max-h-[510px]'}`}
        role="img"
        aria-label="Interactive Career Graph connecting interests, skills, career paths, opportunities, and growth milestones"
      >
        <defs>
          <radialGradient id="cg-aura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#8657FF" stopOpacity={isDark ? '0.28' : '0.14'} />
            <stop offset="60%" stopColor="#C8FF45" stopOpacity={isDark ? '0.07' : '0.06'} />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Orbital Grid Backdrop */}
        <circle cx={CENTER.x} cy={CENTER.y} r="285" fill="url(#cg-aura)" />
        <circle cx={CENTER.x} cy={CENTER.y} r="158" fill="none" stroke={surfaceStroke} strokeDasharray="4 6" />
        <circle cx={CENTER.x} cy={CENTER.y} r="270" fill="none" stroke={surfaceStroke} strokeDasharray="2 6" />

        {/* Edges: YOU -> Career Paths */}
        {CAREER_PATHS.map((path) => {
          const isSelected = path.id === selectedPath.id;
          const isGoal = userGoal === path.title;
          const midX = (CENTER.x + path.x) / 2;
          const midY = (CENTER.y + path.y) / 2 - (path.y < CENTER.y ? 26 : -26);
          const d = `M ${CENTER.x} ${CENTER.y} Q ${midX} ${midY} ${path.x} ${path.y}`;

          return (
            <path
              key={`edge-${path.id}`}
              d={d}
              fill="none"
              stroke={isSelected ? '#C8FF45' : isGoal ? '#8657FF' : surfaceStroke}
              strokeWidth={isSelected ? 3.4 : isGoal ? 2.2 : 1.5}
              strokeDasharray={isSelected ? undefined : '5 5'}
            />
          );
        })}

        {/* Satellite Skill Nodes (Existing Skills & Skills to Develop) around Selected Career Path */}
        {selectedPath.requiredSkills.map((skill, idx) => {
          const angleBase = Math.atan2(selectedPath.y - CENTER.y, selectedPath.x - CENTER.x);
          const spread = (idx - (selectedPath.requiredSkills.length - 1) / 2) * 0.43;
          const angle = angleBase + spread;
          const dist = 104;
          const sx = Math.min(935, Math.max(65, selectedPath.x + Math.cos(angle) * dist));
          const sy = Math.min(585, Math.max(35, selectedPath.y + Math.sin(angle) * dist));
          const owned = userSkills.includes(skill);
          const isNodeActive = selectedNode?.kind === 'skill' && selectedNode.name === skill;

          return (
            <g
              key={`sat-${selectedPath.id}-${skill}`}
              onClick={() => onSelectNode?.({ kind: 'skill', name: skill, owned })}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectNode?.({ kind: 'skill', name: skill, owned });
                }
              }}
              className="cursor-pointer focus:outline-none"
              role="button"
              tabIndex={0}
              aria-label={`${owned ? 'Existing skill' : 'Skill to develop'}: ${skill}`}
            >
              <line
                x1={selectedPath.x}
                y1={selectedPath.y}
                x2={sx}
                y2={sy}
                stroke={owned ? '#84CC16' : '#8657FF'}
                strokeWidth={isNodeActive ? '2.5' : '1.6'}
                strokeOpacity="0.7"
              />
              <rect
                x={sx - 60}
                y={sy - 14}
                width="120"
                height="28"
                rx="14"
                fill={owned ? (isDark ? '#1A2E05' : '#ECFCCB') : nodeFill}
                stroke={isNodeActive ? '#C8FF45' : owned ? '#84CC16' : '#8657FF'}
                strokeWidth={isNodeActive ? '2.4' : '1.4'}
              />
              <text
                x={sx}
                y={sy + 4}
                textAnchor="middle"
                fill={owned ? (isDark ? '#C8FF45' : '#3F6212') : labelColor}
                fontSize="10.2"
                fontWeight="600"
                fontFamily="IBM Plex Mono, monospace"
              >
                {owned ? '✓ ' : '+ '}
                {skill.length > 14 ? `${skill.slice(0, 13)}…` : skill}
              </text>
            </g>
          );
        })}

        {/* Connected Interest Node (top-center orbit) */}
        {primaryInterest && (
          <g
            onClick={() =>
              onSelectNode?.({ kind: 'interest', name: primaryInterest, active: hasInterest })
            }
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectNode?.({ kind: 'interest', name: primaryInterest, active: hasInterest });
              }
            }}
            className="cursor-pointer focus:outline-none"
            role="button"
            tabIndex={0}
            aria-label={`Interest node: ${primaryInterest}`}
          >
            <line
              x1={CENTER.x}
              y1={CENTER.y}
              x2={500}
              y2={98}
              stroke="#8657FF"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <rect
              x={415}
              y={74}
              width="170"
              height="32"
              rx="16"
              fill={hasInterest ? '#8657FF' : nodeFill}
              stroke="#8657FF"
              strokeWidth="1.8"
            />
            <text
              x={500}
              y={94}
              textAnchor="middle"
              fill={hasInterest ? '#FFFFFF' : labelColor}
              fontSize="10.5"
              fontWeight="600"
              fontFamily="IBM Plex Mono, monospace"
            >
              ★ {primaryInterest.length > 18 ? `${primaryInterest.slice(0, 17)}…` : primaryInterest}
            </text>
          </g>
        )}

        {/* Connected Growth Milestone Node (bottom-center orbit) */}
        <g
          onClick={() =>
            onSelectNode?.({
              kind: 'milestone',
              unlockedCount: unlockedMilestonesCount,
              totalCount: totalMilestonesCount,
              progressPct: passportProgressPct,
            })
          }
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectNode?.({
                kind: 'milestone',
                unlockedCount: unlockedMilestonesCount,
                totalCount: totalMilestonesCount,
                progressPct: passportProgressPct,
              });
            }
          }}
          className="cursor-pointer focus:outline-none"
          role="button"
          tabIndex={0}
          aria-label={`Growth Milestones: ${passportProgressPct}%`}
        >
          <line
            x1={CENTER.x}
            y1={CENTER.y}
            x2={500}
            y2={530}
            stroke="#84CC16"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <rect
            x={412}
            y={516}
            width="176"
            height="34"
            rx="17"
            fill={nodeFill}
            stroke="#84CC16"
            strokeWidth="1.8"
          />
          <text
            x={500}
            y={537}
            textAnchor="middle"
            fill={isDark ? '#C8FF45' : '#3F6212'}
            fontSize="10.5"
            fontWeight="700"
            fontFamily="IBM Plex Mono, monospace"
          >
            MILESTONES · {unlockedMilestonesCount}/{totalMilestonesCount} ({passportProgressPct}%)
          </text>
        </g>

        {/* Connected Opportunity Nodes near Center -> Selected Path */}
        {!compact &&
          linkedOpps.map((opp, i) => {
            const ox = selectedPath.x < CENTER.x ? 355 : 645;
            const oy = i === 0 ? 225 : 405;
            return (
              <g
                key={opp.id}
                onClick={() =>
                  onSelectNode?.({
                    kind: 'opportunity',
                    id: opp.id,
                    title: opp.title,
                    oppKind: opp.kind,
                  })
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectNode?.({
                      kind: 'opportunity',
                      id: opp.id,
                      title: opp.title,
                      oppKind: opp.kind,
                    });
                  }
                }}
                className="cursor-pointer focus:outline-none"
                role="button"
                tabIndex={0}
                aria-label={`Opportunity node: ${opp.title}`}
              >
                <line
                  x1={selectedPath.x}
                  y1={selectedPath.y}
                  x2={ox}
                  y2={oy}
                  stroke="#38BDF8"
                  strokeWidth="1.3"
                  strokeDasharray="3 3"
                />
                <rect
                  x={ox - 66}
                  y={oy - 14}
                  width="132"
                  height="28"
                  rx="14"
                  fill={nodeFill}
                  stroke="#38BDF8"
                  strokeWidth="1.4"
                />
                <text
                  x={ox}
                  y={oy + 4}
                  textAnchor="middle"
                  fill={labelColor}
                  fontSize="9.8"
                  fontWeight="600"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {opp.kind}: {opp.title.slice(0, 11)}…
                </text>
              </g>
            );
          })}

        {/* Center YOU Hub */}
        <g>
          <circle cx={CENTER.x} cy={CENTER.y} r="54" fill={centerFill} stroke="#C8FF45" strokeWidth="3" />
          <circle cx={CENTER.x} cy={CENTER.y} r="63" fill="none" stroke="#8657FF" strokeOpacity="0.45" strokeWidth="1.5" />
          <text
            x={CENTER.x}
            y={CENTER.y - 6}
            textAnchor="middle"
            fill={labelColor}
            fontSize="16"
            fontWeight="800"
            fontFamily="Bricolage Grotesque, sans-serif"
          >
            YOU
          </text>
          <text
            x={CENTER.x}
            y={CENTER.y + 13}
            textAnchor="middle"
            fill={subLabelColor}
            fontSize="10"
            fontFamily="IBM Plex Mono, monospace"
          >
            {userSkills.length} SKILLS
          </text>
        </g>

        {/* Career Path Interactive Nodes */}
        {CAREER_PATHS.map((path) => {
          const isSelected = path.id === selectedPath.id;
          const gap = analyzeSkillGap(path, userSkills, userInterests);
          const isGoal = userGoal === path.title;

          return (
            <g
              key={path.id}
              onClick={() => {
                onSelectPath(path);
                onSelectNode?.({ kind: 'path', path });
              }}
              className="cursor-pointer"
              tabIndex={0}
              role="button"
              aria-label={`Explore ${path.title} career path (${gap.readinessPct}% readiness)`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectPath(path);
                  onSelectNode?.({ kind: 'path', path });
                }
              }}
            >
              {isSelected && (
                <circle cx={path.x} cy={path.y} r="58" fill={path.accentColor} fillOpacity="0.18" />
              )}
              <circle
                cx={path.x}
                cy={path.y}
                r={isSelected ? 47 : 41}
                fill={nodeFill}
                stroke={isSelected ? '#C8FF45' : isGoal ? '#8657FF' : path.accentColor}
                strokeWidth={isSelected ? 3.2 : 2}
              />
              <text
                x={path.x}
                y={path.y - 4}
                textAnchor="middle"
                fill={labelColor}
                fontSize="12"
                fontWeight="700"
                fontFamily="Bricolage Grotesque, sans-serif"
              >
                {path.shortLabel}
              </text>
              <text
                x={path.x}
                y={path.y + 14}
                textAnchor="middle"
                fill={isSelected ? (isDark ? '#C8FF45' : '#3F6212') : subLabelColor}
                fontSize="11"
                fontWeight="600"
                fontFamily="IBM Plex Mono, monospace"
              >
                {gap.readinessPct}% FIT
              </text>
            </g>
          );
        })}
      </svg>
      </div>
    </div>
  );
};
