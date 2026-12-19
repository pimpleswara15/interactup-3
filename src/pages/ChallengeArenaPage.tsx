import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  FlaskConical,
  Plus,
  Search,
  Send,
  Swords,
  Trash2,
  User,
  Users,
  X,
} from 'lucide-react';
import {
  ARENA_CATEGORIES,
  ARENA_CHALLENGES,
  ArenaChallenge,
  ChallengeCategory,
} from '../data/arenaData';
import { ChallengeSubmission, useYouthverse } from '../services/platformStore';
import { useSound } from '../services/soundStore';

export const ChallengeArenaPage: React.FC = () => {
  const { state, upsertChallengeSubmission, withdrawChallengeSubmission } = useYouthverse();
  const { playCue } = useSound();
  const [selectedCategory, setSelectedCategory] = useState<ChallengeCategory>('All');
  const [search, setSearch] = useState('');
  const [activeChallenge, setActiveChallenge] = useState<ArenaChallenge | null>(null);

  const [mode, setMode] = useState<'solo' | 'team'>('solo');
  const [teamName, setTeamName] = useState('');
  const [teamMembers, setTeamMembers] = useState<string[]>(['']);
  const [projectTitle, setProjectTitle] = useState('');
  const [projectUrl, setProjectUrl] = useState('');
  const [summary, setSummary] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const openChallengeWorkspace = (challenge: ArenaChallenge) => {
    playCue('nodeOpen');
    const existing = state.challengeSubmissions[challenge.id];
    if (existing) {
      setMode(existing.mode);
      setTeamName(existing.teamName);
      setTeamMembers(existing.teamMembers.length > 0 ? existing.teamMembers : ['']);
      setProjectTitle(existing.projectTitle);
      setProjectUrl(existing.projectUrl);
      setSummary(existing.summary);
    } else {
      setMode(challenge.teamFormat === 'Solo' ? 'solo' : 'team');
      setTeamName('');
      setTeamMembers(['']);
      setProjectTitle('');
      setProjectUrl('');
      setSummary('');
    }
    setFormError(null);
    setActiveChallenge(challenge);
  };

  const filteredChallenges = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ARENA_CHALLENGES.filter((c) => {
      if (selectedCategory !== 'All' && c.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, search]);

  const handleSaveParticipation = (status: 'registered' | 'submitted') => {
    if (!activeChallenge) return;

    if (mode === 'team' && teamName.trim().length < 2) {
      playCue('error');
      setFormError('Please enter a team name for team participation.');
      return;
    }

    if (status === 'submitted') {
      if (projectTitle.trim().length < 3) {
        playCue('error');
        setFormError('Please provide a project or submission title (at least 3 characters).');
        return;
      }
      if (summary.trim().length < 15) {
        playCue('error');
        setFormError('Please share a concise solution summary (at least 15 characters).');
        return;
      }
    }

    playCue(status === 'submitted' ? 'complete' : 'save');
    setFormError(null);
    const cleanedMembers = teamMembers.map((m) => m.trim()).filter(Boolean);

    const payload: ChallengeSubmission = {
      challengeId: activeChallenge.id,
      mode,
      teamName: mode === 'team' ? teamName.trim() : '',
      teamMembers: mode === 'team' ? cleanedMembers : [],
      projectTitle: projectTitle.trim(),
      projectUrl: projectUrl.trim(),
      summary: summary.trim(),
      status,
      updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    upsertChallengeSubmission(payload, true);
  };

  const activeSub = activeChallenge
    ? state.challengeSubmissions[activeChallenge.id]
    : undefined;

  return (
    <main className="min-h-screen pt-24 pb-28 md:pt-28 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-theme pb-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#84CC16]/45 bg-[#C8FF00]/20 px-3 py-1 font-mono-tech text-[11px] uppercase tracking-wider text-lime-accent">
              <Swords className="h-3.5 w-3.5" />
              Challenge Arena // Real-World Execution
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-5xl">
              SOLVE. SHIP. DEFEND YOUR THINKING.
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-ink-secondary">
              Explore verified challenge formats alongside clearly labelled interactive demo
              briefs. Form a squad, submit prototype links locally, and sync shipped work straight
              to your Impact Passport.
            </p>
          </div>

          <div className="surface-card rounded-2xl border px-4 py-3 text-xs">
            <span className="font-mono-tech text-[10px] uppercase text-ink-muted">
              ACTIVE IN ARENA (LOCAL PROTOTYPE)
            </span>
            <p className="mt-0.5 font-display text-lg font-bold text-lime-accent">
              {Object.keys(state.challengeSubmissions).length} Challenge(s) Joined
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {ARENA_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  playCue('click');
                  setSelectedCategory(cat);
                }}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 font-grotesk text-xs font-semibold transition ${
                  selectedCategory === cat
                    ? 'border-[#84CC16] bg-[#C8FF00] text-[#050814]'
                    : 'border-theme surface-card text-ink-secondary hover:text-ink'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search challenges..."
              className="w-full rounded-full border border-theme surface-input py-2 pl-10 pr-4 text-xs placeholder-slate-400 focus:border-[#7C3AED] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredChallenges.map((challenge) => {
            const sub = state.challengeSubmissions[challenge.id];
            const isVerified = challenge.authenticity === 'verified-format';

            return (
              <article
                key={challenge.id}
                className={`surface-card flex flex-col justify-between rounded-3xl border p-6 transition ${
                  isVerified ? 'hover:border-[#84CC16]' : 'border-violet-400/35'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider text-ink-muted">
                      {challenge.category}
                    </span>
                    {sub && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono-tech text-[9px] uppercase ${
                          sub.status === 'submitted'
                            ? 'bg-[#C8FF00] font-bold text-[#050814]'
                            : 'bg-sky-500/20 text-sky-700 dark:text-sky-300'
                        }`}
                      >
                        {sub.status === 'submitted'
                          ? 'Submitted (Local)'
                          : 'Registered (Local)'}
                      </span>
                    )}
                  </div>

                  <div className="mt-2.5">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono-tech text-[9px] uppercase ${
                        isVerified
                          ? 'bg-[#C8FF00]/20 text-lime-accent'
                          : 'bg-[#7C3AED]/15 text-violet-700 dark:text-purple-200'
                      }`}
                    >
                      {isVerified ? (
                        <CheckCircle2 className="h-2.5 w-2.5" />
                      ) : (
                        <FlaskConical className="h-2.5 w-2.5" />
                      )}
                      {challenge.badgeLabel}
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-xl font-bold text-ink">
                    {challenge.title}
                  </h2>
                  <p className="mt-1 font-mono-tech text-[11px] text-ink-muted">
                    {challenge.teamFormat} · {challenge.durationNote}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {challenge.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-theme pt-4">
                  <button
                    onClick={() => openChallengeWorkspace(challenge)}
                    className="rounded-full bg-[#C8FF00] px-4 py-2 font-grotesk text-xs font-bold uppercase tracking-wider text-[#050814] transition hover:bg-[#dcff66]"
                  >
                    {sub ? 'Manage Submission' : 'Enter Arena'}
                  </button>
                  {challenge.officialReference && (
                    <a
                      href={challenge.officialReference}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-ink-muted hover:text-ink"
                    >
                      Official Portal <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Challenge Workspace Modal */}
      <AnimatePresence>
        {activeChallenge && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="arena-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                playCue('click');
                setActiveChallenge(null);
              }}
              className="fixed inset-0 bg-slate-900/60 dark:bg-[#02040B]/88 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.97 }}
              className="glass-panel-lime relative z-10 max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-3xl p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:p-8 sm:pb-8"
            >
              <button
                onClick={() => {
                  playCue('click');
                  setActiveChallenge(null);
                }}
                aria-label="Close challenge workspace"
                className="sticky float-right top-0 rounded-full border border-theme surface-card p-2 text-ink-secondary hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-lime-accent">
                {activeChallenge.badgeLabel}
              </span>
              <h2
                id="arena-modal-title"
                className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl"
              >
                {activeChallenge.title}
              </h2>

              <div className="mt-4 rounded-2xl border border-theme surface-input p-4">
                <p className="font-mono-tech text-[10px] uppercase tracking-wider text-ink-muted">
                  CHALLENGE BRIEF
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {activeChallenge.brief}
                </p>
                <ul className="mt-3 space-y-1 text-xs text-ink-secondary">
                  {activeChallenge.deliverables.map((d) => (
                    <li key={d}>• {d}</li>
                  ))}
                </ul>
              </div>

              {activeSub && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#84CC16]/45 bg-[#C8FF00]/15 px-4 py-3 text-xs">
                  <span className="font-semibold text-lime-accent">
                    Status: {activeSub.status.toUpperCase()} (Saved locally at {activeSub.updatedAt})
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      playCue('click');
                      withdrawChallengeSubmission(activeChallenge.id);
                    }}
                    className="text-rose-600 dark:text-rose-300 hover:underline"
                  >
                    Withdraw Entry
                  </button>
                </div>
              )}

              <div className="mt-5">
                <p className="font-mono-tech text-[10px] uppercase tracking-wider text-ink-muted">
                  Participation Mode
                </p>
                <div className="mt-2 flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      playCue('click');
                      setMode('solo');
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                      mode === 'solo'
                        ? 'border-[#84CC16] bg-[#C8FF00] text-[#050814]'
                        : 'border-theme text-ink-secondary'
                    }`}
                  >
                    <User className="h-3.5 w-3.5" /> Solo
                  </button>
                  {activeChallenge.teamFormat !== 'Solo' && (
                    <button
                      type="button"
                      onClick={() => {
                        playCue('click');
                        setMode('team');
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                        mode === 'team'
                          ? 'border-[#84CC16] bg-[#C8FF00] text-[#050814]'
                          : 'border-theme text-ink-secondary'
                      }`}
                    >
                      <Users className="h-3.5 w-3.5" /> Team Squad
                    </button>
                  )}
                </div>
              </div>

              {mode === 'team' && (
                <div className="mt-4 space-y-3 rounded-2xl border border-theme surface-input p-4">
                  <div>
                    <label className="block text-xs text-ink-secondary">Team Name *</label>
                    <input
                      type="text"
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                      placeholder="e.g., Campus Builders"
                      className="mt-1 w-full rounded-xl border border-theme surface-card px-3 py-2 text-xs text-ink focus:border-[#7C3AED] focus:outline-none"
                    />
                  </div>
                  <div>
                    <div className="flex items-center justify-between">
                      <label className="text-xs text-ink-secondary">Teammates (Optional)</label>
                      <button
                        type="button"
                        onClick={() => {
                          playCue('click');
                          setTeamMembers((prev) => [...prev, '']);
                        }}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-lime-accent"
                      >
                        <Plus className="h-3 w-3" /> Add Member
                      </button>
                    </div>
                    <div className="mt-2 space-y-2">
                      {teamMembers.map((member, idx) => (
                        <div key={idx} className="flex gap-2">
                          <input
                            type="text"
                            value={member}
                            onChange={(e) => {
                              const copy = [...teamMembers];
                              copy[idx] = e.target.value;
                              setTeamMembers(copy);
                            }}
                            placeholder={`Teammate ${idx + 1} name`}
                            className="w-full rounded-xl border border-theme surface-card px-3 py-2 text-xs text-ink focus:border-[#7C3AED] focus:outline-none"
                          />
                          {teamMembers.length > 1 && (
                            <button
                              type="button"
                              onClick={() => {
                                playCue('click');
                                setTeamMembers((prev) => prev.filter((_, i) => i !== idx));
                              }}
                              aria-label="Remove teammate"
                              className="rounded-xl border border-theme px-2.5 text-ink-muted hover:text-rose-500"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-4 space-y-3">
                <div>
                  <label className="block text-xs text-ink-secondary">
                    Project / Solution Title
                  </label>
                  <input
                    type="text"
                    value={projectTitle}
                    onChange={(e) => setProjectTitle(e.target.value)}
                    placeholder="Title of your submission"
                    className="mt-1 w-full rounded-xl border border-theme surface-input px-3 py-2 text-xs text-ink focus:border-[#7C3AED] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-ink-secondary">
                    Prototype / GitHub / Deck URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={projectUrl}
                    onChange={(e) => setProjectUrl(e.target.value)}
                    placeholder="https://..."
                    className="mt-1 w-full rounded-xl border border-theme surface-input px-3 py-2 text-xs text-ink focus:border-[#7C3AED] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-ink-secondary">
                    Executive Summary &amp; Approach
                  </label>
                  <textarea
                    rows={3}
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="Explain what you built or proposed..."
                    className="mt-1 w-full rounded-xl border border-theme surface-input px-3 py-2 text-xs text-ink focus:border-[#7C3AED] focus:outline-none"
                  />
                </div>
              </div>

              {formError && (
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-rose-500 dark:text-rose-400">
                  <AlertCircle className="h-3.5 w-3.5" /> {formError}
                </p>
              )}

              <p className="mt-4 font-mono-tech text-[10px] text-ink-muted">
                NOTE: Submissions are saved locally in your browser prototype and synced to your
                Impact Passport — not sent to a remote server yet.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleSaveParticipation('registered')}
                  className="rounded-full border border-theme surface-card px-5 py-2.5 font-grotesk text-xs font-semibold text-ink hover:border-[#7C3AED]"
                >
                  Save Registration (Local)
                </button>
                <button
                  type="button"
                  onClick={() => handleSaveParticipation('submitted')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C8FF00] px-5 py-2.5 font-grotesk text-xs font-bold uppercase text-[#050814]"
                >
                  <Send className="h-3.5 w-3.5" />
                  Submit &amp; Sync to Passport
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
};
