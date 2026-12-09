import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Lock, ShieldAlert } from 'lucide-react';
import { AccountRole, useAuth } from '../../services/authContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: AccountRole[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  allowedRoles,
}) => {
  const { loading, isAuthenticated, role, isConfigured } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center pt-24">
        <div className="glass-panel rounded-2xl px-6 py-4 font-mono-tech text-xs uppercase text-lime-accent">
          Checking Authentication Session...
        </div>
      </main>
    );
  }

  if (!isConfigured || !isAuthenticated) {
    return (
      <main className="min-h-screen pt-28 pb-24">
        <div className="mx-auto max-w-lg px-4">
          <div className="glass-panel-lime rounded-3xl p-7 text-center">
            <Lock className="mx-auto h-8 w-8 text-lime-accent" />
            <h1 className="mt-4 font-display text-2xl font-extrabold text-ink">
              Authentication Required
            </h1>
            <p className="mt-2 text-sm text-ink-secondary">
              {!isConfigured
                ? 'Connect Supabase (VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY) and sign in to access protected cloud & admin tools.'
                : 'Please sign in with an authorized account to access this route.'}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to={`/auth?redirect=${encodeURIComponent(location.pathname)}`}
                className="rounded-full bg-[#C8FF45] px-5 py-2.5 font-grotesk text-xs font-bold uppercase text-[#080B18]"
              >
                Go to Login / Register
              </Link>
              <Link
                to="/"
                className="rounded-full border border-theme surface-card px-5 py-2.5 font-grotesk text-xs font-semibold text-ink"
              >
                Return to Universe
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    return (
      <main className="min-h-screen pt-28 pb-24">
        <div className="mx-auto max-w-lg px-4">
          <div className="surface-card rounded-3xl border p-7 text-center">
            <ShieldAlert className="mx-auto h-8 w-8 text-rose-500" />
            <h1 className="mt-4 font-display text-2xl font-extrabold text-ink">
              Access Restricted
            </h1>
            <p className="mt-2 text-sm text-ink-secondary">
              Your current account role (<strong>{role}</strong>) does not have permission for this
              protected area. Role authorization is enforced by Supabase Row Level Security.
            </p>
            <Link
              to="/dashboard"
              className="mt-6 inline-block rounded-full bg-[#C8FF45] px-5 py-2.5 font-grotesk text-xs font-bold uppercase text-[#080B18]"
            >
              Return to My Dashboard
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return <>{children}</>;
};
