-- CourtFolio Multi-User Schema for Supabase (PostgreSQL + Row Level Security)
-- Run this in the Supabase SQL Editor when connecting a live Supabase project.

create extension if not exists "pgcrypto";

-- 1. Profiles table (1 row per authenticated user)
create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  slug text not null unique,
  email text not null,
  full_name text not null default 'New Creator',
  brand_mark text not null default 'CF',
  headline text not null default 'Creative Technologist & Product Engineer',
  hero_kicker text not null default 'SEASON 2026 // PORTFOLIO EDITION',
  hero_title text not null default 'BUILT FOR HIGH VELOCITY DIGITAL PRODUCTS',
  hero_subtitle text not null default 'Designing precision web experiences with bold typography, kinetic motion, and resilient engineering.',
  bio text not null default 'Passionate about crafting high-contrast interfaces, fluid GSAP scroll storytelling, and scalable full-stack architectures.',
  location text not null default 'Jakarta / Remote',
  availability_label text not null default 'OPEN FOR SELECT PROJECTS',
  cta_primary_text text not null default 'Explore Selected Work',
  cta_secondary_text text not null default 'Start a Rally',
  hero_video_url text not null default '/media/court-loop.webm',
  hero_poster_url text not null default '/media/court-poster.svg',
  avatar_url text not null default '',
  theme_mode text not null default 'light' check (theme_mode in ('light', 'dark')),
  accent_color text not null default '#FAEE78',
  court_blue_color text not null default '#0F172A',
  text_color text not null default '#1A1A1A',
  custom_sections jsonb not null default '{}'::jsonb,
  social_github text not null default '',
  social_linkedin text not null default '',
  social_instagram text not null default '',
  social_website text not null default '',
  stat_years text not null default '06+',
  stat_projects text not null default '34',
  stat_focus text not null default '99.2',
  approval_status text not null default 'pending' check (approval_status in ('pending', 'approved', 'rejected')),
  is_admin boolean not null default false,
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Projects table (N rows per user, strictly isolated via user_id)
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  summary text not null,
  category text not null default 'Web Experience',
  year text not null default '2026',
  client text not null default 'Independent',
  tags text[] not null default array['Next.js', 'GSAP', 'Tailwind'],
  image_url text not null default '/media/project-court-1.svg',
  live_url text not null default '',
  repo_url text not null default '',
  metrics_highlight text not null default '98 Lighthouse Score',
  display_order integer not null default 1,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_profiles_slug on public.profiles (slug);
create index if not exists idx_projects_user_order on public.projects (user_id, display_order);

-- 3. Automatic updated_at trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists trg_projects_updated_at on public.projects;
create trigger trg_projects_updated_at
before update on public.projects
for each row execute function public.set_updated_at();

-- 4. Table Privileges & Row Level Security (Multi-User Isolation)
grant usage on schema public to anon, authenticated;
grant select on public.profiles, public.projects to anon, authenticated;
grant insert, update, delete on public.profiles, public.projects to authenticated;

alter table public.profiles enable row level security;
alter table public.projects enable row level security;

-- Public read access for published portfolios
drop policy if exists "Public profiles are readable by everyone" on public.profiles;
create policy "Public profiles are readable by everyone"
on public.profiles for select
using (true);

drop policy if exists "Published projects are readable by everyone" on public.projects;
create policy "Published projects are readable by everyone"
on public.projects for select
using (is_published = true or auth.uid() = user_id);

-- Strict per-user write isolation
drop policy if exists "Users can insert their own profile" on public.profiles;
create policy "Users can insert their own profile"
on public.profiles for insert
with check (auth.uid() = user_id);

drop policy if exists "Users can update only their own profile" on public.profiles;
create policy "Users can update only their own profile"
on public.profiles for update
using (auth.uid() = user_id or exists (select 1 from public.profiles p where p.user_id = auth.uid() and p.is_admin = true))
with check (auth.uid() = user_id or exists (select 1 from public.profiles p where p.user_id = auth.uid() and p.is_admin = true));

drop policy if exists "Users can delete only their own profile" on public.profiles;
create policy "Users can delete only their own profile"
on public.profiles for delete
using (auth.uid() = user_id);

drop policy if exists "Users can insert only their own projects" on public.projects;
create policy "Users can insert only their own projects"
on public.projects for insert
with check (auth.uid() = user_id);

drop policy if exists "Users can update only their own projects" on public.projects;
create policy "Users can update only their own projects"
on public.projects for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can delete only their own projects" on public.projects;
create policy "Users can delete only their own projects"
on public.projects for delete
using (auth.uid() = user_id);
