import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { DIMENSIONS_DATA } from '../data/dimensionsData';
import { useSound } from '../services/soundStore';

export const DimensionPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { playCue } = useSound();
  const portal = DIMENSIONS_DATA.find((d) => d.slug === slug) ?? DIMENSIONS_DATA[0];

  return (
    <main className="min-h-screen pt-24 pb-28 md:pt-28 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-theme pb-6">
          <Link
            to="/"
            onClick={() => playCue('navigate')}
            className="inline-flex items-center gap-2 font-grotesk text-xs font-semibold uppercase tracking-wider text-ink-secondary transition hover:text-lime-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Universe
          </Link>

          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap">
            {DIMENSIONS_DATA.map((d) => {
              const active = d.slug === portal.slug;
              return (
                <Link
                  key={d.slug}
                  to={`/dimension/${d.slug}`}
                  onClick={() => playCue('click')}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 font-grotesk text-xs font-semibold transition ${
                    active
                      ? 'border-[#84CC16] bg-[#C8FF00] text-[#050814]'
                      : 'border-theme surface-card text-ink-secondary hover:text-ink'
                  }`}
                >
                  {d.index} · {d.title}
                </Link>
              );
            })}
          </div>
        </div>

        <section className="glass-panel-lime relative mt-8 overflow-hidden rounded-3xl p-7 sm:p-12">
          <div className="relative z-10 max-w-3xl">
            <span className="inline-block rounded-full border border-theme surface-input px-3.5 py-1 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-lime-accent">
              DIMENSION {portal.index} // {portal.badgeText}
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold text-ink sm:text-6xl">
              {portal.title} PORTAL
            </h1>
            <p className="mt-3 font-grotesk text-xl font-semibold text-lime-accent">
              {portal.headline}
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              {portal.extendedMission}
            </p>
            <div className="mt-6">
              <Link
                to={`/dashboard?role=${portal.slug === 'entrepreneur' ? 'student' : portal.slug}`}
                onClick={() => playCue('navigate')}
                className="inline-flex items-center gap-2 rounded-full bg-[#C8FF45] px-5 py-2.5 font-grotesk text-xs font-bold uppercase tracking-wider text-[#080B18]"
              >
                Open {portal.title} Dashboard
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-ink">
              What You Unlock Here
            </h2>
            {portal.keyOfferings.map((offering) => (
              <div
                key={offering.title}
                className="surface-card rounded-2xl border p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-bold text-ink">
                    {offering.title}
                  </h3>
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-lime-accent" />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {offering.detail}
                </p>
                <p className="mt-3 font-mono-tech text-[10px] uppercase tracking-wider text-ink-muted">
                  {offering.verifiedBasis}
                </p>
              </div>
            ))}
          </div>

          <aside className="space-y-4 lg:col-span-5">
            <h2 className="font-display text-2xl font-bold text-ink">
              Next Actions
            </h2>
            {portal.actionPathways.map((action) =>
              action.isExternal ? (
                <a
                  key={action.label}
                  href={action.to}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-2xl border border-[#84CC16]/45 bg-[#C8FF00]/15 p-5 transition hover:bg-[#C8FF00]/25"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg font-bold text-lime-accent">
                      {action.label}
                    </span>
                    <ExternalLink className="h-4 w-4 text-lime-accent" />
                  </div>
                  <p className="mt-1.5 text-xs text-ink-secondary">{action.description}</p>
                </a>
              ) : (
                <Link
                  key={action.label}
                  to={action.to}
                  onClick={() => playCue('navigate')}
                  className="surface-card group block rounded-2xl border p-5 transition hover:border-[#84CC16]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg font-bold text-ink group-hover:text-lime-accent">
                      {action.label}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-ink-muted group-hover:text-lime-accent" />
                  </div>
                  <p className="mt-1.5 text-xs text-ink-secondary">{action.description}</p>
                </Link>
              )
            )}
          </aside>
        </div>
      </div>
    </main>
  );
};
