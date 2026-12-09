# INTERACTUP 3.0 — Production Deployment Guide

## 1. Required Environment Variables

Create a `.env` file locally (never commit `.env`) or configure these in your hosting dashboard (Vercel / Netlify / Cloudflare Pages). See `.env.example` for placeholders:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

> **Security Note:** Never expose `SUPABASE_SERVICE_ROLE_KEY` in frontend code or `VITE_*` variables. Only the public `anon` key belongs in the browser bundle; all access control is enforced by PostgreSQL Row Level Security (RLS).

---

## 2. Supabase Setup & Database Migrations

1. Create a new project in [Supabase](https://supabase.com/).
2. Open **SQL Editor** (or use the Supabase CLI `supabase db push`) and execute the two migration files in exact order:
   - `supabase/migrations/001_schema.sql` — Creates all 20 relational tables (`profiles`, `organizations`, `organization_members`, `user_preferences`, `skills`, `user_skills`, `opportunities`, `saved_opportunities`, `applications`, `challenges`, `challenge_participants`, `challenge_submissions`, `events`, `projects`, `achievements`, `user_achievements`, `certificates`, `community_memberships`, `circle_matches`, `notifications`), UUID PKs, foreign keys, indexes, and the `handle_new_user()` signup trigger.
   - `supabase/migrations/002_rls_policies.sql` — Enables Row Level Security on every table, prevents self-escalation to `admin` or self-verification of projects/achievements/certificates, and enforces organization-member scoping.
3. **Authentication Redirect URLs**:
   - In Supabase Dashboard → **Authentication → URL Configuration**:
     - Set **Site URL** to your production domain (e.g., `https://interactup-youthverse.vercel.app`).
     - Add Redirect URLs:
       - `http://localhost:5173/auth`
       - `https://your-production-domain.com/auth`
       - `https://your-production-domain.com/auth?mode=reset`
4. **Creating the First Administrator**:
   - Register a regular account via `/auth`.
   - In Supabase SQL Editor (service role), promote that specific user UUID once:
     ```sql
     update public.profiles set role = 'admin' where email = 'admin@yourdomain.com';
     ```

---

## 3. Hosting Configuration & Build

- **Build Command:** `npm run build` (runs `tsc -b && vite build`)
- **Output Directory:** `dist`
- **Node Version:** `20+` (verified on `v24.13.0`)
- **SPA Routing & Refresh:** `vercel.json` is pre-configured with a catch-all rewrite to `/index.html` so refreshing `/worlds/skillverse`, `/career-graph`, `/auth`, or `/admin` never returns a 404.
- **CORS:** Supabase automatically permits requests from your configured **Site URL** and **Redirect URLs**.

---

## 4. Deployment Steps (Vercel Example)

1. Push repository to GitHub/GitLab/Bitbucket (confirm `.env` is gitignored).
2. Import project into Vercel.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under **Project Settings → Environment Variables**.
4. Deploy with Build Command `npm run build` and Output Directory `dist`.

---

## 5. Post-Deployment Testing Checklist

- [ ] Central 3D InteractUp Globe & all 4 planets (*Skillverse*, *Opportunity Galaxy*, *Challenge Zone*, *Impact World*) render cleanly and fly smoothly on click/tap.
- [ ] **Return to Universe** (`Esc` or button) restores the overview cleanly.
- [ ] Mobile viewports (`360×800`, `375×812`, `390×844`, `430×932`) have zero horizontal overflow and crisp touch targets.
- [ ] Light & Dark mode toggles cleanly across all pages and the 3D scene.
- [ ] Sound Personality (`Funny`, `Futuristic`, `Minimal`, `Silent`) never autoplays and persists locally.
- [ ] Sign up, email verification, login, logout, and forgot/reset password work end-to-end.
- [ ] User data (profile, skills, saved opportunities, application status, Challenge Arena submissions) persists across logout and login.
- [ ] Visiting `/admin` as a non-admin returns **Access Restricted**, and an admin user can approve opportunities, verify projects, and issue certificates.
