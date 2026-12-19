import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { YouthverseStage } from '../components/experiences/YouthverseStage';
import { EditorialImage } from '../components/editorial/EditorialImage';
import { Reveal } from '../components/editorial/Reveal';
import { SectionHeading } from '../components/editorial/SectionHeading';
import { CountUp } from '../components/editorial/CountUp';

import { INITIATIVES } from '../data/initiativesData';
import { IMPACT_STATS, VERIFIED_MOMENTS } from '../data/impactData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useSound } from '../services/soundStore';

interface HomePageProps {
  onOpenJoin?: () => void;
}

const PILLARS = [
  {
    index: '01',
    title: 'Leadership & Communication',
    line: 'Weekly fluency practice, debates, theatre and stage rounds that turn hesitation into presence.',
  },
  {
    index: '02',
    title: 'Innovation & Entrepreneurship',
    line: 'Blueprint Syndicate, Start-Up Group and pitch arenas where ideas meet a real business model.',
  },
  {
    index: '03',
    title: 'Networking & Community',
    line: 'Connect Circles, professional meetups and campus chapters that outlast graduation.',
  },
  {
    index: '04',
    title: 'Mentorship & Professional Exposure',
    line: 'InspireTalk sessions, live industry projects and LinkedIn branding reviewed by practitioners.',
  },
  {
    index: '05',
    title: 'Social Impact',
    line: 'InteractUp Social drives in schools and neighbourhoods — leadership practised in public.',
  },
  {
    index: '06',
    title: 'International Exposure',
    line: 'InteractUp International meets and summit delegations across borders and time zones.',
  },
];

const PROBLEMS = [
  {
    index: '01',
    title: 'Confidence is assumed, never taught.',
    detail:
      'Students are graded on what they know, not on whether they can stand in a room and defend it. Then interviews ask for exactly that.',
  },
  {
    index: '02',
    title: 'Practice is locked behind access.',
    detail:
      'Internships, stages and mentors usually reach students who already know someone. Talent without a network stays invisible.',
  },
  {
    index: '03',
    title: 'Campuses are single-stream.',
    detail:
      'Engineers rarely build with law students, designers or founders. The multidisciplinary work that matters is never rehearsed.',
  },
];

const COLLEGE_POINTS = [
  'A campus chapter that runs its own speaking, debate and project calendar.',
  'Competitions, live projects and internships routed to your students first.',
  'Industry mentors and InspireTalk sessions brought to your department.',
  'International delegation pathways for selected students.',
];

const PARTNER_AREAS = [
  'Event sponsorships',
  'Youth engagement campaigns',
  'Industry talks',
  'Mentorship programmes',
  'Skill development workshops',
  'Innovation challenges',
  'Community initiatives',
];

const PATHWAYS = [
  {
    label: 'For students',
    title: 'Start practising this week.',
    detail:
      'Join a fluency batch, a Connect Circle or a live project. InteractUp is free for students.',
    cta: 'Explore initiatives',
    to: '/initiatives',
  },
  {
    label: 'For colleges',
    title: 'Open a campus chapter.',
    detail:
      'Bring competitions, live projects, mentorship and international pathways to your students.',
    cta: 'Bring InteractUp to campus',
    to: '/campus-clubs',
  },
  {
    label: 'For organisations',
    title: 'Build something with us.',
    detail:
      'Sponsor a format, host a live project, or put your people in front of a serious young audience.',
    cta: 'Become a partner',
    to: '/partnerships',
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onOpenJoin }) => {
  const { playCue } = useSound();
  useDocumentMeta(
    'InteractUp — Beyond Classrooms. Into the Real World.',
    'InteractUp builds confident, capable and connected young leaders through public speaking, live projects, mentorship, campus clubs and international exposure.'
  );

  const featuredInitiatives = [
    INITIATIVES[0],
    INITIATIVES[9],
    INITIATIVES[4],
  ];

  return (
    <main id="main-content">
      {/* ============================ HERO ============================ */}
      <section className="relative overflow-hidden pt-[68px]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 pb-14 pt-12 lg:grid-cols-12 lg:gap-14 lg:pb-20 lg:pt-20">
            <div className="flex flex-col justify-center lg:col-span-6">
              <Reveal immediate>
                <div className="flex items-center gap-3">
                  <span
                    className="block h-px w-10"
                    style={{ backgroundColor: 'var(--brand-terracotta)' }}
                    aria-hidden="true"
                  />
                  <p className="eu-eyebrow">Youth development organisation · New Delhi</p>
                </div>
              </Reveal>

              <Reveal immediate delay={0.06}>
                <h1 className="eu-display mt-6 text-[2.5rem] leading-[0.98] sm:text-[3.2rem] lg:text-[3.5rem]">
                  Beyond Classrooms.
                  <br />
                  <span style={{ color: 'var(--brand-terracotta)' }}>Into the Real World.</span>
                </h1>
              </Reveal>

              <Reveal immediate delay={0.12}>
                <p className="eu-lead mt-6 max-w-xl">
                  Building confident, capable and connected young leaders through experiences that
                  matter.
                </p>
              </Reveal>

              <Reveal immediate delay={0.18}>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    to="/initiatives"
                    onClick={() => playCue('navigate')}
                    className="eu-btn eu-btn-primary"
                  >
                    Explore Initiatives
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/partnerships"
                    onClick={() => playCue('navigate')}
                    className="eu-btn eu-btn-outline"
                  >
                    Partner With Us
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>

              <Reveal immediate delay={0.24}>
                <dl className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t pt-5" style={{ borderColor: 'var(--border-subtle)' }}>
                  {[
                    ['Founded', '2025'],
                    ['Campus chapters', '45+'],
                    ['Community', '4,500+'],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <dt className="eu-eyebrow-muted">{label}</dt>
                      <dd className="mt-1 font-display text-lg font-bold text-ink">{value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-[11px] leading-relaxed text-ink-muted">
                  Figures published by InteractUp on interactup.in and its LinkedIn profile.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal immediate delay={0.1}>
                <YouthverseStage frameClassName="h-[360px] sm:h-[430px] lg:h-[500px]" />
              </Reveal>
              <Reveal immediate delay={0.2}>
                <p className="mt-4 max-w-md text-[11px] leading-relaxed text-ink-muted">
                  The Youthverse is InteractUp’s interactive map of the ecosystem — a central
                  community globe with four worlds in orbit: skills, opportunities, challenges and
                  impact.
                </p>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Discipline strip */}
        <div className="border-y" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="mx-auto max-w-[1320px] px-4 py-4 sm:px-6 lg:px-10">
            <p className="text-[11px] leading-relaxed text-ink-muted">
              <span className="eu-eyebrow-muted mr-3">Open to every stream</span>
              Engineering · Management · Commerce · Law · Medicine · Arts · Sciences — alongside
              working professionals and founders.
            </p>
          </div>
        </div>
      </section>

      {/* ============================ A. THE PURPOSE ============================ */}
      <section id="purpose" className="scroll-mt-24 py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="eu-eyebrow">The purpose</p>
                <h2 className="eu-display mt-4 text-[1.9rem] leading-[1.06] sm:text-[2.6rem]">
                  A degree proves what you studied. It does not prove what you can do.
                </h2>
                <p className="eu-lead mt-5">
                  InteractUp exists because the gap between a syllabus and a working life is closed
                  by practice — and practice is rarely free, rarely multidisciplinary, and rarely
                  available to everyone.
                </p>
                <Link
                  to="/about"
                  onClick={() => playCue('navigate')}
                  className="eu-underline-link mt-7"
                >
                  Read our story
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <div>
                {PROBLEMS.map((problem, index) => (
                  <Reveal key={problem.index} delay={index * 0.06}>
                    <div
                      className="grid grid-cols-[auto_1fr] gap-5 border-t py-6 sm:gap-8"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    >
                      <span className="eu-index-numeral pt-1">{problem.index}</span>
                      <div>
                        <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
                          {problem.title}
                        </h3>
                        <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-secondary">
                          {problem.detail}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
                <Reveal>
                  <p
                    className="mt-6 border-l-2 pl-5 text-base font-medium leading-relaxed text-ink"
                    style={{ borderColor: 'var(--brand-terracotta)' }}
                  >
                    InteractUp answers that gap with one national, free, multidisciplinary practice
                    ground — for students, colleges and the organisations that want to meet them.
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ B. WHAT WE DO ============================ */}
      <section
        id="what-we-do"
        className="scroll-mt-24 border-y py-16 sm:py-20 lg:py-24"
        style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-subtle)' }}
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <SectionHeading
                eyebrow="What we do"
                title="Six things we practise, every single week."
                lead="Not a course catalogue. A set of rooms where the same skills are rehearsed until they become habits."
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Link to="/initiatives" onClick={() => playCue('navigate')} className="eu-underline-link">
                All 12 initiatives
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-x-14 md:grid-cols-2">
            {PILLARS.map((pillar, index) => (
              <Reveal key={pillar.index} delay={(index % 2) * 0.05}>
                <div
                  className="flex gap-5 border-t py-6"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <span className="eu-index-numeral pt-1">{pillar.index}</span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink">{pillar.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      {pillar.line}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ C. IMPACT IN ACTION ============================ */}
      <section id="impact" className="scroll-mt-24 py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Impact in action"
              title="The work is public. So is the record."
              lead="Every format below is documented by an InteractUp channel — the official site, the organisation's Instagram, or its Unstop listings."
            />
          </Reveal>

          {/* Impact dashboard */}
          <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-y py-8 lg:grid-cols-4" style={{ borderColor: 'var(--border-subtle)' }}>
            {IMPACT_STATS.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.05}>
                <div>
                  <p className="eu-display text-[2.1rem] leading-none text-ink sm:text-[2.6rem]">
                    <CountUp value={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
                  </p>
                  <p className="mt-2 max-w-[14rem] text-sm leading-snug text-ink-secondary">
                    {stat.label}
                  </p>
                  <p className="mt-1.5 text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                    {stat.source}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-7">
              <EditorialImage
                src="/images/session-stage.jpg"
                alt="A student speaking during an InteractUp session"
                ratio="3 / 2"
                zoom
                overline="On stage"
                caption="Practice is the format: speaking rounds, mock press, debate and theatre."
                placeholderLabel="Event photography slot — official InteractUp stage photography to be added"
              />
            </Reveal>

            <div className="lg:col-span-5">
              {VERIFIED_MOMENTS.slice(0, 3).map((moment, index) => (
                <Reveal key={moment.id} delay={index * 0.06}>
                  <article
                    className="border-t py-5 first:border-t-0 first:pt-0"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <p className="eu-eyebrow-muted">{moment.category} · {moment.format}</p>
                    <h3 className="mt-2 font-display text-lg font-bold leading-snug text-ink">
                      {moment.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {moment.summary}
                    </p>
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
              <Reveal>
                <Link
                  to="/impact"
                  onClick={() => playCue('navigate')}
                  className="eu-underline-link mt-4"
                >
                  See every verified moment
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ D. OUR INITIATIVES ============================ */}
      <section
        id="initiatives"
        className="scroll-mt-24 border-t py-16 sm:py-20 lg:py-28"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <SectionHeading
                eyebrow="Our initiatives"
                title="Twelve rooms. One throughline: practice."
                lead="Each initiative is a different environment for the same work — speaking clearly, thinking under pressure, and building something real with other people."
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Link to="/initiatives" onClick={() => playCue('navigate')} className="eu-underline-link">
                Explore the directory
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          {/* Index */}
          <div className="mt-10 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
            {INITIATIVES.map((initiative, index) => (
              <Reveal key={initiative.slug} delay={Math.min(index * 0.02, 0.16)}>
                <Link
                  to={`/initiatives#${initiative.slug}`}
                  onClick={() => playCue('navigate')}
                  className="group flex items-baseline justify-between gap-4 border-t py-3.5"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <span className="flex items-baseline gap-3">
                    <span className="eu-index-numeral">{initiative.index}</span>
                    <span className="font-grotesk text-[13.5px] font-semibold text-ink transition-colors group-hover:text-[var(--brand-terracotta)]">
                      {initiative.name}
                    </span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-ink-muted opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </div>

          {/* Three spotlights, deliberately unequal */}
          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-7">
              <article>
                <EditorialImage
                  src="/images/campus-circle.jpg"
                  alt="InteractUp members working together on a live project"
                  ratio="16 / 10"
                  zoom
                  overline={featuredInitiatives[1]?.category}
                  placeholderLabel="Initiative photography slot — official image to be added"
                />
                <p className="eu-eyebrow mt-5">{featuredInitiatives[1]?.name}</p>
                <h3 className="mt-2 font-display text-2xl font-bold leading-snug text-ink sm:text-[1.75rem]">
                  {featuredInitiatives[1]?.tagline}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-secondary">
                  {featuredInitiatives[1]?.description}
                </p>
                <Link to={`/initiatives#${featuredInitiatives[1]?.slug}`} onClick={() => playCue('navigate')} className="eu-underline-link mt-5">
                  Inside this initiative
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </article>
            </Reveal>

            <div className="lg:col-span-5">
              {[featuredInitiatives[0], featuredInitiatives[2]].map((initiative, index) =>
                initiative ? (
                  <Reveal key={initiative.slug} delay={index * 0.06}>
                    <article
                      className="border-t py-6 first:border-t-0 first:pt-0"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    >
                      <p className="eu-eyebrow-muted">{initiative.category}</p>
                      <h3 className="mt-2 font-display text-xl font-bold leading-snug text-ink">
                        {initiative.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        {initiative.tagline}
                      </p>
                      <Link
                        to={`/initiatives#${initiative.slug}`}
                        onClick={() => playCue('navigate')}
                        className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted hover:text-[var(--brand-terracotta)]"
                      >
                        Read more
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    </article>
                  </Reveal>
                ) : null
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ============================ E. FOR COLLEGES ============================ */}
      <section id="for-colleges" className="eu-band-teal scroll-mt-24 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <Reveal>
                <SectionHeading
                  tone="invert"
                  eyebrow="For colleges"
                  title="Build a campus where students go beyond academics."
                  lead="An InteractUp campus chapter gives your students a running calendar of practice, competition and professional exposure — without adding to your faculty's workload."
                />
              </Reveal>
              <Reveal delay={0.08}>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    to="/campus-clubs"
                    onClick={() => playCue('navigate')}
                    className="eu-btn bg-[#F3F0E8] text-[#142D3B] hover:opacity-90"
                  >
                    Bring InteractUp to your campus
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/campus-clubs#enquiry-form"
                    onClick={() => playCue('navigate')}
                    className="eu-btn border"
                    style={{ borderColor: 'rgba(243,240,232,0.4)', color: '#F3F0E8' }}
                  >
                    Start a campus partnership
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <ul>
                {COLLEGE_POINTS.map((point, index) => (
                  <Reveal key={point} delay={index * 0.05}>
                    <li
                      className="flex items-start gap-4 border-t py-4 first:border-t-0"
                      style={{ borderColor: 'rgba(243,240,232,0.22)' }}
                    >
                      <span className="eu-index-numeral pt-0.5" style={{ color: '#E0A184' }}>
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-sm leading-relaxed" style={{ color: 'rgba(243,240,232,0.86)' }}>
                        {point}
                      </span>
                    </li>
                  </Reveal>
                ))}
              </ul>
              <Reveal>
                <p className="mt-6 text-[11px] leading-relaxed" style={{ color: 'rgba(243,240,232,0.6)' }}>
                  Collaboration scope is agreed with each institution. InteractUp publishes 45+
                  campus chapters on interactup.in.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ F. FOR BRANDS ============================ */}
      <section id="for-brands" className="scroll-mt-24 py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionHeading
                  eyebrow="For brands & partners"
                  title="Let’s create opportunities that matter."
                  lead="Work with an audience that is actively building skills, not just scrolling. Every collaboration is attached to a format with a real outcome."
                />
              </Reveal>
              <Reveal delay={0.08}>
                <Link to="/partnerships" onClick={() => playCue('navigate')} className="eu-btn eu-btn-primary mt-8">
                  Become a Partner
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <p className="eu-eyebrow-muted">Where brands can plug in</p>
              <div className="mt-4 grid gap-x-10 sm:grid-cols-2">
                {PARTNER_AREAS.map((area, index) => (
                  <Reveal key={area} delay={index * 0.03}>
                    <div
                      className="flex items-center justify-between border-t py-3.5"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    >
                      <span className="text-sm font-medium text-ink">{area}</span>
                      <span className="eu-index-numeral">{String(index + 1).padStart(2, '0')}</span>
                    </div>
                  </Reveal>
                ))}
              </div>
              <Reveal>
                <p className="mt-6 max-w-xl text-sm leading-relaxed text-ink-secondary">
                  Partners get meaningful engagement with young audiences, visibility inside relevant
                  initiatives, and association with education and social impact — not a logo on a
                  banner.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ G. JOIN THE MOVEMENT ============================ */}
      <section
        id="join"
        className="scroll-mt-24 border-y py-16 sm:py-20 lg:py-24"
        style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-subtle)' }}
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Join the movement"
              title="Three doors. Pick the one that fits."
              lead="InteractUp runs on students who show up, colleges that open doors, and organisations that fund the room."
            />
          </Reveal>

          <div className="mt-12 grid gap-px lg:grid-cols-3" style={{ backgroundColor: 'var(--border-subtle)' }}>
            {PATHWAYS.map((pathway, index) => (
              <Reveal key={pathway.label} delay={index * 0.06} className="h-full">
                <div
                  className="flex h-full flex-col justify-between p-7 lg:p-8"
                  style={{ backgroundColor: 'var(--bg-void)' }}
                >
                  <div>
                    <p className="eu-eyebrow-muted">{pathway.label}</p>
                    <h3 className="mt-3 font-display text-xl font-bold leading-snug text-ink sm:text-2xl">
                      {pathway.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {pathway.detail}
                    </p>
                  </div>
                  <Link
                    to={pathway.to}
                    onClick={() => playCue('navigate')}
                    className="eu-underline-link mt-7"
                  >
                    {pathway.cta}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t pt-8 md:flex-row md:items-center" style={{ borderColor: 'var(--border-subtle)' }}>
              <div>
                <h3 className="font-display text-xl font-bold text-ink">
                  Not sure where you fit? Start with a conversation.
                </h3>
                <p className="mt-1.5 text-sm text-ink-secondary">
                  Tell us what you want to practise, host or fund.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    playCue('click');
                    onOpenJoin?.();
                  }}
                  className="eu-btn eu-btn-accent"
                >
                  Join InteractUp
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <Link to="/contact" onClick={() => playCue('navigate')} className="eu-btn eu-btn-outline">
                  Contact the team
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================ PLATFORM ============================ */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <Reveal>
              <p className="eu-eyebrow-muted">Inside the platform</p>
              <h2 className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">
                Practice is better with a map.
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-secondary">
                Four interactive worlds, a career graph and an impact passport — the working tools
                behind the initiatives.
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <Link to="/platform" onClick={() => playCue('navigate')} className="eu-underline-link">
                Open the platform
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-8 grid gap-px sm:grid-cols-2 lg:grid-cols-4" style={{ backgroundColor: 'var(--border-subtle)' }}>
            {[
              { name: 'Skillverse', to: '/worlds/skillverse', hint: 'Skills you own, skills you need next.' },
              { name: 'Opportunity Galaxy', to: '/worlds/opportunity-galaxy', hint: 'Internships, projects, competitions.' },
              { name: 'Challenge Zone', to: '/worlds/challenge-zone', hint: 'Debates, missions, streaks.' },
              { name: 'Impact World', to: '/worlds/impact-world', hint: 'Your verified contribution record.' },
            ].map((world, index) => (
              <Reveal key={world.to} delay={index * 0.04} className="h-full">
                <Link
                  to={world.to}
                  onClick={() => playCue('navigate')}
                  className="group flex h-full flex-col justify-between gap-6 p-6"
                  style={{ backgroundColor: 'var(--bg-void)' }}
                >
                  <span className="eu-index-numeral">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink transition-colors group-hover:text-[var(--brand-terracotta)]">
                      {world.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">{world.hint}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
