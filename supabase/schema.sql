-- Supabase schema for CareerSync demo
-- This version favors quick start: open policies suitable for demos.

-- UUID generator
create extension if not exists pgcrypto;

-- Challenges table
create table if not exists public.challenges (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  difficulty text not null check (difficulty in ('easy','medium','hard')),
  skill_id text not null,
  skill_name text not null,
  domain text not null,
  xp_reward int not null default 0,
  time_estimate text,
  created_at timestamptz not null default now(),
  author_email text,
  author_name text
);

-- Submissions table
create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  challenge_id uuid not null references public.challenges(id) on delete cascade,
  user_email text,
  user_name text,
  code text not null,
  status text not null check (status in ('pending','success','failed')),
  result_message text,
  created_at timestamptz not null default now()
);

-- Helpful indexes
create index if not exists submissions_challenge_id_idx on public.submissions(challenge_id);
create index if not exists challenges_domain_idx on public.challenges(domain);

-- Row Level Security
alter table public.challenges enable row level security;
alter table public.submissions enable row level security;

-- Demo policies: open access for quick prototyping
-- Note: CREATE POLICY does not support IF NOT EXISTS; use DROP POLICY IF EXISTS first.
drop policy if exists "Public read challenges" on public.challenges;
drop policy if exists "Public write challenges" on public.challenges;
drop policy if exists "Public update challenges" on public.challenges;
drop policy if exists "Public delete challenges" on public.challenges;

create policy "Public read challenges" on public.challenges
  for select using (true);
create policy "Public write challenges" on public.challenges
  for insert with check (true);
create policy "Public update challenges" on public.challenges
  for update using (true) with check (true);
create policy "Public delete challenges" on public.challenges
  for delete using (true);

drop policy if exists "Public read submissions" on public.submissions;
drop policy if exists "Public write submissions" on public.submissions;
drop policy if exists "Public update submissions" on public.submissions;
drop policy if exists "Public delete submissions" on public.submissions;

create policy "Public read submissions" on public.submissions
  for select using (true);
create policy "Public write submissions" on public.submissions
  for insert with check (true);
create policy "Public update submissions" on public.submissions
  for update using (true) with check (true);
create policy "Public delete submissions" on public.submissions
  for delete using (true);

-- Optional: Secure policies (commented) — use when you enable Supabase Auth
-- Uncomment and adjust after creating a profiles table and setting is_admin.
-- create table if not exists public.profiles (
--   id uuid primary key,
--   full_name text,
--   email text unique,
--   is_admin boolean not null default false,
--   created_at timestamptz not null default now()
-- );
-- alter table public.profiles enable row level security;
-- create policy "Own profile read" on public.profiles for select
--   using (id = auth.uid());
-- create policy "Own profile write" on public.profiles for update
--   using (id = auth.uid()) with check (id = auth.uid());
--
-- drop policy if exists "Public write challenges" on public.challenges;
-- drop policy if exists "Public update challenges" on public.challenges;
-- drop policy if exists "Public delete challenges" on public.challenges;
-- create policy "Read challenges" on public.challenges for select using (true);
-- create policy "Admin manage challenges" on public.challenges for all
--   using ((select is_admin from public.profiles p where p.id = auth.uid()))
--   with check ((select is_admin from public.profiles p where p.id = auth.uid()));
--
-- drop policy if exists "Public write submissions" on public.submissions;
-- drop policy if exists "Public update submissions" on public.submissions;
-- drop policy if exists "Public delete submissions" on public.submissions;
-- create policy "Read own submissions" on public.submissions for select
--   using (user_email = auth.email());
-- create policy "Create own submissions" on public.submissions for insert
--   with check (user_email = auth.email());
-- create policy "Admin read submissions" on public.submissions for select
--   using ((select is_admin from public.profiles p where p.id = auth.uid()));
-- create policy "Admin update submissions" on public.submissions for update
--   using ((select is_admin from public.profiles p where p.id = auth.uid()))
--   with check ((select is_admin from public.profiles p where p.id = auth.uid()));