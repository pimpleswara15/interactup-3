/**
 * Supabase Integration Blueprint (Gradual Backend Path)
 *
 * Currently, InteractUp 3.0 persists prototype state locally in browser localStorage.
 * To upgrade to Supabase later:
 * 1. Install `@supabase/supabase-js` and configure VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY.
 * 2. Replace localStorage read/write calls inside `src/services/platformStore.tsx`
 *    with async calls against the tables mapped below.
 */

export const SUPABASE_TABLE_MAP = {
  profiles: 'youthverse_profiles',
  impactActivities: 'impact_passport_activities',
  savedOpportunities: 'saved_opportunities',
  challengeSubmissions: 'challenge_arena_submissions',
  opportunities: 'opportunities_catalog',
} as const;

export interface SupabaseProfileRow {
  id: string; // auth.users.id
  full_name: string;
  academic_stream: string;
  institution: string;
  bio: string;
  career_goal: string;
  skills: string[];
  interests: string[];
  preferred_activities: string[];
  updated_at: string;
}

export interface SupabaseChallengeSubmissionRow {
  id: string;
  user_id: string;
  challenge_id: string;
  participation_mode: 'solo' | 'team';
  team_name: string | null;
  team_members: string[];
  submission_title: string;
  submission_url: string;
  summary: string;
  status: 'registered' | 'submitted';
  updated_at: string;
}
