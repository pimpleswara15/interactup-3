import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { EnquiryForm } from '../components/editorial/EnquiryForm';
import { EditorialImage } from '../components/editorial/EditorialImage';
import { Reveal } from '../components/editorial/Reveal';
import { SectionHeading } from '../components/editorial/SectionHeading';
import { OFFICIAL_LINKS } from '../data/ecosystemData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const COLLEGE_BENEFITS = [
  {
    title: 'Communication and leadership that survive an interview',
    detail:
      'Students practise speaking weekly — not once a semester — so placement interviews stop being the first time they have to think on their feet.',
  },
  {
    title: 'Competitions and challenges with a national field',
    detail:
      'Campus teams enter InteractUp formats such as Nexus, Signal and The Great Debate, alongside students from other streams and cities.',
  },
  {
    title: 'Exposure to working professionals',
    detail:
      'InspireTalk sessions bring industry leaders, founders and practitioners into the room, in person or online.',
  },
  {
    title: 'Mentorship and professional networking',
    detail:
      'Students meet mentors and peers who are already working, and keep those relationships after graduation.',
  },
  {
    title: 'Live projects and practical learning',
    detail:
      'Pan-India cohorts execute mystery audits, market research and corporate assignments — assessed by the commissioning organisation.',
  },
  {
    title: 'Student-led communities on campus',
    detail:
      'A chapter is run by students with faculty oversight, so initiative and ownership sit with the people it is meant to develop.',
  },
  {
    title: 'Multidisciplinary collaboration',
    detail:
      'Engineering, management, law, medicine, commerce and arts students work on the same problem — the way real organisations do.',
  },
];

/** Published by InteractUp as partner-college benefits. */
const CHAPTER_UNLOCKS = [
  {
    title: 'Campus competitions',
    detail: 'Structured competitions that build soft skills, leadership and future-leader readiness.',
  },
  {
    title: 'Research & development integration',
    detail: 'Campus management can collaborate on skill workflows and deploy proven student-support methods.',
  },
  {
    title: 'Campus live projects',
    detail: 'Industry projects brought to campus and tailored to campus requirements.',
  },
  {
    title: 'Campus internships',
    detail: 'Curated internship pathways aligned to campus schedules and specialisations.',
  },
  {
    title: 'International delegation exposure',
    detail: 'Selected campus students receive international delegation opportunities through InteractUp International.',
  },
  {
    title: 'Campus immersion programmes',
    detail: 'Structured immersion cohorts, including the flagship New Delhi edition, hosted for partner campuses.',
  },
];

const SUPPORT_STRUCTURE = [
  {
    title: 'Campus club establishment guidance',
    detail:
      'A working structure for the chapter: roles, a student core team, a faculty point of contact and a first-term calendar.',
  },
  {
    title: 'Student engagement and initiative access',
    detail:
      'Access to the initiative directory — fluency batches, Connect Circles, Mind Nutrients, competitions and live projects.',
  },
  {
    title: 'Event and workshop collaboration',
    detail:
      'Joint sessions, workshops and campus activations designed with your department rather than dropped on it.',
  },
  {
    title: 'Opportunity and competition sharing',
    detail:
      'Open competitions, internships and project calls shared with the chapter as they are announced.',
  },
  {
    title: 'Coordination with campus representatives',
    detail:
      'A named point of contact inside InteractUp’s Community & Campus Operations, working with your student leads.',
  },
];

const JOURNEY = [
  {
    step: '01',
    title: 'Enquiry',
    detail: 'Share your institution, city and what you want students to gain. The form below takes two minutes.',
  },
  {
    step: '02',
    title: 'Introductory conversation',
    detail:
      'A short call with your faculty coordinator to understand your academic calendar, student mix and priorities.',
  },
  {
    step: '03',
    title: 'Design the chapter',
    detail:
      'Agree the structure: faculty sponsor, student core team, the initiatives you want to start with, and the first-term calendar.',
  },
  {
    step: '04',
    title: 'Launch with one activation',
    detail:
      'Start with a single format — a speaking session, a competition or a live project brief — instead of a launch event.',
  },
  {
    step: '05',
    title: 'Run and review',
    detail:
      'The chapter runs its own calendar with InteractUp support, and both sides review what worked each term.',
  },
];

const FAQS = [
  {
    q: 'Who runs the chapter day to day?',
    a: 'A student core team, with a faculty coordinator providing institutional oversight and InteractUp’s Community & Campus Operations providing programme support.',
  },
  {
    q: 'What does the college need to provide?',
    a: 'A faculty point of contact, a student core team, and permission to host sessions and events on campus. Programme content and formats come from InteractUp.',
  },
  {
    q: 'Is participation free for students?',
    a: 'InteractUp’s student-facing community is free to join. Specific programmes, immersion cohorts or sponsored formats may carry their own terms, which are stated before registration.',
  },
  {
    q: 'How long before a chapter is running?',
    a: 'It depends on your academic calendar. Most of the design work happens in the first two conversations; the first activation is scheduled around your term dates.',
  },
];

export const CampusClubsPage: React.FC = () => {
  useDocumentMeta(
    'Bring InteractUp to Your Campus — Campus Clubs',
    'Establish an InteractUp campus club: competitions, live projects, internships, mentorship and international delegation pathways for students across every discipline.'
  );

  return (
    <main className="pt-[68px]">
      {/* Masthead */}
      <header className="border-b" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal immediate>
                <p className="eu-eyebrow">Campus clubs · For institutions</p>
                <h1 className="eu-display mt-5 text-[2.2rem] leading-[1.02] sm:text-[3.1rem] lg:text-[3.7rem]">
                  Build a campus where students go{" "}
                  <span style={{ color: 'var(--brand-terracotta)' }}>beyond academics.</span>
                </h1>
                <p className="eu-lead mt-6 max-w-xl">
                  An InteractUp campus club gives your students a running calendar of practice,
                  competition and professional exposure — with a structure that faculty can actually
                  oversee.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a href="#enquiry-form" className="eu-btn eu-btn-primary">
                    Start a Campus Partnership
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a href="#model" className="eu-btn eu-btn-outline">
                    How the model works
                  </a>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal immediate delay={0.08}>
                <EditorialImage
                  src="/images/campus-circle.jpg"
                  alt="Students working together in a campus chapter session"
                  ratio="4 / 3"
                  priority
                  zoom
                  overline="On campus"
                  caption="Chapters are student-led, faculty-overseen and supported by InteractUp’s campus operations."
                  placeholderLabel="Campus photography slot — official InteractUp chapter photography to be added"
                />
                <dl className="mt-5 grid grid-cols-2 gap-4 border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                  <div>
                    <dt className="eu-eyebrow-muted">Campus chapters</dt>
                    <dd className="mt-1 font-display text-xl font-bold text-ink">45+</dd>
                  </div>
                  <div>
                    <dt className="eu-eyebrow-muted">Community</dt>
                    <dd className="mt-1 font-display text-xl font-bold text-ink">4,500+</dd>
                  </div>
                </dl>
                <p className="mt-2 text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                  Figures published by InteractUp
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </header>

      {/* Why colleges */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <SectionHeading
                  eyebrow="Why colleges collaborate"
                  title="Employability is a practice problem, not a curriculum problem."
                  lead="Your students already have the syllabus. What they lack is a low-risk room to speak, compete and build with people outside their stream."
                />
                <p className="mt-5 text-sm leading-relaxed text-ink-secondary">
                  A chapter turns that room into a standing part of campus life — with a calendar,
                  not a one-off seminar.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-8">
              {COLLEGE_BENEFITS.map((benefit, index) => (
                <Reveal key={benefit.title} delay={(index % 3) * 0.04}>
                  <div
                    className="grid grid-cols-[auto_1fr] gap-5 border-t py-5 sm:gap-8"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <span className="eu-index-numeral pt-1">{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <h3 className="font-display text-base font-bold leading-snug text-ink sm:text-lg">
                        {benefit.title}
                      </h3>
                      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-secondary">
                        {benefit.detail}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The model */}
      <section
        id="model"
        className="scroll-mt-24 border-y py-14 sm:py-20"
        style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-subtle)' }}
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="The campus club model"
              title="What an InteractUp campus club actually is."
              lead="A student-led chapter of a national youth-development organisation: one faculty sponsor, one student core team, and a term calendar built from InteractUp’s initiative directory."
            />
          </Reveal>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <Reveal>
                <h3 className="font-display text-lg font-bold text-ink">What students unlock</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Benefits InteractUp publishes for partner colleges.
                </p>
              </Reveal>
              <div className="mt-5">
                {CHAPTER_UNLOCKS.map((item, index) => (
                  <Reveal key={item.title} delay={index * 0.03}>
                    <div className="border-t py-4" style={{ borderColor: 'var(--border-subtle)' }}>
                      <h4 className="font-display text-sm font-bold text-ink">{item.title}</h4>
                      <p className="mt-1 text-[13px] leading-relaxed text-ink-secondary">
                        {item.detail}
                      </p>
                    </div>
                  </Reveal>
                ))}
                <p className="mt-3 text-[11px] leading-relaxed text-ink-muted">
                  Source · interactup.in partner college benefits. InteractUp notes that further
                  benefits are disclosed directly to official chapters as new initiatives roll out.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Reveal>
                <h3 className="font-display text-lg font-bold text-ink">What InteractUp can support</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  The proposed support structure. Final scope is agreed with each institution — no
                  campus is promised a service that has not been confirmed.
                </p>
              </Reveal>
              <div className="mt-5">
                {SUPPORT_STRUCTURE.map((item, index) => (
                  <Reveal key={item.title} delay={index * 0.04}>
                    <div
                      className="grid grid-cols-[auto_1fr] gap-4 border-t py-4"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    >
                      <span className="eu-index-numeral pt-0.5">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h4 className="font-display text-sm font-bold text-ink">{item.title}</h4>
                        <p className="mt-1 text-[13px] leading-relaxed text-ink-secondary">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="From enquiry to a running chapter"
              title="Five steps, no paperwork theatre."
              lead="The sequence is the same for every institution. What changes is the calendar."
            />
          </Reveal>

          <div className="mt-10 grid gap-px md:grid-cols-2 lg:grid-cols-5" style={{ backgroundColor: 'var(--border-subtle)' }}>
            {JOURNEY.map((step, index) => (
              <Reveal key={step.step} delay={index * 0.05} className="h-full">
                <div
                  className="flex h-full flex-col justify-between gap-8 p-6"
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

      {/* FAQ */}
      <section className="border-y py-14 sm:py-16" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <p className="eu-eyebrow">For principals &amp; coordinators</p>
                <h2 className="eu-display mt-4 text-[1.7rem] leading-tight sm:text-[2.1rem]">
                  The questions that usually come first.
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              {FAQS.map((faq, index) => (
                <Reveal key={faq.q} delay={index * 0.04}>
                  <div className="border-t py-5" style={{ borderColor: 'var(--border-subtle)' }}>
                    <h3 className="font-display text-base font-bold text-ink">{faq.q}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
                      {faq.a}
                    </p>
                  </div>
                </Reveal>
              ))}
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
                  eyebrow="Start a campus partnership"
                  title="Tell us about your institution."
                  lead="Share the essentials and the InteractUp team will come back with a proposed chapter structure for your campus."
                />
                <div className="mt-8 border-t pt-6" style={{ borderColor: 'var(--border-subtle)' }}>
                  <p className="eu-eyebrow-muted">Prefer to write directly?</p>
                  <ul className="mt-3 space-y-2.5 text-sm text-ink-secondary">
                    <li>
                      <a
                        href={OFFICIAL_LINKS.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:text-[var(--brand-terracotta)]"
                      >
                        interactup.in — official contact route
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </li>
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
                  </ul>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Reveal delay={0.06}>
                <EnquiryForm
                  pathway="college"
                  id="enquiry-form"
                  heading="Campus partnership enquiry"
                  intro="Fields marked * are required. Your details stay in this browser."
                  submitLabel="Prepare campus enquiry"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
