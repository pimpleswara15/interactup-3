import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  CalendarClock,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  ExternalLink,
  Flame,
  FlaskConical,
  GitBranch,
  Globe2,
  HeartHandshake,
  Layers,
  Linkedin,
  Mic2,
  Rocket,
  Search,
  Share2,
  ShieldCheck,
  Sparkles,
  Swords,
  Theater,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { YOUTHVERSE_WORLDS, YouthverseWorld } from '../data/worldsData';
import { CAREER_PATHS, CareerPathNode } from '../data/careerGraphData';
import { MATCHABLE_CATALOG, SKILL_OPTIONS } from '../data/matchmakerData';
import { ARENA_CHALLENGES } from '../data/arenaData';
import { CareerGraphCanvas } from '../components/career/CareerGraphCanvas';
import { OpportunityTrackStatus, useYouthverse } from '../services/platformStore';
import { useSound } from '../services/soundStore';

const WORLD_2_CATEGORIES = [
  'All',
  'Internships',
  'Freelancing',
  'Live Projects',
  'Audits & Research',
  'Campus Activations',
  'Corporate & Startup',
  'Networking',
] as const;

interface GalaxyOpportunity {
  id: string;
  title: string;
  galaxyCategory: Exclude<(typeof WORLD_2_CATEGORIES)[number], 'All'>;
  authenticity: 'verified' | 'demo';
  location: string;
  deadlineLabel: string;
  eligibility: string;
  summary: string;
  url?: string;
}

const GALAXY_SCANNER_ITEMS: GalaxyOpportunity[] = [
  {
    id: 'core-committee-internships',
    title: 'National Core Committee & Remote Leadership Internships',
    galaxyCategory: 'Internships',
    authenticity: 'verified',
    location: 'Remote · Pan-India',
    deadlineLabel: 'Rolling / cohort announcements on interactup.in & Unstop',
    eligibility: 'Students & young professionals across streams',
    summary:
      'Founder’s Office, Strategy, Skill Development Committee, Social Media, and Community Management leadership tracks.',
    url: 'https://www.interactup.in/',
  },
  {
    id: 'uni-immersion-delhi',
    title: 'University Immersion Program — Campus Activation (New Delhi)',
    galaxyCategory: 'Campus Activations',
    authenticity: 'verified',
    location: 'New Delhi · 2–7 Days',
    deadlineLabel: 'Customizable institutional schedule via interactup.in',
    eligibility: 'University cohorts (Management, Engineering, Law, Liberal Arts)',
    summary:
      'Modular college cohort program featuring live Delhi market challenges, crisis-room simulations, and behavioral debriefs.',
    url: 'https://www.interactup.in/',
  },
  {
    id: 'nexus-hackathon',
    title: 'InteractUp Nexus & Startup Collaboration Challenges',
    galaxyCategory: 'Corporate & Startup',
    authenticity: 'verified',
    location: 'Pan-India (Unstop)',
    deadlineLabel: 'Official cycle dates published on Unstop / interactup.in',
    eligibility: 'Developers, designers, strategists & aspiring founders',
    summary:
      'National multi-round challenge uniting corporate collaboration briefs, UI/UX reimagination, and product strategy.',
    url: 'https://unstop.com/',
  },
  {
    id: 'be-a-cofounder-meet',
    title: 'Be a Co-Founder: Startup Launchpad & Networking Meet',
    galaxyCategory: 'Networking',
    authenticity: 'verified',
    location: 'Interactive / Hybrid',
    deadlineLabel: 'Upcoming meetup editions announced on interactup.in',
    eligibility: 'Aspiring entrepreneurs, builders & operators',
    summary:
      'Cross-disciplinary co-founder matching, pitching, and startup discovery bringing builders together beyond campus silos.',
    url: 'https://www.interactup.in/',
  },
  {
    id: 'demo-audits-track',
    title: 'Mystery Audits, Stock Audits & Fixed Asset Audit Sprint (Demo)',
    galaxyCategory: 'Audits & Research',
    authenticity: 'demo',
    location: 'Demo Template · Field / Hybrid',
    deadlineLabel: 'Demo Deadline Preview — Not a live assignment',
    eligibility: 'Illustrative commerce, management & operations learners',
    summary:
      'Demonstration listing showing how mystery audits, inventory stock audits, fixed asset verification, and primary market research sprints appear.',
  },
  {
    id: 'sample-live-project-ui',
    title: 'Industry Market Research & GTM Squad (Demo)',
    galaxyCategory: 'Live Projects',
    authenticity: 'demo',
    location: 'Demo Template · 4 Weeks',
    deadlineLabel: 'Demo Deadline Preview — Sample template',
    eligibility: 'Illustrative multidisciplinary student squad',
    summary:
      'Sample interface entry illustrating how 4-week student squads execute live industry problem statements.',
  },
  {
    id: 'demo-freelance-sprint',
    title: 'Student Creative & Product Freelance Guild (Demo)',
    galaxyCategory: 'Freelancing',
    authenticity: 'demo',
    location: 'Demo Template · Remote',
    deadlineLabel: 'Demo Deadline Preview — Sample listing',
    eligibility: 'Illustrative design, tech & research freelancers',
    summary:
      'Clearly labelled demonstration card previewing peer freelance design, content, and research micro-projects.',
  },
];

const SKILLVERSE_PILLARS = [
  {
    icon: Mic2,
    title: 'Public Speaking & Fluency Debates',
    desc: 'Conquer stage anxiety through live fluency rooms, structured debates, and executive presence reps.',
    actionLabel: 'Explore Speaking Circles',
    to: '/communities',
  },
  {
    icon: Theater,
    title: 'Theatre Group & Expression',
    desc: 'Build vocal range, storytelling confidence, and spontaneity through collaborative theatre & performance exercises.',
    actionLabel: 'Join Community Rooms',
    to: '/communities',
  },
  {
    icon: HeartHandshake,
    title: 'Mind Nutrients & Wellness',
    desc: 'Stay resilient under academic and career pressure with Mind Nutrients reflection, wellness circles, and peer support.',
    actionLabel: 'Wellness & Community',
    to: '/communities',
  },
  {
    icon: Linkedin,
    title: 'Personal Branding & LinkedIn Portfolio',
    desc: 'Turn live projects, debates, and skills into a credible LinkedIn presence and standout career narrative.',
    actionLabel: 'Build Impact Profile',
    to: '/passport',
  },
];

export const WorldDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const {
    state,
    milestones,
    passportProgressPct,
    updateProfile,
    setOpportunityStatus,
    getOpportunityStatus,
    upsertChallengeSubmission,
  } = useYouthverse();
  const { playCue } = useSound();

  const world: YouthverseWorld =
    YOUTHVERSE_WORLDS.find((w) => w.slug === slug) ?? YOUTHVERSE_WORLDS[0];

  const [activePath, setActivePath] = useState<CareerPathNode>(CAREER_PATHS[0]);
  const [galaxySearch, setGalaxySearch] = useState('');
  const [galaxyCat, setGalaxyCat] = useState<(typeof WORLD_2_CATEGORIES)[number]>('All');
  const [showDemoItems, setShowDemoItems] = useState(true);
  const [detailOpp, setDetailOpp] = useState<GalaxyOpportunity | null>(null);
  const [celebratingId, setCelebratingId] = useState<string | null>(null);
  const [copiedImpact, setCopiedImpact] = useState(false);

  const filteredGalaxyItems = useMemo(() => {
    const q = galaxySearch.trim().toLowerCase();
    return GALAXY_SCANNER_ITEMS.filter((item) => {
      if (!showDemoItems && item.authenticity === 'demo') return false;
      if (galaxyCat !== 'All' && item.galaxyCategory !== galaxyCat) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.galaxyCategory.toLowerCase().includes(q)
      );
    });
  }, [galaxySearch, galaxyCat, showDemoItems]);

  const toggleSkill = (skill: string) => {
    const owned = state.profile.skills.includes(skill);
    playCue(owned ? 'click' : 'save');
    const next = owned
      ? state.profile.skills.filter((s) => s !== skill)
      : [...state.profile.skills, skill];
    updateProfile({ skills: next });
  };

  const handleOppStatus = (id: string, nextStatus: OpportunityTrackStatus) => {
    const current = getOpportunityStatus(id);
    if (current === nextStatus) {
      playCue('click');
      setOpportunityStatus(id, null);
    } else {
      playCue(nextStatus === 'completed' ? 'complete' : 'save');
      setOpportunityStatus(id, nextStatus);
    }
  };

  const quickCompleteMission = (challengeId: string, title: string) => {
    playCue('complete');
    upsertChallengeSubmission(
      {
        challengeId,
        mode: 'solo',
        teamName: '',
        teamMembers: [],
        projectTitle: `${title} — Mission Prototype`,
        projectUrl: '',
        summary: 'Completed mission checkpoint inside Challenge Zone.',
        status: 'submitted',
        updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
      true
    );
    setCelebratingId(challengeId);
    setTimeout(() => setCelebratingId(null), 2600);
  };

  const missionProgressCount = Object.values(state.challengeSubmissions).filter(
    (s) => s.status === 'submitted'
  ).length;
  const missionStreak = missionProgressCount + state.activities.length;

  const copyImpactProfile = async () => {
    const text = [
      `INTERACTUP — IMPACT WORLD PROFILE (LOCAL DEMO)`,
      `Explorer: ${state.profile.name} (${state.profile.stream})`,
      `Skills: ${state.profile.skills.join(', ')}`,
      `Projects: ${state.projects.length} | Challenges Completed: ${missionProgressCount}`,
      `Growth Milestones: ${passportProgressPct}%`,
      `Verified Certificates: 0 (Requires official backend issuance)`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      playCue('save');
      setCopiedImpact(true);
      setTimeout(() => setCopiedImpact(false), 2500);
    } catch {
      playCue('error');
    }
  };

  return (
    <main className="min-h-screen pt-24 pb-28 md:pt-28 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Universe Return + World Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-theme pb-5">
          <button
            type="button"
            onClick={() => {
              playCue('navigate');
              navigate('/');
            }}
            className="inline-flex items-center gap-2 rounded-full border border-theme surface-card px-4 py-2 font-grotesk text-xs font-bold uppercase tracking-wider text-ink transition hover:border-[#84CC16]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-lime-accent" />
            Return to Universe
          </button>

          <div className="flex flex-wrap gap-2">
            {YOUTHVERSE_WORLDS.map((w) => {
              const active = w.slug === world.slug;
              return (
                <Link
                  key={w.slug}
                  to={w.worldRoute}
                  onClick={() => playCue('nodeOpen')}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 font-grotesk text-xs font-bold transition ${
                    active
                      ? 'border-[#84CC16] bg-[#C8FF45] text-[#080B18]'
                      : 'border-theme surface-card text-ink-secondary hover:text-ink'
                  }`}
                >
                  {w.index} · {w.name}
                </Link>
              );
            })}
          </div>
        </div>

        {/* World Hero Header */}
        <motion.section
          key={world.slug}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="glass-panel-lime mt-7 rounded-3xl p-6 sm:p-10"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-lime-accent">
                <Globe2 className="h-4 w-4" />
                {world.index} // {world.subtitle}
              </span>
              <h1 className="mt-2 font-display text-4xl font-extrabold text-ink sm:text-6xl">
                {world.name}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary sm:text-lg">
                {world.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {world.highlights.map((h) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-1.5 rounded-full border border-theme surface-input px-3 py-1 text-xs font-medium text-ink"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-lime-accent" />
                    {h}
                  </span>
                ))}
              </div>
            </div>

            <Link
              to={world.legacyIntegratedRoute}
              onClick={() => playCue('navigate')}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#8657FF] px-5 py-3 font-grotesk text-xs font-bold uppercase tracking-wider text-white transition hover:opacity-90"
            >
              Open {world.legacyIntegratedLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.section>

        {/* WORLD 1 — SKILLVERSE */}
        {world.slug === 'skillverse' && (
          <section className="mt-10 space-y-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono-tech text-xs uppercase tracking-wider text-lime-accent">
                  Unique Experience // Interactive Skill Constellation
                </span>
                <h2 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
                  Skill Constellation, Theatre Group, Mind Nutrients &amp; LinkedIn Branding
                </h2>
              </div>
              <Link
                to="/skill-gap"
                onClick={() => playCue('navigate')}
                className="inline-flex items-center gap-1.5 font-grotesk text-xs font-bold text-lime-accent hover:underline"
              >
                <Layers className="h-4 w-4" /> Open Skill Gap Finder →
              </Link>
            </div>

            <div className="grid items-start gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <CareerGraphCanvas
                  selectedPath={activePath}
                  onSelectPath={(p) => {
                    playCue('nodeOpen');
                    setActivePath(p);
                  }}
                  userSkills={state.profile.skills}
                  userInterests={state.profile.interests}
                  userGoal={state.profile.careerGoal}
                  unlockedMilestonesCount={milestones.filter((m) => m.unlocked).length}
                  totalMilestonesCount={milestones.length}
                  passportProgressPct={passportProgressPct}
                />
              </div>

              <div className="space-y-4 lg:col-span-5">
                <div className="surface-card rounded-3xl border p-6">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-lime-accent" />
                    <h3 className="font-display text-xl font-bold text-ink">
                      Your Skills &amp; AI Career Readiness
                    </h3>
                  </div>
                  <p className="mt-2 text-xs text-ink-secondary">
                    Tap skills to update your Skill Constellation &amp; Impact Passport in real time:
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {SKILL_OPTIONS.map((skill) => {
                      const active = state.profile.skills.includes(skill);
                      return (
                        <button
                          key={skill}
                          onClick={() => toggleSkill(skill)}
                          className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                            active
                              ? 'border-[#84CC16] bg-[#C8FF45] font-bold text-[#080B18]'
                              : 'border-theme surface-input text-ink-secondary hover:text-ink'
                          }`}
                        >
                          {active ? '✓ ' : '+ '}
                          {skill}
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-theme pt-4">
                    <Link
                      to="/career-graph"
                      onClick={() => playCue('navigate')}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#C8FF45] px-4 py-2 font-grotesk text-xs font-bold text-[#080B18]"
                    >
                      <GitBranch className="h-3.5 w-3.5" /> Full Career Graph
                    </Link>
                    <Link
                      to="/matchmaker"
                      onClick={() => playCue('navigate')}
                      className="rounded-full border border-theme surface-input px-4 py-2 font-grotesk text-xs font-semibold text-ink"
                    >
                      Find Your Circle
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Skillverse Modules Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SKILLVERSE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <Link
                    key={pillar.title}
                    to={pillar.to}
                    onClick={() => playCue('navigate')}
                    className="surface-card group flex flex-col justify-between rounded-3xl border p-5 transition hover:border-[#84CC16]"
                  >
                    <div>
                      <Icon className="h-5 w-5 text-lime-accent" />
                      <h3 className="mt-3 font-display text-lg font-bold text-ink group-hover:text-lime-accent">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                        {pillar.desc}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 font-grotesk text-xs font-bold text-lime-accent">
                      {pillar.actionLabel} <ArrowRight className="h-3 w-3" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* WORLD 2 — OPPORTUNITY GALAXY */}
        {world.slug === 'opportunity-galaxy' && (
          <section className="mt-10 space-y-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono-tech text-xs uppercase tracking-wider text-sky-600 dark:text-sky-300">
                  Unique Experience // Interactive Opportunity Scanner
                </span>
                <h2 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
                  Internships, Audits, Research, Live Projects &amp; Startup Launchpad
                </h2>
              </div>
              <Link
                to="/matchmaker"
                onClick={() => playCue('navigate')}
                className="inline-flex items-center gap-1.5 font-grotesk text-xs font-bold text-lime-accent hover:underline"
              >
                <Compass className="h-4 w-4" /> Find Your Circle (UP! Match) →
              </Link>
            </div>

            {/* Integrated Ecosystem Pathways: Find Your Circle, Campus Connect, Startup Launchpad */}
            <div className="grid gap-3 sm:grid-cols-3">
              <Link
                to="/matchmaker"
                onClick={() => playCue('navigate')}
                className="surface-card flex items-center gap-3 rounded-2xl border p-4 transition hover:border-[#84CC16]"
              >
                <Compass className="h-5 w-5 shrink-0 text-lime-accent" />
                <div>
                  <p className="font-display text-sm font-bold text-ink">Find Your Circle</p>
                  <p className="text-[11px] text-ink-secondary">
                    Personalized matching via UP! Match
                  </p>
                </div>
              </Link>
              <Link
                to="/campus-network"
                onClick={() => playCue('navigate')}
                className="surface-card flex items-center gap-3 rounded-2xl border p-4 transition hover:border-[#38BDF8]"
              >
                <Building2 className="h-5 w-5 shrink-0 text-sky-500" />
                <div>
                  <p className="font-display text-sm font-bold text-ink">Campus Connect</p>
                  <p className="text-[11px] text-ink-secondary">
                    College chapters &amp; New Delhi immersion
                  </p>
                </div>
              </Link>
              <Link
                to="/dimension/entrepreneur"
                onClick={() => playCue('navigate')}
                className="surface-card flex items-center gap-3 rounded-2xl border p-4 transition hover:border-[#8657FF]"
              >
                <Rocket className="h-5 w-5 shrink-0 text-[#8657FF]" />
                <div>
                  <p className="font-display text-sm font-bold text-ink">Startup Launchpad</p>
                  <p className="text-[11px] text-ink-secondary">
                    Co-founder matching &amp; pitching
                  </p>
                </div>
              </Link>
            </div>

            {/* Scanner Controls */}
            <div className="surface-card rounded-3xl border p-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                  <input
                    type="search"
                    value={galaxySearch}
                    onChange={(e) => setGalaxySearch(e.target.value)}
                    placeholder="Search internships, mystery audits, market research, startups..."
                    className="w-full rounded-full border border-theme surface-input py-2.5 pl-10 pr-4 text-xs text-ink focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playCue('click');
                    setShowDemoItems((p) => !p);
                  }}
                  className={`rounded-full border px-4 py-2 font-mono-tech text-[10px] uppercase transition ${
                    showDemoItems
                      ? 'border-[#8657FF]/40 bg-[#8657FF]/12 text-violet-700 dark:text-purple-200'
                      : 'border-[#84CC16] bg-[#C8FF45]/20 text-lime-accent'
                  }`}
                >
                  {showDemoItems ? 'Showing Verified + Demo' : 'Verified Only'}
                </button>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {WORLD_2_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      playCue('click');
                      setGalaxyCat(cat);
                    }}
                    className={`shrink-0 rounded-full border px-3.5 py-1.5 font-grotesk text-xs font-semibold transition ${
                      galaxyCat === cat
                        ? 'border-[#38BDF8] bg-[#38BDF8] font-bold text-[#080B18]'
                        : 'border-theme surface-input text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredGalaxyItems.map((item) => {
                const status = getOpportunityStatus(item.id);
                return (
                  <article
                    key={item.id}
                    className="surface-card flex flex-col justify-between rounded-3xl border p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tech text-[10px] uppercase text-sky-600 dark:text-sky-300">
                          {item.galaxyCategory}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono-tech text-[9px] uppercase ${
                            item.authenticity === 'verified'
                              ? 'bg-[#C8FF45]/20 text-lime-accent'
                              : 'bg-[#8657FF]/15 text-violet-700 dark:text-purple-200'
                          }`}
                        >
                          {item.authenticity === 'verified' ? (
                            <CheckCircle2 className="h-2.5 w-2.5" />
                          ) : (
                            <FlaskConical className="h-2.5 w-2.5" />
                          )}
                          {item.authenticity === 'verified' ? 'Verified' : 'Demo Data'}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-bold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1 font-mono-tech text-[11px] text-ink-muted">
                        {item.location}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-5 space-y-3 border-t border-theme pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {(['saved', 'applied', 'completed'] as const).map((st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => handleOppStatus(item.id, st)}
                            className={`rounded-full border px-2.5 py-1 font-mono-tech text-[10px] uppercase transition ${
                              status === st
                                ? 'border-[#84CC16] bg-[#C8FF45] font-bold text-[#080B18]'
                                : 'border-theme surface-input text-ink-muted hover:text-ink'
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => {
                            playCue('nodeOpen');
                            setDetailOpp(item);
                          }}
                          className="font-grotesk text-xs font-bold text-lime-accent hover:underline"
                        >
                          Details &amp; Deadline →
                        </button>
                        {item.url && (
                          <a
                            href={item.url}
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
          </section>
        )}

        {/* WORLD 3 — CHALLENGE ZONE */}
        {world.slug === 'challenge-zone' && (
          <section className="mt-10 space-y-6">
            {/* Integrated Global Connect, Wellness & Leadership links */}
            <div className="grid gap-3 sm:grid-cols-3">
              <Link
                to="/communities"
                onClick={() => playCue('navigate')}
                className="surface-card flex items-center gap-3 rounded-2xl border p-4 transition hover:border-[#8657FF]"
              >
                <Globe2 className="h-5 w-5 shrink-0 text-[#8657FF]" />
                <div>
                  <p className="font-display text-sm font-bold text-ink">Global Connect</p>
                  <p className="text-[11px] text-ink-secondary">
                    Meets, dialogues &amp; peer circles
                  </p>
                </div>
              </Link>
              <Link
                to="/communities"
                onClick={() => playCue('navigate')}
                className="surface-card flex items-center gap-3 rounded-2xl border p-4 transition hover:border-[#84CC16]"
              >
                <HeartHandshake className="h-5 w-5 shrink-0 text-lime-accent" />
                <div>
                  <p className="font-display text-sm font-bold text-ink">Wellness &amp; Community</p>
                  <p className="text-[11px] text-ink-secondary">
                    Social initiatives &amp; Mind Nutrients
                  </p>
                </div>
              </Link>
              <Link
                to="/dashboard?role=student"
                onClick={() => playCue('navigate')}
                className="surface-card flex items-center gap-3 rounded-2xl border p-4 transition hover:border-[#38BDF8]"
              >
                <Briefcase className="h-5 w-5 shrink-0 text-sky-500" />
                <div>
                  <p className="font-display text-sm font-bold text-ink">Leadership Opportunities</p>
                  <p className="text-[11px] text-ink-secondary">
                    Committees &amp; volunteering tracks
                  </p>
                </div>
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="surface-card rounded-3xl border p-5">
                <span className="font-mono-tech text-[10px] uppercase text-ink-muted">
                  Mission Progress (Local Demo)
                </span>
                <p className="mt-1 font-display text-3xl font-extrabold text-[#8657FF]">
                  {missionProgressCount} / {ARENA_CHALLENGES.length}
                </p>
              </div>
              <div className="surface-card rounded-3xl border p-5">
                <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase text-lime-accent">
                  <Flame className="h-3.5 w-3.5" /> Participation Streak
                </span>
                <p className="mt-1 font-display text-3xl font-extrabold text-ink">
                  {missionStreak} Action(s)
                </p>
              </div>
              <div className="surface-card flex items-center justify-between rounded-3xl border p-5">
                <div>
                  <span className="font-mono-tech text-[10px] uppercase text-ink-muted">
                    Full Team Workspace
                  </span>
                  <p className="mt-1 font-display text-base font-bold text-ink">
                    Squad &amp; URL Submissions
                  </p>
                </div>
                <Link
                  to="/arena"
                  onClick={() => playCue('navigate')}
                  className="rounded-full bg-[#C8FF45] px-4 py-2 font-grotesk text-xs font-bold text-[#080B18]"
                >
                  Open Arena
                </Link>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {ARENA_CHALLENGES.map((ch) => {
                const sub = state.challengeSubmissions[ch.id];
                const isCelebrating = celebratingId === ch.id;
                return (
                  <article
                    key={ch.id}
                    className="surface-card relative overflow-hidden rounded-3xl border p-6"
                  >
                    <AnimatePresence>
                      {isCelebrating && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#080B18]/90 p-6 text-center backdrop-blur-md"
                        >
                          <Trophy className="h-10 w-10 animate-bounce text-[#C8FF45]" />
                          <p className="mt-3 font-display text-xl font-extrabold text-[#C8FF45]">
                            MISSION COMPLETE!
                          </p>
                          <p className="mt-1 text-xs text-slate-200">
                            Synced to your Impact World timeline.
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <span className="font-mono-tech text-[10px] uppercase text-[#8657FF]">
                      {ch.category} · {ch.badgeLabel}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold text-ink">{ch.title}</h3>
                    <p className="mt-2 text-sm text-ink-secondary">{ch.summary}</p>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-theme pt-4">
                      {sub?.status === 'submitted' ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#C8FF45] px-3 py-1 font-mono-tech text-[10px] font-bold text-[#080B18]">
                          <CheckCircle2 className="h-3 w-3" /> Completed (Local)
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => quickCompleteMission(ch.id, ch.title)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#8657FF] px-4 py-2 font-grotesk text-xs font-bold text-white transition hover:opacity-90"
                        >
                          <Swords className="h-3.5 w-3.5" /> Complete Demo Mission
                        </button>
                      )}
                      <Link
                        to="/arena"
                        onClick={() => playCue('navigate')}
                        className="text-xs font-semibold text-lime-accent hover:underline"
                      >
                        Squad Details →
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* WORLD 4 — IMPACT WORLD */}
        {world.slug === 'impact-world' && (
          <section className="mt-10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="font-mono-tech text-xs uppercase tracking-wider text-pink-600 dark:text-pink-300">
                  Unique Experience // Visual InteractUp Journey Timeline
                </span>
                <h2 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
                  Verified Contribution History &amp; Shareable Impact Profile
                </h2>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={copyImpactProfile}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#C8FF45] px-4 py-2 font-grotesk text-xs font-bold text-[#080B18]"
                >
                  {copiedImpact ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedImpact ? 'Impact Snapshot Copied' : 'Copy Shareable Profile'}
                </button>
                <Link
                  to="/passport?view=share"
                  onClick={() => playCue('navigate')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-theme surface-card px-4 py-2 font-grotesk text-xs font-semibold text-ink"
                >
                  <Share2 className="h-3.5 w-3.5" /> Open Full Passport
                </Link>
              </div>
            </div>

            <div className="surface-card flex flex-wrap items-center justify-between gap-4 rounded-3xl border p-5">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-6 w-6 text-lime-accent" />
                <div>
                  <p className="font-display text-base font-bold text-ink">
                    Certificate Status: 0 Official Certificates Issued Locally
                  </p>
                  <p className="text-xs text-ink-secondary">
                    InteractUp never generates fake certificates. Official certificates appear once
                    issued by an administrator via Supabase verification.
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-theme surface-input px-3 py-1 font-mono-tech text-[10px] text-ink-muted">
                AUTHENTICITY GUARD ACTIVE
              </span>
            </div>

            <div className="surface-card rounded-3xl border p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-ink">
                InteractUp Journey Timeline ({milestones.filter((m) => m.unlocked).length}/
                {milestones.length} Milestones · {passportProgressPct}%)
              </h3>
              <div className="mt-6 space-y-4 border-l-2 border-[#8657FF]/40 pl-6">
                {milestones.map((ms, idx) => (
                  <div key={ms.id} className="relative">
                    <span
                      className={`absolute -left-[33px] top-1 flex h-4 w-4 items-center justify-center rounded-full border ${
                        ms.unlocked
                          ? 'border-[#84CC16] bg-[#C8FF45]'
                          : 'border-theme surface-card'
                      }`}
                    />
                    <span className="font-mono-tech text-[10px] uppercase text-ink-muted">
                      STEP 0{idx + 1} · {ms.unlocked ? 'UNLOCKED' : 'IN PROGRESS'}
                    </span>
                    <p className="font-display text-base font-bold text-ink">{ms.title}</p>
                    <p className="text-xs text-ink-secondary">{ms.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              <div className="surface-card rounded-3xl border p-5">
                <Award className="h-5 w-5 text-lime-accent" />
                <p className="mt-3 font-mono-tech text-[10px] text-ink-muted">
                  COMPLETED PROJECTS
                </p>
                <p className="mt-1 font-display text-3xl font-extrabold text-ink">
                  {state.projects.length}
                </p>
              </div>
              <div className="surface-card rounded-3xl border p-5">
                <Users className="h-5 w-5 text-[#8657FF]" />
                <p className="mt-3 font-mono-tech text-[10px] text-ink-muted">
                  COMMUNITY &amp; LEADERSHIP LOGS
                </p>
                <p className="mt-1 font-display text-3xl font-extrabold text-ink">
                  {state.activities.length}
                </p>
              </div>
              <div className="surface-card rounded-3xl border p-5">
                <Compass className="h-5 w-5 text-sky-500" />
                <p className="mt-3 font-mono-tech text-[10px] text-ink-muted">
                  OPPORTUNITIES TRACKED
                </p>
                <p className="mt-1 font-display text-3xl font-extrabold text-ink">
                  {
                    MATCHABLE_CATALOG.filter((m) => Boolean(state.opportunityStatuses[m.id]))
                      .length
                  }
                </p>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Opportunity Details & Deadline Modal */}
      <AnimatePresence>
        {detailOpp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDetailOpp(null)}
              className="fixed inset-0 bg-slate-900/60 dark:bg-[#080B18]/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.97 }}
              className="glass-panel-lime relative z-10 max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-3xl p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:p-8 sm:pb-8"
            >
              <button
                onClick={() => setDetailOpp(null)}
                aria-label="Close detail"
                className="absolute right-5 top-5 rounded-full border border-theme p-2 text-ink-secondary hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
              <span className="font-mono-tech text-[10px] uppercase text-lime-accent">
                {detailOpp.galaxyCategory} · {detailOpp.authenticity === 'verified' ? 'Verified Official' : 'Demo Data'}
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-ink">{detailOpp.title}</h3>
              <div className="mt-3 rounded-2xl border border-theme surface-input p-3.5 text-xs">
                <p className="inline-flex items-center gap-1.5 font-semibold text-lime-accent">
                  <CalendarClock className="h-3.5 w-3.5" /> Deadline / Schedule
                </p>
                <p className="mt-1 text-ink-secondary">{detailOpp.deadlineLabel}</p>
                <p className="mt-2 text-ink-muted">
                  <strong className="text-ink">Eligibility:</strong> {detailOpp.eligibility}
                </p>
              </div>
              <p className="mt-4 text-sm text-ink-secondary">{detailOpp.summary}</p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                {detailOpp.url ? (
                  <a
                    href={detailOpp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#C8FF45] px-5 py-2.5 font-grotesk text-xs font-bold text-[#080B18]"
                  >
                    Official Portal <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-mono-tech text-[11px] text-ink-muted">
                    Demo Preview Only
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setDetailOpp(null)}
                  className="rounded-full border border-theme px-4 py-2 text-xs text-ink-secondary"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
};
