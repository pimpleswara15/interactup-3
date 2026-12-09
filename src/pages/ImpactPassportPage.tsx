import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Award,
  Bookmark,
  Check,
  CheckCircle2,
  Copy,
  Edit3,
  FolderGit2,
  GitBranch,
  History,
  Plus,
  RotateCcw,
  Share2,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Swords,
  Trash2,
  Trophy,
} from 'lucide-react';
import { ARENA_CHALLENGES } from '../data/arenaData';
import { INTEREST_OPTIONS, MATCHABLE_CATALOG, SKILL_OPTIONS } from '../data/matchmakerData';
import { useYouthverse } from '../services/platformStore';
import { useSound } from '../services/soundStore';

export const ImpactPassportPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const isShareView = searchParams.get('view') === 'share';

  const {
    state,
    isCloudSynced,
    milestones,
    passportProgressPct,
    updateProfile,
    addActivity,
    removeActivity,
    addProject,
    removeProject,
    addAchievement,
    removeAchievement,
    toggleSaveOpportunity,
    resetLocalDemoData,
  } = useYouthverse();
  const { playCue } = useSound();

  const {
    profile,
    activities,
    projects,
    achievements,
    certificates,
    opportunityStatuses,
    challengeSubmissions,
  } = state;

  const [editingProfile, setEditingProfile] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  const [actTitle, setActTitle] = useState('');
  const [actCategory, setActCategory] = useState<
    'Workshop' | 'Competition' | 'Community' | 'Leadership' | 'Volunteering'
  >('Workshop');
  const [actDate, setActDate] = useState('');
  const [actNotes, setActNotes] = useState('');

  const [achTitle, setAchTitle] = useState('');
  const [achContext, setAchContext] = useState('');

  const [projTitle, setProjTitle] = useState('');
  const [projRole, setProjRole] = useState('');
  const [projLink, setProjLink] = useState('');
  const [projSummary, setProjSummary] = useState('');

  const completedChallenges = useMemo(() => {
    return Object.values(challengeSubmissions)
      .filter((s) => s.status === 'submitted')
      .map((sub) => ({
        sub,
        challenge: ARENA_CHALLENGES.find((c) => c.id === sub.challengeId),
      }));
  }, [challengeSubmissions]);

  const participationHistory = useMemo(() => {
    const items: { id: string; title: string; kind: string; status: string }[] = [];

    Object.entries(opportunityStatuses).forEach(([id, status]) => {
      const opp = MATCHABLE_CATALOG.find((m) => m.id === id);
      if (opp && (status === 'applied' || status === 'completed')) {
        items.push({
          id: `opp-${id}`,
          title: opp.title,
          kind: `UP! Match (${opp.kind})`,
          status: status === 'completed' ? 'Completed (Self-Tracked)' : 'Applied (Self-Tracked)',
        });
      }
    });

    Object.values(challengeSubmissions).forEach((sub) => {
      const ch = ARENA_CHALLENGES.find((c) => c.id === sub.challengeId);
      items.push({
        id: `ch-${sub.challengeId}`,
        title: ch?.title ?? sub.challengeId,
        kind: `Challenge Arena (${sub.mode === 'team' ? 'Team' : 'Solo'})`,
        status: sub.status === 'submitted' ? 'Submitted (Local Demo)' : 'Registered (Local Demo)',
      });
    });

    activities.forEach((a) => {
      items.push({
        id: a.id,
        title: a.title,
        kind: a.category,
        status: a.dateLabel || 'Self-Logged',
      });
    });

    return items;
  }, [opportunityStatuses, challengeSubmissions, activities]);

  const toggleSkill = (s: string) => {
    playCue('click');
    const next = profile.skills.includes(s)
      ? profile.skills.filter((x) => x !== s)
      : [...profile.skills, s];
    updateProfile({ skills: next });
  };

  const toggleInterest = (i: string) => {
    playCue('click');
    const next = profile.interests.includes(i)
      ? profile.interests.filter((x) => x !== i)
      : [...profile.interests, i];
    updateProfile({ interests: next });
  };

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (actTitle.trim().length < 2) {
      playCue('error');
      return;
    }
    playCue('achieve');
    addActivity({
      title: actTitle.trim(),
      category: actCategory,
      dateLabel: actDate.trim() || 'Self-Logged',
      notes: actNotes.trim(),
    });
    setActTitle('');
    setActDate('');
    setActNotes('');
  };

  const handleAddAchievement = (e: React.FormEvent) => {
    e.preventDefault();
    if (achTitle.trim().length < 2) {
      playCue('error');
      return;
    }
    playCue('achieve');
    addAchievement({
      title: achTitle.trim(),
      context: achContext.trim() || 'Personal milestone',
    });
    setAchTitle('');
    setAchContext('');
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (projTitle.trim().length < 2) {
      playCue('error');
      return;
    }
    playCue('save');
    addProject({
      title: projTitle.trim(),
      role: projRole.trim() || 'Contributor',
      link: projLink.trim(),
      summary: projSummary.trim(),
      source: 'Self-Logged',
    });
    setProjTitle('');
    setProjRole('');
    setProjLink('');
    setProjSummary('');
  };

  const copyShareSnapshot = async () => {
    const snapshot = [
      `INTERACTUP 3.0 — IMPACT PASSPORT (LOCAL PROTOTYPE)`,
      `Name: ${profile.name}`,
      `Stream: ${profile.stream} | Campus: ${profile.institution}`,
      `Career Goal: ${profile.careerGoal}`,
      `Skills: ${profile.skills.join(', ') || 'None added'}`,
      `Completed Challenges: ${completedChallenges.length} | Projects: ${projects.length} | Participation Records: ${participationHistory.length}`,
      `Verified Official Achievements: 0 (Requires Supabase backend verification)`,
      `Growth Milestones: ${passportProgressPct}% (${milestones.filter((m) => m.unlocked).length}/${milestones.length})`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(snapshot);
      playCue('save');
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    } catch {
      playCue('error');
      setCopiedShare(false);
    }
  };

  const trackedEntries = MATCHABLE_CATALOG.filter((item) => Boolean(opportunityStatuses[item.id]));

  return (
    <main className="min-h-screen pt-24 pb-28 md:pt-28 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Authenticity Notice */}
        <div className="mb-6 flex flex-col justify-between gap-3 rounded-2xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-xs text-amber-900 dark:text-amber-100 sm:flex-row sm:items-center">
          <div className="flex items-start gap-2 sm:items-center">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-300 sm:mt-0" />
            <span>
              <strong>Authentic Impact Passport:</strong> Entries are persisted locally and tagged{' '}
              <em>Self-Logged (Local Demo)</em>. No fake certificates or unverified achievements are
              generated.
            </span>
          </div>
          <button
            onClick={() => {
              playCue('click');
              resetLocalDemoData();
            }}
            className="inline-flex shrink-0 items-center gap-1 self-start rounded-full border border-amber-600/30 px-3 py-1 font-mono-tech text-[10px] uppercase hover:bg-amber-500/20 sm:self-auto"
          >
            <RotateCcw className="h-3 w-3" /> Reset Demo
          </button>
        </div>

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-theme pb-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-lime-accent">
              Impact Passport // Personal Growth Profile
            </span>
            <h1 className="mt-2 font-display text-3xl font-extrabold text-ink sm:text-5xl">
              {profile.name}
            </h1>
            <p className="mt-1 text-sm text-ink-secondary">
              {profile.stream} · {profile.institution} · Goal:{' '}
              <span className="font-semibold text-lime-accent">{profile.careerGoal}</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => {
                playCue('click');
                setEditingProfile((p) => !p);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-theme surface-card px-4 py-2 font-grotesk text-xs font-semibold text-ink hover:border-[#8657FF]"
            >
              <Edit3 className="h-3.5 w-3.5" />
              {editingProfile ? 'Done Editing' : 'Edit Profile'}
            </button>
            <button
              onClick={() => {
                playCue('nodeOpen');
                setSearchParams(isShareView ? {} : { view: 'share' });
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-grotesk text-xs font-bold transition ${
                isShareView
                  ? 'bg-[#C8FF45] text-[#080B18]'
                  : 'bg-[#8657FF] text-white'
              }`}
            >
              <Share2 className="h-3.5 w-3.5" />
              {isShareView ? 'Exit Shareable Profile' : 'Shareable Profile'}
            </button>
            <button
              onClick={copyShareSnapshot}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#84CC16]/45 bg-[#C8FF45]/20 px-4 py-2 font-grotesk text-xs font-semibold text-lime-accent"
            >
              {copiedShare ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedShare ? 'Snapshot Copied' : 'Copy Snapshot'}
            </button>
          </div>
        </div>

        {/* Shareable Profile View */}
        {isShareView ? (
          <section className="mx-auto mt-8 max-w-3xl glass-panel-lime rounded-3xl p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-theme pb-5">
              <div>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-lime-accent">
                  INTERACTUP 3.0 // SHAREABLE IMPACT PASSPORT
                </span>
                <h2 className="mt-1 font-display text-3xl font-extrabold text-ink">
                  {profile.name}
                </h2>
                <p className="text-sm text-ink-secondary">
                  {profile.stream} · {profile.institution}
                </p>
              </div>
              <div className="rounded-2xl border border-theme surface-input px-4 py-3 text-center">
                <p className="font-display text-2xl font-extrabold text-lime-accent">
                  {passportProgressPct}%
                </p>
                <p className="font-mono-tech text-[10px] text-ink-muted">MILESTONES</p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-ink-secondary">{profile.bio}</p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl border border-theme surface-input p-3.5">
                <p className="font-mono-tech text-[10px] text-ink-muted">SKILLS</p>
                <p className="mt-1 font-display text-2xl font-bold text-ink">
                  {profile.skills.length}
                </p>
              </div>
              <div className="rounded-2xl border border-theme surface-input p-3.5">
                <p className="font-mono-tech text-[10px] text-ink-muted">PROJECTS</p>
                <p className="mt-1 font-display text-2xl font-bold text-ink">
                  {projects.length}
                </p>
              </div>
              <div className="rounded-2xl border border-theme surface-input p-3.5">
                <p className="font-mono-tech text-[10px] text-ink-muted">CHALLENGES</p>
                <p className="mt-1 font-display text-2xl font-bold text-ink">
                  {completedChallenges.length}
                </p>
              </div>
              <div className="rounded-2xl border border-theme surface-input p-3.5">
                <p className="font-mono-tech text-[10px] text-ink-muted">VERIFIED BADGES</p>
                <p className="mt-1 font-display text-2xl font-bold text-ink">0</p>
              </div>
            </div>

            <div className="mt-6">
              <p className="font-mono-tech text-[10px] uppercase tracking-wider text-ink-muted">
                Skills &amp; Career Focus ({profile.careerGoal})
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {profile.skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-[#C8FF45] px-3 py-1 text-xs font-bold text-[#080B18]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-6 border-t border-theme pt-4 font-mono-tech text-[10px] text-ink-muted">
              STATUS: SELF-REPORTED LOCAL PROTOTYPE · NO FABRICATED CERTIFICATES
            </p>
          </section>
        ) : (
          <>
            {editingProfile && (
              <section className="mt-6 surface-card rounded-3xl border border-[#84CC16] p-6">
                <h2 className="font-display text-xl font-bold text-ink">Update Identity</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs text-ink-muted">Display Name</label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => updateProfile({ name: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-theme surface-input px-3 py-2 text-sm focus:border-[#8657FF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-ink-muted">Academic Stream / Role</label>
                    <input
                      type="text"
                      value={profile.stream}
                      onChange={(e) => updateProfile({ stream: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-theme surface-input px-3 py-2 text-sm focus:border-[#8657FF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-ink-muted">College / Institution</label>
                    <input
                      type="text"
                      value={profile.institution}
                      onChange={(e) => updateProfile({ institution: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-theme surface-input px-3 py-2 text-sm focus:border-[#8657FF] focus:outline-none"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block text-xs text-ink-muted">Short Bio</label>
                  <textarea
                    rows={2}
                    value={profile.bio}
                    onChange={(e) => updateProfile({ bio: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-theme surface-input px-3 py-2 text-sm focus:border-[#8657FF] focus:outline-none"
                  />
                </div>
              </section>
            )}

            {/* Top Grid: Growth Milestones + Skills + Verified Achievements Status */}
            <section className="mt-8 grid gap-6 lg:grid-cols-12">
              {/* Growth Milestones */}
              <div className="glass-panel-lime rounded-3xl p-6 lg:col-span-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[11px] uppercase tracking-wider text-lime-accent">
                    GROWTH MILESTONES
                  </span>
                  <span className="font-display text-2xl font-extrabold text-lime-accent">
                    {passportProgressPct}%
                  </span>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#84CC16] via-[#C8FF45] to-[#8657FF] transition-all duration-500"
                    style={{ width: `${passportProgressPct}%` }}
                  />
                </div>

                <ul className="mt-5 space-y-2.5">
                  {milestones.map((ms) => (
                    <li
                      key={ms.id}
                      className={`flex items-start gap-3 rounded-2xl border p-3 ${
                        ms.unlocked
                          ? 'border-[#84CC16]/50 bg-[#C8FF45]/15'
                          : 'border-theme surface-input opacity-70'
                      }`}
                    >
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          ms.unlocked ? 'text-lime-accent' : 'text-ink-muted'
                        }`}
                      />
                      <div>
                        <p className="text-xs font-bold text-ink">{ms.title}</p>
                        <p className="text-[11px] text-ink-secondary">{ms.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Skills + Official Verified Achievements Container + Tracked Opportunities */}
              <div className="space-y-6 lg:col-span-7">
                <div className="surface-card rounded-3xl border p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-display text-xl font-bold text-ink">
                      Skills &amp; Interests (Synced with Career Graph)
                    </h2>
                    <Link
                      to="/skill-gap"
                      onClick={() => playCue('navigate')}
                      className="inline-flex items-center gap-1 font-grotesk text-xs font-semibold text-lime-accent hover:underline"
                    >
                      <GitBranch className="h-3.5 w-3.5" /> Skill Gap Finder →
                    </Link>
                  </div>

                  <p className="mt-3 font-mono-tech text-[10px] uppercase tracking-wider text-ink-muted">
                    Skills (Tap to toggle)
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {SKILL_OPTIONS.map((s) => {
                      const active = profile.skills.includes(s);
                      return (
                        <button
                          key={s}
                          onClick={() => toggleSkill(s)}
                          className={`rounded-full border px-3 py-1 text-xs transition ${
                            active
                              ? 'border-[#84CC16] bg-[#C8FF45] font-bold text-[#080B18]'
                              : 'border-theme surface-input text-ink-secondary hover:text-ink'
                          }`}
                        >
                          {s}
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-4 font-mono-tech text-[10px] uppercase tracking-wider text-ink-muted">
                    Interests
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {INTEREST_OPTIONS.map((i) => {
                      const active = profile.interests.includes(i);
                      return (
                        <button
                          key={i}
                          onClick={() => toggleInterest(i)}
                          className={`rounded-full border px-3 py-1 text-xs transition ${
                            active
                              ? 'border-[#8657FF] bg-[#8657FF] font-semibold text-white'
                              : 'border-theme surface-input text-ink-secondary hover:text-ink'
                          }`}
                        >
                          {i}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Verified Achievements & Certificates (Strict Authenticity Guard) */}
                <div className="surface-card rounded-3xl border p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="h-5 w-5 text-lime-accent" />
                      <h2 className="font-display text-xl font-bold text-ink">
                        Verified Certificates &amp; Achievements
                      </h2>
                    </div>
                    <span className="rounded-full border border-theme surface-input px-3 py-1 font-mono-tech text-[10px] text-ink-muted">
                      {certificates.filter((c) => c.status === 'issued').length} ISSUED{' '}
                      {isCloudSynced ? '· CLOUD' : 'LOCALLY'}
                    </span>
                  </div>
                  {certificates.filter((c) => c.status === 'issued').length === 0 ? (
                    <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                      Official InteractUp certificates and verified participation badges will appear
                      here once issued by InteractUp administrators via Supabase verification.
                      Self-logged personal milestones can be recorded below.
                    </p>
                  ) : (
                    <div className="mt-3 space-y-2">
                      {certificates
                        .filter((c) => c.status === 'issued')
                        .map((cert) => (
                          <div
                            key={cert.id}
                            className="flex items-center justify-between rounded-2xl border border-[#84CC16]/45 bg-[#C8FF45]/15 p-3 text-xs"
                          >
                            <div>
                              <p className="font-bold text-ink">{cert.title}</p>
                              <p className="font-mono-tech text-[10px] text-lime-accent">
                                CODE: {cert.certificateCode}
                              </p>
                            </div>
                            <span className="rounded-full bg-[#C8FF45] px-2.5 py-0.5 font-mono-tech text-[9px] font-bold text-[#080B18]">
                              VERIFIED
                            </span>
                          </div>
                        ))}
                    </div>
                  )}
                </div>

                {/* Tracked Opportunities */}
                <div className="surface-card rounded-3xl border p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bookmark className="h-4 w-4 text-lime-accent" />
                      <h2 className="font-display text-xl font-bold text-ink">
                        Tracked Opportunities ({trackedEntries.length})
                      </h2>
                    </div>
                    <Link
                      to="/matchmaker"
                      onClick={() => playCue('navigate')}
                      className="text-xs font-semibold text-lime-accent hover:underline"
                    >
                      UP! Match →
                    </Link>
                  </div>

                  {trackedEntries.length === 0 ? (
                    <p className="mt-3 text-xs text-ink-muted">
                      No saved, applied, or completed opportunities yet.
                    </p>
                  ) : (
                    <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                      {trackedEntries.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between rounded-2xl border border-theme surface-input px-3.5 py-2.5"
                        >
                          <div className="min-w-0 pr-2">
                            <p className="truncate text-xs font-bold text-ink">{item.title}</p>
                            <p className="font-mono-tech text-[10px] uppercase text-lime-accent">
                              {opportunityStatuses[item.id]} · {item.kind}
                            </p>
                          </div>
                          <button
                            onClick={() => {
                              playCue('click');
                              toggleSaveOpportunity(item.id);
                            }}
                            aria-label={`Remove ${item.title}`}
                            className="shrink-0 text-ink-muted hover:text-rose-500"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Completed Challenges & Participation History */}
            <section className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="surface-card rounded-3xl border p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Swords className="h-5 w-5 text-[#8657FF]" />
                    <h2 className="font-display text-xl font-bold text-ink">
                      Completed Challenges ({completedChallenges.length})
                    </h2>
                  </div>
                  <Link
                    to="/arena"
                    onClick={() => playCue('navigate')}
                    className="text-xs font-semibold text-lime-accent hover:underline"
                  >
                    Challenge Arena →
                  </Link>
                </div>

                {completedChallenges.length === 0 ? (
                  <p className="mt-3 text-xs text-ink-muted">
                    No challenges submitted yet. Enter Challenge Arena to join a brief and submit a
                    solution.
                  </p>
                ) : (
                  <div className="mt-4 space-y-2.5">
                    {completedChallenges.map(({ sub, challenge }) => (
                      <div
                        key={sub.challengeId}
                        className="rounded-2xl border border-theme surface-input p-3.5"
                      >
                        <span className="font-mono-tech text-[9px] uppercase text-lime-accent">
                          SUBMITTED (LOCAL DEMO) · {sub.mode.toUpperCase()}
                        </span>
                        <p className="mt-0.5 text-sm font-bold text-ink">
                          {sub.projectTitle || challenge?.title}
                        </p>
                        <p className="text-[11px] text-ink-muted">
                          Challenge: {challenge?.title ?? sub.challengeId}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="surface-card rounded-3xl border p-6">
                <div className="flex items-center gap-2">
                  <History className="h-5 w-5 text-sky-500" />
                  <h2 className="font-display text-xl font-bold text-ink">
                    Participation History ({participationHistory.length})
                  </h2>
                </div>

                {participationHistory.length === 0 ? (
                  <p className="mt-3 text-xs text-ink-muted">
                    Participation history populates automatically as you apply to opportunities,
                    join challenges, or log activities below.
                  </p>
                ) : (
                  <div className="mt-4 space-y-2">
                    {participationHistory.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-2 rounded-2xl border border-theme surface-input px-3.5 py-2.5"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-ink">{item.title}</p>
                          <p className="font-mono-tech text-[10px] text-ink-muted">{item.kind}</p>
                        </div>
                        <span className="shrink-0 rounded-full border border-theme px-2.5 py-0.5 font-mono-tech text-[9px] uppercase text-lime-accent">
                          {item.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* Activities, Projects, Self-Logged Achievements */}
            <section className="mt-8 grid gap-6 lg:grid-cols-3">
              {/* Activities */}
              <div className="surface-card rounded-3xl border p-6">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-lime-accent" />
                  <h2 className="font-display text-xl font-bold text-ink">Log Activity</h2>
                </div>
                <form onSubmit={handleAddActivity} className="mt-4 space-y-2.5">
                  <input
                    type="text"
                    value={actTitle}
                    onChange={(e) => setActTitle(e.target.value)}
                    placeholder="Activity title (e.g., Public Speaking Circle)"
                    className="w-full rounded-xl border border-theme surface-input px-3 py-2 text-xs focus:border-[#8657FF] focus:outline-none"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={actCategory}
                      onChange={(e) =>
                        setActCategory(
                          e.target.value as
                            | 'Workshop'
                            | 'Competition'
                            | 'Community'
                            | 'Leadership'
                            | 'Volunteering'
                        )
                      }
                      className="rounded-xl border border-theme surface-input px-2.5 py-2 text-xs focus:border-[#8657FF] focus:outline-none"
                    >
                      <option value="Workshop">Workshop</option>
                      <option value="Competition">Competition</option>
                      <option value="Community">Community</option>
                      <option value="Leadership">Leadership</option>
                      <option value="Volunteering">Volunteering</option>
                    </select>
                    <input
                      type="text"
                      value={actDate}
                      onChange={(e) => setActDate(e.target.value)}
                      placeholder="Month / Year"
                      className="rounded-xl border border-theme surface-input px-3 py-2 text-xs focus:border-[#8657FF] focus:outline-none"
                    />
                  </div>
                  <input
                    type="text"
                    value={actNotes}
                    onChange={(e) => setActNotes(e.target.value)}
                    placeholder="Key takeaway (optional)"
                    className="w-full rounded-xl border border-theme surface-input px-3 py-2 text-xs focus:border-[#8657FF] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#C8FF45] py-2 font-grotesk text-xs font-bold uppercase text-[#080B18]"
                  >
                    <Plus className="h-3.5 w-3.5" /> Log Activity
                  </button>
                </form>

                <div className="mt-4 space-y-2.5">
                  {activities.map((a) => (
                    <div
                      key={a.id}
                      className="rounded-2xl border border-theme surface-input p-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="font-mono-tech text-[9px] uppercase text-lime-accent">
                            {a.category} · {a.verificationStatus}
                          </span>
                          <p className="mt-0.5 text-xs font-bold text-ink">{a.title}</p>
                        </div>
                        <button
                          onClick={() => {
                            playCue('click');
                            removeActivity(a.id);
                          }}
                          aria-label="Remove activity"
                          className="text-ink-muted hover:text-rose-500"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div className="surface-card rounded-3xl border p-6">
                <div className="flex items-center gap-2">
                  <FolderGit2 className="h-5 w-5 text-sky-500" />
                  <h2 className="font-display text-xl font-bold text-ink">Projects</h2>
                </div>
                <form onSubmit={handleAddProject} className="mt-4 space-y-2.5">
                  <input
                    type="text"
                    value={projTitle}
                    onChange={(e) => setProjTitle(e.target.value)}
                    placeholder="Project title"
                    className="w-full rounded-xl border border-theme surface-input px-3 py-2 text-xs focus:border-[#8657FF] focus:outline-none"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={projRole}
                      onChange={(e) => setProjRole(e.target.value)}
                      placeholder="Your role"
                      className="rounded-xl border border-theme surface-input px-3 py-2 text-xs focus:border-[#8657FF] focus:outline-none"
                    />
                    <input
                      type="url"
                      value={projLink}
                      onChange={(e) => setProjLink(e.target.value)}
                      placeholder="URL (optional)"
                      className="rounded-xl border border-theme surface-input px-3 py-2 text-xs focus:border-[#8657FF] focus:outline-none"
                    />
                  </div>
                  <input
                    type="text"
                    value={projSummary}
                    onChange={(e) => setProjSummary(e.target.value)}
                    placeholder="Short summary"
                    className="w-full rounded-xl border border-theme surface-input px-3 py-2 text-xs focus:border-[#8657FF] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-sky-500/40 bg-sky-500/15 py-2 font-grotesk text-xs font-bold uppercase text-sky-700 dark:text-sky-300"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Project
                  </button>
                </form>

                <div className="mt-4 space-y-2.5">
                  {projects.map((p) => (
                    <div
                      key={p.id}
                      className="rounded-2xl border border-theme surface-input p-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="font-mono-tech text-[9px] uppercase text-sky-600 dark:text-sky-300">
                            {p.source} · {p.role}
                          </span>
                          <p className="mt-0.5 text-xs font-bold text-ink">{p.title}</p>
                        </div>
                        <button
                          onClick={() => {
                            playCue('click');
                            removeProject(p.id);
                          }}
                          aria-label="Remove project"
                          className="text-ink-muted hover:text-rose-500"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Self-Logged Milestones */}
              <div className="surface-card rounded-3xl border p-6">
                <div className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-[#8657FF]" />
                  <h2 className="font-display text-xl font-bold text-ink">
                    Personal Achievements
                  </h2>
                </div>
                <form onSubmit={handleAddAchievement} className="mt-4 space-y-2.5">
                  <input
                    type="text"
                    value={achTitle}
                    onChange={(e) => setAchTitle(e.target.value)}
                    placeholder="Self-logged milestone title"
                    className="w-full rounded-xl border border-theme surface-input px-3 py-2 text-xs focus:border-[#8657FF] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={achContext}
                    onChange={(e) => setAchContext(e.target.value)}
                    placeholder="Context / event"
                    className="w-full rounded-xl border border-theme surface-input px-3 py-2 text-xs focus:border-[#8657FF] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#8657FF] py-2 font-grotesk text-xs font-bold uppercase text-white"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Self-Logged Note
                  </button>
                </form>

                <div className="mt-4 space-y-2.5">
                  {achievements.map((a) => (
                    <div
                      key={a.id}
                      className="rounded-2xl border border-theme surface-input p-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="inline-flex items-center gap-1 font-mono-tech text-[9px] uppercase text-violet-700 dark:text-purple-300">
                            <Award className="h-3 w-3" /> {a.verificationStatus}
                          </span>
                          <p className="mt-0.5 text-xs font-bold text-ink">{a.title}</p>
                        </div>
                        <button
                          onClick={() => {
                            playCue('click');
                            removeAchievement(a.id);
                          }}
                          aria-label="Remove achievement"
                          className="text-ink-muted hover:text-rose-500"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
};
