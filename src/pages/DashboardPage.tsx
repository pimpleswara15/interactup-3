import React, { useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  GitBranch,
  GraduationCap,
  IdCard,
  Layers,
  Sparkles,
  Users,
} from 'lucide-react';
import { analyzeSkillGap, CAREER_PATHS } from '../data/careerGraphData';
import { IMMERSION_MODULES, MULTIDISCIPLINARY_STREAMS } from '../data/ecosystemData';
import { MATCHABLE_CATALOG } from '../data/matchmakerData';
import { UserRole, useYouthverse } from '../services/platformStore';
import { useSound } from '../services/soundStore';

const ROLE_TABS: { role: UserRole; label: string; icon: React.ReactNode }[] = [
  { role: 'student', label: 'Students & Young Pros', icon: <GraduationCap className="h-4 w-4" /> },
  { role: 'college', label: 'Colleges', icon: <Building2 className="h-4 w-4" /> },
  { role: 'company', label: 'Companies & Brands', icon: <Briefcase className="h-4 w-4" /> },
  { role: 'community', label: 'Communities & Organizers', icon: <Users className="h-4 w-4" /> },
];

export const DashboardPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { state, setUserRole, milestones, passportProgressPct } = useYouthverse();
  const { playCue } = useSound();

  const { userRole, profile, opportunityStatuses, challengeSubmissions, activities } = state;

  useEffect(() => {
    const paramRole = searchParams.get('role') as UserRole | null;
    if (paramRole && ['student', 'college', 'company', 'community'].includes(paramRole)) {
      setUserRole(paramRole);
    }
  }, [searchParams, setUserRole]);

  const targetPath = useMemo(
    () => CAREER_PATHS.find((p) => p.title === profile.careerGoal) ?? CAREER_PATHS[0],
    [profile.careerGoal]
  );

  const skillGap = useMemo(
    () => analyzeSkillGap(targetPath, profile.skills, profile.interests),
    [targetPath, profile.skills, profile.interests]
  );

  const oppCounts = useMemo(() => {
    const vals = Object.values(opportunityStatuses);
    return {
      saved: vals.filter((v) => v === 'saved').length,
      applied: vals.filter((v) => v === 'applied').length,
      completed: vals.filter((v) => v === 'completed').length,
    };
  }, [opportunityStatuses]);

  const joinedChallenges = Object.values(challengeSubmissions);
  const completedChallengesCount = joinedChallenges.filter(
    (s) => s.status === 'submitted'
  ).length;
  const totalActivitiesCompleted = activities.length + oppCounts.completed;

  const nextSteps = useMemo(() => {
    const steps: { title: string; desc: string; to: string; cta: string }[] = [];

    if (!profile.hasCompletedOnboarding) {
      steps.push({
        title: 'Complete 5-Step Smart Onboarding',
        desc: 'Calibrate your interests, skills, career goal, and improvement areas.',
        to: '/matchmaker',
        cta: 'Start Onboarding',
      });
    }

    if (skillGap.missingSkills.length > 0) {
      steps.push({
        title: `Close Skill Gap: ${skillGap.missingSkills[0]}`,
        desc: `Required for ${targetPath.title}. Explore matched learning activities.`,
        to: '/skill-gap',
        cta: 'Open Skill Gap Finder',
      });
    }

    if (completedChallengesCount === 0) {
      steps.push({
        title: 'Submit Your First Challenge Arena Brief',
        desc: 'Join a solo or squad brief and sync your work to Impact Passport.',
        to: '/arena',
        cta: 'Enter Challenge Arena',
      });
    }

    if (activities.length === 0) {
      steps.push({
        title: 'Log a Completed Activity in Impact Passport',
        desc: 'Record a workshop, public speaking session, or volunteering log.',
        to: '/passport',
        cta: 'Open Impact Passport',
      });
    }

    if (steps.length === 0) {
      steps.push({
        title: 'Explore Alternate Paths on Career Graph',
        desc: 'Test adjacent career trajectories or share your Impact Passport snapshot.',
        to: '/career-graph',
        cta: 'Open Career Graph',
      });
    }

    return steps.slice(0, 3);
  }, [profile.hasCompletedOnboarding, skillGap.missingSkills, targetPath.title, completedChallengesCount, activities.length]);

  const trackedOpps = MATCHABLE_CATALOG.filter((m) => Boolean(opportunityStatuses[m.id]));

  return (
    <main className="min-h-screen pt-24 pb-28 md:pt-28 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Role Experience Switcher */}
        <div className="border-b border-theme pb-6">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-lime-accent">
            InteractUp // Role-Adaptive Workspace
          </span>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-ink sm:text-5xl">
            {userRole === 'student' && 'PERSONAL PROGRESS DASHBOARD.'}
            {userRole === 'college' && 'COLLEGE & INSTITUTIONAL DASHBOARD.'}
            {userRole === 'company' && 'COMPANY & BRAND COLLABORATION HUB.'}
            {userRole === 'community' && 'COMMUNITY & ORGANIZER WORKSPACE.'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-secondary">
            {userRole === 'student' &&
              'Track your skills developed, opportunities saved and applied to, challenges joined, career readiness, and next steps.'}
            {userRole === 'college' &&
              'Tailored for universities & placement cells exploring New Delhi Immersion cohorts, campus chapters, and student mobilization.'}
            {userRole === 'company' &&
              'Tailored for brands and hiring teams sponsoring national challenges, live project squads, and behavioral evaluation.'}
            {userRole === 'community' &&
              'Tailored for peer organizers co-hosting speaking circles, Co-Founder meets, and cross-stream initiatives.'}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {ROLE_TABS.map((tab) => {
              const active = userRole === tab.role;
              return (
                <button
                  key={tab.role}
                  type="button"
                  onClick={() => {
                    playCue('nodeOpen');
                    setUserRole(tab.role);
                  }}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 font-grotesk text-xs font-bold transition ${
                    active
                      ? 'border-[#84CC16] bg-[#C8FF45] text-[#080B18]'
                      : 'border-theme surface-card text-ink-secondary hover:text-ink'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* EXPERIENCE 1: STUDENT & YOUNG PROFESSIONAL DASHBOARD */}
        {userRole === 'student' && (
          <div className="mt-8 space-y-8">
            {/* Key Metric Grid */}
            <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <Link
                to="/skill-gap"
                onClick={() => playCue('navigate')}
                className="surface-card rounded-3xl border p-5 transition hover:border-[#84CC16]"
              >
                <p className="font-mono-tech text-[10px] uppercase text-ink-muted">
                  Skills Developed
                </p>
                <p className="mt-2 font-display text-3xl font-extrabold text-lime-accent">
                  {profile.skills.length}
                </p>
                <p className="mt-1 text-xs text-ink-secondary">
                  {skillGap.missingSkills.length} gap skill(s) left
                </p>
              </Link>

              <Link
                to="/matchmaker"
                onClick={() => playCue('navigate')}
                className="surface-card rounded-3xl border p-5 transition hover:border-[#84CC16]"
              >
                <p className="font-mono-tech text-[10px] uppercase text-ink-muted">
                  Opportunities Tracked
                </p>
                <p className="mt-2 font-display text-3xl font-extrabold text-ink">
                  {oppCounts.saved + oppCounts.applied + oppCounts.completed}
                </p>
                <p className="mt-1 text-xs text-ink-secondary">
                  {oppCounts.saved} Saved · {oppCounts.applied} Applied
                </p>
              </Link>

              <Link
                to="/arena"
                onClick={() => playCue('navigate')}
                className="surface-card rounded-3xl border p-5 transition hover:border-[#84CC16]"
              >
                <p className="font-mono-tech text-[10px] uppercase text-ink-muted">
                  Challenges Joined
                </p>
                <p className="mt-2 font-display text-3xl font-extrabold text-[#8657FF]">
                  {joinedChallenges.length}
                </p>
                <p className="mt-1 text-xs text-ink-secondary">
                  {completedChallengesCount} Submitted (Local)
                </p>
              </Link>

              <Link
                to="/passport"
                onClick={() => playCue('navigate')}
                className="surface-card rounded-3xl border p-5 transition hover:border-[#84CC16]"
              >
                <p className="font-mono-tech text-[10px] uppercase text-ink-muted">
                  Activities Completed
                </p>
                <p className="mt-2 font-display text-3xl font-extrabold text-sky-600 dark:text-sky-400">
                  {totalActivitiesCompleted}
                </p>
                <p className="mt-1 text-xs text-ink-secondary">
                  {activities.length} Logged · {oppCounts.completed} Done
                </p>
              </Link>

              <Link
                to="/career-graph"
                onClick={() => playCue('navigate')}
                className="glass-panel-lime rounded-3xl p-5 transition hover:border-[#84CC16]"
              >
                <p className="font-mono-tech text-[10px] uppercase text-lime-accent">
                  Career Progress
                </p>
                <p className="mt-2 font-display text-3xl font-extrabold text-lime-accent">
                  {skillGap.readinessPct}%
                </p>
                <p className="mt-1 truncate text-xs text-ink-secondary">
                  Fit: {targetPath.shortLabel} · {passportProgressPct}% Passport
                </p>
              </Link>
            </section>

            {/* Career Progress + Suggested Next Steps */}
            <section className="grid gap-6 lg:grid-cols-12">
              <div className="surface-card rounded-3xl border p-6 lg:col-span-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <GitBranch className="h-5 w-5 text-lime-accent" />
                    <h2 className="font-display text-xl font-bold text-ink">
                      Career Readiness: {targetPath.title}
                    </h2>
                  </div>
                  <Link
                    to="/career-graph"
                    onClick={() => playCue('navigate')}
                    className="text-xs font-semibold text-lime-accent hover:underline"
                  >
                    Open Graph →
                  </Link>
                </div>

                <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#84CC16] via-[#C8FF45] to-[#8657FF]"
                    style={{ width: `${skillGap.readinessPct}%` }}
                  />
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-theme surface-input p-3.5">
                    <p className="font-mono-tech text-[10px] uppercase text-lime-accent">
                      Skills You Possess
                    </p>
                    <p className="mt-1 text-xs text-ink-secondary">
                      {profile.skills.join(', ') || 'None added yet'}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-theme surface-input p-3.5">
                    <p className="font-mono-tech text-[10px] uppercase text-[#8657FF]">
                      Passport Milestones
                    </p>
                    <p className="mt-1 text-xs text-ink-secondary">
                      {milestones.filter((m) => m.unlocked).length} of {milestones.length} unlocked
                      ({passportProgressPct}%)
                    </p>
                  </div>
                </div>

                {/* Tracked Opportunities Quick List */}
                <div className="mt-5 border-t border-theme pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex min-w-0 items-center gap-1.5 font-mono-tech text-[10px] uppercase text-ink-muted">
                      <Bookmark className="h-3.5 w-3.5 text-lime-accent" /> Saved &amp; Applied
                      Opportunities
                    </span>
                    <Link
                      to="/matchmaker"
                      onClick={() => playCue('navigate')}
                      className="text-xs font-semibold text-lime-accent hover:underline"
                    >
                      Manage in UP! →
                    </Link>
                  </div>
                  {trackedOpps.length === 0 ? (
                    <p className="mt-2 text-xs text-ink-muted">
                      No saved or applied opportunities yet.
                    </p>
                  ) : (
                    <div className="mt-2.5 space-y-2">
                      {trackedOpps.slice(0, 3).map((opp) => (
                        <div
                          key={opp.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-theme surface-input px-3 py-2 text-xs"
                        >
                          <span className="min-w-0 truncate pr-2 font-medium text-ink">{opp.title}</span>
                          <span className="shrink-0 rounded-full bg-[#C8FF45] px-2 py-0.5 font-mono-tech text-[9px] font-bold uppercase text-[#080B18]">
                            {opportunityStatuses[opp.id]}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Suggested Next Steps */}
              <div className="surface-card rounded-3xl border p-6 lg:col-span-6">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-[#8657FF]" />
                  <h2 className="font-display text-xl font-bold text-ink">
                    Suggested Next Steps
                  </h2>
                </div>
                <p className="mt-1 text-xs text-ink-muted">
                  Prioritized actions computed directly from your live profile &amp; progress.
                </p>

                <div className="mt-4 space-y-3">
                  {nextSteps.map((step) => (
                    <Link
                      key={step.title}
                      to={step.to}
                      onClick={() => playCue('navigate')}
                      className="group flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-theme surface-input p-4 transition hover:border-[#84CC16]"
                    >
                      <div className="min-w-0">
                        <p className="break-words font-display text-base font-bold text-ink group-hover:text-lime-accent">
                          {step.title}
                        </p>
                        <p className="mt-0.5 text-xs text-ink-secondary">{step.desc}</p>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#C8FF45] px-3.5 py-1.5 font-grotesk text-[11px] font-bold text-[#080B18]">
                        {step.cta} <ArrowRight className="h-3 w-3" />
                      </span>
                    </Link>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-theme pt-4">
                  <Link
                    to="/skill-gap"
                    onClick={() => playCue('navigate')}
                    className="inline-flex items-center gap-1.5 rounded-full border border-theme surface-input px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-[#8657FF]"
                  >
                    <Layers className="h-3.5 w-3.5 text-[#8657FF]" /> Skill Gap Finder
                  </Link>
                  <Link
                    to="/passport"
                    onClick={() => playCue('navigate')}
                    className="inline-flex items-center gap-1.5 rounded-full border border-theme surface-input px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-[#84CC16]"
                  >
                    <IdCard className="h-3.5 w-3.5 text-lime-accent" /> Impact Passport
                  </Link>
                  <Link
                    to="/matchmaker"
                    onClick={() => playCue('navigate')}
                    className="inline-flex items-center gap-1.5 rounded-full border border-theme surface-input px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-[#84CC16]"
                  >
                    <Compass className="h-3.5 w-3.5 text-lime-accent" /> UP! Match
                  </Link>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* EXPERIENCE 2: COLLEGES DASHBOARD */}
        {userRole === 'college' && (
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="glass-panel-lime rounded-3xl p-6 sm:p-8 lg:col-span-7">
              <span className="font-mono-tech text-[11px] uppercase tracking-wider text-lime-accent">
                VERIFIED INSTITUTIONAL OFFERING // NEW DELHI
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
                University Immersion Program (2–7 Days)
              </h2>
              <p className="mt-2 text-sm text-ink-secondary">
                Customizable experiential learning cohorts for Management, Engineering, Law, and
                Liberal Arts departments — bridging campus classrooms with Delhi market execution.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {IMMERSION_MODULES.map((m) => (
                  <div
                    key={m.dayRange}
                    className="rounded-2xl border border-theme surface-input p-4"
                  >
                    <p className="font-mono-tech text-[10px] text-lime-accent">{m.dayRange}</p>
                    <p className="mt-1 font-display text-sm font-bold text-ink">{m.title}</p>
                    <p className="mt-1 text-xs text-ink-secondary">{m.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="surface-card rounded-3xl border p-6">
                <h3 className="font-display text-xl font-bold text-ink">
                  Campus Engagement Actions
                </h3>
                <ul className="mt-3 space-y-2.5 text-xs text-ink-secondary">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime-accent" />
                    Propose a 2–7 day New Delhi University Immersion batch
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime-accent" />
                    Host public speaking &amp; critical thinking campus workshops
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime-accent" />
                    Channel student cells into Nexus &amp; Signal national challenges
                  </li>
                </ul>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <Link
                    to="/contact?topic=college"
                    onClick={() => playCue('navigate')}
                    className="rounded-full bg-[#C8FF45] px-5 py-2.5 font-grotesk text-xs font-bold uppercase text-[#080B18]"
                  >
                    Request Campus Briefing
                  </Link>
                  <Link
                    to="/campus-network"
                    onClick={() => playCue('navigate')}
                    className="rounded-full border border-theme surface-input px-4 py-2.5 font-grotesk text-xs font-semibold text-ink"
                  >
                    Full Campus Network
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* EXPERIENCE 3: COMPANIES & BRANDS DASHBOARD */}
        {userRole === 'company' && (
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7">
              <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#8657FF]">
                CORPORATE &amp; BRAND COLLABORATION
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
                Engage Multidisciplinary Builders In Real Time.
              </h2>
              <p className="mt-2 text-sm text-ink-secondary">
                Move beyond static resume screening. Sponsor national challenges, commission live
                student squads, or join as jury mentors evaluating real problem-solving composure.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-theme surface-input p-4">
                  <p className="font-display text-base font-bold text-ink">
                    Challenge &amp; Hackathon Sponsorships
                  </p>
                  <p className="mt-1 text-xs text-ink-secondary">
                    Co-brand national strategy, product, or critical thinking arenas like Nexus &amp;
                    Signal.
                  </p>
                </div>
                <div className="rounded-2xl border border-theme surface-input p-4">
                  <p className="font-display text-base font-bold text-ink">
                    Live Industry Project Briefs
                  </p>
                  <p className="mt-1 text-xs text-ink-secondary">
                    Guide curated cross-stream student squads on real market research or GTM sprints.
                  </p>
                </div>
              </div>
            </div>

            <div className="surface-card flex flex-col justify-between rounded-3xl border p-6 lg:col-span-5">
              <div>
                <h3 className="font-display text-xl font-bold text-ink">
                  Launch a Brand Collaboration
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  Prepare a structured corporate partnership or sponsorship enquiry in under two
                  minutes.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <Link
                  to="/contact?topic=company"
                  onClick={() => playCue('navigate')}
                  className="rounded-full bg-[#C8FF45] px-5 py-2.5 font-grotesk text-xs font-bold uppercase text-[#080B18]"
                >
                  Submit Partner Enquiry
                </Link>
                <Link
                  to="/partners"
                  onClick={() => playCue('navigate')}
                  className="rounded-full border border-theme surface-input px-4 py-2.5 font-grotesk text-xs font-semibold text-ink"
                >
                  Partner Overview
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* EXPERIENCE 4: COMMUNITIES & EVENT ORGANIZERS DASHBOARD */}
        {userRole === 'community' && (
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7">
              <span className="font-mono-tech text-[11px] uppercase tracking-wider text-lime-accent">
                COMMUNITY &amp; EVENT ORGANIZER WORKSPACE
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
                Co-Create Speaking Circles, Co-Founder Meets &amp; Cross-Stream Events.
              </h2>
              <p className="mt-2 text-sm text-ink-secondary">
                Connect across all five multidisciplinary student streams to host interactive
                dialogues, peer mentorship circles, and collaborative national formats.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {MULTIDISCIPLINARY_STREAMS.slice(0, 4).map((st) => (
                  <div
                    key={st.name}
                    className="rounded-2xl border border-theme surface-input p-3.5"
                  >
                    <p className="font-mono-tech text-[9px] uppercase text-lime-accent">
                      {st.focus}
                    </p>
                    <p className="mt-1 font-display text-sm font-bold text-ink">{st.name}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-card flex flex-col justify-between rounded-3xl border p-6 lg:col-span-5">
              <div>
                <h3 className="font-display text-xl font-bold text-ink">
                  Co-Host With InteractUp
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  Propose a "Be a Co-Founder: Strangers Meet", public speaking dialogue, or regional
                  community collaboration.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <Link
                  to="/contact?topic=community"
                  onClick={() => playCue('navigate')}
                  className="rounded-full bg-[#C8FF45] px-5 py-2.5 font-grotesk text-xs font-bold uppercase text-[#080B18]"
                >
                  Propose Community Event
                </Link>
                <Link
                  to="/communities"
                  onClick={() => playCue('navigate')}
                  className="rounded-full border border-theme surface-input px-4 py-2.5 font-grotesk text-xs font-semibold text-ink"
                >
                  Explore Communities
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
