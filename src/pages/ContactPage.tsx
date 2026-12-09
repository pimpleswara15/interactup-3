import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, Check, Copy, ExternalLink, Send, Sparkles } from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/ecosystemData';
import { useSound } from '../services/soundStore';

type EnquiryTopic = 'student' | 'college' | 'company' | 'community' | 'entrepreneur';

interface FormErrors {
  name?: string;
  email?: string;
  organization?: string;
  message?: string;
}

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { playCue } = useSound();
  const initialTopic = (searchParams.get('topic') as EnquiryTopic) || 'student';

  const [topic, setTopic] = useState<EnquiryTopic>(
    ['student', 'college', 'company', 'community', 'entrepreneur'].includes(initialTopic)
      ? initialTopic
      : 'student'
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedBrief, setPreparedBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const paramTopic = searchParams.get('topic') as EnquiryTopic | null;
    if (
      paramTopic &&
      ['student', 'college', 'company', 'community', 'entrepreneur'].includes(paramTopic)
    ) {
      setTopic(paramTopic);
    }
  }, [searchParams]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) next.name = 'Please enter your full name (at least 2 characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (organization.trim().length < 2) {
      next.organization = 'Please enter your college, company, or community name.';
    }
    if (message.trim().length < 15) {
      next.message = 'Please share a brief description (at least 15 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      playCue('error');
      setPreparedBrief(null);
      return;
    }

    playCue('save');
    const brief = [
      `INTERACTUP ENQUIRY BRIEF`,
      `Category: ${topic.toUpperCase()}`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Institution / Organization: ${organization.trim()}`,
      `Message:\n${message.trim()}`,
    ].join('\n');

    setPreparedBrief(brief);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!preparedBrief) return;
    try {
      await navigator.clipboard.writeText(preparedBrief);
      playCue('save');
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      playCue('error');
      setCopied(false);
    }
  };

  return (
    <main className="min-h-screen pt-24 pb-28 md:pt-28 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-lime-accent">
          Contact &amp; Join InteractUp
        </span>
        <h1 className="mt-3 max-w-4xl font-display text-4xl font-extrabold text-ink sm:text-6xl">
          CONNECT WITH THE MOVEMENT.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
          Join InteractUp’s pro bono youth community via verified official portals or prepare a
          validated enquiry brief for institutional, corporate, or collaboration requests.
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="glass-panel-lime rounded-3xl p-6">
              <div className="flex items-center gap-2 text-lime-accent">
                <Sparkles className="h-5 w-5" />
                <span className="font-mono-tech text-xs uppercase tracking-wider">
                  Verified Official Destinations
                </span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold text-ink">
                Official InteractUp Channels
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Program registrations, community onboarding links, and active challenge updates are
                published directly on InteractUp’s official portals.
              </p>

              <div className="mt-5 space-y-3">
                <a
                  href={OFFICIAL_LINKS.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-[#84CC16]/45 bg-[#C8FF00]/15 p-4 transition hover:bg-[#C8FF00]/25"
                >
                  <div>
                    <p className="font-grotesk text-sm font-bold text-lime-accent">
                      Official Website — interactup.in
                    </p>
                    <p className="text-xs text-ink-secondary">
                      Main hub, University Immersion &amp; official contact routes
                    </p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-lime-accent" />
                </a>

                <a
                  href={OFFICIAL_LINKS.unstop}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-theme surface-card p-4 transition hover:border-[#7C3AED]"
                >
                  <div>
                    <p className="font-grotesk text-sm font-semibold text-ink">
                      Unstop Challenge &amp; Internship Portal
                    </p>
                    <p className="text-xs text-ink-muted">
                      InteractUp Nexus, Signal &amp; Core Committee drives
                    </p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-ink-muted" />
                </a>
              </div>
            </div>

            <div className="surface-card rounded-3xl border p-6">
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-ink-muted">
                Honest Form Handling Notice
              </p>
              <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                This frontend validates your inputs and builds a formatted enquiry brief locally so
                you can copy and submit it directly through InteractUp’s official portal without
                pretending a remote server received it.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card rounded-3xl border p-6 sm:p-8"
            >
              <h2 className="font-display text-2xl font-bold text-ink">
                Prepare an Enquiry Brief
              </h2>

              <div className="mt-5">
                <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-ink-muted">
                  I am reaching out as
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {(
                    [
                      ['student', 'Student'],
                      ['college', 'College / University'],
                      ['company', 'Company / Brand'],
                      ['community', 'Community / Volunteer'],
                      ['entrepreneur', 'Entrepreneur / Founder'],
                    ] as const
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        playCue('click');
                        setTopic(val);
                      }}
                      className={`rounded-full border px-3.5 py-1.5 font-grotesk text-xs font-semibold transition ${
                        topic === val
                          ? 'border-[#84CC16] bg-[#C8FF00] text-[#050814]'
                          : 'border-theme surface-input text-ink-secondary hover:text-ink'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-ink-secondary">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-theme surface-input px-3.5 py-2.5 text-sm placeholder-slate-400 focus:border-[#7C3AED] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 inline-flex items-center gap-1 text-xs text-rose-500">
                      <AlertCircle className="h-3 w-3" /> {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-ink-secondary">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-theme surface-input px-3.5 py-2.5 text-sm placeholder-slate-400 focus:border-[#7C3AED] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 inline-flex items-center gap-1 text-xs text-rose-500">
                      <AlertCircle className="h-3 w-3" /> {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-org" className="block text-xs font-medium text-ink-secondary">
                  College / Organization / Community *
                </label>
                <input
                  id="contact-org"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Where are you writing from?"
                  className="mt-1.5 w-full rounded-xl border border-theme surface-input px-3.5 py-2.5 text-sm placeholder-slate-400 focus:border-[#7C3AED] focus:outline-none"
                />
                {errors.organization && (
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-rose-500">
                    <AlertCircle className="h-3 w-3" /> {errors.organization}
                  </p>
                )}
              </div>

              <div className="mt-4">
                <label htmlFor="contact-msg" className="block text-xs font-medium text-ink-secondary">
                  How would you like to collaborate or participate? *
                </label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share goals, proposed dates, cohort size, or questions..."
                  className="mt-1.5 w-full rounded-xl border border-theme surface-input px-3.5 py-2.5 text-sm placeholder-slate-400 focus:border-[#7C3AED] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-rose-500">
                    <AlertCircle className="h-3 w-3" /> {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#C8FF00] px-6 py-3 font-grotesk text-xs font-bold uppercase tracking-wider text-[#050814] transition hover:bg-[#dcff66]"
              >
                <Send className="h-3.5 w-3.5" />
                Validate &amp; Format Enquiry Brief
              </button>

              {preparedBrief && (
                <div className="mt-6 rounded-2xl border border-[#84CC16]/45 surface-input p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] uppercase tracking-wider text-lime-accent">
                      Brief Ready (Not Auto-Sent — Copy &amp; Submit via Official Portal)
                    </span>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#84CC16]/40 px-3 py-1 font-grotesk text-xs font-semibold text-lime-accent"
                    >
                      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      {copied ? 'Copied' : 'Copy Brief'}
                    </button>
                  </div>
                  <pre className="mt-3 whitespace-pre-wrap font-mono-tech text-xs text-ink-secondary">
                    {preparedBrief}
                  </pre>
                  <div className="mt-4">
                    <a
                      href={OFFICIAL_LINKS.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-grotesk text-xs font-bold text-lime-accent hover:underline"
                    >
                      Proceed to interactup.in to submit <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </main>
  );
};
