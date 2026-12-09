import type {
  ChallengeSubmission,
  OpportunityTrackStatus,
  PassportActivity,
  PassportProject,
  StudentProfile,
  YouthverseState,
} from './platformStore';

/**
 * Gradual Backend Repository Contract (Phase 1 -> Phase 2)
 *
 * Phase 1 (Current): Uses LocalStorageRepository (`platformStore.tsx`) so all features
 * run offline-ready without requiring authentication or a live backend.
 *
 * Phase 2 (Supabase Integration): Implement this interface using `@supabase/supabase-js`
 * for authentication, user profiles, opportunity application tracking, challenge
 * submissions, and verified Impact Passport records.
 */
export interface InteractUpRepository {
  getBackendMode(): 'local-prototype' | 'supabase';
  loadState(userId?: string): Promise<YouthverseState>;
  saveProfile(profile: StudentProfile, userId?: string): Promise<void>;
  setOpportunityStatus(
    opportunityId: string,
    status: OpportunityTrackStatus | null,
    userId?: string
  ): Promise<void>;
  upsertChallengeSubmission(
    submission: ChallengeSubmission,
    userId?: string
  ): Promise<void>;
  logPassportActivity(activity: PassportActivity, userId?: string): Promise<void>;
  logPassportProject(project: PassportProject, userId?: string): Promise<void>;
}

export const PHASE_ROADMAP = {
  phase1: {
    status: 'active',
    storage: 'Browser localStorage (Local Prototype)',
    capabilities: [
      'Complete responsive frontend & Career Graph',
      'Smart Onboarding & Personalized Dashboard',
      'UP! Match opportunity status tracking (Saved / Applied / Completed)',
      'Sound Personality & Light/Dark Theme persistence',
    ],
  },
  phase2: {
    status: 'planned',
    storage: 'Supabase (PostgreSQL + Auth + RLS)',
    capabilities: [
      'Student, College, Company & Organizer authentication',
      'Persistent cloud profiles & verified Impact Passport records',
      'Live opportunity & deadline feeds',
      'Verified challenge submissions & organizer review queues',
    ],
  },
} as const;
