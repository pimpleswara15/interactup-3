import React, { useEffect, useState } from 'react';
import { useReducedMotionPreference } from '../../hooks/useDeviceCapabilities';
import { useTheme } from '../../services/themeStore';

export const CursorSpotlight: React.FC = () => {
  const reducedMotion = useReducedMotionPreference();
  const { isDark } = useTheme();
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isDesktop = window.matchMedia('(pointer: fine)').matches && window.innerWidth >= 1024;
    setEnabled(isDesktop && !reducedMotion);
    if (!isDesktop || reducedMotion) return;

    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [reducedMotion]);

  if (!enabled || !pos) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-300"
      style={{
        background: isDark
          ? `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(200, 255, 0, 0.05), rgba(124, 58, 237, 0.04) 40%, transparent 72%)`
          : `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(124, 58, 237, 0.05), rgba(132, 204, 22, 0.04) 40%, transparent 72%)`,
      }}
    />
  );
};
