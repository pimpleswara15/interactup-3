import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useAuth } from './authContext';
import { isSupabaseConfigured, supabase } from './supabaseClient';

export type OpportunityTrackStatus = 'saved' | 'applied' | 'completed';
export type UserRole = 'student' | 'college' | 'company' | 'community';

export interface PassportActivity {
  id: string;
  title: string;
  category: 'Workshop' | 'Competition' | 'Community' | 'Leadership' | 'Volunteering';
  dateLabel: string;
  notes: string;
  verificationStatus: 'Self-Logged (Local Demo)' | 'Pending Verification' | 'Verified';
}

export interface PassportProject {
  id: string;
  title: string;
  role: string;
  link: string;
  summary: string;
  source: 'Challenge Arena' | 'Self-Logged';
}

export interface PassportAchievement {
  id: string;
  title: string;
  context: string;
  verificationStatus: 'Self-Logged (Local Demo)' | 'Pending Verification' | 'Verified';
}

export interface IssuedCertificate {
  id: string;
  title: string;
  certificateCode: string;
  status: 'pending' | 'issued' | 'revoked';
  issuedAt: string | null;
}

export interface ChallengeSubmission {
  challengeId: string;
  mode: 'solo' | 'team';
  teamName: string;
  teamMembers: string[];
  projectTitle: string;
  projectUrl: string;
  summary: string;
  status: 'registered' | 'submitted';
  updatedAt: string;
}

export interface StudentProfile {
  name: string;
  stream: string;
  institution: string;
  bio: string;
  careerGoal: string;
  skills: string[];
  interests: string[];
  preferredActivities: string[];
  improvementAreas: string[];
  hasCompletedOnboarding: boolean;
}

export interface YouthverseState {
  userRole: UserRole;
  profile: StudentProfile;
  savedOpportunityIds: string[];
  opportunityStatuses: Record<string, OpportunityTrackStatus>;
  activities: PassportActivity[];
  projects: PassportProject[];
  achievements: PassportAchievement[];
  certificates: IssuedCertificate[];
  challengeSubmissions: Record<string, ChallengeSubmission>;
}

const STORAGE_KEY = 'interactup_career_graph_v3_state';

const DEFAULT_STATE: YouthverseState = {
  userRole: 'student',
  profile: {
    name: 'Explorer Profile (Local Demo)',
    stream: 'Multidisciplinary Student',
    institution: 'Your Campus Name',
    bio: 'Exploring opportunities beyond the campus — building public speaking, critical thinking, and real-world execution skills.',
    careerGoal: 'Executive & Leadership',
    skills: ['Communication', 'Problem Solving'],
    interests: ['Public Speaking', 'Business Strategy'],
    preferredActivities: ['National Hackathons', 'In-Person Immersions'],
    improvementAreas: ['Pitching & Debate', 'Market Research'],
    hasCompletedOnboarding: false,
  },
  savedOpportunityIds: ['uni-immersion-delhi'],
  opportunityStatuses: {
    'uni-immersion-delhi': 'saved',
  },
  activities: [],
  projects: [],
  achievements: [],
  certificates: [],
  challengeSubmissions: {},
};

function loadInitialState(): YouthverseState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<YouthverseState>;
    const savedIds = Array.isArray(parsed.savedOpportunityIds)
      ? parsed.savedOpportunityIds
      : DEFAULT_STATE.savedOpportunityIds;
    const statuses: Record<string, OpportunityTrackStatus> = {
      ...(parsed.opportunityStatuses ?? {}),
    };
    savedIds.forEach((id) => {
      if (!statuses[id]) statuses[id] = 'saved';
    });

    return {
      ...DEFAULT_STATE,
      ...parsed,
      profile: {
        ...DEFAULT_STATE.profile,
        ...(parsed.profile ?? {}),
        improvementAreas: Array.isArray(parsed.profile?.improvementAreas)
          ? parsed.profile.improvementAreas
          : DEFAULT_STATE.profile.improvementAreas,
      },
      savedOpportunityIds: Object.keys(statuses),
      opportunityStatuses: statuses,
      activities: Array.isArray(parsed.activities) ? parsed.activities : [],
      projects: Array.isArray(parsed.projects) ? parsed.projects : [],
      achievements: Array.isArray(parsed.achievements) ? parsed.achievements : [],
      certificates: Array.isArray(parsed.certificates) ? parsed.certificates : [],
      challengeSubmissions: parsed.challengeSubmissions ?? {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export interface LeadershipMilestone {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
}

interface YouthverseContextValue {
  state: YouthverseState;
  isCloudSynced: boolean;
  milestones: LeadershipMilestone[];
  passportProgressPct: number;
  setUserRole: (role: UserRole) => void;
  updateProfile: (patch: Partial<StudentProfile>) => void;
  toggleSaveOpportunity: (id: string) => void;
  setOpportunityStatus: (id: string, status: OpportunityTrackStatus | null) => void;
  getOpportunityStatus: (id: string) => OpportunityTrackStatus | null;
  isOpportunitySaved: (id: string) => boolean;
  addActivity: (activity: Omit<PassportActivity, 'id' | 'verificationStatus'>) => void;
  removeActivity: (id: string) => void;
  addProject: (project: Omit<PassportProject, 'id'>) => void;
  removeProject: (id: string) => void;
  addAchievement: (achievement: Omit<PassportAchievement, 'id' | 'verificationStatus'>) => void;
  removeAchievement: (id: string) => void;
  upsertChallengeSubmission: (sub: ChallengeSubmission, syncToPassport?: boolean) => void;
  withdrawChallengeSubmission: (challengeId: string) => void;
  resetLocalDemoData: () => void;
}

const YouthverseContext = createContext<YouthverseContextValue | null>(null);

export const YouthverseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, authProfile, isAuthenticated } = useAuth();
  const [state, setState] = useState<YouthverseState>(loadInitialState);
  const isCloudSynced = Boolean(isSupabaseConfigured && isAuthenticated && user && supabase);
  const wasCloudSyncedRef = useRef(false);

  // Clear cloud-hydrated state when a signed-in user logs out
  useEffect(() => {
    if (wasCloudSyncedRef.current && !isCloudSynced) {
      setState(DEFAULT_STATE);
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
    }
    wasCloudSyncedRef.current = isCloudSynced;
  }, [isCloudSynced]);

  // Persist local demo / offline cache
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  // Hydrate from Supabase when authenticated
  useEffect(() => {
    if (!isCloudSynced || !user || !supabase) return;
    let active = true;

    const hydrateFromSupabase = async () => {
      if (!supabase) return;
      const [prefRes, skillsRes, appRes, subRes, projRes, achRes, certRes] = await Promise.all([
        supabase.from('user_preferences').select('*').eq('user_id', user.id).maybeSingle(),
        supabase.from('user_skills').select('skill_name').eq('user_id', user.id),
        supabase.from('applications').select('opportunity_slug, status').eq('user_id', user.id),
        supabase.from('challenge_submissions').select('*').eq('user_id', user.id),
        supabase.from('projects').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
        supabase.from('user_achievements').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
        supabase.from('certificates').select('*').eq('user_id', user.id),
      ]);

      if (!active) return;

      const oppMap: Record<string, OpportunityTrackStatus> = {};
      (appRes.data ?? []).forEach((row: { opportunity_slug: string; status: OpportunityTrackStatus }) => {
        oppMap[row.opportunity_slug] = row.status;
      });

      const subMap: Record<string, ChallengeSubmission> = {};
      (subRes.data ?? []).forEach((row: {
        challenge_slug: string;
        mode: 'solo' | 'team';
        team_name: string | null;
        team_members: string[] | null;
        project_title: string | null;
        project_url: string | null;
        summary: string | null;
        status: 'registered' | 'submitted';
        updated_at: string;
      }) => {
        subMap[row.challenge_slug] = {
          challengeId: row.challenge_slug,
          mode: row.mode,
          teamName: row.team_name ?? '',
          teamMembers: row.team_members ?? [],
          projectTitle: row.project_title ?? '',
          projectUrl: row.project_url ?? '',
          summary: row.summary ?? '',
          status: row.status,
          updatedAt: new Date(row.updated_at).toLocaleDateString(),
        };
      });

      const mappedProjects: PassportProject[] = (projRes.data ?? []).map((p: {
        id: string;
        title: string;
        role: string;
        project_url: string | null;
        summary: string | null;
        source: 'Challenge Arena' | 'Self-Logged';
      }) => ({
        id: p.id,
        title: p.title,
        role: p.role,
        link: p.project_url ?? '',
        summary: p.summary ?? '',
        source: p.source,
      }));

      const mappedActivities: PassportActivity[] = [];
      const mappedAchievements: PassportAchievement[] = [];
      (achRes.data ?? []).forEach((item: {
        id: string;
        title: string;
        context: string | null;
        record_type: 'activity' | 'achievement';
        verification_status: 'self_logged' | 'pending_review' | 'verified';
      }) => {
        const badge =
          item.verification_status === 'verified'
            ? 'Verified'
            : item.verification_status === 'pending_review'
              ? 'Pending Verification'
              : 'Self-Logged (Local Demo)';

        if (item.record_type === 'activity') {
          mappedActivities.push({
            id: item.id,
            title: item.title,
            category: 'Community',
            dateLabel: 'Synced',
            notes: item.context ?? '',
            verificationStatus: badge,
          });
        } else {
          mappedAchievements.push({
            id: item.id,
            title: item.title,
            context: item.context ?? '',
            verificationStatus: badge,
          });
        }
      });

      const mappedCertificates: IssuedCertificate[] = (certRes.data ?? []).map((c: {
        id: string;
        title: string;
        certificate_code: string;
        status: 'pending' | 'issued' | 'revoked';
        issued_at: string | null;
      }) => ({
        id: c.id,
        title: c.title,
        certificateCode: c.certificate_code,
        status: c.status,
        issuedAt: c.issued_at,
      }));

      const cloudRole =
        authProfile?.role && authProfile.role !== 'admin' ? authProfile.role : undefined;

      setState((prev) => ({
        ...prev,
        userRole: cloudRole ?? prev.userRole,
        profile: {
          ...prev.profile,
          name: authProfile?.full_name || prev.profile.name,
          stream: authProfile?.academic_stream || prev.profile.stream,
          institution: authProfile?.institution ?? prev.profile.institution,
          bio: authProfile?.bio || prev.profile.bio,
          careerGoal: authProfile?.career_goal || prev.profile.careerGoal,
          skills:
            skillsRes.data && skillsRes.data.length > 0
              ? skillsRes.data.map((r: { skill_name: string }) => r.skill_name)
              : prev.profile.skills,
          interests: prefRes.data?.interests ?? prev.profile.interests,
          preferredActivities:
            prefRes.data?.preferred_activities ?? prev.profile.preferredActivities,
          improvementAreas: prefRes.data?.improvement_areas ?? prev.profile.improvementAreas,
          hasCompletedOnboarding:
            prefRes.data?.has_completed_onboarding ?? prev.profile.hasCompletedOnboarding,
        },
        opportunityStatuses: oppMap,
        savedOpportunityIds: Object.keys(oppMap),
        challengeSubmissions: subMap,
        projects: mappedProjects,
        activities: mappedActivities,
        achievements: mappedAchievements,
        certificates: mappedCertificates,
      }));
    };

    hydrateFromSupabase().catch(() => undefined);
    return () => {
      active = false;
    };
  }, [isCloudSynced, user, authProfile]);

  const setUserRole = (role: UserRole) => {
    setState((prev) => ({ ...prev, userRole: role }));
    if (isCloudSynced && user && supabase) {
      supabase.from('profiles').update({ role }).eq('id', user.id).then(() => undefined);
    }
  };

  const updateProfile = (patch: Partial<StudentProfile>) => {
    setState((prev) => {
      const nextProfile = { ...prev.profile, ...patch };

      if (isCloudSynced && user && supabase) {
        supabase
          .from('profiles')
          .update({
            full_name: nextProfile.name,
            academic_stream: nextProfile.stream,
            institution: nextProfile.institution,
            bio: nextProfile.bio,
            career_goal: nextProfile.careerGoal,
          })
          .eq('id', user.id)
          .then(() => undefined);

        supabase
          .from('user_preferences')
          .upsert({
            user_id: user.id,
            interests: nextProfile.interests,
            preferred_activities: nextProfile.preferredActivities,
            improvement_areas: nextProfile.improvementAreas,
            has_completed_onboarding: nextProfile.hasCompletedOnboarding,
          })
          .then(() => undefined);

        if (patch.skills) {
          supabase
            .from('user_skills')
            .delete()
            .eq('user_id', user.id)
            .then(() => {
              if (!supabase || patch.skills!.length === 0) return;
              supabase
                .from('user_skills')
                .insert(patch.skills!.map((skill_name) => ({ user_id: user.id, skill_name })))
                .then(() => undefined);
            });
        }
      }

      return { ...prev, profile: nextProfile };
    });
  };

  const setOpportunityStatus = (id: string, status: OpportunityTrackStatus | null) => {
    setState((prev) => {
      const nextStatuses = { ...prev.opportunityStatuses };
      if (status === null) {
        delete nextStatuses[id];
      } else {
        nextStatuses[id] = status;
      }

      if (isCloudSynced && user && supabase) {
        if (status === null) {
          supabase
            .from('applications')
            .delete()
            .eq('user_id', user.id)
            .eq('opportunity_slug', id)
            .then(() => undefined);
          supabase
            .from('saved_opportunities')
            .delete()
            .eq('user_id', user.id)
            .eq('opportunity_slug', id)
            .then(() => undefined);
        } else {
          supabase
            .from('applications')
            .upsert(
              { user_id: user.id, opportunity_slug: id, status },
              { onConflict: 'user_id,opportunity_slug' }
            )
            .then(() => undefined);
          supabase
            .from('saved_opportunities')
            .upsert(
              { user_id: user.id, opportunity_slug: id },
              { onConflict: 'user_id,opportunity_slug' }
            )
            .then(() => undefined);
        }
      }

      return {
        ...prev,
        opportunityStatuses: nextStatuses,
        savedOpportunityIds: Object.keys(nextStatuses),
      };
    });
  };

  const toggleSaveOpportunity = (id: string) => {
    const exists = Boolean(state.opportunityStatuses[id]);
    setOpportunityStatus(id, exists ? null : 'saved');
  };

  const getOpportunityStatus = (id: string): OpportunityTrackStatus | null =>
    state.opportunityStatuses[id] ?? null;

  const isOpportunitySaved = (id: string) => Boolean(state.opportunityStatuses[id]);

  const addActivity = (activity: Omit<PassportActivity, 'id' | 'verificationStatus'>) => {
    const tempId = `act-${Date.now()}`;
    const newItem: PassportActivity = {
      ...activity,
      id: tempId,
      verificationStatus: isCloudSynced ? 'Pending Verification' : 'Self-Logged (Local Demo)',
    };
    setState((prev) => ({
      ...prev,
      activities: [newItem, ...prev.activities],
    }));

    if (isCloudSynced && user && supabase) {
      supabase
        .from('user_achievements')
        .insert({
          user_id: user.id,
          title: activity.title,
          context: activity.notes || activity.category,
          record_type: 'activity',
          verification_status: 'pending_review',
        })
        .then(() => undefined);
    }
  };

  const removeActivity = (id: string) => {
    setState((prev) => ({
      ...prev,
      activities: prev.activities.filter((a) => a.id !== id),
    }));
    if (isCloudSynced && user && supabase) {
      supabase.from('user_achievements').delete().eq('id', id).eq('user_id', user.id).then(() => undefined);
    }
  };

  const addProject = (project: Omit<PassportProject, 'id'>) => {
    const newItem: PassportProject = { ...project, id: `proj-${Date.now()}` };
    setState((prev) => ({ ...prev, projects: [newItem, ...prev.projects] }));

    if (isCloudSynced && user && supabase) {
      supabase
        .from('projects')
        .insert({
          user_id: user.id,
          title: project.title,
          role: project.role,
          project_url: project.link,
          summary: project.summary,
          source: project.source,
          verification_status: 'pending_review',
        })
        .then(() => undefined);
    }
  };

  const removeProject = (id: string) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
    if (isCloudSynced && user && supabase) {
      supabase.from('projects').delete().eq('id', id).eq('user_id', user.id).then(() => undefined);
    }
  };

  const addAchievement = (
    achievement: Omit<PassportAchievement, 'id' | 'verificationStatus'>
  ) => {
    const newItem: PassportAchievement = {
      ...achievement,
      id: `ach-${Date.now()}`,
      verificationStatus: isCloudSynced ? 'Pending Verification' : 'Self-Logged (Local Demo)',
    };
    setState((prev) => ({
      ...prev,
      achievements: [newItem, ...prev.achievements],
    }));

    if (isCloudSynced && user && supabase) {
      supabase
        .from('user_achievements')
        .insert({
          user_id: user.id,
          title: achievement.title,
          context: achievement.context,
          record_type: 'achievement',
          verification_status: 'pending_review',
        })
        .then(() => undefined);
    }
  };

  const removeAchievement = (id: string) => {
    setState((prev) => ({
      ...prev,
      achievements: prev.achievements.filter((a) => a.id !== id),
    }));
    if (isCloudSynced && user && supabase) {
      supabase.from('user_achievements').delete().eq('id', id).eq('user_id', user.id).then(() => undefined);
    }
  };

  const upsertChallengeSubmission = (sub: ChallengeSubmission, syncToPassport = true) => {
    setState((prev) => {
      let nextProjects = prev.projects;
      if (syncToPassport && sub.status === 'submitted' && sub.projectTitle.trim()) {
        const exists = prev.projects.some(
          (p) => p.title === sub.projectTitle && p.source === 'Challenge Arena'
        );
        if (!exists) {
          nextProjects = [
            {
              id: `arena-${sub.challengeId}`,
              title: sub.projectTitle,
              role: sub.mode === 'team' ? `Team: ${sub.teamName || 'Squad'}` : 'Solo Builder',
              link: sub.projectUrl,
              summary: sub.summary,
              source: 'Challenge Arena',
            },
            ...prev.projects,
          ];
        }
      }
      return {
        ...prev,
        projects: nextProjects,
        challengeSubmissions: {
          ...prev.challengeSubmissions,
          [sub.challengeId]: sub,
        },
      };
    });

    if (isCloudSynced && user && supabase) {
      supabase
        .from('challenge_participants')
        .upsert(
          {
            user_id: user.id,
            challenge_slug: sub.challengeId,
            mode: sub.mode,
            team_name: sub.teamName,
            team_members: sub.teamMembers,
          },
          { onConflict: 'user_id,challenge_slug' }
        )
        .then(() => undefined);

      supabase
        .from('challenge_submissions')
        .upsert(
          {
            user_id: user.id,
            challenge_slug: sub.challengeId,
            mode: sub.mode,
            team_name: sub.teamName,
            team_members: sub.teamMembers,
            project_title: sub.projectTitle,
            project_url: sub.projectUrl,
            summary: sub.summary,
            status: sub.status,
          },
          { onConflict: 'user_id,challenge_slug' }
        )
        .then(() => undefined);
    }
  };

  const withdrawChallengeSubmission = (challengeId: string) => {
    setState((prev) => {
      const nextSubs = { ...prev.challengeSubmissions };
      delete nextSubs[challengeId];
      return { ...prev, challengeSubmissions: nextSubs };
    });

    if (isCloudSynced && user && supabase) {
      supabase
        .from('challenge_submissions')
        .delete()
        .eq('user_id', user.id)
        .eq('challenge_slug', challengeId)
        .then(() => undefined);
    }
  };

  const resetLocalDemoData = () => {
    setState(DEFAULT_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const milestones: LeadershipMilestone[] = useMemo(() => {
    const subValues = Object.values(state.challengeSubmissions);
    const hasSubmittedChallenge = subValues.some((s) => s.status === 'submitted');
    const hasCompletedOpp = Object.values(state.opportunityStatuses).some(
      (s) => s === 'completed'
    );

    return [
      {
        id: 'ms-onboard',
        title: 'Calibrated Smart Onboarding',
        description: 'Completed interests, existing skills, career goal & improvement areas.',
        unlocked: state.profile.hasCompletedOnboarding,
      },
      {
        id: 'ms-saved',
        title: 'Curated UP! Match Pipeline',
        description: 'Tracked 2 or more opportunities (Saved, Applied, or Completed).',
        unlocked: state.savedOpportunityIds.length >= 2,
      },
      {
        id: 'ms-activity',
        title: 'Completed Opportunity / Activity',
        description: 'Marked an opportunity Completed or logged an Impact activity.',
        unlocked: state.activities.length >= 1 || hasCompletedOpp,
      },
      {
        id: 'ms-arena',
        title: 'Arena Contender',
        description: 'Submitted a solution inside Challenge Arena.',
        unlocked: hasSubmittedChallenge,
      },
      {
        id: 'ms-graph',
        title: 'Multi-Skill Graph Builder',
        description: 'Built a profile with 4+ active skills mapped on the Career Graph.',
        unlocked: state.profile.skills.length >= 4,
      },
    ];
  }, [state]);

  const passportProgressPct = useMemo(() => {
    const unlockedCount = milestones.filter((m) => m.unlocked).length;
    return Math.round((unlockedCount / milestones.length) * 100);
  }, [milestones]);

  return (
    <YouthverseContext.Provider
      value={{
        state,
        isCloudSynced,
        milestones,
        passportProgressPct,
        setUserRole,
        updateProfile,
        toggleSaveOpportunity,
        setOpportunityStatus,
        getOpportunityStatus,
        isOpportunitySaved,
        addActivity,
        removeActivity,
        addProject,
        removeProject,
        addAchievement,
        removeAchievement,
        upsertChallengeSubmission,
        withdrawChallengeSubmission,
        resetLocalDemoData,
      }}
    >
      {children}
    </YouthverseContext.Provider>
  );
};

export function useYouthverse(): YouthverseContextValue {
  const ctx = useContext(YouthverseContext);
  if (!ctx) {
    throw new Error('useYouthverse must be used inside YouthverseProvider');
  }
  return ctx;
}
