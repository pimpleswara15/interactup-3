import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Compass,
  GitBranch,
  Layers,
  Plus,
  Sparkles,
  Swords,
  Target,
} from 'lucide-react';
import {
  analyzeSkillGap,
  CAREER_PATHS,
  SKILL_LEARNING_ACTIVITIES,
} from '../data/careerGraphData';
import { MATCHABLE_CATALOG } from '../data/matchmakerData';
import { useYouthverse } from '../services/platformStore';
import { useSound } from '../services/soundStore';

export const SkillGapFinderPage: React.FC = () => {
  const {
    state,
    updateProfile,
    toggleSaveOpportunity,
    isOpportunitySaved,
  } = useYouthverse();
  const { playCue } = useSound();
  const { profile } = state;

  const initialPath =
    CAREER_PATHS.find((p) => p.title === profile.careerGoal) ?? CAREER_PATHS[0];
  const [selectedPathId, setSelectedPathId] = useState(initialPath.id);

  const selectedPath =
    CAREER_PATHS.find((p) => p.id === selectedPathId) ?? CAREER_PATHS[0];

  const gap = useMemo(
    () => analyzeSkillGap(selectedPath, profile.skills, profile.interests),
    [selectedPath, profile.skills, profile.interests]
  );

  const toggleSkill = (skill: string) => {
    const owned = profile.skills.includes(skill);
    playCue(owned ? 'click' : 'save');
    const next = owned
      ? profile.skills.filter((s) => s !== skill)
      : [...profile.skills, skill];
    updateProfile({ skills: next });
  };

  const suggestedActivities = useMemo(() => {
    const targetSkills =
      gap.missingSkills.length > 0 ? gap.missingSkills : selectedPath.requiredSkills;
    return targetSkills
      .map((s) => SKILL_LEARNING_ACTIVITIES[s])
      .filter(Boolean);
  }, [gap.missingSkills, selectedPath.requiredSkills]);

  return (
    <main className="min-h-screen pt-24 pb-28 md:pt-28 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-theme pb-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#8657FF]/40 bg-[#8657FF]/10 px-3 py-1 font-mono-tech text-[11px] uppercase tracking-wider text-violet-700 dark:text-purple-200">
              <Layers className="h-3.5 w-3.5" />
              Skill Gap Finder // Connected to Career Graph
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-5xl">
              SEE WHAT YOU HAVE. CLOSE WHAT&apos;S NEXT.
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-ink-secondary">
              Compare your current capabilities against any career goal, identify priority gaps,
              and jump straight into learning activities, challenges, and opportunities.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link
              to="/career-graph"
              onClick={() => playCue('navigate')}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C8FF45] px-4 py-2.5 font-grotesk text-xs font-bold text-[#080B18]"
            >
              <GitBranch className="h-3.5 w-3.5" />
              View on Career Graph
            </Link>
            <Link
              to="/dashboard"
              onClick={() => playCue('navigate')}
              className="inline-flex items-center gap-1.5 rounded-full border border-theme surface-card px-4 py-2.5 font-grotesk text-xs font-semibold text-ink hover:border-[#8657FF]"
            >
              Progress Dashboard
            </Link>
          </div>
        </div>

        {/* Career Goal Selector */}
        <section className="mt-6">
          <p className="font-mono-tech text-[11px] uppercase tracking-wider text-ink-muted">
            Select Career Goal to Analyze
          </p>
          <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap">
            {CAREER_PATHS.map((path) => {
              const active = path.id === selectedPath.id;
              return (
                <button
                  key={path.id}
                  onClick={() => {
                    playCue('nodeOpen');
                    setSelectedPathId(path.id);
                  }}
                  className={`shrink-0 rounded-full border px-4 py-2 font-grotesk text-xs font-bold transition ${
                    active
                      ? 'border-[#84CC16] bg-[#C8FF45] text-[#080B18]'
                      : 'border-theme surface-card text-ink-secondary hover:text-ink'
                  }`}
                >
                  {path.title}
                </button>
              );
            })}
          </div>
        </section>

        {/* Three-Column Skill Comparison */}
        <section className="mt-8 grid gap-5 lg:grid-cols-3">
          {/* 1. Skills Already Possessed */}
          <div className="glass-panel-lime rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[11px] uppercase tracking-wider text-lime-accent">
                01 // Skills You Possess
              </span>
              <span className="font-display text-xl font-extrabold text-lime-accent">
                {profile.skills.length}
              </span>
            </div>
            <p className="mt-2 text-xs text-ink-secondary">
              Your active strengths across your Career Graph &amp; Impact Passport.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.skills.length === 0 ? (
                <p className="text-xs text-ink-muted">
                  No skills added yet. Add skills from the Required column or Smart Onboarding.
                </p>
              ) : (
                profile.skills.map((skill) => (
                  <button
                    key={skill}
                    onClick={() => toggleSkill(skill)}
                    title="Tap to remove"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#C8FF45] px-3 py-1.5 text-xs font-bold text-[#080B18]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {skill}
                  </button>
                ))
              )}
            </div>
          </div>

          {/* 2. Skills Required for Selected Goal */}
          <div className="surface-card rounded-3xl border p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[11px] uppercase tracking-wider text-sky-600 dark:text-sky-300">
                02 // Required For {selectedPath.shortLabel}
              </span>
              <span className="font-display text-xl font-extrabold text-ink">
                {gap.readinessPct}% FIT
              </span>
            </div>
            <p className="mt-2 text-xs text-ink-secondary">
              Core capabilities mapped to <strong className="text-ink">{selectedPath.title}</strong>.
            </p>
            <div className="mt-4 space-y-2">
              {selectedPath.requiredSkills.map((req) => {
                const owned = profile.skills.includes(req);
                return (
                  <div
                    key={req}
                    className="flex items-center justify-between rounded-2xl border border-theme surface-input px-3.5 py-2.5"
                  >
                    <span className="text-xs font-semibold text-ink">{req}</span>
                    {owned ? (
                      <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] font-bold text-lime-accent">
                        <CheckCircle2 className="h-3.5 w-3.5" /> OWNED
                      </span>
                    ) : (
                      <button
                        onClick={() => toggleSkill(req)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#8657FF]/40 px-2.5 py-0.5 font-mono-tech text-[10px] text-[#8657FF] hover:bg-[#8657FF] hover:text-white"
                      >
                        <Plus className="h-3 w-3" /> Add
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
            <button
              onClick={() => {
                playCue('achieve');
                updateProfile({ careerGoal: selectedPath.title });
              }}
              className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-theme surface-input py-2 font-grotesk text-xs font-bold text-ink hover:border-[#84CC16]"
            >
              <Target className="h-3.5 w-3.5 text-lime-accent" />
              {profile.careerGoal === selectedPath.title
                ? 'Active Career Goal ✓'
                : 'Set As My Career Goal'}
            </button>
          </div>

          {/* 3. Skills You Can Improve */}
          <div className="surface-card rounded-3xl border p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[11px] uppercase tracking-wider text-violet-700 dark:text-purple-300">
                03 // Skills To Improve
              </span>
              <span className="font-display text-xl font-extrabold text-[#8657FF]">
                {gap.missingSkills.length}
              </span>
            </div>
            <p className="mt-2 text-xs text-ink-secondary">
              Priority skill gaps for {selectedPath.title} plus your chosen improvement focus areas.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {gap.missingSkills.length === 0 ? (
                <p className="text-xs font-medium text-lime-accent">
                  All required skills for this path are already on your profile!
                </p>
              ) : (
                gap.missingSkills.map((gapSkill) => (
                  <button
                    key={gapSkill}
                    onClick={() => toggleSkill(gapSkill)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#8657FF]/45 bg-[#8657FF]/12 px-3 py-1.5 text-xs font-semibold text-ink hover:bg-[#8657FF] hover:text-white"
                  >
                    <Plus className="h-3 w-3" /> {gapSkill}
                  </button>
                ))
              )}
            </div>

            {profile.improvementAreas.length > 0 && (
              <div className="mt-5 border-t border-theme pt-4">
                <p className="font-mono-tech text-[10px] uppercase tracking-wider text-ink-muted">
                  From Your Smart Onboarding
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {profile.improvementAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-lg border border-theme surface-input px-2.5 py-1 text-[11px] text-ink-secondary"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Suggested Learning Activities Connected to Opportunities & Career Graph */}
        <section className="mt-10">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-lime-accent">
                Actionable Next Moves
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-ink sm:text-3xl">
                SUGGESTED LEARNING ACTIVITIES &amp; OPPORTUNITIES
              </h2>
            </div>
            <Link
              to="/matchmaker"
              onClick={() => playCue('navigate')}
              className="inline-flex items-center gap-1.5 font-grotesk text-xs font-bold text-lime-accent hover:underline"
            >
              <Compass className="h-4 w-4" /> Explore All in UP! Match →
            </Link>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {suggestedActivities.map((act) => {
              const linkedOpp = MATCHABLE_CATALOG.find(
                (o) => o.id === act.linkedOpportunityId
              );
              const saved = linkedOpp ? isOpportunitySaved(linkedOpp.id) : false;

              return (
                <article
                  key={act.skill}
                  className="surface-card flex flex-col justify-between rounded-3xl border p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8657FF]/15 px-3 py-1 font-mono-tech text-[10px] uppercase text-violet-700 dark:text-purple-200">
                        <Sparkles className="h-3 w-3" /> Builds: {act.skill}
                      </span>
                      <span className="font-mono-tech text-[10px] text-ink-muted">
                        {act.format}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold text-ink">
                      {act.actionTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {act.description}
                    </p>

                    {linkedOpp && (
                      <div className="mt-4 flex items-center justify-between gap-2 rounded-2xl border border-theme surface-input p-3">
                        <div className="min-w-0">
                          <p className="font-mono-tech text-[9px] uppercase text-lime-accent">
                            CONNECTED OPPORTUNITY ({linkedOpp.kind})
                          </p>
                          <p className="truncate text-xs font-bold text-ink">
                            {linkedOpp.title}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            playCue(saved ? 'click' : 'save');
                            toggleSaveOpportunity(linkedOpp.id);
                          }}
                          className={`shrink-0 rounded-full border px-3 py-1 text-[10px] font-bold transition ${
                            saved
                              ? 'border-[#84CC16] bg-[#C8FF45] text-[#080B18]'
                              : 'border-theme text-ink-secondary hover:text-ink'
                          }`}
                        >
                          <Bookmark className={`mr-1 inline h-3 w-3 ${saved ? 'fill-current' : ''}`} />
                          {saved ? 'Saved' : 'Save'}
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-theme pt-4">
                    <Link
                      to={act.route}
                      onClick={() => playCue('navigate')}
                      className="inline-flex items-center gap-1.5 font-grotesk text-xs font-bold text-lime-accent hover:underline"
                    >
                      Open Activity <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to="/arena"
                      onClick={() => playCue('navigate')}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-ink-secondary hover:text-ink"
                    >
                      <Swords className="h-3.5 w-3.5 text-[#8657FF]" />
                      Practice in Arena
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
};
