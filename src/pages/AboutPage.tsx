import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass, ExternalLink, ShieldCheck, Sparkles, Target } from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/ecosystemData';
import { useSound } from '../services/soundStore';

const DIFFERENTIATORS = [
  {
    title: 'Pro Bono National Youth Ecosystem',
    desc: 'InteractUp operates as a free, inclusive, community-led national NGO removing financial and gatekeeping barriers to practical skill growth.',
  },
  {
    title: 'Multidisciplinary by Design',
    desc: 'Unites learners from Engineering, Medical, Law, Management, Commerce, Arts, and Science rather than trapping students in single-stream silos.',
  },
  {
    title: 'Action Over Passive Theory',
    desc: 'Focuses on conquering stage anxiety, executing live market challenges, navigating crisis-room simulations, and defending decisions under pressure.',
  },
  {
    title: 'Collective Core Committees',
    desc: 'Driven by structured national bodies — including the Skill Development Committee and Founder’s Office & Strategy teams — selected through multi-stage pitch evaluations.',
  },
];

export const AboutPage: React.FC = () => {
  const { playCue } = useSound();

  return (
    <main className="min-h-screen pt-24 pb-28 md:pt-28 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-lime-accent">
          About InteractUp // Beyond The Campus
        </span>
        <h1 className="mt-3 max-w-4xl font-display text-4xl font-extrabold leading-tight text-ink sm:text-6xl">
          CLOSING THE GAP BETWEEN ACADEMIA AND REAL-WORLD EXECUTION.
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink-secondary sm:text-lg">
          InteractUp is a professionally driven, community-led national youth organization and NGO
          in India connecting students, working professionals, and founders into one living
          ecosystem for public speaking, leadership, critical thinking, and career growth.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="glass-panel-lime rounded-3xl p-7">
            <div className="flex items-center gap-2 text-lime-accent">
              <Target className="h-5 w-5" />
              <span className="font-mono-tech text-xs uppercase tracking-wider">Mission</span>
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold text-ink">
              Turn campus curiosity into confident real-world capability.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              Help students across India conquer stage anxiety, build persuasive communication,
              practice critical thinking in live arenas, and collaborate with mentors and peers
              across diverse academic streams.
            </p>
          </div>

          <div className="glass-panel rounded-3xl p-7">
            <div className="flex items-center gap-2 text-[#7C3AED] dark:text-[#9D4EDD]">
              <Compass className="h-5 w-5" />
              <span className="font-mono-tech text-xs uppercase tracking-wider">Vision</span>
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold text-ink">
              A connected national network bigger than any single campus.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              Build an accessible national youth movement where students, colleges, companies,
              communities, and aspiring entrepreneurs move forward together through shared execution.
            </p>
          </div>
        </div>

        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            What Makes InteractUp Different
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {DIFFERENTIATORS.map((item) => (
              <div
                key={item.title}
                className="surface-card rounded-2xl border p-6"
              >
                <ShieldCheck className="h-5 w-5 text-lime-accent" />
                <h3 className="mt-3 font-display text-xl font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="surface-card mt-14 rounded-3xl border p-7 sm:p-9">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-lime-accent">
                <Sparkles className="h-3.5 w-3.5" />
                Authenticity Commitment
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink">
                Real initiatives, zero fabricated numbers.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                InteractUp 3.0 avoids inflated member metrics, invented sponsors, or unverified
                leadership bios. Verified programs and official channels are linked directly.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={OFFICIAL_LINKS.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#C8FF00] px-5 py-3 font-grotesk text-xs font-bold uppercase tracking-wider text-[#050814]"
              >
                Visit interactup.in <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <Link
                to="/career-graph"
                onClick={() => playCue('navigate')}
                className="inline-flex items-center gap-2 rounded-full border border-theme surface-input px-5 py-3 font-grotesk text-xs font-semibold text-ink hover:border-[#7C3AED]"
              >
                Open Career Graph <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};
