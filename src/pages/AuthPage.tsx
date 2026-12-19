import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  KeyRound,
  LogOut,
  Mail,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { AccountRole, useAuth } from '../services/authContext';
import { useSound } from '../services/soundStore';

type AuthMode = 'login' | 'register' | 'forgot' | 'reset';

export const AuthPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { playCue } = useSound();
  const {
    isConfigured,
    isAuthenticated,
    user,
    role,
    signIn,
    signUp,
    signOut,
    resendVerification,
    sendPasswordReset,
    updatePassword,
  } = useAuth();

  const initialMode = (searchParams.get('mode') as AuthMode) || 'login';
  const redirectTarget = searchParams.get('redirect') || '/dashboard';

  const [mode, setMode] = useState<AuthMode>(
    ['login', 'register', 'forgot', 'reset'].includes(initialMode) ? initialMode : 'login'
  );
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [selectedRole, setSelectedRole] = useState<Exclude<AccountRole, 'admin'>>('student');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    if (mode !== 'reset' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      playCue('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if ((mode === 'login' || mode === 'register' || mode === 'reset') && password.length < 6) {
      playCue('error');
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }

    if (mode === 'register' && fullName.trim().length < 2) {
      playCue('error');
      setErrorMsg('Please enter your full name.');
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'login') {
        const res = await signIn(email, password);
        if (res.error) {
          playCue('error');
          setErrorMsg(res.error);
        } else {
          playCue('save');
          navigate(redirectTarget);
        }
      } else if (mode === 'register') {
        const res = await signUp({ email, password, fullName, role: selectedRole });
        if (res.error) {
          playCue('error');
          setErrorMsg(res.error);
        } else {
          playCue('achieve');
          setInfoMsg(res.message ?? 'Registration complete.');
        }
      } else if (mode === 'forgot') {
        const res = await sendPasswordReset(email);
        if (res.error) {
          playCue('error');
          setErrorMsg(res.error);
        } else {
          playCue('save');
          setInfoMsg(res.message ?? 'Password reset link sent.');
        }
      } else if (mode === 'reset') {
        const res = await updatePassword(password);
        if (res.error) {
          playCue('error');
          setErrorMsg(res.error);
        } else {
          playCue('achieve');
          setInfoMsg(res.message ?? 'Password updated.');
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen pt-24 pb-28 md:pt-28 md:pb-20">
      <div className="mx-auto max-w-xl px-4 sm:px-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#84CC16]/45 bg-[#C8FF45]/20 px-3 py-1 font-mono-tech text-[11px] uppercase tracking-wider text-lime-accent">
          <Sparkles className="h-3.5 w-3.5" />
          InteractUp // Supabase Authentication
        </span>

        {!isConfigured && (
          <div className="mt-4 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs text-amber-900 dark:text-amber-100">
            <strong>Local Demo Mode Active:</strong> Configure{' '}
            <code className="break-all">VITE_SUPABASE_URL</code> and{' '}
            <code className="break-all">VITE_SUPABASE_ANON_KEY</code> in <code>.env</code> (see{' '}
            <code>.env.example</code>) to enable live Supabase cloud
            accounts, email verification, and cross-device sync.
          </div>
        )}

        {isAuthenticated && user ? (
          <section className="glass-panel-lime mt-6 rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-7 w-7 text-lime-accent" />
              <div>
                <p className="font-mono-tech text-[10px] uppercase text-lime-accent">
                  ACTIVE SESSION // ROLE: {role.toUpperCase()}
                </p>
                <h1 className="font-display text-2xl font-extrabold text-ink">{user.email}</h1>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to={`/dashboard?role=${role === 'admin' ? 'student' : role}`}
                onClick={() => playCue('navigate')}
                className="rounded-full bg-[#C8FF45] px-5 py-2.5 font-grotesk text-xs font-bold uppercase text-[#080B18]"
              >
                Open My Dashboard
              </Link>
              {role === 'admin' && (
                <Link
                  to="/admin"
                  onClick={() => playCue('navigate')}
                  className="rounded-full bg-[#8657FF] px-5 py-2.5 font-grotesk text-xs font-bold uppercase text-white"
                >
                  Open Admin Verification Console
                </Link>
              )}
              <button
                type="button"
                onClick={() => {
                  playCue('click');
                  signOut();
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-theme surface-card px-4 py-2.5 font-grotesk text-xs font-semibold text-ink hover:border-rose-500"
              >
                <LogOut className="h-3.5 w-3.5" /> Sign Out
              </button>
            </div>
          </section>
        ) : (
          <section className="surface-card mt-6 rounded-3xl border p-6 sm:p-8">
            <div className="flex flex-wrap gap-2 border-b border-theme pb-4">
              {(
                [
                  ['login', 'Sign In'],
                  ['register', 'Register'],
                  ['forgot', 'Forgot Password'],
                ] as const
              ).map(([tab, label]) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    playCue('click');
                    setMode(tab);
                    setErrorMsg(null);
                    setInfoMsg(null);
                  }}
                  className={`rounded-full px-4 py-1.5 font-grotesk text-xs font-bold transition ${
                    mode === tab
                      ? 'bg-[#C8FF45] text-[#080B18]'
                      : 'border border-theme surface-input text-ink-secondary hover:text-ink'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <h1 className="mt-5 font-display text-2xl font-extrabold text-ink sm:text-3xl">
              {mode === 'login' && 'Sign In to InteractUp'}
              {mode === 'register' && 'Create Your Youthverse Account'}
              {mode === 'forgot' && 'Reset Your Password'}
              {mode === 'reset' && 'Set a New Password'}
            </h1>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              {mode === 'register' && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-ink-secondary">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1 w-full rounded-xl border border-theme surface-input px-3.5 py-2.5 text-base focus:border-[#8657FF] focus:outline-none sm:text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-ink-secondary">
                      Account Role *
                    </label>
                    <select
                      value={selectedRole}
                      onChange={(e) =>
                        setSelectedRole(e.target.value as Exclude<AccountRole, 'admin'>)
                      }
                      className="mt-1 w-full rounded-xl border border-theme surface-input px-3.5 py-2.5 text-base focus:border-[#8657FF] focus:outline-none sm:text-sm"
                    >
                      <option value="student">Student / Young Professional</option>
                      <option value="college">College / Institution</option>
                      <option value="company">Company / Brand</option>
                      <option value="community">Community / Event Organizer</option>
                    </select>
                  </div>
                </>
              )}

              {mode !== 'reset' && (
                <div>
                  <label className="block text-xs font-medium text-ink-secondary">
                    Email Address *
                  </label>
                  <div className="relative mt-1">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-theme surface-input py-2.5 pl-10 pr-3.5 text-base focus:border-[#8657FF] focus:outline-none sm:text-sm"
                    />
                  </div>
                </div>
              )}

              {(mode === 'login' || mode === 'register' || mode === 'reset') && (
                <div>
                  <label className="block text-xs font-medium text-ink-secondary">
                    {mode === 'reset' ? 'New Password *' : 'Password *'}
                  </label>
                  <div className="relative mt-1">
                    <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                      className="w-full rounded-xl border border-theme surface-input py-2.5 pl-10 pr-3.5 text-base focus:border-[#8657FF] focus:outline-none sm:text-sm"
                    />
                  </div>
                </div>
              )}

              {errorMsg && (
                <p className="flex min-w-0 items-start gap-1.5 break-words text-xs text-rose-500">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" /> <span className="min-w-0 break-words">{errorMsg}</span>
                </p>
              )}

              {infoMsg && (
                <div className="rounded-2xl border border-[#84CC16]/45 bg-[#C8FF45]/15 p-3 text-xs text-ink">
                  <p className="flex min-w-0 items-start gap-1.5 break-words font-semibold text-lime-accent">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" /> <span className="min-w-0 break-words">{infoMsg}</span>
                  </p>
                  {mode === 'register' && email && (
                    <button
                      type="button"
                      onClick={() => resendVerification(email)}
                      className="mt-2 block text-[11px] font-semibold underline"
                    >
                      Resend verification email
                    </button>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-[#C8FF45] py-3 font-grotesk text-xs font-bold uppercase tracking-wider text-[#080B18] transition hover:bg-[#d8ff70] disabled:opacity-50"
              >
                {submitting
                  ? 'Processing...'
                  : mode === 'login'
                    ? 'Sign In'
                    : mode === 'register'
                      ? 'Create Account'
                      : mode === 'forgot'
                        ? 'Send Reset Link'
                        : 'Update Password'}
              </button>
            </form>
          </section>
        )}
      </div>
    </main>
  );
};
