import React, { useState } from 'react';

interface EditorialImageProps {
  /** Omit while official photography is pending — a labelled slot is shown instead. */
  src?: string;
  alt: string;
  /** Short editorial caption shown under the frame. */
  caption?: string;
  /** Label used inside the placeholder frame. */
  placeholderLabel?: string;
  /** CSS aspect-ratio value, e.g. "4 / 5". */
  ratio?: string;
  className?: string;
  imgClassName?: string;
  /** Above-the-fold images should not lazy-load. */
  priority?: boolean;
  /** Small overline rendered on the image (kept to one short line). */
  overline?: string;
  zoom?: boolean;
  objectPosition?: string;
}

/**
 * One image frame used site-wide. If the photograph does not exist yet the
 * component renders an explicit, clearly labelled slot rather than borrowing a
 * stock photo — the same authenticity rule the rest of the content follows.
 */
export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  caption,
  placeholderLabel = 'Official photography — slot reserved',
  ratio = '4 / 3',
  className = '',
  imgClassName = '',
  priority = false,
  overline,
  zoom = false,
  objectPosition = 'center',
}) => {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;

  return (
    <figure className={className}>
      <div
        className={`eu-media ${zoom ? 'eu-media-zoom' : ''} relative w-full`}
        style={{ aspectRatio: ratio }}
      >
        {showImage ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setFailed(true)}
            className={imgClassName}
            style={{ objectPosition }}
          />
        ) : (
          <div
            className="bg-editorial-grid flex h-full w-full flex-col justify-between p-5"
            style={{ backgroundColor: 'var(--bg-elevated)' }}
            role="img"
            aria-label={alt}
          >
            <span className="eu-index-numeral">{overline ?? 'INTERACTUP'}</span>
            <div>
              <span
                className="mb-3 block h-px w-10"
                style={{ backgroundColor: 'var(--brand-terracotta)' }}
                aria-hidden="true"
              />
              <p className="eu-eyebrow-muted max-w-[16rem] leading-relaxed">
                {placeholderLabel}
              </p>
            </div>
          </div>
        )}

        {showImage && overline && (
          <span className="absolute left-0 top-0 max-w-[calc(100%-1rem)] truncate bg-[#142D3B] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#F3F0E8]">
            {overline}
          </span>
        )}
      </div>

      {caption && (
        <figcaption className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-ink-muted">
          <span
            className="mt-1.5 block h-px w-4 shrink-0"
            style={{ backgroundColor: 'var(--brand-terracotta)' }}
            aria-hidden="true"
          />
          <span>{caption}</span>
        </figcaption>
      )}
    </figure>
  );
};
