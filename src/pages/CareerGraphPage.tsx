import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Compass,
  ExternalLink,
  GitBranch,
  Layers,
  Plus,
  Sparkles,
  Swords,
  Target,
  Trophy,
} from 'lucide-react';
import {
  analyzeSkillGap,
  CAREER_PATHS,
  CareerPathNode,
} from '../data/careerGraphData';
import {
  INTEREST_OPTIONS,
  MATCHABLE_CATALOG,
  SKILL_OPTIONS,
} from '../data/matchmakerData';
import { ARENA_CHALLENGES } from '../data/arenaData';
import {
  CareerGraphCanvas,
  GraphSelectedNode,
} from '../components/career/CareerGraphCanvas';
import { useYouthverse } from '../services/platformStore';
import { useSound } from '../services/soundStore';

export const CareerGraphPage: React.FC = () => {
  const {
    state,
    milestones,
    updateProfile,
    toggleSaveOpportunity,
    isOpportunitySaved,
    passportProgressPct,
  } = useYouthverse();
  const { playCue } = useSound();
  const { profile, activities, projects } = state;

  const initialPath =
    CAREER_PATHS.find((p) => p.title === profile.careerGoal) ?? CAREER_PATHS[0];
  const [selectedPath, setSelectedPath] = useState<CareerPathNode>(initialPath);
  const [selectedNode, setSelectedNode] = useState<GraphSelectedNode>({
    kind: 'path',
    path: initialPath,
  });

  const handleSelectPath = (path: CareerPathNode) => {
    playCue('nodeOpen');
    setSelectedPath(path);
  };

  const handleSelectNode = (node: GraphSelectedNode) => {
    playCue('nodeOpen');
    setSelectedNode(node);
  };

  const toggleSkill = (skill: string) => {
    const exists = profile.skills.includes(skill);
    playCue(exists ? 'click' : 'save');
    const next = exists
      ? profile.skills.filter((s) => s !== skill)
      : [...profile.skills, skill];
    updateProfile({ skills: next });
  };

  const toggleInterest = (interest: string) => {
    const exists = profile.interests.includes(interest);
    playCue('click');
    const next = exists
      ? profile.interests.filter((i) => i !== interest)
      : [...profile.interests, interest];
    updateProfile({ interests: next });
  };

  const setGoalFromPath = (path: CareerPathNode) => {
    playCue('achieve');
    updateProfile({ careerGoal: path.title });
  };

  const skillGap = useMemo(
    () => analyzeSkillGap(selectedPath, profile.skills, profile.interests),
    [selectedPath, profile.skills, profile.interests]
  );

  const linkedOpportunities = useMemo(
    () =>
      MATCHABLE_CATALOG.filter((item) =>
        selectedPath.linkedOpportunityIds.includes(item.id)
      ),
    [selectedPath]
  );

  const linkedChallenge = useMemo(
    () => ARENA_CHALLENGES.find((c) => c.id === selectedPath.linkedArenaChallengeId),
    [selectedPath]
  );

  const unlockedMilestonesCount = milestones.filter((m) => m.unlocked).length;

  return (
    <main className="min-h-screen pt-24 pb-28 md:pt-28 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-theme pb-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#8657FF]/35 bg-[#8657FF]/10 px-3 py-1 font-mono-tech text-[11px] uppercase tracking-wider text-violet-700 dark:text-purple-200">
              <GitBranch className="h-3.5 w-3.5" />
              INTERACTUP 3.0 // THE CAREER GRAPH
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-5xl">
              MAP SKILLS, GAPS, OPPORTUNITIES &amp; GROWTH.
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-ink-secondary">
              Click any node in the graph — Career Path, Skill, Interest, Opportunity, or Growth
              Milestone — to explore details and discover your next steps.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link
              to="/matchmaker"
              onClick={() => playCue('navigate')}
              className="inline-flex items-center gap-1.5 rounded-full border border-theme surface-card px-4 py-2 font-grotesk text-xs font-semibold text-ink transition hover:border-[#8657FF]"
            >
              <Compass className="h-3.5 w-3.5 text-lime-accent" />
              UP! Match ({state.savedOpportunityIds.length})
            </Link>
            <Link
              to="/passport"
              onClick={() => playCue('navigate')}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C8FF45] px-4 py-2 font-grotesk text-xs font-bold text-[#080B18]"
            >
              Impact Passport · {passportProgressPct}%
            </Link>
          </div>
        </div>

        {/* Profile Calibration Strip */}
        <section className="mt-6 surface-card rounded-3xl border p-5 sm:p-6">
          <div className="grid gap-5 lg:grid-cols-2">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-lime-accent">
                01 // Existing Skills (Tap to toggle)
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {SKILL_OPTIONS.map((skill) => {
                  const active = profile.skills.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggleSkill(skill)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                        active
                          ? 'border-[#84CC16] bg-[#C8FF45] font-bold text-[#080B18]'
                          : 'border-theme surface-input text-ink-secondary hover:border-[#8657FF]'
                      }`}
                    >
                      {active ? '✓ ' : ''}
                      {skill}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-violet-700 dark:text-purple-300">
                02 // Interests (Tap to toggle)
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {INTEREST_OPTIONS.map((interest) => {
                  const active = profile.interests.includes(interest);
                  return (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => toggleInterest(interest)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                        active
                          ? 'border-[#8657FF] bg-[#8657FF] font-semibold text-white'
                          : 'border-theme surface-input text-ink-secondary hover:border-[#8657FF]'
                      }`}
                    >
                      {interest}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Career Graph + Inspector */}
        <section className="mt-6 grid items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <CareerGraphCanvas
              selectedPath={selectedPath}
              selectedNode={selectedNode}
              onSelectPath={handleSelectPath}
              onSelectNode={handleSelectNode}
              userSkills={profile.skills}
              userInterests={profile.interests}
              userGoal={profile.careerGoal}
              unlockedMilestonesCount={unlockedMilestonesCount}
              totalMilestonesCount={milestones.length}
              passportProgressPct={passportProgressPct}
            />

            {/* Quick mobile/keyboard node switcher */}
            <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap">
              {CAREER_PATHS.map((p) => {
                const active = p.id === selectedPath.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => {
                      handleSelectPath(p);
                      setSelectedNode({ kind: 'path', path: p });
                    }}
                    className={`shrink-0 rounded-full border px-3.5 py-1.5 font-grotesk text-xs font-semibold transition ${
                      active
                        ? 'border-[#84CC16] bg-[#C8FF45] text-[#080B18]'
                        : 'border-theme surface-card text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {p.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Inspector: Active Node Detail + Skill Gap Finder */}
          <div id="skill-gap" className="space-y-5 lg:col-span-5">
            {/* Contextual Spotlight for clicked non-path node */}
            {selectedNode.kind !== 'path' && (
              <div className="rounded-3xl border border-[#8657FF]/45 bg-[#8657FF]/12 p-5">
                {selectedNode.kind === 'skill' && (
                  <>
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider text-violet-700 dark:text-purple-200">
                      {selectedNode.owned ? 'EXISTING SKILL NODE' : 'SKILL TO DEVELOP NODE'}
                    </span>
                    <h2 className="mt-1 font-display text-xl font-bold text-ink">
                      {selectedNode.name}
                    </h2>
                    <p className="mt-1.5 text-xs text-ink-secondary">
                      {selectedNode.owned
                        ? `You already have ${selectedNode.name} mapped on your Impact Passport.`
                        : `${selectedNode.name} is a gap skill for ${selectedPath.title}. Practice it in Challenge Arena or UP! Match workshops.`}
                    </p>
                    <button
                      type="button"
                      onClick={() => toggleSkill(selectedNode.name)}
                      className="mt-3 rounded-full bg-[#C8FF45] px-4 py-1.5 font-grotesk text-xs font-bold text-[#080B18]"
                    >
                      {selectedNode.owned ? 'Remove from Profile' : '+ Mark as Skill Owned'}
                    </button>
                  </>
                )}

                {selectedNode.kind === 'interest' && (
                  <>
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider text-violet-700 dark:text-purple-200">
                      USER INTEREST NODE
                    </span>
                    <h2 className="mt-1 font-display text-xl font-bold text-ink">
                      {selectedNode.name}
                    </h2>
                    <p className="mt-1.5 text-xs text-ink-secondary">
                      Feeds recommendations across {selectedPath.title} and UP! Match opportunities.
                    </p>
                    <button
                      type="button"
                      onClick={() => toggleInterest(selectedNode.name)}
                      className="mt-3 rounded-full bg-[#8657FF] px-4 py-1.5 font-grotesk text-xs font-bold text-white"
                    >
                      {selectedNode.active ? 'Interest Active ✓' : '+ Follow This Interest'}
                    </button>
                  </>
                )}

                {selectedNode.kind === 'opportunity' && (
                  <>
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider text-sky-600 dark:text-sky-300">
                      OPPORTUNITY NODE · {selectedNode.oppKind}
                    </span>
                    <h2 className="mt-1 font-display text-xl font-bold text-ink">
                      {selectedNode.title}
                    </h2>
                    <Link
                      to="/matchmaker"
                      onClick={() => playCue('navigate')}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#C8FF45] px-4 py-1.5 font-grotesk text-xs font-bold text-[#080B18]"
                    >
                      Track in UP! Match <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </>
                )}

                {selectedNode.kind === 'milestone' && (
                  <>
                    <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-wider text-lime-accent">
                      <Trophy className="h-3 w-3" /> GROWTH MILESTONES NODE
                    </span>
                    <h2 className="mt-1 font-display text-xl font-bold text-ink">
                      {selectedNode.unlockedCount} of {selectedNode.totalCount} Milestones Unlocked (
                      {selectedNode.progressPct}%)
                    </h2>
                    <Link
                      to="/passport"
                      onClick={() => playCue('navigate')}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#C8FF45] px-4 py-1.5 font-grotesk text-xs font-bold text-[#080B18]"
                    >
                      View Full Impact Passport <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </>
                )}
              </div>
            )}

            {/* Path Inspector + Skill Gap Finder */}
            <div className="glass-panel-lime rounded-3xl p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider text-lime-accent">
                    CAREER PATH // SKILL GAP FINDER
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-extrabold text-ink">
                    {selectedPath.title}
                  </h2>
                </div>
                <div className="rounded-2xl border border-theme surface-input px-3.5 py-2 text-center">
                  <p className="font-display text-xl font-extrabold text-lime-accent">
                    {skillGap.readinessPct}%
                  </p>
                  <p className="font-mono-tech text-[9px] uppercase text-ink-muted">FIT SCORE</p>
                </div>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {selectedPath.description}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setGoalFromPath(selectedPath)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-grotesk text-xs font-bold transition ${
                    profile.careerGoal === selectedPath.title
                      ? 'bg-[#8657FF] text-white'
                      : 'bg-[#C8FF45] text-[#080B18]'
                  }`}
                >
                  <Target className="h-3.5 w-3.5" />
                  {profile.careerGoal === selectedPath.title
                    ? 'Active Career Goal'
                    : 'Set as My Career Goal'}
                </button>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-theme surface-input p-3.5">
                  <p className="font-mono-tech text-[10px] uppercase tracking-wider text-lime-accent">
                    Existing Skills ({skillGap.ownedSkills.length})
                  </p>
                  {skillGap.ownedSkills.length === 0 ? (
                    <p className="mt-2 text-xs text-ink-muted">
                      Toggle skills above to map strengths.
                    </p>
                  ) : (
                    <ul className="mt-2 space-y-1.5">
                      {skillGap.ownedSkills.map((s) => (
                        <li
                          key={s}
                          className="flex items-center gap-1.5 text-xs font-medium text-ink"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#65A30D] dark:text-[#C8FF45]" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="rounded-2xl border border-theme surface-input p-3.5">
                  <p className="font-mono-tech text-[10px] uppercase tracking-wider text-violet-700 dark:text-purple-300">
                    Skills to Develop ({skillGap.missingSkills.length})
                  </p>
                  {skillGap.missingSkills.length === 0 ? (
                    <p className="mt-2 text-xs font-medium text-lime-accent">
                      All core skills covered!
                    </p>
                  ) : (
                    <ul className="mt-2 space-y-1.5">
                      {skillGap.missingSkills.map((s) => (
                        <li key={s} className="flex items-center justify-between gap-1 text-xs">
                          <span className="text-ink-secondary">{s}</span>
                          <button
                            type="button"
                            onClick={() => toggleSkill(s)}
                            className="inline-flex items-center gap-0.5 rounded-full border border-[#8657FF]/40 px-2 py-0.5 font-mono-tech text-[9px] text-[#8657FF] hover:bg-[#8657FF] hover:text-white"
                          >
                            <Plus className="h-2.5 w-2.5" /> Add
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>

            {/* Matched Opportunities & Challenge */}
            <div className="surface-card rounded-3xl border p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-lime-accent">
                  PATHWAY NEXT STEPS
                </span>
                <Sparkles className="h-4 w-4 text-[#8657FF] dark:text-[#C8FF45]" />
              </div>

              <div className="mt-4 space-y-3">
                {linkedOpportunities.map((opp) => {
                  const saved = isOpportunitySaved(opp.id);
                  return (
                    <div
                      key={opp.id}
                      className="rounded-2xl border border-theme surface-input p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="font-mono-tech text-[9px] uppercase text-ink-muted">
                            {opp.kind} · {opp.authenticityBadge}
                          </span>
                          <h3 className="mt-0.5 font-display text-sm font-bold text-ink">
                            {opp.title}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            playCue(saved ? 'click' : 'save');
                            toggleSaveOpportunity(opp.id);
                          }}
                          className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold transition ${
                            saved
                              ? 'border-[#84CC16] bg-[#C8FF45] text-[#080B18]'
                              : 'border-theme text-ink-secondary hover:text-ink'
                          }`}
                        >
                          <Bookmark className={`mr-1 inline h-3 w-3 ${saved ? 'fill-current' : ''}`} />
                          {saved ? 'Saved' : 'Save'}
                        </button>
                      </div>
                      <div className="mt-2 flex items-center justify-between text-[11px]">
                        <Link
                          to={opp.actionRoute}
                          onClick={() => playCue('navigate')}
                          className="font-semibold text-lime-accent hover:underline"
                        >
                          Explore Track →
                        </Link>
                        {opp.externalUrl && (
                          <a
                            href={opp.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-ink-muted hover:text-ink"
                          >
                            Official <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}

                {linkedChallenge && (
                  <div className="rounded-2xl border border-[#8657FF]/35 bg-[#8657FF]/10 p-4">
                    <div className="flex items-center gap-2">
                      <Swords className="h-4 w-4 text-[#8657FF] dark:text-[#C8FF45]" />
                      <span className="font-mono-tech text-[10px] uppercase text-violet-800 dark:text-purple-200">
                        Recommended Arena Challenge
                      </span>
                    </div>
                    <p className="mt-1 font-display text-sm font-bold text-ink">
                      {linkedChallenge.title}
                    </p>
                    <Link
                      to="/arena"
                      onClick={() => playCue('navigate')}
                      className="mt-2 inline-flex items-center gap-1 font-grotesk text-xs font-bold text-violet-700 dark:text-[#C8FF45] hover:underline"
                    >
                      Practice in Challenge Arena <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            </div>

            <div className="surface-card rounded-3xl border p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-lime-accent" />
                  <span className="font-display text-base font-bold text-ink">
                    Growth &amp; Milestones
                  </span>
                </div>
                <Link
                  to="/passport"
                  onClick={() => playCue('navigate')}
                  className="text-xs font-semibold text-lime-accent hover:underline"
                >
                  Open Passport →
                </Link>
              </div>
              <p className="mt-2 text-xs text-ink-secondary">
                {activities.length} activity(s) logged · {projects.length} project(s) ·{' '}
                {passportProgressPct}% Passport momentum.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};
