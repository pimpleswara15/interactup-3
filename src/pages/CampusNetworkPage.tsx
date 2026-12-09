import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Building2, CheckCircle2, MapPin, Sparkles } from 'lucide-react';
import { IMMERSION_MODULES } from '../data/ecosystemData';
import { useSound } from '../services/soundStore';

export const CampusNetworkPage: React.FC = () => {
  const { playCue } = useSound();

  return (
    <main className="min-h-screen pt-24 pb-28 md:pt-28 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/35 bg-sky-500/10 px-3.5 py-1 font-mono-tech text-[11px] uppercase tracking-wider text-sky-700 dark:text-[#38BDF8]">
          <MapPin className="h-3.5 w-3.5" />
          Verified Flagship Hub // New Delhi
        </div>

        <h1 className="mt-4 max-w-4xl font-display text-4xl font-extrabold text-ink sm:text-6xl">
          CAMPUS NETWORK &amp; UNIVERSITY IMMERSION.
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-secondary">
          InteractUp partners with colleges and universities to move students beyond textbooks into
          real-world execution. Our flagship University Immersion Program in New Delhi offers
          customizable 2 to 7 day experiential cohorts across Management, Engineering, Law, and
          Liberal Arts departments.
        </p>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            University Immersion Architecture (2–7 Days)
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {IMMERSION_MODULES.map((mod) => (
              <div
                key={mod.dayRange}
                className="surface-card rounded-3xl border p-6 sm:p-7"
              >
                <span className="font-mono-tech text-xs uppercase tracking-widest text-lime-accent">
                  {mod.dayRange}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-ink">{mod.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">{mod.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {mod.outcomes.map((o) => (
                    <span
                      key={o}
                      className="inline-flex items-center gap-1.5 rounded-full border border-theme surface-input px-3 py-1 text-xs text-ink"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-lime-accent" />
                      {o}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 grid gap-6 lg:grid-cols-12">
          <div className="glass-panel-lime rounded-3xl p-7 lg:col-span-7">
            <div className="flex items-center gap-2 text-lime-accent">
              <Building2 className="h-5 w-5" />
              <span className="font-mono-tech text-xs uppercase tracking-wider">
                Institutional Collaboration
              </span>
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold text-ink">
              Campus Chapters &amp; Student Engagement
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              Instead of inventing unverified campus counts, we provide a transparent institutional
              onboarding path. Colleges can collaborate on New Delhi immersion cohorts, host public
              speaking &amp; critical thinking workshops, or connect student cells with national
              challenges like Nexus and Signal.
            </p>
          </div>

          <div className="glass-panel flex flex-col justify-between rounded-3xl p-7 lg:col-span-5">
            <div>
              <Sparkles className="h-6 w-6 text-sky-500" />
              <h3 className="mt-3 font-display text-2xl font-bold text-ink">
                Bring InteractUp to Your Institution
              </h3>
              <p className="mt-2 text-sm text-ink-secondary">
                Design a custom 2–7 day immersion cohort or campus dialogue for your department.
              </p>
            </div>
            <Link
              to="/contact?topic=college"
              onClick={() => playCue('navigate')}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#C8FF00] px-5 py-3 font-grotesk text-xs font-bold uppercase tracking-wider text-[#050814]"
            >
              Initiate College Partnership
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
};
