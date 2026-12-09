import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Briefcase, Building2, Handshake, ShieldCheck, Sparkles } from 'lucide-react';
import { useSound } from '../services/soundStore';

const PARTNERSHIP_TRACKS = [
  {
    icon: <Briefcase className="h-6 w-6 text-lime-accent" />,
    title: 'Brand & Challenge Sponsorships',
    desc: 'Co-brand national hackathons, critical thinking arenas, or strategy competitions reaching ambitious students across multiple disciplines.',
  },
  {
    icon: <Sparkles className="h-6 w-6 text-[#7C3AED] dark:text-[#9D4EDD]" />,
    title: 'Talent Engagement & Behavioral Evaluation',
    desc: 'Observe problem-solvers in real-time crisis simulations, pitches, and live market execution rather than relying solely on static resumes.',
  },
  {
    icon: <Building2 className="h-6 w-6 text-sky-500" />,
    title: 'Institutional & University Partnerships',
    desc: 'Collaborate on customized 2 to 7 day University Immersion Programs in New Delhi or inter-departmental experiential workshops.',
  },
  {
    icon: <Handshake className="h-6 w-6 text-lime-accent" />,
    title: 'Mentors, Jury & Knowledge Sessions',
    desc: 'Bring working professionals and founders into the ecosystem as speakers, jury panelists, and live project mentors.',
  },
];

export const PartnersPage: React.FC = () => {
  const { playCue } = useSound();

  return (
    <main className="min-h-screen pt-24 pb-28 md:pt-28 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-lime-accent">
          Partner With InteractUp
        </span>
        <h1 className="mt-3 max-w-4xl font-display text-4xl font-extrabold text-ink sm:text-6xl">
          COLLABORATE WITH AN ECOSYSTEM BUILT ON REAL EXECUTION.
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-secondary">
          Partner with InteractUp as a corporate collaborator, challenge sponsor, mentor
          organization, or academic institution.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PARTNERSHIP_TRACKS.map((track) => (
            <div
              key={track.title}
              className="surface-card rounded-3xl border p-7"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-theme surface-input">
                {track.icon}
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-ink">{track.title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">{track.desc}</p>
            </div>
          ))}
        </div>

        <section className="surface-card mt-14 rounded-3xl border border-dashed p-7">
          <div className="flex items-center gap-2 text-lime-accent">
            <ShieldCheck className="h-5 w-5" />
            <span className="font-mono-tech text-xs uppercase tracking-wider">
              Partner Showcase Slots (Editable Placeholders)
            </span>
          </div>
          <p className="mt-2 max-w-2xl text-sm text-ink-secondary">
            No unverified corporate logos or fictional sponsor names are displayed here. Approved
            partner logos and collaboration case studies can be added cleanly into this grid once
            confirmed.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {['PARTNER SLOT 01', 'PARTNER SLOT 02', 'PARTNER SLOT 03', 'PARTNER SLOT 04'].map(
              (slot) => (
                <div
                  key={slot}
                  className="flex h-20 items-center justify-center rounded-2xl border border-theme surface-input font-mono-tech text-[11px] text-ink-muted"
                >
                  {slot}
                </div>
              )
            )}
          </div>
        </section>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#84CC16]/45 bg-[#C8FF00]/15 p-7">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">
              Ready to explore a partnership?
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">
              Prepare a structured partnership brief on our Contact &amp; Join page.
            </p>
          </div>
          <Link
            to="/contact?topic=company"
            onClick={() => playCue('navigate')}
            className="inline-flex items-center gap-2 rounded-full bg-[#C8FF00] px-6 py-3 font-grotesk text-xs font-bold uppercase tracking-wider text-[#050814]"
          >
            Start Partnership Enquiry <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </main>
  );
};
