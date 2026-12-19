import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Instagram, Linkedin, Play } from 'lucide-react';
import { CountUp } from '../components/editorial/CountUp';
import { EditorialImage } from '../components/editorial/EditorialImage';
import { Reveal } from '../components/editorial/Reveal';
import { SectionHeading } from '../components/editorial/SectionHeading';
import {
  IMPACT_STATS,
  LEADERSHIP_STRUCTURES,
  MILESTONES,
  ORGANISATION_FACTS,
  SOCIAL_CHANNELS,
  VERIFIED_MOMENTS,
  VOICE_SLOTS,
} from '../data/impactData';
import { OFFICIAL_LINKS } from '../data/ecosystemData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useSound } from '../services/soundStore';

const FILM_SLOTS = [
  {
    title: 'InteractUp introduction film',
    detail: 'A two-minute overview of the organisation, its initiatives and the people in the rooms.',
  },
  {
    title: 'Event highlights',
    detail: 'Summit, championship and campus session footage, cut for a first-time visitor.',
  },
];

export const ImpactPage: React.FC = () => {
  const { playCue } = useSound();
  useDocumentMeta(
    'Impact & Events — InteractUp',
    'Verified InteractUp events and milestones: the International Youth Summit, BRICS Diplomatic Championship 2026, The Great Debate, live projects and the University Immersion Programme.'
  );

  const [featured, ...rest] = VERIFIED_MOMENTS;

  return (
    <main className="pt-[68px]">
      {/* Masthead */}
      <header className="border-b" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal immediate>
                <p className="eu-eyebrow">Impact &amp; events</p>
                <h1 className="eu-display mt-5 text-[2.3rem] leading-[1.02] sm:text-[3.2rem] lg:text-[3.9rem]">
                  InteractUp
                  <br />
                  in <span style={{ color: 'var(--brand-terracotta)' }}>Action.</span>
                </h1>
                <p className="eu-lead mt-6 max-w-xl">
                  Summits, national competitions, live industry projects and campus sessions — with
                  the source attached to every claim.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal immediate delay={0.08}>
                <EditorialImage
                  src="/images/session-stage.jpg"
                  alt="A participant speaking during an InteractUp session"
                  ratio="4 / 3"
                  priority
                  zoom
                  caption="Editorial imagery. Official event photography is being catalogued and will replace these frames."
                />
              </Reveal>
            </div>
          </div>
        </div>
      </header>

      {/* Impact dashboard */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <Reveal>
              <p className="eu-eyebrow">Impact dashboard</p>
              <h2 className="eu-display mt-3 text-[1.75rem] leading-tight sm:text-[2.2rem]">
                Measured, not modelled.
              </h2>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="max-w-md text-xs leading-relaxed text-ink-muted">
                Every figure below is reproduced as InteractUp publishes it. Nothing on this page is
                estimated, extrapolated or rounded up.
              </p>
            </Reveal>
          </div>

          <div
            className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 border-y py-8 lg:grid-cols-4"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {IMPACT_STATS.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.05}>
                <div>
                  <p className="eu-display text-[2.1rem] leading-none text-ink sm:text-[2.7rem]">
                    <CountUp value={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
                  </p>
                  <p className="mt-2 text-sm leading-snug text-ink-secondary">{stat.label}</p>
                  <p className="mt-1.5 text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                    {stat.source}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-x-10 gap-y-3">
            {ORGANISATION_FACTS.map((fact) => (
              <div key={fact.label} className="flex items-baseline gap-2">
                <span className="eu-eyebrow-muted">{fact.label}</span>
                <span className="text-sm font-semibold text-ink">{fact.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified moments */}
      <section
        className="border-y py-14 sm:py-20"
        style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-subtle)' }}
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Verified moments"
              title="Formats that actually ran."
              lead="Each entry links to the InteractUp channel that documents it. Where a format could not be verified, it is not listed."
            />
          </Reveal>

          {featured && (
            <Reveal>
              <article
                className="mt-10 grid gap-8 border-t pt-8 lg:grid-cols-12 lg:gap-12"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="lg:col-span-4">
                  <p className="eu-eyebrow-muted">{featured.category} · {featured.format}</p>
                  <h3 className="eu-display mt-3 text-[1.6rem] leading-tight sm:text-[2rem]">
                    {featured.title}
                  </h3>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-[15px] leading-relaxed text-ink-secondary">
                    {featured.summary}
                  </p>
                  {featured.note && (
                    <p className="mt-3 text-xs leading-relaxed text-ink-muted">{featured.note}</p>
                  )}
                </div>
                <div className="lg:col-span-3">
                  <ul className="space-y-2">
                    {featured.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2.5 text-[13px] leading-relaxed text-ink-secondary">
                        <span
                          className="mt-[7px] block h-px w-3 shrink-0"
                          style={{ backgroundColor: 'var(--brand-terracotta)' }}
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={featured.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="eu-underline-link mt-5"
                  >
                    {featured.sourceLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          )}

          <div className="mt-10 grid gap-x-12 md:grid-cols-2">
            {rest.map((moment, index) => (
              <Reveal key={moment.id} delay={(index % 2) * 0.05}>
                <article
                  className="border-t py-6"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <p className="eu-eyebrow-muted">{moment.category} · {moment.format}</p>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-ink sm:text-xl">
                    {moment.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{moment.summary}</p>
                  <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                    {moment.highlights.map((highlight) => (
                      <li key={highlight} className="text-[11px] text-ink-muted">
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={moment.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted hover:text-[var(--brand-terracotta)]"
                  >
                    {moment.sourceLabel}
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <p className="eu-eyebrow">The path so far</p>
                <h2 className="eu-display mt-4 text-[1.75rem] leading-tight sm:text-[2.2rem]">
                  From one room in Delhi to seven delegations.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  A milestone path rather than a dated timeline: only the founding year and the
                  published December 2026 summit carry dates.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-8">
              {MILESTONES.map((milestone, index) => (
                <Reveal key={milestone.marker} delay={index * 0.04}>
                  <div
                    className="grid grid-cols-[auto_1fr] gap-6 border-t py-5"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <span className="eu-index-numeral pt-1">{milestone.marker}</span>
                    <div>
                      <h3 className="font-display text-base font-bold text-ink sm:text-lg">
                        {milestone.title}
                      </h3>
                      <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-ink-secondary">
                        {milestone.detail}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Film */}
      <section className="border-y py-14 sm:py-16" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <Reveal>
              <p className="eu-eyebrow">Watch</p>
              <h2 className="eu-display mt-3 text-[1.75rem] leading-tight sm:text-[2.2rem]">
                Film slots, ready for the real footage.
              </h2>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="max-w-sm text-xs leading-relaxed text-ink-muted">
                No video URL is published until InteractUp releases one. These frames are built to
                accept the official films without a layout change.
              </p>
            </Reveal>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {FILM_SLOTS.map((slot, index) => (
              <Reveal key={slot.title} delay={index * 0.06}>
                <div className="eu-media relative" style={{ aspectRatio: '16 / 9', backgroundColor: 'var(--brand-teal)' }}>
                  <div className="bg-editorial-grid flex h-full w-full flex-col items-start justify-between p-6">
                    <span className="eu-index-numeral" style={{ color: 'rgba(243,240,232,0.55)' }}>
                      FILM 0{index + 1}
                    </span>
                    <div className="flex w-full items-end justify-between gap-4">
                      <div>
                        <p className="font-display text-lg font-bold" style={{ color: '#F3F0E8' }}>
                          {slot.title}
                        </p>
                        <p className="mt-1 max-w-xs text-xs leading-relaxed" style={{ color: 'rgba(243,240,232,0.7)' }}>
                          {slot.detail}
                        </p>
                      </div>
                      <span
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border"
                        style={{ borderColor: 'rgba(243,240,232,0.5)' }}
                        aria-hidden="true"
                      >
                        <Play className="h-4 w-4" style={{ color: '#F3F0E8' }} />
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Channels */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <p className="eu-eyebrow">From our channels</p>
                <h2 className="eu-display mt-4 text-[1.75rem] leading-tight sm:text-[2.2rem]">
                  Follow the work as it happens.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  Event photography, summit recaps and competition announcements are published on
                  InteractUp’s official channels first.
                </p>
                <div className="mt-6 flex gap-2">
                  <a
                    href={OFFICIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="eu-btn eu-btn-outline px-4 py-2.5 text-[11px]"
                  >
                    <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                    LinkedIn
                  </a>
                  <a
                    href={OFFICIAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="eu-btn eu-btn-outline px-4 py-2.5 text-[11px]"
                  >
                    <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                    Instagram
                  </a>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-8">
              {SOCIAL_CHANNELS.map((channel, index) => (
                <Reveal key={channel.label} delay={index * 0.04}>
                  <a
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid grid-cols-[1fr_auto] items-baseline gap-4 border-t py-4"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-3">
                        <span className="font-display text-base font-bold text-ink transition-colors group-hover:text-[var(--brand-terracotta)]">
                          {channel.label}
                        </span>
                        <span className="text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                          {channel.handle}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-ink-secondary">{channel.description}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Credibility */}
      <section className="eu-band-teal py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <SectionHeading
                  tone="invert"
                  eyebrow="Who runs it"
                  title="Collective bodies, not a founder myth."
                  lead="InteractUp publishes its work through standing national committees. Named individual profiles are added only with consent."
                />
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              {LEADERSHIP_STRUCTURES.map((body, index) => (
                <Reveal key={body.name} delay={index * 0.04}>
                  <div
                    className="border-t py-5"
                    style={{ borderColor: 'rgba(243,240,232,0.22)' }}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-bold sm:text-lg" style={{ color: '#F3F0E8' }}>
                        {body.name}
                      </h3>
                      <span className="text-[10px] uppercase tracking-[0.12em]" style={{ color: '#E0A184' }}>
                        {body.focus}
                      </span>
                    </div>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed" style={{ color: 'rgba(243,240,232,0.74)' }}>
                      {body.remit}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Voices */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <Reveal>
              <p className="eu-eyebrow">In their words</p>
              <h2 className="eu-display mt-3 text-[1.75rem] leading-tight sm:text-[2.2rem]">
                Testimonials, published only with consent.
              </h2>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="max-w-md text-xs leading-relaxed text-ink-muted">
                We do not write quotes on anyone’s behalf. Each slot below is reserved for a
                participant, faculty coordinator or partner who has approved their words in writing.
              </p>
            </Reveal>
          </div>

          <div className="mt-8 grid gap-px md:grid-cols-3" style={{ backgroundColor: 'var(--border-subtle)' }}>
            {VOICE_SLOTS.map((slot, index) => (
              <Reveal key={slot.role} delay={index * 0.05} className="h-full">
                <div
                  className="flex h-full flex-col justify-between gap-6 p-6"
                  style={{ backgroundColor: 'var(--bg-void)' }}
                >
                  <span
                    className="eu-display text-4xl leading-none"
                    style={{ color: 'var(--brand-terracotta)', opacity: 0.35 }}
                    aria-hidden="true"
                  >
                    ”
                  </span>
                  <div>
                    <p className="text-sm leading-relaxed text-ink-secondary">{slot.placeholder}</p>
                    <p className="mt-4 border-t pt-3 text-[11px] uppercase tracking-[0.1em] text-ink-muted" style={{ borderColor: 'var(--border-subtle)' }}>
                      {slot.role} · {slot.status}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t py-14 sm:py-16" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="eu-display text-[1.7rem] leading-tight sm:text-[2.1rem]">
                Want to be part of the next one?
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-secondary">
                Students join free. Colleges open chapters. Brands sponsor formats.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/initiatives" onClick={() => playCue('navigate')} className="eu-btn eu-btn-primary">
                Explore initiatives
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/contact" onClick={() => playCue('navigate')} className="eu-btn eu-btn-outline">
                Contact the team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
