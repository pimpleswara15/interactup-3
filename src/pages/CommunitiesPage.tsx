import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, Mic2, Sparkles, Users } from 'lucide-react';
import { MULTIDISCIPLINARY_STREAMS, OFFICIAL_LINKS } from '../data/ecosystemData';
import { useSound } from '../services/soundStore';

export const CommunitiesPage: React.FC = () => {
  const { playCue } = useSound();

  return (
    <main className="min-h-screen pt-24 pb-28 md:pt-28 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-lime-accent">
          Communities &amp; Peer Circles
        </span>
        <h1 className="mt-3 max-w-4xl font-display text-4xl font-extrabold text-ink sm:text-6xl">
          WHERE EVERY ACADEMIC STREAM SPEAKS THE SAME LANGUAGE OF AMBITION.
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-secondary">
          InteractUp’s pro bono community breaks down rigid academic silos — bringing students across
          streams together with working professionals and founders to practice public speaking,
          peer mentorship, and collaborative execution.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="glass-panel-lime rounded-3xl p-6">
            <Mic2 className="h-6 w-6 text-lime-accent" />
            <h2 className="mt-4 font-display text-xl font-bold text-ink">
              Public Speaking &amp; Stage Confidence
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Guided by the Skill Development Committee, members tackle stage anxiety head-on
              through structured speaking opportunities and supportive peer feedback.
            </p>
          </div>
          <div className="glass-panel rounded-3xl p-6">
            <Users className="h-6 w-6 text-sky-500" />
            <h2 className="mt-4 font-display text-xl font-bold text-ink">
              Active Peer &amp; Alumni Network
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Connect through curated community touchpoints, collaborative sessions, and co-founder
              meetups rather than passive broadcast feeds.
            </p>
          </div>
          <div className="glass-panel rounded-3xl p-6">
            <Sparkles className="h-6 w-6 text-[#7C3AED] dark:text-[#9D4EDD]" />
            <h2 className="mt-4 font-display text-xl font-bold text-ink">
              Leadership &amp; Volunteering
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Step into National Core Committees or campus coordination roles to co-create national
              hackathons, workshops, and dialogues.
            </p>
          </div>
        </div>

        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            Multidisciplinary Participation Across Streams
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MULTIDISCIPLINARY_STREAMS.map((stream) => (
              <div
                key={stream.name}
                className="surface-card rounded-2xl border p-6"
              >
                <p className="font-mono-tech text-[10px] uppercase tracking-wider text-lime-accent">
                  {stream.focus}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-ink">{stream.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{stream.description}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="surface-card mt-14 flex flex-wrap items-center justify-between gap-4 rounded-3xl border p-7">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">
              Ready to step into the community?
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Access verified community onboarding directly via interactup.in or explore active tracks.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={OFFICIAL_LINKS.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#C8FF00] px-5 py-3 font-grotesk text-xs font-bold uppercase tracking-wider text-[#050814]"
            >
              Join via interactup.in <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <Link
              to="/worlds/opportunity-galaxy"
              onClick={() => playCue('navigate')}
              className="inline-flex items-center gap-2 rounded-full border border-theme surface-input px-5 py-3 font-grotesk text-xs font-semibold text-ink hover:border-[#7C3AED]"
            >
              Open Opportunity Galaxy <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};
