import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/editorial/Reveal';
import { SectionHeading } from '../components/editorial/SectionHeading';
import {
  INITIATIVES,
  INITIATIVE_CATEGORIES,
  InitiativeCategory,
} from '../data/initiativesData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useSound } from '../services/soundStore';

export const InitiativesPage: React.FC = () => {
  const { playCue } = useSound();
  const { hash } = useLocation();
  const [filter, setFilter] = useState<'All' | InitiativeCategory>('All');

  /**
   * Deep links such as /initiatives#live-projects resolve after this lazy route
   * has mounted, which is later than the global ScrollManager's timer — so the
   * anchor scroll is handled here instead.
   */
  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 160);
    return () => window.clearTimeout(timer);
  }, [hash]);
  useDocumentMeta(
    'Initiatives — InteractUp',
    'The twelve InteractUp initiatives: fluency and weekend sessions, InspireTalk, Theatre Group, Blueprint Syndicate, InteractUp International, InteractUp Social, Mind Nutrients, Connect Circle, LinkedIn branding, live projects, professionals and Start-Up Group.'
  );

  const visible = useMemo(
    () => (filter === 'All' ? INITIATIVES : INITIATIVES.filter((item) => item.category === filter)),
    [filter]
  );
  return (
    <main className="pt-[68px]">
      {/* Masthead */}
      <header className="border-b" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Reveal immediate>
                <p className="eu-eyebrow">Our initiatives</p>
                <h1 className="eu-display mt-5 max-w-3xl text-[2.3rem] leading-[1.02] sm:text-[3.2rem] lg:text-[3.9rem]">
                  Twelve rooms.
                  <br />
                  One throughline: <span style={{ color: 'var(--brand-terracotta)' }}>practice.</span>
                </h1>
              </Reveal>
            </div>
            <div className="lg:col-span-4 lg:pt-16">
              <Reveal immediate delay={0.08}>
                <p className="eu-lead">
                  Every initiative is a different environment for the same work: speaking clearly,
                  thinking under pressure, and building something real with other people.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </header>

      {/* Filter */}
      <div
        className="sticky top-[68px] z-20 border-b"
        style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-void)' }}
      >
        <div className="mx-auto max-w-[1320px] px-4 py-3 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="eu-eyebrow-muted mr-2 shrink-0">Filter</span>
            {INITIATIVE_CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    playCue('click');
                    setFilter(category);
                  }}
                  aria-pressed={active}
                  className="shrink-0 border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors"
                  style={{
                    borderColor: active ? 'var(--brand-terracotta)' : 'var(--border-subtle)',
                    backgroundColor: active ? 'var(--brand-terracotta)' : 'transparent',
                    color: active ? '#FFF8F2' : 'var(--text-secondary)',
                  }}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Directory */}
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div>
          {visible.map((initiative) => (
            <Reveal key={initiative.slug}>
              <article
                id={initiative.slug}
                className="scroll-mt-40 border-b py-10 lg:py-14"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                  {/* Title column */}
                  <div className="lg:col-span-4">
                    <div className="flex items-baseline gap-3">
                      <span className="eu-index-numeral">{initiative.index}</span>
                      <span className="eu-eyebrow-muted">{initiative.category}</span>
                    </div>
                    <h2 className="eu-display mt-3 text-[1.75rem] leading-[1.08] sm:text-[2.1rem]">
                      {initiative.name}
                    </h2>
                    <p className="mt-3 max-w-sm text-sm font-medium leading-relaxed" style={{ color: 'var(--brand-terracotta)' }}>
                      {initiative.tagline}
                    </p>
                  </div>

                  {/* Detail columns */}
                  <div className="lg:col-span-5">
                    <p className="text-[15px] leading-relaxed text-ink-secondary">
                      {initiative.description}
                    </p>
                    {initiative.highlight && (
                      <p
                        className="mt-4 border-l pl-4 text-sm leading-relaxed text-ink"
                        style={{ borderColor: 'var(--brand-terracotta)' }}
                      >
                        {initiative.highlight}
                      </p>
                    )}
                  </div>

                  <div className="lg:col-span-3">
                    <p className="eu-eyebrow-muted">What you experience</p>
                    <ul className="mt-3 space-y-2.5">
                      {initiative.experience.map((item) => (
                        <li key={item} className="flex gap-2.5 text-[13px] leading-relaxed text-ink-secondary">
                          <span
                            className="mt-[7px] block h-px w-3 shrink-0"
                            style={{ backgroundColor: 'var(--brand-terracotta)' }}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 border-t pt-3 text-[11px] uppercase tracking-[0.08em] text-ink-muted" style={{ borderColor: 'var(--border-subtle)' }}>
                      {initiative.access}
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                      Source · {initiative.source}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {visible.length === 0 && (
          <p className="py-16 text-center text-sm text-ink-muted">
            No initiatives in this category yet.
          </p>
        )}
      </div>

      {/* Work promise band */}
      <section className="eu-band-teal mt-16 py-14 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eu-eyebrow">The work promise</p>
              <p className="eu-display mt-4 max-w-3xl text-[1.7rem] leading-[1.14] sm:text-[2.4rem]" style={{ color: 'var(--band-teal-fg)' }}>
                “Development &amp; happiness” — the two outcomes InteractUp states for every pathway
                it builds.
              </p>
              <p className="mt-4 text-xs uppercase tracking-[0.12em]" style={{ color: 'rgba(243,240,232,0.6)' }}>
                InteractUp work promise · interactup.in
              </p>
            </div>
            <div className="lg:col-span-4">
              <Link
                to="/impact"
                onClick={() => playCue('navigate')}
                className="eu-btn bg-[#F3F0E8] text-[#142D3B] hover:opacity-90"
              >
                See the work in action
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <SectionHeading
                eyebrow="Where to start"
                title="Pick one room. Show up once. The rest follows."
                lead="Students join directly. Colleges open a chapter. Organisations host a format or a live project."
              />
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <Link to="/contact" onClick={() => playCue('navigate')} className="eu-btn eu-btn-primary w-full lg:w-auto">
                Talk to the team
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/campus-clubs" onClick={() => playCue('navigate')} className="eu-btn eu-btn-outline w-full lg:w-auto">
                Campus partnerships
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
