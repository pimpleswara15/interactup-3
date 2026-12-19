import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Instagram, Linkedin } from 'lucide-react';
import { EnquiryForm, EnquiryPathway } from '../components/editorial/EnquiryForm';
import { Reveal } from '../components/editorial/Reveal';
import { SectionHeading } from '../components/editorial/SectionHeading';
import { OFFICIAL_LINKS } from '../data/ecosystemData';
import { SOCIAL_CHANNELS } from '../data/impactData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useSound } from '../services/soundStore';

const PATHWAYS: Array<{
  id: EnquiryPathway;
  label: string;
  headline: string;
  detail: string;
  submitLabel: string;
}> = [
  {
    id: 'student',
    label: 'Students',
    headline: 'Start practising.',
    detail:
      'Tell us what you want to work on — speaking, debate, live projects or a specific initiative — and we will point you to the right room.',
    submitLabel: 'Prepare student enquiry',
  },
  {
    id: 'college',
    label: 'Colleges',
    headline: 'Open a campus chapter.',
    detail:
      'Share your institution, city and priorities. We will propose a chapter structure around your academic calendar.',
    submitLabel: 'Prepare campus enquiry',
  },
  {
    id: 'partner',
    label: 'Corporate partners',
    headline: 'Build something with us.',
    detail:
      'Sponsorships, campaigns, talks, mentorship, workshops, challenges or community initiatives — start with what you want to achieve.',
    submitLabel: 'Prepare partnership enquiry',
  },
  {
    id: 'general',
    label: 'General',
    headline: 'Everything else.',
    detail:
      'Media, alumni, volunteering, collaborations or a question that does not fit the other three doors.',
    submitLabel: 'Prepare enquiry',
  },
];

const TOPIC_MAP: Record<string, EnquiryPathway> = {
  student: 'student',
  college: 'college',
  company: 'partner',
  partner: 'partner',
  community: 'general',
  entrepreneur: 'general',
  general: 'general',
};

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { playCue } = useSound();
  useDocumentMeta(
    'Contact InteractUp — Students, Colleges & Partners',
    'Contact InteractUp: separate enquiry pathways for students, colleges, corporate partners and general questions, plus verified official channels.'
  );

  const initialTopic = searchParams.get('topic');
  const [pathway, setPathway] = useState<EnquiryPathway>(
    initialTopic ? (TOPIC_MAP[initialTopic] ?? 'student') : 'student'
  );

  useEffect(() => {
    const topic = searchParams.get('topic');
    if (topic && TOPIC_MAP[topic]) setPathway(TOPIC_MAP[topic]);
  }, [searchParams]);

  const active = PATHWAYS.find((item) => item.id === pathway) ?? PATHWAYS[0];

  return (
    <main className="pt-[68px]">
      {/* Masthead */}
      <header className="border-b" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal immediate>
                <p className="eu-eyebrow">Contact</p>
                <h1 className="eu-display mt-5 text-[2.2rem] leading-[1.02] sm:text-[3.1rem] lg:text-[3.7rem]">
                  Four doors in.
                  <br />
                  <span style={{ color: 'var(--brand-terracotta)' }}>One team.</span>
                </h1>
                <p className="eu-lead mt-6 max-w-xl">
                  Choose the pathway that fits, and your enquiry reaches the right part of
                  InteractUp — student programmes, campus operations or partnerships.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-5 lg:pt-10">
              <Reveal immediate delay={0.08}>
                <div className="border-t pt-6" style={{ borderColor: 'var(--border-subtle)' }}>
                  <p className="eu-eyebrow-muted">Official channels</p>
                  <ul className="mt-4 space-y-3">
                    {SOCIAL_CHANNELS.map((channel) => (
                      <li key={channel.label}>
                        <a
                          href={channel.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-baseline justify-between gap-3 border-b pb-2.5"
                          style={{ borderColor: 'var(--border-subtle)' }}
                        >
                          <span>
                            <span className="block text-sm font-semibold text-ink transition-colors group-hover:text-[var(--brand-terracotta)]">
                              {channel.label}
                            </span>
                            <span className="mt-0.5 block text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                              {channel.handle}
                            </span>
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-ink-muted" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </header>

      {/* Pathways */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="eu-eyebrow">Choose a pathway</p>
                <div className="mt-4 grid grid-cols-2 gap-px" style={{ backgroundColor: 'var(--border-subtle)' }}>
                  {PATHWAYS.map((item) => {
                    const isActive = item.id === pathway;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          playCue('click');
                          setPathway(item.id);
                        }}
                        aria-pressed={isActive}
                        className="p-4 text-left transition-colors"
                        style={{
                          backgroundColor: isActive ? 'var(--brand-teal)' : 'var(--bg-void)',
                          color: isActive ? '#F3F0E8' : 'var(--text-primary)',
                        }}
                      >
                        <span className="block text-[13px] font-semibold leading-tight">
                          {item.label}
                        </span>
                        <span
                          className="mt-1 block text-[10px] uppercase tracking-[0.1em]"
                          style={{ color: isActive ? 'rgba(243,240,232,0.6)' : 'var(--text-muted)' }}
                        >
                          {isActive ? 'Selected' : 'Enquire'}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6">
                  <h2 className="eu-display text-[1.4rem] leading-tight sm:text-[1.6rem]">
                    {active.headline}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{active.detail}</p>
                </div>

                <div className="mt-7 border-t pt-5" style={{ borderColor: 'var(--border-subtle)' }}>
                  <p className="eu-eyebrow-muted">What happens next</p>
                  <ol className="mt-3 space-y-2.5">
                    {[
                      'You prepare a formatted enquiry in this browser.',
                      'Copy it and send it through an official InteractUp channel.',
                      'The relevant team responds with next steps.',
                    ].map((step, index) => (
                      <li key={step} className="flex gap-3 text-[13px] leading-relaxed text-ink-secondary">
                        <span className="eu-index-numeral pt-0.5">{String(index + 1).padStart(2, '0')}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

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

            <div className="lg:col-span-7">
              <Reveal delay={0.06}>
                <EnquiryForm
                  key={pathway}
                  pathway={pathway}
                  id="contact-enquiry"
                  heading={active.label === 'General' ? 'General enquiry' : `${active.label} enquiry`}
                  intro="Fields marked * are required. Validation runs as you submit — nothing leaves your browser."
                  submitLabel={active.submitLabel}
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="border-t py-12 sm:py-14" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <SectionHeading
                eyebrow="Before you write"
                title="A useful brief saves a week."
                lead="Tell us the outcome you want and the constraint you are working with. One clear paragraph beats a brochure."
              />
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <a
                href={OFFICIAL_LINKS.website}
                target="_blank"
                rel="noopener noreferrer"
                className="eu-underline-link"
              >
                interactup.in
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
