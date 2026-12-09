-- INTERACTUP 3.0 — PostgreSQL Relational Schema
-- Run in Supabase SQL Editor or via `supabase db push`

create extension if not exists "pgcrypto";

-- Shared updated_at trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 1. Profiles (extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text not null default 'Explorer',
  role text not null default 'student' check (role in ('student', 'college', 'company', 'community', 'admin')),
  academic_stream text not null default 'Multidisciplinary Student',
  institution text not null default '',
  bio text not null default '',
  career_goal text not null default 'Executive & Leadership',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_profiles_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

-- 2. Organizations
create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  org_type text not null check (org_type in ('college', 'company', 'community')),
  website text,
  description text,
  verification_status text not null default 'pending' check (verification_status in ('pending', 'approved', 'rejected')),
  created_by uuid references public.profiles(id) on delete set null,
  reviewed_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_organizations_updated_at
before update on public.organizations
for each row execute function public.set_updated_at();

-- 3. Organization Members
create table if not exists public.organization_members (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  member_role text not null default 'member' check (member_role in ('owner', 'manager', 'member')),
  created_at timestamptz not null default now(),
  unique (organization_id, user_id)
);

-- 4. User Preferences
create table if not exists public.user_preferences (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  interests text[] not null default '{}',
  preferred_activities text[] not null default '{}',
  improvement_areas text[] not null default '{}',
  theme_mode text not null default 'dark' check (theme_mode in ('light', 'dark')),
  sound_mode text not null default 'funny' check (sound_mode in ('funny', 'futuristic', 'minimal', 'silent')),
  has_completed_onboarding boolean not null default false,
  updated_at timestamptz not null default now()
);

create trigger trg_user_preferences_updated_at
before update on public.user_preferences
for each row execute function public.set_updated_at();

-- 5. Skills Catalog
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  category text not null default 'Core',
  created_at timestamptz not null default now()
);

-- 6. User Skills
create table if not exists public.user_skills (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  skill_id uuid references public.skills(id) on delete set null,
  skill_name text not null,
  proficiency text not null default 'developing' check (proficiency in ('developing', 'proficient', 'advanced')),
  created_at timestamptz not null default now(),
  unique (user_id, skill_name)
);

-- 7. Opportunities
create table if not exists public.opportunities (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  title text not null,
  category text not null check (category in ('Internships', 'Workshops', 'Competitions', 'Events', 'Projects', 'Learning', 'Freelancing', 'Audits & Research', 'Campus Activations', 'Corporate & Startup', 'Networking')),
  location text not null default 'Pan-India',
  summary text not null,
  deadline_at timestamptz,
  official_url text,
  is_demo boolean not null default false,
  approval_status text not null default 'pending' check (approval_status in ('pending', 'approved', 'rejected')),
  organization_id uuid references public.organizations(id) on delete set null,
  created_by uuid references public.profiles(id) on delete set null,
  reviewed_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_opportunities_status on public.opportunities(approval_status, category);

create trigger trg_opportunities_updated_at
before update on public.opportunities
for each row execute function public.set_updated_at();

-- 8. Saved Opportunities
create table if not exists public.saved_opportunities (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  opportunity_id uuid references public.opportunities(id) on delete cascade,
  opportunity_slug text not null,
  created_at timestamptz not null default now(),
  unique (user_id, opportunity_slug)
);

-- 9. Applications (Saved / Applied / Completed status tracking)
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  opportunity_id uuid references public.opportunities(id) on delete set null,
  opportunity_slug text not null,
  status text not null default 'saved' check (status in ('saved', 'applied', 'completed')),
  notes text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, opportunity_slug)
);

create index if not exists idx_applications_user on public.applications(user_id, status);

create trigger trg_applications_updated_at
before update on public.applications
for each row execute function public.set_updated_at();

-- 10. Challenges
create table if not exists public.challenges (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null,
  summary text not null,
  brief text not null,
  team_format text not null default 'Solo or Team (1–4)',
  is_demo boolean not null default false,
  status text not null default 'active' check (status in ('draft', 'active', 'archived')),
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

-- 11. Challenge Participants
create table if not exists public.challenge_participants (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  challenge_id uuid references public.challenges(id) on delete set null,
  challenge_slug text not null,
  mode text not null default 'solo' check (mode in ('solo', 'team')),
  team_name text default '',
  team_members text[] not null default '{}',
  joined_at timestamptz not null default now(),
  unique (user_id, challenge_slug)
);

-- 12. Challenge Submissions
create table if not exists public.challenge_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  challenge_id uuid references public.challenges(id) on delete set null,
  challenge_slug text not null,
  mode text not null default 'solo' check (mode in ('solo', 'team')),
  team_name text default '',
  team_members text[] not null default '{}',
  project_title text not null default '',
  project_url text default '',
  summary text not null default '',
  status text not null default 'registered' check (status in ('registered', 'submitted')),
  review_status text not null default 'pending' check (review_status in ('pending', 'approved', 'needs_revision')),
  reviewed_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, challenge_slug)
);

create trigger trg_challenge_submissions_updated_at
before update on public.challenge_submissions
for each row execute function public.set_updated_at();

-- 13. Events
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  event_type text not null,
  platform text not null default 'InteractUp',
  summary text not null,
  event_date timestamptz,
  official_url text,
  status text not null default 'published' check (status in ('draft', 'published', 'archived')),
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

-- 14. Projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  role text not null default 'Contributor',
  project_url text default '',
  summary text default '',
  source text not null default 'Self-Logged' check (source in ('Challenge Arena', 'Self-Logged')),
  verification_status text not null default 'self_logged' check (verification_status in ('self_logged', 'pending_review', 'verified')),
  verified_by uuid references public.profiles(id) on delete set null,
  verified_at timestamptz,
  created_at timestamptz not null default now()
);

-- 15. Achievements Catalog
create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null,
  category text not null default 'Milestone'
);

-- 16. User Achievements & Activities
create table if not exists public.user_achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  achievement_id uuid references public.achievements(id) on delete set null,
  title text not null,
  context text default '',
  record_type text not null default 'achievement' check (record_type in ('activity', 'achievement')),
  verification_status text not null default 'self_logged' check (verification_status in ('self_logged', 'pending_review', 'verified')),
  verified_by uuid references public.profiles(id) on delete set null,
  verified_at timestamptz,
  created_at timestamptz not null default now()
);

-- 17. Certificates (Admin-issued only)
create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  certificate_code text not null unique,
  status text not null default 'pending' check (status in ('pending', 'issued', 'revoked')),
  issued_by uuid references public.profiles(id) on delete set null,
  issued_at timestamptz,
  created_at timestamptz not null default now()
);

-- 18. Community Memberships
create table if not exists public.community_memberships (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  stream_name text not null,
  role text not null default 'member',
  joined_at timestamptz not null default now(),
  unique (user_id, stream_name)
);

-- 19. Circle Matches
create table if not exists public.circle_matches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  matched_category text not null,
  score integer not null default 0,
  reasons text[] not null default '{}',
  created_at timestamptz not null default now()
);

-- 20. Notifications
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_notifications_user on public.notifications(user_id, is_read, created_at desc);

-- Auto-create profile and preferences on user signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  requested_role text;
begin
  requested_role := coalesce(new.raw_user_meta_data->>'role', 'student');
  -- Prevent self-registration as admin via client metadata
  if requested_role not in ('student', 'college', 'company', 'community') then
    requested_role := 'student';
  end if;

  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', 'Explorer'),
    requested_role
  )
  on conflict (id) do nothing;

  insert into public.user_preferences (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();
