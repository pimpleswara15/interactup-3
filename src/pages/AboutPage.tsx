import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { EditorialImage } from '../components/editorial/EditorialImage';
import { Reveal } from '../components/editorial/Reveal';
import { SectionHeading } from '../components/editorial/SectionHeading';
import { JOURNEY_STAGES } from '../data/journeyData';
import { MULTIDISCIPLINARY_STREAMS, OFFICIAL_LINKS } from '../data/ecosystemData';
import { LEADERSHIP_STRUCTURES, ORGANISATION_FACTS } from '../data/impactData';
import { INITIATIVES } from '../data/initiativesData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useSound } from '../services/soundStore';

export const AboutPage: React.FC = () => {
  const { playCue } = useSound();
  useDocumentMeta(
    'About InteractUp — Who we are',
    'InteractUp is a community-led national youth-development organisation in New Delhi, founded in 2025, building confident, capable and connected young leaders.'
  );

  return (
    <main className="pt-[68px]">
      {/* Masthead */}
      <header className="border-b" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal immediate>
                <p className="eu-eyebrow">About InteractUp</p>
                <h1 className="eu-display mt-5 text-[2.2rem] leading-[1.02] sm:text-[3.1rem] lg:text-[3.7rem]">
                  A room where students are allowed to{" "}
                  <span style={{ color: 'var(--brand-terracotta)' }}>practise.</span>
                </h1>
                <p className="eu-lead mt-6 max-w-xl">
                  InteractUp is a community-led national youth-development organisation in New Delhi.
                  It exists to close the distance between what students study and what they can
                  actually do in a room full of people.
                </p>
              </Reveal>
              <Reveal immediate delay={0.1}>
                <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-4 border-t pt-6 sm:grid-cols-4" style={{ borderColor: 'var(--border-subtle)' }}>
                  {ORGANISATION_FACTS.map((fact) => (
                    <div key={fact.label}>
                      <dt className="eu-eyebrow-muted">{fact.label}</dt>
                      <dd className="mt-1 text-sm font-semibold leading-snug text-ink">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal immediate delay={0.08}>
                <EditorialImage
                  src="/images/hero-students.jpg"
                  alt="InteractUp members in conversation"
                  ratio="4 / 5"
                  priority
                  zoom
                  caption="Editorial imagery. Official organisational photography will replace these frames."
                />
              </Reveal>
            </div>
          </div>
        </div>
      </header>

      {/* Who we are */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <p className="eu-eyebrow">Who we are</p>
                <h2 className="eu-display mt-4 text-[1.75rem] leading-tight sm:text-[2.2rem]">
                  One national community. Every academic stream.
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Reveal>
                <p className="text-[17px] leading-relaxed text-ink-secondary">
                  InteractUp brings students from engineering, medicine, law, management, commerce,
                  arts and sciences into the same rooms — alongside working professionals and
                  founders. Members practise public speaking, debate, critical thinking, live
                  industry work and community leadership together, at no cost to students.
                </p>
                <p className="mt-5 text-[15px] leading-relaxed text-ink-secondary">
                  The organisation is deliberately structured around standing committees rather than
                  a single figurehead: a Skill Development Committee, a Founder’s Office &amp;
                  Strategy team, Community &amp; Campus Operations, and a collective of immersion
                  mentors. Members move from participant to organiser inside those bodies.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Vision + mission */}
      <section className="border-y py-14 sm:py-16" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-subtle)' }}>
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-px md:grid-cols-2" style={{ backgroundColor: 'var(--border-subtle)' }}>
            <Reveal className="h-full">
              <div className="h-full p-7 lg:p-9" style={{ backgroundColor: 'var(--bg-void)' }}>
                <p className="eu-eyebrow">Our mission</p>
                <h2 className="eu-display mt-4 text-[1.5rem] leading-tight sm:text-[1.9rem]">
                  Turn campus curiosity into confident real-world capability.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  Help students across India conquer stage anxiety, build persuasive communication,
                  practise critical thinking in live arenas, and work with mentors and peers across
                  disciplines.
                </p>
              </div>
            </Reveal>
            <Reveal className="h-full" delay={0.06}>
              <div className="h-full p-7 lg:p-9" style={{ backgroundColor: 'var(--bg-void)' }}>
                <p className="eu-eyebrow">Our vision</p>
                <h2 className="eu-display mt-4 text-[1.5rem] leading-tight sm:text-[1.9rem]">
                  A connected national network bigger than any single campus.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  An accessible youth movement where students, colleges, companies, communities and
                  aspiring founders move forward together — through shared execution, not shared
                  slogans.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Our approach"
              title="Five stages, in this order."
              lead="The progression is intentional: awareness first, then peers, then pressure, then ownership — and finally the responsibility of building the room for someone else."
            />
          </Reveal>

          <div className="mt-10">
            {JOURNEY_STAGES.map((stage, index) => (
              <Reveal key={stage.step} delay={index * 0.04}>
                <div
                  className="grid gap-4 border-t py-6 sm:grid-cols-12 sm:gap-8"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <div className="sm:col-span-3">
                    <span className="eu-index-numeral">{stage.step}</span>
                    <p className="eu-eyebrow mt-1">{stage.keyword}</p>
                  </div>
                  <div className="sm:col-span-5">
                    <h3 className="font-display text-lg font-bold leading-snug text-ink">
                      {stage.headline}
                    </h3>
                  </div>
                  <div className="sm:col-span-4">
                    <p className="text-sm leading-relaxed text-ink-secondary">{stage.explanation}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Community */}
      <section
        className="border-y py-14 sm:py-20"
        style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-subtle)' }}
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <SectionHeading
                  eyebrow="Our community"
                  title="Deliberately multidisciplinary."
                  lead="A law student and an engineering student solving the same problem is not a diversity exercise — it is the working condition of every real organisation."
                />
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              {MULTIDISCIPLINARY_STREAMS.map((stream, index) => (
                <Reveal key={stream.name} delay={index * 0.04}>
                  <div className="border-t py-5" style={{ borderColor: 'var(--border-subtle)' }}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-ink">{stream.name}</h3>
                      <span className="text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                        {stream.focus}
                      </span>
                    </div>
                    <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-secondary">
                      {stream.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Initiatives */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <Reveal>
              <p className="eu-eyebrow">Our initiatives</p>
              <h2 className="eu-display mt-3 max-w-2xl text-[1.75rem] leading-tight sm:text-[2.2rem]">
                Twelve formats, run by the community itself.
              </h2>
            </Reveal>
            <Reveal delay={0.05}>
              <Link to="/initiatives" onClick={() => playCue('navigate')} className="eu-underline-link">
                Explore the directory
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {INITIATIVES.map((initiative) => (
              <Reveal key={initiative.slug}>
                <Link
                  to={`/initiatives#${initiative.slug}`}
                  onClick={() => playCue('navigate')}
                  className="group flex items-baseline justify-between gap-3 border-t py-3.5"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <span className="flex items-baseline gap-3">
                    <span className="eu-index-numeral">{initiative.index}</span>
                    <span className="text-[13.5px] font-semibold text-ink transition-colors group-hover:text-[var(--brand-terracotta)]">
                      {initiative.name}
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="eu-band-teal py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <SectionHeading
                  tone="invert"
                  eyebrow="How we are organised"
                  title="Committees, not a hierarchy."
                  lead="InteractUp’s public record documents collective bodies. Individual names and portraits are published only with the person’s consent."
                />
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              {LEADERSHIP_STRUCTURES.map((body, index) => (
                <Reveal key={body.name} delay={index * 0.04}>
                  <div className="border-t py-5" style={{ borderColor: 'rgba(243,240,232,0.22)' }}>
                    <h3 className="font-display text-base font-bold sm:text-lg" style={{ color: '#F3F0E8' }}>
                      {body.name}
                    </h3>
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

      {/* CTA */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="eu-display text-[1.7rem] leading-tight sm:text-[2.1rem]">
                Read the work, then join it.
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-secondary">
                The fastest way to understand InteractUp is to look at what its members have
                actually done.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/impact" onClick={() => playCue('navigate')} className="eu-btn eu-btn-primary">
                See impact &amp; events
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={OFFICIAL_LINKS.website}
                target="_blank"
                rel="noopener noreferrer"
                className="eu-btn eu-btn-outline"
              >
                interactup.in
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
