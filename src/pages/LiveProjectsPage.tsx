import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, FlaskConical, Layers3, X } from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/ecosystemData';
import { useSound } from '../services/soundStore';

interface ProjectTrack {
  id: string;
  title: string;
  tag: string;
  isSample: boolean;
  summary: string;
  deliverables: string[];
  participants: string;
}

const PROJECT_TRACKS: ProjectTrack[] = [
  {
    id: 'proj-delhi-market',
    title: 'Live Market Execution & Consumer Field Challenges',
    tag: 'VERIFIED IMMERSION TRACK',
    isSample: false,
    summary:
      'Embedded inside InteractUp’s University Immersion Program in New Delhi, student teams tackle real-world market challenges, gather primary insights, and defend strategic recommendations.',
    deliverables: [
      'On-ground field observation & rapid market research',
      'Structured strategic pitch & crisis debrief',
      'Behavioral evaluation by industry facilitators',
    ],
    participants: 'Management, Engineering, Law & Liberal Arts cohorts',
  },
  {
    id: 'proj-nexus-web',
    title: 'InteractUp Nexus: Digital Product & Web Reimagination',
    tag: 'VERIFIED HACKATHON TRACK',
    isSample: false,
    summary:
      'Multidisciplinary student teams design, architect, and ship complete web experiences and software solutions in national hackathon sprints.',
    deliverables: [
      'Original UI/UX systems & interactive web architecture',
      'Live working deployment & technical walkthrough',
    ],
    participants: 'Developers, Designers & Product Strategists',
  },
  {
    id: 'proj-sample-brand',
    title: 'Sample Template: Industry GTM & Brand Positioning Sprint',
    tag: 'SAMPLE INTERFACE TEMPLATE',
    isSample: true,
    summary:
      'Illustrative template demonstrating how corporate partners can commission 4-week multidisciplinary student squads to explore go-to-market angles.',
    deliverables: [
      'Clearly marked sample template — no fabricated client name',
      'Ready to activate with verified partner problem statements',
    ],
    participants: 'Cross-stream student squads + Industry Mentor',
  },
];

export const LiveProjectsPage: React.FC = () => {
  const { playCue } = useSound();
  const [activeTrack, setActiveTrack] = useState<ProjectTrack | null>(null);

  return (
    <main className="min-h-screen pt-24 pb-28 md:pt-28 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-lime-accent">
          Live Projects &amp; Real Execution
        </span>
        <h1 className="mt-3 max-w-4xl font-display text-4xl font-extrabold text-ink sm:text-6xl">
          REPLACE HYPOTHETICAL CASE STUDIES WITH LIVE EXECUTION.
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-secondary">
          InteractUp connects students across streams with hands-on market challenges, product
          reimagination sprints, and collaborative problem-solving alongside mentors.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PROJECT_TRACKS.map((track) => (
            <article
              key={track.id}
              className={`surface-card flex flex-col justify-between rounded-3xl border p-6 ${
                track.isSample ? 'border-violet-400/35' : ''
              }`}
            >
              <div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono-tech text-[10px] uppercase tracking-wider ${
                    track.isSample
                      ? 'bg-[#7C3AED]/15 text-violet-700 dark:text-purple-200'
                      : 'bg-[#C8FF00]/20 text-lime-accent'
                  }`}
                >
                  {track.isSample ? (
                    <FlaskConical className="h-3 w-3" />
                  ) : (
                    <CheckCircle2 className="h-3 w-3" />
                  )}
                  {track.tag}
                </span>
                <h2 className="mt-4 font-display text-xl font-bold text-ink">{track.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">{track.summary}</p>
              </div>

              <div className="mt-6 border-t border-theme pt-4">
                <button
                  onClick={() => {
                    playCue('nodeOpen');
                    setActiveTrack(track);
                  }}
                  className="inline-flex items-center gap-1.5 font-grotesk text-xs font-bold uppercase tracking-wider text-lime-accent hover:underline"
                >
                  Inspect Project Structure <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="surface-card mt-14 flex flex-wrap items-center justify-between gap-4 rounded-3xl border p-7">
          <div className="flex items-center gap-3">
            <Layers3 className="h-6 w-6 text-lime-accent" />
            <div>
              <h2 className="font-display text-xl font-bold text-ink">
                Want to propose a live industry project?
              </h2>
              <p className="text-sm text-ink-muted">
                Companies and founders can submit real problem statements via our partnership desk.
              </p>
            </div>
          </div>
          <Link
            to="/contact?topic=company"
            onClick={() => playCue('navigate')}
            className="rounded-full bg-[#C8FF00] px-5 py-2.5 font-grotesk text-xs font-bold uppercase tracking-wider text-[#050814]"
          >
            Propose a Project Brief
          </Link>
        </div>
      </div>

      <AnimatePresence>
        {activeTrack && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                playCue('click');
                setActiveTrack(null);
              }}
              className="fixed inset-0 bg-slate-900/60 dark:bg-[#02040B]/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="glass-panel-lime relative z-10 max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-3xl p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:p-8 sm:pb-8"
            >
              <button
                onClick={() => {
                  playCue('click');
                  setActiveTrack(null);
                }}
                aria-label="Close project detail"
                className="absolute right-5 top-5 rounded-full border border-theme surface-card p-2 text-ink-secondary hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-lime-accent">
                {activeTrack.tag}
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-ink">
                {activeTrack.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{activeTrack.summary}</p>
              <div className="mt-4 rounded-2xl border border-theme surface-input p-4">
                <p className="font-mono-tech text-[10px] uppercase text-ink-muted">
                  SQUAD PROFILE: {activeTrack.participants}
                </p>
                <ul className="mt-3 space-y-1.5 text-xs text-ink-secondary">
                  {activeTrack.deliverables.map((d) => (
                    <li key={d}>• {d}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 flex justify-end gap-3">
                <a
                  href={OFFICIAL_LINKS.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#C8FF00] px-5 py-2.5 font-grotesk text-xs font-bold uppercase text-[#050814]"
                >
                  Check interactup.in
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
};
