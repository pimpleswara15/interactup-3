import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Award, Compass, Globe2, Sparkles, Swords } from 'lucide-react';
import { useYouthverse } from '../../services/platformStore';
import { useSound } from '../../services/soundStore';

export const MobileBottomNav: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { state } = useYouthverse();
  const { playCue } = useSound();

  const tabs = [
    { label: 'Universe', to: '/', icon: Globe2 },
    { label: 'Skills', to: '/worlds/skillverse', icon: Sparkles },
    { label: 'Galaxy', to: '/worlds/opportunity-galaxy', icon: Compass, badge: state.savedOpportunityIds.length },
    { label: 'Arena', to: '/worlds/challenge-zone', icon: Swords },
    { label: 'Impact', to: '/worlds/impact-world', icon: Award },
  ];

  const isTabActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname === to;
  };

  const handleTap = (to: string) => {
    playCue('navigate');
    navigate(to);
  };

  return (
    <nav
      aria-label="Mobile App Navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-theme bg-white/95 dark:bg-[#080B18]/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = isTabActive(tab.to);
          return (
            <button
              key={tab.label}
              type="button"
              onClick={() => handleTap(tab.to)}
              className={`relative flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-medium transition ${
                active ? 'text-lime-accent font-bold' : 'text-ink-muted hover:text-ink'
              }`}
            >
              <div className="relative">
                <Icon className="h-5 w-5" />
                {typeof tab.badge === 'number' && tab.badge > 0 && (
                  <span className="absolute -right-2 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#C8FF45] px-1 font-mono-tech text-[9px] font-bold text-[#080B18]">
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className="font-grotesk tracking-wide">{tab.label}</span>
              {active && (
                <span className="absolute top-0 h-0.5 w-8 rounded-full bg-[#84CC16] dark:bg-[#C8FF45]" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
