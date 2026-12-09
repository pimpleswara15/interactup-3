import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CalendarClock,
  CheckCircle2,
  Compass,
  ExternalLink,
  FlaskConical,
  GitBranch,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ACTIVITY_PREFERENCE_OPTIONS,
  CAREER_GOAL_OPTIONS,
  computeRecommendations,
  IMPROVEMENT_AREA_OPTIONS,
  INTEREST_OPTIONS,
  MatchableEntry,
  SKILL_OPTIONS,
  UP_MATCH_CATEGORIES,
} from '../data/matchmakerData';
import { analyzeSkillGap, CAREER_PATHS } from '../data/careerGraphData';
import { OpportunityTrackStatus, useYouthverse } from '../services/platformStore';
import { useSound } from '../services/soundStore';

const STEPS = [
  'Interests',
  'Existing Skills',
  'Career Goal',
  'Preferred Activities',
  'Improve Areas',
] as const;

type DashboardTab = 'recommended' | 'saved' | 'applied' | 'completed';

export const MatchmakerPage: React.FC = () => {
  const {
    state,
    updateProfile,
    setOpportunityStatus,
    getOpportunityStatus,
  } = useYouthverse();
  const { playCue } = useSound();
  const { profile, opportunityStatuses } = state;

  const [showOnboarding, setShowOnboarding] = useState(!profile.hasCompletedOnboarding);
  const [stepIndex, setStepIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<DashboardTab>('recommended');
  const [kindFilter, setKindFilter] = useState<string>('All');
  const [authFilter, setAuthFilter] = useState<'all' | 'verified' | 'sample'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [detailEntry, setDetailEntry] = useState<MatchableEntry | null>(null);

  const toggleTag = (
    field: 'interests' | 'skills' | 'preferredActivities' | 'improvementAreas',
    value: string
  ) => {
    playCue('click');
    const current = profile[field];
    const updated = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];
    updateProfile({ [field]: updated });
  };

  const finishOnboarding = () => {
    playCue('achieve');
    updateProfile({ hasCompletedOnboarding: true });
    setShowOnboarding(false);
    setActiveTab('recommended');
  };

  const recommendations = useMemo(
    () =>
      computeRecommendations({
        interests: profile.interests,
        skills: profile.skills,
        careerGoal: profile.careerGoal,
        preferredActivities: profile.preferredActivities,
        improvementAreas: profile.improvementAreas,
      }),
    [
      profile.interests,
      profile.skills,
      profile.careerGoal,
      profile.preferredActivities,
      profile.improvementAreas,
    ]
  );

  // Suggested skills & career paths computed directly from answers
  const suggestedPaths = useMemo(() => {
    return CAREER_PATHS.map((path) => ({
      path,
      gap: analyzeSkillGap(path, profile.skills, profile.interests),
    }))
      .sort((a, b) => b.gap.readinessPct - a.gap.readinessPct)
      .slice(0, 3);
  }, [profile.skills, profile.interests]);

  const suggestedSkills = useMemo(() => {
    const missingSet = new Set<string>();
    suggestedPaths.forEach(({ gap }) => {
      gap.missingSkills.forEach((s) => missingSet.add(s));
    });
    return Array.from(missingSet).slice(0, 5);
  }, [suggestedPaths]);

  const statusCounts = useMemo(() => {
    const vals = Object.values(opportunityStatuses);
    return {
      saved: vals.filter((v) => v === 'saved').length,
      applied: vals.filter((v) => v === 'applied').length,
      completed: vals.filter((v) => v === 'completed').length,
    };
  }, [opportunityStatuses]);

  const displayedItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return recommendations.filter(({ entry }) => {
      const status = opportunityStatuses[entry.id];
      if (activeTab === 'saved' && status !== 'saved') return false;
      if (activeTab === 'applied' && status !== 'applied') return false;
      if (activeTab === 'completed' && status !== 'completed') return false;
      if (kindFilter !== 'All' && entry.kind !== kindFilter) return false;
      if (authFilter !== 'all' && entry.authenticity !== authFilter) return false;
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.summary.toLowerCase().includes(q) ||
        entry.kind.toLowerCase().includes(q) ||
        entry.location.toLowerCase().includes(q)
      );
    });
  }, [recommendations, activeTab, kindFilter, authFilter, searchQuery, opportunityStatuses]);

  const handleStatusChange = (id: string, nextStatus: OpportunityTrackStatus) => {
    const current = getOpportunityStatus(id);
    if (current === nextStatus) {
      playCue('click');
      setOpportunityStatus(id, null);
    } else {
      playCue(nextStatus === 'completed' ? 'complete' : 'save');
      setOpportunityStatus(id, nextStatus);
    }
  };

  return (
    <main className="min-h-screen pt-24 pb-28 md:pt-28 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-theme pb-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#84CC16]/45 bg-[#C8FF45]/20 px-3 py-1 font-mono-tech text-[11px] uppercase tracking-wider text-lime-accent">
              <Sparkles className="h-3.5 w-3.5" />
              UP! Match // Opportunity Hub &amp; Smart Onboarding
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-5xl">
              DISCOVER, TRACK &amp; COMPLETE OPPORTUNITIES.
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-ink-secondary">
              Personalized internships, workshops, competitions, events, projects, and learning
              tracks matched directly to your Career Graph profile.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => {
                playCue('click');
                setStepIndex(0);
                setShowOnboarding((prev) => !prev);
              }}
              className="inline-flex items-center gap-2 rounded-full border border-theme surface-card px-4 py-2.5 font-grotesk text-xs font-semibold text-ink transition hover:border-[#8657FF]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              {showOnboarding ? 'View Opportunity Hub' : 'Edit Smart Onboarding'}
            </button>
            <Link
              to="/career-graph"
              onClick={() => playCue('navigate')}
              className="inline-flex items-center gap-2 rounded-full bg-[#8657FF] px-4 py-2.5 font-grotesk text-xs font-bold text-white transition hover:opacity-90"
            >
              <GitBranch className="h-3.5 w-3.5" />
              Career Graph
            </Link>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {showOnboarding ? (
            <motion.section
              key="onboarding"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              className="mt-8 glass-panel-lime rounded-3xl p-6 sm:p-9"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {STEPS.map((label, idx) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => {
                        playCue('click');
                        setStepIndex(idx);
                      }}
                      className={`rounded-full px-3 py-1 font-mono-tech text-[11px] uppercase transition ${
                        idx === stepIndex
                          ? 'bg-[#C8FF45] font-bold text-[#080B18]'
                          : idx < stepIndex
                            ? 'bg-[#C8FF45]/25 text-lime-accent'
                            : 'border border-theme surface-input text-ink-muted'
                      }`}
                    >
                      0{idx + 1} · {label}
                    </button>
                  ))}
                </div>
                <span className="font-mono-tech text-xs text-ink-muted">
                  STEP {stepIndex + 1} OF {STEPS.length}
                </span>
              </div>

              <div className="mt-8">
                {stepIndex === 0 && (
                  <div>
                    <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                      1. What interests you most?
                    </h2>
                    <p className="mt-1.5 text-sm text-ink-secondary">
                      Select themes you want to explore across campuses and industries.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2.5">
                      {INTEREST_OPTIONS.map((opt) => {
                        const active = profile.interests.includes(opt);
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => toggleTag('interests', opt)}
                            className={`rounded-2xl border px-4 py-2.5 text-sm font-medium transition ${
                              active
                                ? 'border-[#84CC16] bg-[#C8FF45] font-bold text-[#080B18]'
                                : 'border-theme surface-input text-ink-secondary hover:border-[#8657FF]'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {stepIndex === 1 && (
                  <div>
                    <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                      2. What existing skills do you bring?
                    </h2>
                    <p className="mt-1.5 text-sm text-ink-secondary">
                      Used to calculate your Career Graph readiness and surface skill gaps.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2.5">
                      {SKILL_OPTIONS.map((opt) => {
                        const active = profile.skills.includes(opt);
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => toggleTag('skills', opt)}
                            className={`rounded-2xl border px-4 py-2.5 text-sm font-medium transition ${
                              active
                                ? 'border-[#84CC16] bg-[#C8FF45] font-bold text-[#080B18]'
                                : 'border-theme surface-input text-ink-secondary hover:border-[#8657FF]'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {stepIndex === 2 && (
                  <div>
                    <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                      3. What is your primary career goal?
                    </h2>
                    <p className="mt-1.5 text-sm text-ink-secondary">
                      Your Career Graph will highlight this trajectory as your target node.
                    </p>
                    <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {CAREER_GOAL_OPTIONS.map((goal) => {
                        const active = profile.careerGoal === goal;
                        return (
                          <button
                            key={goal}
                            type="button"
                            onClick={() => {
                              playCue('click');
                              updateProfile({ careerGoal: goal });
                            }}
                            className={`rounded-2xl border p-4 text-left transition ${
                              active
                                ? 'border-[#84CC16] bg-[#C8FF45] text-[#080B18]'
                                : 'border-theme surface-input text-ink hover:border-[#8657FF]'
                            }`}
                          >
                            <p className="font-display text-base font-bold">{goal}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {stepIndex === 3 && (
                  <div>
                    <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                      4. Which activities do you prefer?
                    </h2>
                    <p className="mt-1.5 text-sm text-ink-secondary">
                      Choose formats that energize you — from hackathons to New Delhi immersions.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2.5">
                      {ACTIVITY_PREFERENCE_OPTIONS.map((act) => {
                        const active = profile.preferredActivities.includes(act);
                        return (
                          <button
                            key={act}
                            type="button"
                            onClick={() => toggleTag('preferredActivities', act)}
                            className={`rounded-2xl border px-4 py-2.5 text-sm font-medium transition ${
                              active
                                ? 'border-[#84CC16] bg-[#C8FF45] font-bold text-[#080B18]'
                                : 'border-theme surface-input text-ink-secondary hover:border-[#8657FF]'
                            }`}
                          >
                            {act}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {stepIndex === 4 && (
                  <div>
                    <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                      5. Which areas do you want to improve?
                    </h2>
                    <p className="mt-1.5 text-sm text-ink-secondary">
                      We will prioritize opportunities and workshops that strengthen these exact
                      capabilities.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2.5">
                      {IMPROVEMENT_AREA_OPTIONS.map((area) => {
                        const active = profile.improvementAreas.includes(area);
                        return (
                          <button
                            key={area}
                            type="button"
                            onClick={() => toggleTag('improvementAreas', area)}
                            className={`rounded-2xl border px-4 py-2.5 text-sm font-medium transition ${
                              active
                                ? 'border-[#8657FF] bg-[#8657FF] font-semibold text-white'
                                : 'border-theme surface-input text-ink-secondary hover:border-[#8657FF]'
                            }`}
                          >
                            {area}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-theme pt-5">
                <button
                  type="button"
                  disabled={stepIndex === 0}
                  onClick={() => {
                    playCue('click');
                    setStepIndex((i) => Math.max(0, i - 1));
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-theme px-4 py-2 text-xs font-semibold text-ink-secondary transition hover:text-ink disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back
                </button>

                {stepIndex < STEPS.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      playCue('click');
                      setStepIndex((i) => i + 1);
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C8FF45] px-6 py-2.5 font-grotesk text-xs font-bold uppercase tracking-wider text-[#080B18]"
                  >
                    Next Step
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={finishOnboarding}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C8FF45] px-6 py-2.5 font-grotesk text-xs font-bold uppercase tracking-wider text-[#080B18]"
                  >
                    <Compass className="h-4 w-4" />
                    Generate Personalized Dashboard
                  </button>
                )}
              </div>
            </motion.section>
          ) : (
            <motion.section
              key="dashboard"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 space-y-6"
            >
              {/* Personalized Dashboard Insights: Suggested Career Paths & Suggested Skills */}
              <div className="grid gap-4 lg:grid-cols-12">
                <div className="glass-panel rounded-3xl p-5 lg:col-span-7">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider text-lime-accent">
                      RECOMMENDED CAREER PATHS
                    </span>
                    <Link
                      to="/career-graph"
                      onClick={() => playCue('navigate')}
                      className="text-xs font-semibold text-lime-accent hover:underline"
                    >
                      Explore in Career Graph →
                    </Link>
                  </div>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    {suggestedPaths.map(({ path, gap }) => (
                      <Link
                        key={path.id}
                        to="/career-graph"
                        onClick={() => playCue('nodeOpen')}
                        className="rounded-2xl border border-theme surface-input p-3.5 transition hover:border-[#84CC16]"
                      >
                        <p className="font-mono-tech text-[10px] text-lime-accent">
                          {gap.readinessPct}% FIT
                        </p>
                        <p className="mt-1 font-display text-sm font-bold text-ink">
                          {path.title}
                        </p>
                        <p className="mt-1 text-[11px] text-ink-muted">
                          {gap.missingSkills.length} gap skill(s)
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="glass-panel rounded-3xl p-5 lg:col-span-5">
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#8657FF]">
                    SUGGESTED SKILLS TO DEVELOP
                  </span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {suggestedSkills.length === 0 ? (
                      <span className="text-xs text-lime-accent">
                        Core path skills covered — explore Challenge Arena next!
                      </span>
                    ) : (
                      suggestedSkills.map((skill) => (
                        <button
                          key={skill}
                          onClick={() => toggleTag('skills', skill)}
                          className="rounded-full border border-[#8657FF]/40 bg-[#8657FF]/12 px-3 py-1 text-xs font-medium text-ink transition hover:bg-[#8657FF] hover:text-white"
                          title="Tap to mark skill as owned"
                        >
                          + {skill}
                        </button>
                      ))
                    )}
                  </div>
                  {profile.improvementAreas.length > 0 && (
                    <p className="mt-3 text-[11px] text-ink-muted">
                      Focus areas: {profile.improvementAreas.join(' · ')}
                    </p>
                  )}
                </div>
              </div>

              {/* Search, Status Tabs & Filters */}
              <div className="glass-panel rounded-3xl p-5 sm:p-6">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  {/* Status Tabs: Recommended, Saved, Applied, Completed */}
                  <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap">
                    {(
                      [
                        ['recommended', `All Matches (${recommendations.length})`],
                        ['saved', `Saved (${statusCounts.saved})`],
                        ['applied', `Applied (${statusCounts.applied})`],
                        ['completed', `Completed (${statusCounts.completed})`],
                      ] as const
                    ).map(([tab, label]) => (
                      <button
                        key={tab}
                        onClick={() => {
                          playCue('click');
                          setActiveTab(tab);
                        }}
                        className={`shrink-0 rounded-full px-4 py-2 font-grotesk text-xs font-bold transition ${
                          activeTab === tab
                            ? 'bg-[#C8FF45] text-[#080B18]'
                            : 'border border-theme surface-input text-ink-secondary hover:text-ink'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  {/* Search + Authenticity filter */}
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    <div className="relative w-full sm:w-60">
                      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search opportunities..."
                        className="w-full rounded-full border border-theme surface-input py-2 pl-9 pr-4 text-xs text-ink focus:border-[#8657FF] focus:outline-none"
                      />
                    </div>
                    <select
                      aria-label="Filter verified vs demonstration data"
                      value={authFilter}
                      onChange={(e) => {
                        playCue('click');
                        setAuthFilter(e.target.value as 'all' | 'verified' | 'sample');
                      }}
                      className="rounded-full border border-theme surface-input px-3 py-2 font-mono-tech text-[11px] text-ink focus:border-[#8657FF] focus:outline-none"
                    >
                      <option value="all">Verified + Demo Data</option>
                      <option value="verified">Real / Verified Only</option>
                      <option value="sample">Demo Data Only</option>
                    </select>
                  </div>
                </div>

                {/* 6 Category Pills */}
                <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto border-t border-theme pt-4 sm:flex-wrap">
                  <button
                    onClick={() => {
                      playCue('click');
                      setKindFilter('All');
                    }}
                    className={`shrink-0 rounded-full border px-3 py-1 font-mono-tech text-[11px] uppercase transition ${
                      kindFilter === 'All'
                        ? 'border-[#84CC16] bg-[#C8FF45]/25 font-bold text-lime-accent'
                        : 'border-theme text-ink-muted hover:text-ink'
                    }`}
                  >
                    All Categories
                  </button>
                  {UP_MATCH_CATEGORIES.map((k) => (
                    <button
                      key={k}
                      onClick={() => {
                        playCue('click');
                        setKindFilter(k);
                      }}
                      className={`shrink-0 rounded-full border px-3 py-1 font-mono-tech text-[11px] uppercase transition ${
                        kindFilter === k
                          ? 'border-[#84CC16] bg-[#C8FF45]/25 font-bold text-lime-accent'
                          : 'border-theme text-ink-muted hover:text-ink'
                      }`}
                    >
                      {k}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cards */}
              {displayedItems.length === 0 ? (
                <div className="glass-panel rounded-3xl p-8 text-center">
                  <Bookmark className="mx-auto h-8 w-8 text-ink-muted" />
                  <h2 className="mt-3 font-display text-xl font-bold text-ink">
                    No opportunities in this status or filter
                  </h2>
                  <button
                    onClick={() => {
                      playCue('click');
                      setActiveTab('recommended');
                      setKindFilter('All');
                      setAuthFilter('all');
                      setSearchQuery('');
                    }}
                    className="mt-4 rounded-full bg-[#C8FF45] px-5 py-2 font-grotesk text-xs font-bold uppercase text-[#080B18]"
                  >
                    Reset Opportunity Hub Filters
                  </button>
                </div>
              ) : (
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {displayedItems.map(({ entry, score, reasons }) => {
                    const currentStatus = getOpportunityStatus(entry.id);
                    return (
                      <article
                        key={entry.id}
                        className={`surface-card flex flex-col justify-between rounded-3xl border p-6 transition ${
                          entry.authenticity === 'verified'
                            ? 'hover:border-[#84CC16]'
                            : 'border-[#8657FF]/40'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono-tech text-[10px] uppercase tracking-wider text-lime-accent">
                              {score}% MATCH · {entry.kind}
                            </span>
                            {currentStatus && (
                              <span className="rounded-full bg-[#C8FF45] px-2.5 py-0.5 font-mono-tech text-[9px] font-bold uppercase text-[#080B18]">
                                {currentStatus}
                              </span>
                            )}
                          </div>

                          <div className="mt-2.5">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono-tech text-[9px] uppercase ${
                                entry.authenticity === 'verified'
                                  ? 'bg-[#C8FF45]/20 text-lime-accent'
                                  : 'bg-[#8657FF]/15 text-violet-700 dark:text-purple-200'
                              }`}
                            >
                              {entry.authenticity === 'verified' ? (
                                <CheckCircle2 className="h-2.5 w-2.5" />
                              ) : (
                                <FlaskConical className="h-2.5 w-2.5" />
                              )}
                              {entry.authenticityBadge}
                            </span>
                          </div>

                          <h3 className="mt-3 font-display text-xl font-bold text-ink">
                            {entry.title}
                          </h3>
                          <p className="mt-1 font-mono-tech text-[11px] text-ink-muted">
                            {entry.location}
                          </p>
                          <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                            {entry.summary}
                          </p>

                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {reasons.map((r) => (
                              <span
                                key={r}
                                className="rounded-lg border border-theme surface-input px-2 py-1 font-mono-tech text-[10px] text-ink-secondary"
                              >
                                {r}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-5 space-y-3 border-t border-theme pt-4">
                          {/* Track Status Buttons */}
                          <div className="flex flex-wrap gap-1.5">
                            {(['saved', 'applied', 'completed'] as const).map((statusOpt) => {
                              const active = currentStatus === statusOpt;
                              return (
                                <button
                                  key={statusOpt}
                                  type="button"
                                  onClick={() => handleStatusChange(entry.id, statusOpt)}
                                  className={`rounded-full border px-2.5 py-1 font-mono-tech text-[10px] uppercase transition ${
                                    active
                                      ? 'border-[#84CC16] bg-[#C8FF45] font-bold text-[#080B18]'
                                      : 'border-theme surface-input text-ink-muted hover:text-ink'
                                  }`}
                                >
                                  {statusOpt}
                                </button>
                              );
                            })}
                          </div>

                          <div className="flex items-center justify-between">
                            <button
                              type="button"
                              onClick={() => {
                                playCue('nodeOpen');
                                setDetailEntry(entry);
                              }}
                              className="font-grotesk text-xs font-bold text-lime-accent hover:underline"
                            >
                              View Details &amp; Deadline →
                            </button>
                            {entry.externalUrl && (
                              <a
                                href={entry.externalUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs text-ink-muted hover:text-ink"
                              >
                                Official <ExternalLink className="h-3 w-3" />
                              </a>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </motion.section>
          )}
        </AnimatePresence>
      </div>

      {/* Opportunity Details & Deadline Modal */}
      <AnimatePresence>
        {detailEntry && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="up-detail-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                playCue('click');
                setDetailEntry(null);
              }}
              className="fixed inset-0 bg-slate-900/60 dark:bg-[#080B18]/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              className="glass-panel-lime relative z-10 max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            >
              <button
                onClick={() => {
                  playCue('click');
                  setDetailEntry(null);
                }}
                aria-label="Close opportunity modal"
                className="absolute right-5 top-5 rounded-full border border-theme surface-card p-2 text-ink-secondary hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-lime-accent">
                {detailEntry.kind} · {detailEntry.authenticityBadge}
              </span>
              <h2
                id="up-detail-title"
                className="mt-2 font-display text-2xl font-bold text-ink"
              >
                {detailEntry.title}
              </h2>

              <div className="mt-3 rounded-2xl border border-theme surface-input p-3.5 text-xs">
                <p className="inline-flex items-center gap-1.5 font-semibold text-lime-accent">
                  <CalendarClock className="h-3.5 w-3.5" />
                  Deadline / Schedule:
                </p>
                <p className="mt-1 text-ink-secondary">{detailEntry.deadlineLabel}</p>
                <p className="mt-2 text-ink-muted">
                  <strong className="text-ink">Eligibility:</strong> {detailEntry.eligibility}
                </p>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                {detailEntry.summary}
              </p>

              <ul className="mt-3 space-y-1.5 text-xs text-ink-secondary">
                {detailEntry.highlights.map((h) => (
                  <li key={h}>• {h}</li>
                ))}
              </ul>

              <div className="mt-5 border-t border-theme pt-4">
                <p className="font-mono-tech text-[10px] uppercase text-ink-muted">
                  Track Your Status
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {(['saved', 'applied', 'completed'] as const).map((statusOpt) => {
                    const active = getOpportunityStatus(detailEntry.id) === statusOpt;
                    return (
                      <button
                        key={statusOpt}
                        type="button"
                        onClick={() => handleStatusChange(detailEntry.id, statusOpt)}
                        className={`rounded-full border px-4 py-1.5 font-grotesk text-xs font-bold uppercase transition ${
                          active
                            ? 'border-[#84CC16] bg-[#C8FF45] text-[#080B18]'
                            : 'border-theme surface-card text-ink-secondary hover:text-ink'
                        }`}
                      >
                        {statusOpt}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <Link
                  to={detailEntry.actionRoute}
                  onClick={() => {
                    playCue('navigate');
                    setDetailEntry(null);
                  }}
                  className="rounded-full bg-[#C8FF45] px-5 py-2.5 font-grotesk text-xs font-bold uppercase text-[#080B18]"
                >
                  Open Ecosystem Track →
                </Link>
                {detailEntry.externalUrl && (
                  <a
                    href={detailEntry.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-secondary hover:text-ink"
                  >
                    Official Destination <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
};
