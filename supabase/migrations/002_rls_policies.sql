-- INTERACTUP 3.0 — Row Level Security Policies & Authorization Helpers

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create or replace function public.is_org_manager(target_org_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.organization_members
    where organization_id = target_org_id
      and user_id = auth.uid()
      and member_role in ('owner', 'manager')
  );
$$;

-- Enable RLS across all tables
alter table public.profiles enable row level security;
alter table public.organizations enable row level security;
alter table public.organization_members enable row level security;
alter table public.user_preferences enable row level security;
alter table public.skills enable row level security;
alter table public.user_skills enable row level security;
alter table public.opportunities enable row level security;
alter table public.saved_opportunities enable row level security;
alter table public.applications enable row level security;
alter table public.challenges enable row level security;
alter table public.challenge_participants enable row level security;
alter table public.challenge_submissions enable row level security;
alter table public.events enable row level security;
alter table public.projects enable row level security;
alter table public.achievements enable row level security;
alter table public.user_achievements enable row level security;
alter table public.certificates enable row level security;
alter table public.community_memberships enable row level security;
alter table public.circle_matches enable row level security;
alter table public.notifications enable row level security;

-- PROFILES: users read/update own profile (cannot elevate role to admin)
create policy "profiles_select_own_or_admin"
  on public.profiles for select
  using (id = auth.uid() or public.is_admin());

create policy "profiles_update_own_safe"
  on public.profiles for update
  using (id = auth.uid())
  with check (id = auth.uid() and role in ('student', 'college', 'company', 'community'));

create policy "profiles_admin_update"
  on public.profiles for update
  using (public.is_admin());

-- ORGANIZATIONS
create policy "orgs_public_read_approved"
  on public.organizations for select
  using (verification_status = 'approved' or created_by = auth.uid() or public.is_org_manager(id) or public.is_admin());

create policy "orgs_insert_auth"
  on public.organizations for insert
  with check (auth.uid() = created_by and verification_status = 'pending');

create policy "orgs_update_manager_pending"
  on public.organizations for update
  using (public.is_org_manager(id))
  with check (public.is_org_manager(id) and verification_status = 'pending');

create policy "orgs_update_admin"
  on public.organizations for update
  using (public.is_admin())
  with check (public.is_admin());

-- ORGANIZATION MEMBERS
create policy "org_members_select"
  on public.organization_members for select
  using (user_id = auth.uid() or public.is_org_manager(organization_id) or public.is_admin());

create policy "org_members_manage"
  on public.organization_members for all
  using (public.is_org_manager(organization_id) or public.is_admin());

-- USER PREFERENCES
create policy "prefs_own_all"
  on public.user_preferences for all
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- SKILLS CATALOG
create policy "skills_public_read"
  on public.skills for select
  using (true);

create policy "skills_admin_write"
  on public.skills for all
  using (public.is_admin());

-- USER SKILLS
create policy "user_skills_own_all"
  on public.user_skills for all
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- OPPORTUNITIES: public reads approved; orgs submit pending; admins approve/reject
create policy "opportunities_read"
  on public.opportunities for select
  using (approval_status = 'approved' or created_by = auth.uid() or public.is_org_manager(organization_id) or public.is_admin());

create policy "opportunities_insert_pending"
  on public.opportunities for insert
  with check (auth.uid() = created_by and approval_status = 'pending');

create policy "opportunities_admin_all"
  on public.opportunities for all
  using (public.is_admin());

-- SAVED OPPORTUNITIES & APPLICATIONS
create policy "saved_opps_own"
  on public.saved_opportunities for all
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

create policy "applications_own_or_admin"
  on public.applications for select
  using (user_id = auth.uid() or public.is_admin());

create policy "applications_own_write"
  on public.applications for insert
  with check (user_id = auth.uid());

create policy "applications_own_update"
  on public.applications for update
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

create policy "applications_own_delete"
  on public.applications for delete
  using (user_id = auth.uid());

-- CHALLENGES & PARTICIPATION
create policy "challenges_public_read"
  on public.challenges for select
  using (status = 'active' or public.is_admin());

create policy "challenges_admin_write"
  on public.challenges for all
  using (public.is_admin());

create policy "challenge_participants_own"
  on public.challenge_participants for all
  using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid());

create policy "challenge_submissions_select"
  on public.challenge_submissions for select
  using (user_id = auth.uid() or public.is_admin());

create policy "challenge_submissions_insert_own"
  on public.challenge_submissions for insert
  with check (user_id = auth.uid() and review_status = 'pending');

create policy "challenge_submissions_update_own"
  on public.challenge_submissions for update
  using (user_id = auth.uid())
  with check (user_id = auth.uid() and review_status = 'pending');

create policy "challenge_submissions_admin_review"
  on public.challenge_submissions for update
  using (public.is_admin());

-- EVENTS
create policy "events_public_read"
  on public.events for select
  using (status = 'published' or public.is_admin());

create policy "events_admin_write"
  on public.events for all
  using (public.is_admin());

-- PROJECTS (users cannot self-verify)
create policy "projects_select_own_or_admin"
  on public.projects for select
  using (user_id = auth.uid() or public.is_admin());

create policy "projects_insert_own_unverified"
  on public.projects for insert
  with check (user_id = auth.uid() and verification_status in ('self_logged', 'pending_review'));

create policy "projects_delete_own"
  on public.projects for delete
  using (user_id = auth.uid() or public.is_admin());

create policy "projects_admin_verify"
  on public.projects for update
  using (public.is_admin());

-- ACHIEVEMENTS & USER ACHIEVEMENTS (users cannot self-verify)
create policy "achievements_catalog_read"
  on public.achievements for select
  using (true);

create policy "user_achievements_select"
  on public.user_achievements for select
  using (user_id = auth.uid() or public.is_admin());

create policy "user_achievements_insert_own"
  on public.user_achievements for insert
  with check (user_id = auth.uid() and verification_status in ('self_logged', 'pending_review'));

create policy "user_achievements_delete_own"
  on public.user_achievements for delete
  using (user_id = auth.uid() or public.is_admin());

create policy "user_achievements_admin_verify"
  on public.user_achievements for update
  using (public.is_admin());

-- CERTIFICATES (only admins can issue/update/revoke; owners can view)
create policy "certificates_select_own_or_admin"
  on public.certificates for select
  using (user_id = auth.uid() or public.is_admin());

create policy "certificates_admin_all"
  on public.certificates for all
  using (public.is_admin());

-- COMMUNITY MEMBERSHIPS, CIRCLE MATCHES & NOTIFICATIONS
create policy "community_memberships_own"
  on public.community_memberships for all
  using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid());

create policy "circle_matches_own"
  on public.circle_matches for all
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

create policy "notifications_select_own"
  on public.notifications for select
  using (user_id = auth.uid() or public.is_admin());

create policy "notifications_update_own"
  on public.notifications for update
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

create policy "notifications_admin_insert"
  on public.notifications for insert
  with check (public.is_admin());
