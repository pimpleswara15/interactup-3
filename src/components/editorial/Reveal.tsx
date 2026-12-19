import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  /** Seconds of delay before the reveal starts. */
  delay?: number;
  /** Vertical travel in pixels. */
  y?: number;
  className?: string;
  /** Set for content above the fold so it plays immediately. */
  immediate?: boolean;
}

/**
 * Fail-safe scroll reveal.
 *
 * The element is fully visible by default — no opacity is set during render. Only
 * after mount, and only when the element is genuinely below the fold, does it get
 * marked "pending" and observed. If JavaScript, IntersectionObserver or animation
 * support is missing, the content simply stays visible.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  y = 18,
  className,
  immediate = false,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'idle' | 'pending' | 'shown'>('idle');

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setState('shown');
      return;
    }

    const rect = element.getBoundingClientRect();
    const alreadyVisible = rect.top < window.innerHeight - 40;

    if (alreadyVisible || immediate) {
      // Play the entrance straight away, without waiting for a scroll.
      setState('pending');
      const frame = requestAnimationFrame(() => setState('shown'));
      return () => cancelAnimationFrame(frame);
    }

    setState('pending');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setState('shown');
            observer.disconnect();
          }
        });
      },
      { rootMargin: '0px' }
    );
    observer.observe(element);

    // Safety net: the animation is decorative, so nothing may ever stay hidden
    // because an observer callback did not arrive.
    const safetyTimer = window.setTimeout(() => setState('shown'), 6000);

    return () => {
      observer.disconnect();
      window.clearTimeout(safetyTimer);
    };
  }, [immediate]);

  return (
    <div
      ref={ref}
      className={className}
      data-reveal={state === 'idle' ? undefined : state}
      style={
        state === 'pending'
          ? { opacity: 0, transform: `translateY(${y}px)` }
          : state === 'shown'
            ? {
                opacity: 1,
                transform: 'none',
                transition: `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
              }
            : undefined
      }
    >
      {children}
    </div>
  );
};
