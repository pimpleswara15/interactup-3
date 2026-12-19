import React, { useState } from 'react';
import { ArrowUpRight, Compass, ExternalLink, GitBranch, Sparkles, UserCheck, Users, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { OFFICIAL_LINKS } from '../../data/ecosystemData';
import { UserRole, useYouthverse } from '../../services/platformStore';
import { useSound } from '../../services/soundStore';

interface JoinModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const JoinModal: React.FC<JoinModalProps> = ({ isOpen, onClose }) => {
  const { state, updateProfile, setUserRole } = useYouthverse();
  const { playCue } = useSound();
  const navigate = useNavigate();

  const [nameInput, setNameInput] = useState(state.profile.name);
  const [roleInput, setRoleInput] = useState<UserRole>(state.userRole);

  const handleLocalSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameInput.trim().length < 2) {
      playCue('error');
      return;
    }
    playCue('save');
    updateProfile({ name: nameInput.trim() });
    setUserRole(roleInput);
    onClose();
    navigate(`/dashboard?role=${roleInput}`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="join-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              playCue('click');
              onClose();
            }}
            className="fixed inset-0 bg-slate-900/60 dark:bg-[#080B18]/85 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.22 }}
            className="glass-panel-lime relative z-10 max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-3xl p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:p-8 sm:pb-8 shadow-2xl"
          >
            <button
              onClick={() => {
                playCue('click');
                onClose();
              }}
              aria-label="Close join dialog"
              className="absolute right-5 top-5 rounded-full border border-theme p-2 text-ink-secondary transition hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex items-center gap-2 rounded-full border border-[#84CC16]/45 bg-[#C8FF45]/20 px-3 py-1 font-mono-tech text-[11px] uppercase tracking-wider text-lime-accent">
              <Sparkles className="h-3.5 w-3.5" />
              Login / Join InteractUp
            </span>

            <h2
              id="join-modal-title"
              className="mt-4 font-display text-2xl font-bold text-ink sm:text-3xl"
            >
              ENTER THE YOUTHVERSE
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
              Set your local explorer profile to tailor your dashboard, or connect via InteractUp’s
              official national portals.
            </p>

            {/* Local Prototype Login / Profile Quick Setup */}
            <form
              onSubmit={handleLocalSignIn}
              className="mt-4 rounded-2xl border border-theme surface-input p-4"
            >
              <p className="font-mono-tech text-[10px] uppercase tracking-wider text-lime-accent">
                Quick Profile Setup (Local Browser Session)
              </p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Your display name"
                  aria-label="Explorer display name"
                  className="rounded-xl border border-theme surface-card px-3 py-2 text-base text-ink focus:border-[#8657FF] focus:outline-none sm:text-xs"
                />
                <select
                  value={roleInput}
                  onChange={(e) => setRoleInput(e.target.value as UserRole)}
                  aria-label="Select your role"
                  className="rounded-xl border border-theme surface-card px-3 py-2 text-base text-ink focus:border-[#8657FF] focus:outline-none sm:text-xs"
                >
                  <option value="student">Student / Young Professional</option>
                  <option value="college">College / Institution</option>
                  <option value="company">Company / Brand</option>
                  <option value="community">Community / Organizer</option>
                </select>
              </div>
              <button
                type="submit"
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#C8FF45] py-2.5 font-grotesk text-xs font-bold uppercase tracking-wider text-[#080B18]"
              >
                <UserCheck className="h-3.5 w-3.5" />
                Enter Tailored Dashboard
              </button>
              <Link
                to="/auth"
                onClick={() => {
                  playCue('navigate');
                  onClose();
                }}
                className="mt-2.5 block text-center font-grotesk text-xs font-semibold text-lime-accent hover:underline"
              >
                Or Sign In / Register with Supabase Cloud Account →
              </Link>
            </form>

            <div className="mt-4 grid gap-3">
              <a
                href={OFFICIAL_LINKS.website}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[#84CC16]/50 bg-[#C8FF45]/15 p-3.5 transition hover:bg-[#C8FF45]/25"
              >
                <div>
                  <p className="font-grotesk text-xs font-bold text-lime-accent sm:text-sm">
                    Official Website — interactup.in
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink-secondary">
                    Official national community onboarding &amp; announcements
                  </p>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-lime-accent" />
              </a>

              <a
                href={OFFICIAL_LINKS.unstop}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-theme surface-card p-3.5 transition hover:border-[#8657FF]"
              >
                <div>
                  <p className="font-grotesk text-xs font-semibold text-ink sm:text-sm">
                    Competitions &amp; Internships on Unstop
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink-muted">
                    InteractUp Nexus, Signal &amp; Core Committee drives
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted group-hover:text-ink" />
              </a>

              <div className="grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-3 sm:grid-cols-3">
                <Link
                  to="/worlds/skillverse"
                  onClick={() => {
                    playCue('navigate');
                    onClose();
                  }}
                  className="flex items-center gap-2 rounded-2xl border border-theme surface-card p-3 transition hover:border-[#8657FF]"
                >
                  <GitBranch className="h-4 w-4 shrink-0 text-[#8657FF]" />
                  <div>
                    <p className="font-grotesk text-xs font-bold text-ink">Skillverse</p>
                    <p className="text-[10px] text-ink-muted">Skills</p>
                  </div>
                </Link>

                <Link
                  to="/worlds/opportunity-galaxy"
                  onClick={() => {
                    playCue('navigate');
                    onClose();
                  }}
                  className="flex items-center gap-2 rounded-2xl border border-theme surface-card p-3 transition hover:border-[#8657FF]"
                >
                  <Compass className="h-4 w-4 shrink-0 text-lime-accent" />
                  <div>
                    <p className="font-grotesk text-xs font-bold text-ink">Opp Galaxy</p>
                    <p className="text-[10px] text-ink-muted">Scanner</p>
                  </div>
                </Link>

                <Link
                  to="/contact"
                  onClick={() => {
                    playCue('navigate');
                    onClose();
                  }}
                  className="flex items-center gap-2 rounded-2xl border border-theme surface-card p-3 transition hover:border-[#8657FF]"
                >
                  <Users className="h-4 w-4 shrink-0 text-sky-500" />
                  <div>
                    <p className="font-grotesk text-xs font-bold text-ink">Contact Desk</p>
                    <p className="text-[10px] text-ink-muted">Partners</p>
                  </div>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
