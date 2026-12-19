import React, { useMemo, useState } from 'react';
import { AlertCircle, ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { OFFICIAL_LINKS } from '../../data/ecosystemData';

export type EnquiryPathway = 'student' | 'college' | 'partner' | 'general';

interface FieldState {
  name: string;
  role: string;
  email: string;
  organization: string;
  city: string;
  message: string;
}

type FieldKey = keyof FieldState;
type ErrorMap = Partial<Record<FieldKey, string>>;

interface EnquiryFormProps {
  pathway: EnquiryPathway;
  heading?: string;
  intro?: string;
  submitLabel?: string;
  /** Anchors the form for in-page CTAs. */
  id?: string;
  className?: string;
}

const PATHWAY_CONFIG: Record<
  EnquiryPathway,
  {
    briefLabel: string;
    organizationLabel: string;
    organizationRequired: boolean;
    cityRequired: boolean;
    messageLabel: string;
    messagePlaceholder: string;
  }
> = {
  college: {
    briefLabel: 'Campus partnership enquiry',
    organizationLabel: 'College / university name',
    organizationRequired: true,
    cityRequired: true,
    messageLabel: 'What would you like to build on campus?',
    messagePlaceholder:
      'Department, student strength, the outcomes you want, and any dates you are working towards.',
  },
  partner: {
    briefLabel: 'Brand partnership enquiry',
    organizationLabel: 'Organisation / brand',
    organizationRequired: true,
    cityRequired: true,
    messageLabel: 'Where do you see the collaboration?',
    messagePlaceholder:
      'Sponsorship, campaign, workshop, mentorship or a live project — plus the audience you want to reach.',
  },
  student: {
    briefLabel: 'Student enquiry',
    organizationLabel: 'College / university (optional)',
    organizationRequired: false,
    cityRequired: true,
    messageLabel: 'What are you hoping to practise?',
    messagePlaceholder:
      'Public speaking, debates, live projects, mentorship, or a specific initiative you want to join.',
  },
  general: {
    briefLabel: 'General enquiry',
    organizationLabel: 'Organisation (optional)',
    organizationRequired: false,
    cityRequired: false,
    messageLabel: 'How can we help?',
    messagePlaceholder: 'Share the context and what you need from the InteractUp team.',
  },
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Enquiry form used by the campus, partnership and contact pages.
 *
 * It validates properly and composes a formatted brief, but it does not pretend
 * to have transmitted anything: there is no enquiry endpoint in this project's
 * backend, so the visitor is handed a copyable brief plus the verified official
 * channels. That keeps the form honest rather than faking a success state.
 */
export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  pathway,
  heading,
  intro,
  submitLabel = 'Prepare enquiry',
  id = 'enquiry-form',
  className = '',
}) => {
  const config = PATHWAY_CONFIG[pathway];

  const [fields, setFields] = useState<FieldState>({
    name: '',
    role: '',
    email: '',
    organization: '',
    city: '',
    message: '',
  });
  const [errors, setErrors] = useState<ErrorMap>({});
  const [brief, setBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const update = (key: FieldKey, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): ErrorMap => {
    const next: ErrorMap = {};
    if (fields.name.trim().length < 2) next.name = 'Enter your full name.';
    if (!EMAIL_PATTERN.test(fields.email.trim())) next.email = 'Enter a valid email address.';
    if (config.organizationRequired && fields.organization.trim().length < 2) {
      next.organization = 'Enter the organisation name.';
    }
    if (config.cityRequired && fields.city.trim().length < 2) {
      next.city = 'Enter your city.';
    }
    if (fields.message.trim().length < 15) {
      next.message = 'Add a little more detail (at least 15 characters).';
    }
    return next;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setBrief(null);
      const firstKey = Object.keys(nextErrors)[0];
      document.getElementById(`${id}-${firstKey}`)?.focus();
      return;
    }

    const lines = [
      `INTERACTUP — ${config.briefLabel.toUpperCase()}`,
      '',
      `Name: ${fields.name.trim()}`,
      fields.role.trim() ? `Role: ${fields.role.trim()}` : null,
      `Email: ${fields.email.trim()}`,
      fields.organization.trim()
        ? `${config.organizationLabel.replace(' (optional)', '')}: ${fields.organization.trim()}`
        : null,
      fields.city.trim() ? `City: ${fields.city.trim()}` : null,
      '',
      'Message:',
      fields.message.trim(),
    ].filter(Boolean);

    setBrief(lines.join('\n'));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!brief) return;
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const errorFor = (key: FieldKey) =>
    errors[key] ? (
      <p
        id={`${id}-${key}-error`}
        className="mt-1.5 inline-flex items-center gap-1.5 text-xs"
        style={{ color: '#b3402f' }}
      >
        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
        {errors[key]}
      </p>
    ) : null;

  const fieldProps = (key: FieldKey) => ({
    id: `${id}-${key}`,
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? `${id}-${key}-error` : undefined,
    className: 'eu-field text-base sm:text-[0.9375rem]',
  });

  const destination = useMemo(
    () =>
      pathway === 'partner'
        ? OFFICIAL_LINKS.linkedin
        : pathway === 'college'
          ? OFFICIAL_LINKS.website
          : OFFICIAL_LINKS.instagram,
    [pathway]
  );

  return (
    <div className={`eu-card p-6 sm:p-8 ${className}`} id={id}>
      {heading && (
        <h3 className="eu-display text-2xl sm:text-[1.75rem]" style={{ color: 'var(--text-primary)' }}>
          {heading}
        </h3>
      )}
      {intro && (
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{intro}</p>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-name`} className="eu-field-label">
              Full name *
            </label>
            <input
              {...fieldProps('name')}
              type="text"
              autoComplete="name"
              value={fields.name}
              onChange={(e) => update('name', e.target.value)}
              placeholder="Your name"
            />
            {errorFor('name')}
          </div>

          <div>
            <label htmlFor={`${id}-role`} className="eu-field-label">
              Role / designation
            </label>
            <input
              {...fieldProps('role')}
              type="text"
              value={fields.role}
              onChange={(e) => update('role', e.target.value)}
              placeholder="e.g. Faculty coordinator, Dean, Brand lead"
            />
          </div>

          <div>
            <label htmlFor={`${id}-email`} className="eu-field-label">
              Email *
            </label>
            <input
              {...fieldProps('email')}
              type="email"
              autoComplete="email"
              value={fields.email}
              onChange={(e) => update('email', e.target.value)}
              placeholder="you@institution.edu"
            />
            {errorFor('email')}
          </div>

          <div>
            <label htmlFor={`${id}-organization`} className="eu-field-label">
              {config.organizationLabel} {config.organizationRequired ? '*' : ''}
            </label>
            <input
              {...fieldProps('organization')}
              type="text"
              autoComplete="organization"
              value={fields.organization}
              onChange={(e) => update('organization', e.target.value)}
              placeholder="Institution or organisation"
            />
            {errorFor('organization')}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor={`${id}-city`} className="eu-field-label">
              City {config.cityRequired ? '*' : ''}
            </label>
            <input
              {...fieldProps('city')}
              type="text"
              autoComplete="address-level2"
              value={fields.city}
              onChange={(e) => update('city', e.target.value)}
              placeholder="City"
            />
            {errorFor('city')}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor={`${id}-message`} className="eu-field-label">
              {config.messageLabel} *
            </label>
            <textarea
              {...fieldProps('message')}
              rows={4}
              value={fields.message}
              onChange={(e) => update('message', e.target.value)}
              placeholder={config.messagePlaceholder}
            />
            {errorFor('message')}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button type="submit" className="eu-btn eu-btn-primary w-full sm:w-auto">
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            {submitLabel}
          </button>
          <p className="text-[11px] leading-relaxed text-ink-muted sm:max-w-xs sm:text-right">
            Validated in your browser. Nothing is transmitted from this page.
          </p>
        </div>
      </form>

      <div aria-live="polite">
        {brief && (
          <div
            className="mt-6 border p-5"
            style={{ borderColor: 'var(--border-accent)', backgroundColor: 'var(--bg-subtle)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="eu-eyebrow">Enquiry ready to send</span>
              <button
                type="button"
                onClick={handleCopy}
                className="eu-btn eu-btn-outline px-3 py-1.5 text-[10px]"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {copied ? 'Copied' : 'Copy enquiry'}
              </button>
            </div>
            <pre className="mt-3 max-h-56 overflow-auto whitespace-pre-wrap text-xs leading-relaxed text-ink-secondary">
              {brief}
            </pre>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href={destination}
                target="_blank"
                rel="noopener noreferrer"
                className="eu-underline-link"
              >
                Send via official channel
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={OFFICIAL_LINKS.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-ink-muted underline underline-offset-4 hover:text-ink"
              >
                interactup.in
              </a>
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-ink-muted">
              This prototype has no enquiry server, so the brief is composed locally for you to send
              through InteractUp’s verified channels.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
