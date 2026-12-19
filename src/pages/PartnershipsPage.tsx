import React from 'react';
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { EnquiryForm } from '../components/editorial/EnquiryForm';
import { EditorialImage } from '../components/editorial/EditorialImage';
import { Reveal } from '../components/editorial/Reveal';
import { SectionHeading } from '../components/editorial/SectionHeading';
import { OFFICIAL_LINKS } from '../data/ecosystemData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const COLLABORATION_AREAS = [
  {
    title: 'Event sponsorships',
    detail:
      'Attach your brand to a format that already runs: a national competition, a summit track or a campus activation.',
  },
  {
    title: 'Youth engagement campaigns',
    detail:
      'Campaigns built with the community rather than broadcast at it — briefs, participation and follow-through.',
  },
  {
    title: 'Industry talks',
    detail:
      'Put your leaders in front of an audience that asks real questions. InspireTalk sessions run in person and online.',
  },
  {
    title: 'Mentorship programmes',
    detail:
      'Structured mentor cohorts where your people work with students across a term, not a single photo opportunity.',
  },
  {
    title: 'Skill development workshops',
    detail:
      'Practical workshops on the capabilities your industry actually hires for, delivered with our committees.',
  },
  {
    title: 'Innovation challenges',
    detail:
      'A problem statement from your organisation, worked on by multidisciplinary student teams through Blueprint Syndicate and the Start-Up Group.',
  },
  {
    title: 'Community initiatives',
    detail:
      'Support InteractUp Social drives in schools and neighbourhoods, with reporting on what was delivered.',
  },
];

const BRAND_VALUE = [
  {
    title: 'Meaningful engagement with a young audience',
    detail:
      'Students who are actively building skills, not passively consuming content. Attention earned by being useful.',
  },
  {
    title: 'Visibility inside relevant initiatives',
    detail:
      'Presence where the work happens — a competition stage, a workshop, a live project brief — rather than a banner.',
  },
  {
    title: 'A credible route into youth development',
    detail:
      'Contribute to a free, multidisciplinary programme with a documented public record and named formats.',
  },
  {
    title: 'Association with education and social impact',
    detail:
      'Align with education support and civic work through InteractUp Social, not just marketing spend.',
  },
  {
    title: 'Long-term institutional relationships',
    detail:
      'Start with one format, continue across terms, and extend into campus and community collaborations.',
  },
];

const ENGAGEMENT_STEPS = [
  {
    step: '01',
    title: 'Share the brief',
    detail:
      'What you want to achieve, the audience you care about, and any constraints on timing or budget.',
  },
  {
    step: '02',
    title: 'Scope the format',
    detail:
      'We propose one or two formats from the initiative directory, with deliverables, dates and what success looks like.',
  },
  {
    step: '03',
    title: 'Run it and report',
    detail:
      'The collaboration runs with a named point of contact, and both sides review outcomes afterwards.',
  },
];

export const PartnershipsPage: React.FC = () => {
  useDocumentMeta(
    'Partnerships — InteractUp',
    'Partner with InteractUp on event sponsorships, youth engagement campaigns, industry talks, mentorship, skill workshops, innovation challenges and community initiatives.'
  );

  return (
    <main className="pt-[68px]">
      {/* Masthead */}
      <header className="border-b" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal immediate>
                <p className="eu-eyebrow">Partnerships · For brands &amp; organisations</p>
                <h1 className="eu-display mt-5 text-[2.2rem] leading-[1.02] sm:text-[3.1rem] lg:text-[3.7rem]">
                  Let’s create opportunities that{" "}
                  <span style={{ color: 'var(--brand-terracotta)' }}>matter.</span>
                </h1>
                <p className="eu-lead mt-6 max-w-xl">
                  InteractUp works with organisations that want a real relationship with young
                  people — through formats that already run, on campuses that already host them.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a href="#partner-enquiry" className="eu-btn eu-btn-primary">
                    Become a Partner
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a href="#opportunities" className="eu-btn eu-btn-outline">
                    See collaboration areas
                  </a>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal immediate delay={0.08}>
                <EditorialImage
                  src="/images/session-stage.jpg"
                  alt="A speaker addressing students at an InteractUp session"
                  ratio="4 / 3"
                  priority
                  zoom
                  overline="In the room"
                  caption="Industry sessions put practitioners in front of students who are already practising."
                  placeholderLabel="Partnership photography slot — official InteractUp session imagery to be added"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </header>

      {/* Collaboration areas */}
      <section id="opportunities" className="scroll-mt-24 py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Where brands can plug in"
              title="Seven ways to work together."
              lead="Each one attaches your organisation to a format with a defined audience and a visible outcome."
            />
          </Reveal>

          <div className="mt-10 grid gap-x-14 md:grid-cols-2">
            {COLLABORATION_AREAS.map((area, index) => (
              <Reveal key={area.title} delay={(index % 2) * 0.04}>
                <div
                  className="grid grid-cols-[auto_1fr] gap-5 border-t py-5"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <span className="eu-index-numeral pt-1">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="font-display text-base font-bold text-ink sm:text-lg">
                      {area.title}
                    </h3>
                    <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-ink-secondary">
                      {area.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Value */}
      <section
        className="border-y py-14 sm:py-20"
        style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-subtle)' }}
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionHeading
                  eyebrow="What you get"
                  title="Value that survives the campaign window."
                  lead="Youth audiences are quick to spot a logo drop. What holds attention is being genuinely useful to people who are building something."
                />
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              {BRAND_VALUE.map((value, index) => (
                <Reveal key={value.title} delay={index * 0.04}>
                  <div className="border-t py-5" style={{ borderColor: 'var(--border-subtle)' }}>
                    <h3 className="font-display text-base font-bold text-ink">{value.title}</h3>
                    <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-secondary">
                      {value.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="How a collaboration starts"
              title="Three steps, one point of contact."
            />
          </Reveal>
          <div className="mt-10 grid gap-px md:grid-cols-3" style={{ backgroundColor: 'var(--border-subtle)' }}>
            {ENGAGEMENT_STEPS.map((step, index) => (
              <Reveal key={step.step} delay={index * 0.05} className="h-full">
                <div
                  className="flex h-full flex-col justify-between gap-8 p-7"
                  style={{ backgroundColor: 'var(--bg-void)' }}
                >
                  <span className="eu-display text-[2rem] leading-none" style={{ color: 'var(--brand-terracotta)' }}>
                    {step.step}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-ink">{step.title}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-ink-secondary">
                      {step.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Partner directory */}
      <section className="border-y py-14" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2" style={{ color: 'var(--brand-terracotta)' }}>
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <p className="eu-eyebrow">Partner directory</p>
              </div>
              <h2 className="eu-display mt-3 text-[1.6rem] leading-tight sm:text-[2rem]">
                No logo wall until there is something to put on it.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
                This page deliberately shows no partner logos. Names and marks are published only
                once a collaboration is confirmed and the organisation has approved its use. Ask the
                team for the current partner list when you write in.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <a
                href={OFFICIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="eu-underline-link"
              >
                Ask for the partner list
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionHeading
                  eyebrow="Become a partner"
                  title="Start with a conversation."
                  lead="Tell us what you want to achieve and we will propose a format that fits — no deck required."
                />
                <div className="mt-8 border-t pt-6" style={{ borderColor: 'var(--border-subtle)' }}>
                  <p className="eu-eyebrow-muted">Direct channels</p>
                  <ul className="mt-3 space-y-2.5 text-sm text-ink-secondary">
                    <li>
                      <a
                        href={OFFICIAL_LINKS.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:text-[var(--brand-terracotta)]"
                      >
                        LinkedIn — message the team
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </li>
                    <li>
                      <a
                        href={OFFICIAL_LINKS.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:text-[var(--brand-terracotta)]"
                      >
                        interactup.in — official website
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  </ul>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Reveal delay={0.06}>
                <EnquiryForm
                  pathway="partner"
                  id="partner-enquiry"
                  heading="Partnership enquiry"
                  intro="Fields marked * are required. Your details stay in this browser."
                  submitLabel="Prepare partnership enquiry"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
