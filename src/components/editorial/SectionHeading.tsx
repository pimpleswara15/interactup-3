import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: 'left' | 'center';
  /** Tone adapts the heading for placement on the deep teal band. */
  tone?: 'default' | 'invert';
  className?: string;
  actions?: React.ReactNode;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  lead,
  align = 'left',
  tone = 'default',
  className = '',
  actions,
}) => {
  const invert = tone === 'invert';

  return (
    <div
      className={`${align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-4xl'} ${className}`}
    >
      {eyebrow && (
        <p
          className="eu-eyebrow"
          style={invert ? { color: '#e0a184' } : undefined}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className="eu-display mt-4 break-words text-balance text-[1.9rem] leading-[1.08] sm:text-[2.6rem] lg:text-[3.1rem]"
        style={invert ? { color: 'var(--band-teal-fg)' } : undefined}
      >
        {title}
      </h2>
      {lead && (
        <p
          className="eu-lead mt-5"
          style={invert ? { color: 'rgba(243,240,232,0.78)' } : undefined}
        >
          {lead}
        </p>
      )}
      {actions && <div className="mt-7">{actions}</div>}
    </div>
  );
};
