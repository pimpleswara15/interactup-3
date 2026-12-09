import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass, GitBranch, IdCard, Swords } from 'lucide-react';
import { useYouthverse } from '../../services/platformStore';
import { useSound } from '../../services/soundStore';

export const YouthversePillarsSection: React.FC = () => {
  const { state, passportProgressPct } = useYouthverse();
  const { playCue } = useSound();
  const arenaJoinedCount = Object.keys(state.challengeSubmissions).length;

  const journeyCards = [
    {
      stage: '01 · DISCOVER',
      name: 'CAREER GRAPH & SKILL GAP FINDER',
      description:
        'Explore interactive career paths, compare skills you already have with skills to build next, and uncover tailored tracks.',
      metric: `${state.profile.skills.length} Skills Active`,
      to: '/career-graph',
      cta: 'Open Career Graph',
      icon: <GitBranch className="h-5 w-5 text-[#7C3AED] dark:text-[#C8FF00]" />,
    },
    {
      stage: '02 · CONNECT',
      name: 'UP! MATCH ENGINE',
      description:
        'Calibrate your interests, skills, and goals to match with competitions, internships, communities, and events.',
      metric: `${state.savedOpportunityIds.length} Saved Matches`,
      to: '/matchmaker',
      cta: 'Launch UP! Match',
      icon: <Compass className="h-5 w-5 text-lime-accent" />,
    },
    {
      stage: '03 · PARTICIPATE',
      name: 'CHALLENGE ARENA',
      description:
        'Join solo or team challenges across strategy, design, and critical thinking, and track live prototype submissions.',
      metric: `${arenaJoinedCount} Active Entry(s)`,
      to: '/arena',
      cta: 'Enter Arena',
      icon: <Swords className="h-5 w-5 text-violet-600 dark:text-[#9D4EDD]" />,
    },
    {
      stage: '04 · GROW',
      name: 'IMPACT PASSPORT',
      description:
        'Document skills, activities, projects, and milestones in a shareable student profile built for verified growth.',
      metric: `${passportProgressPct}% Momentum`,
      to: '/passport',
      cta: 'Open Passport',
      icon: <IdCard className="h-5 w-5 text-sky-600 dark:text-[#38BDF8]" />,
    },
  ];

  return (
    <section className="surface-section-alt relative border-t border-theme py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-lime-accent">
              Connected Journey // One Ecosystem
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-ink sm:text-4xl">
              DISCOVER → CONNECT → PARTICIPATE → GROW.
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-ink-muted sm:text-sm">
            Every feature shares one live student profile — your Career Graph updates UP! Match,
            Arena submissions sync to your Impact Passport.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {journeyCards.map((card) => (
            <Link
              key={card.to}
              to={card.to}
              onClick={() => playCue('navigate')}
              className="surface-card group flex flex-col justify-between rounded-3xl border p-5 transition hover:-translate-y-1 hover:border-[#84CC16]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-theme surface-input">
                    {card.icon}
                  </div>
                  <span className="rounded-full border border-theme surface-input px-2.5 py-1 font-mono-tech text-[10px] text-lime-accent">
                    {card.metric}
                  </span>
                </div>

                <p className="mt-4 font-mono-tech text-[10px] uppercase tracking-widest text-ink-muted">
                  {card.stage}
                </p>
                <h3 className="mt-1 font-display text-lg font-extrabold text-ink group-hover:text-lime-accent transition-colors">
                  {card.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  {card.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-theme pt-3.5">
                <span className="font-grotesk text-xs font-bold uppercase tracking-wider text-lime-accent">
                  {card.cta}
                </span>
                <ArrowUpRight className="h-4 w-4 text-lime-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
