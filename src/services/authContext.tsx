import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabase } from './supabaseClient';

export type AccountRole = 'student' | 'college' | 'company' | 'community' | 'admin';

export interface AuthProfileMeta {
  id: string;
  email: string | null;
  full_name: string;
  role: AccountRole;
  academic_stream: string;
  institution: string;
  bio: string;
  career_goal: string;
}

interface AuthResult {
  error: string | null;
  message?: string;
}

interface AuthContextValue {
  isConfigured: boolean;
  loading: boolean;
  session: Session | null;
  user: User | null;
  authProfile: AuthProfileMeta | null;
  role: AccountRole;
  isAuthenticated: boolean;
  signUp: (params: {
    email: string;
    password: string;
    fullName: string;
    role: Exclude<AccountRole, 'admin'>;
  }) => Promise<AuthResult>;
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signOut: () => Promise<void>;
  resendVerification: (email: string) => Promise<AuthResult>;
  sendPasswordReset: (email: string) => Promise<AuthResult>;
  updatePassword: (newPassword: string) => Promise<AuthResult>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);
  const [session, setSession] = useState<Session | null>(null);
  const [authProfile, setAuthProfile] = useState<AuthProfileMeta | null>(null);

  const fetchProfile = useCallback(async (userId: string) => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from('profiles')
      .select('id, email, full_name, role, academic_stream, institution, bio, career_goal')
      .eq('id', userId)
      .maybeSingle();

    if (!error && data) {
      setAuthProfile(data as AuthProfileMeta);
    }
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      return;
    }

    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data.session ?? null);
      if (data.session?.user) {
        fetchProfile(data.session.user.id).finally(() => {
          if (active) setLoading(false);
        });
      } else {
        setLoading(false);
      }
    });

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!active) return;
      setSession(nextSession);
      if (nextSession?.user) {
        fetchProfile(nextSession.user.id);
      } else {
        setAuthProfile(null);
      }
    });

    return () => {
      active = false;
      subscription.subscription.unsubscribe();
    };
  }, [fetchProfile]);

  const signUp: AuthContextValue['signUp'] = async ({ email, password, fullName, role }) => {
    if (!supabase) {
      return {
        error: 'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.',
      };
    }
    const redirectTo = `${window.location.origin}/auth`;
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        emailRedirectTo: redirectTo,
        data: {
          full_name: fullName.trim(),
          role,
        },
      },
    });
    if (error) return { error: error.message };
    if (data.user && !data.session) {
      return {
        error: null,
        message: 'Verification email sent! Please check your inbox and verify before logging in.',
      };
    }
    return { error: null, message: 'Account created and signed in.' };
  };

  const signIn: AuthContextValue['signIn'] = async (email, password) => {
    if (!supabase) {
      return {
        error: 'Supabase is not configured. Running in Local Demo Mode.',
      };
    }
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) return { error: error.message };
    return { error: null };
  };

  const signOut = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setSession(null);
    setAuthProfile(null);
  };

  const resendVerification: AuthContextValue['resendVerification'] = async (email) => {
    if (!supabase) return { error: 'Supabase is not configured.' };
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email: email.trim(),
      options: { emailRedirectTo: `${window.location.origin}/auth` },
    });
    if (error) return { error: error.message };
    return { error: null, message: 'Verification email re-sent.' };
  };

  const sendPasswordReset: AuthContextValue['sendPasswordReset'] = async (email) => {
    if (!supabase) return { error: 'Supabase is not configured.' };
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/auth?mode=reset`,
    });
    if (error) return { error: error.message };
    return { error: null, message: 'Password reset link sent to your email.' };
  };

  const updatePassword: AuthContextValue['updatePassword'] = async (newPassword) => {
    if (!supabase) return { error: 'Supabase is not configured.' };
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) return { error: error.message };
    return { error: null, message: 'Password updated successfully.' };
  };

  const refreshProfile = async () => {
    if (session?.user) {
      await fetchProfile(session.user.id);
    }
  };

  const user = session?.user ?? null;
  const role: AccountRole =
    authProfile?.role ??
    ((user?.user_metadata?.role as AccountRole | undefined) || 'student');

  return (
    <AuthContext.Provider
      value={{
        isConfigured: isSupabaseConfigured,
        loading,
        session,
        user,
        authProfile,
        role,
        isAuthenticated: Boolean(user),
        signUp,
        signIn,
        signOut,
        resendVerification,
        sendPasswordReset,
        updatePassword,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
