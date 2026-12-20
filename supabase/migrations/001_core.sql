-- Durood Shareef Hub — 001_core.sql
-- Paste in Supabase Dashboard > SQL Editor > Run. Safe to run once on a new project.
-- Existing real total (from WhatsApp group export, 2026-12-20): 7,560,225. Target: 3,000,000,000 by Milad-un-Nabi.
create extension if not exists pgcrypto;

create table if not exists public.roles(
 id uuid primary key default gen_random_uuid(), name text unique not null, description text);
create table if not exists public.profiles(
 id uuid primary key, display_name text, phone_last4 text, city text default 'Quetta',
 country text default 'Pakistan', language text default 'ur', hide_from_leaderboard boolean default false,
 created_at timestamptz default now(), deleted_at timestamptz);
create table if not exists public.groups(
 id uuid primary key default gen_random_uuid(), name text not null, slug text unique,
 description text, is_public boolean default true, created_at timestamptz default now(), deleted_at timestamptz);
create table if not exists public.group_members(
 id uuid primary key default gen_random_uuid(), group_id uuid references public.groups(id) on delete cascade,
 profile_id uuid references public.profiles(id) on delete cascade, role text default 'member',
 joined_at timestamptz default now(), unique(group_id,profile_id));
create table if not exists public.campaigns(
 id uuid primary key default gen_random_uuid(), title text not null, slug text unique,
 target_count bigint not null default 3000000000, baseline_count bigint not null default 0,
 daily_minimum int not null default 313, ends_on date, is_active boolean default true,
 note text, created_at timestamptz default now(), deleted_at timestamptz);
create table if not exists public.targets(
 id uuid primary key default gen_random_uuid(), campaign_id uuid references public.campaigns(id),
 profile_id uuid references public.profiles(id), target_count bigint not null,
 created_at timestamptz default now());
create table if not exists public.durood_entries(
 id uuid primary key default gen_random_uuid(), profile_id uuid references public.profiles(id),
 group_id uuid references public.groups(id), campaign_id uuid references public.campaigns(id),
 count int not null check(count>0 and count<=10000000), source text default 'web',
 display_name text, phone_last4 text, whatsapp_message_id text unique,
 entry_date date default current_date, created_at timestamptz default now(), deleted_at timestamptz);
create table if not exists public.articles(
 id uuid primary key default gen_random_uuid(), slug text unique, title text not null,
 body text, category text, source_reference text, status text default 'pending_review'
 check(status in('pending_review','reviewed','published','rejected')),
 created_at timestamptz default now(), updated_at timestamptz default now(), deleted_at timestamptz);
create table if not exists public.masail(
 id uuid primary key default gen_random_uuid(), question text not null, answer text,
 scholar_name text, source_reference text, status text default 'pending'
 check(status in('pending','answered','published','rejected')),
 created_at timestamptz default now(), deleted_at timestamptz);
create table if not exists public.books(
 id uuid primary key default gen_random_uuid(), title text not null, author text,
 language text, pages int, description text, pdf_url text, cover_url text, credit text,
 status text default 'pending_review', created_at timestamptz default now(), deleted_at timestamptz);
create table if not exists public.masajid(
 id uuid primary key default gen_random_uuid(), name_ur text not null, name_en text,
 city text, address text, latitude double precision, longitude double precision,
 imam_name text, facilities jsonb default '{}', jamaat_times jsonb default '{}',
 verified boolean default false, last_updated_at timestamptz default now(), deleted_at timestamptz);
create table if not exists public.events(
 id uuid primary key default gen_random_uuid(), title text not null, description text,
 starts_at timestamptz, hijri_label text, is_recurring boolean default false,
 campaign_id uuid references public.campaigns(id), created_at timestamptz default now(), deleted_at timestamptz);
create table if not exists public.reminders(
 id uuid primary key default gen_random_uuid(), profile_id uuid references public.profiles(id),
 kind text default 'after_prayer', time_local time, enabled boolean default true,
 created_at timestamptz default now());
create table if not exists public.whatsapp_logs(
 id uuid primary key default gen_random_uuid(), message_id text unique, from_last4 text,
 raw_text text, parsed_count int, status text, created_at timestamptz default now());
create table if not exists public.admin_logs(
 id uuid primary key default gen_random_uuid(), actor_id uuid, action text not null,
 details jsonb default '{}', created_at timestamptz default now());
create table if not exists public.settings(
 key text primary key, value jsonb not null, updated_at timestamptz default now());

create index if not exists idx_entries_date on public.durood_entries(entry_date desc);
create index if not exists idx_entries_profile on public.durood_entries(profile_id);
create index if not exists idx_entries_campaign on public.durood_entries(campaign_id);
create index if not exists idx_articles_status on public.articles(status);
create index if not exists idx_masajid_city on public.masajid(city);
create index if not exists idx_events_starts on public.events(starts_at);

alter table public.profiles enable row level security;
alter table public.roles enable row level security;
alter table public.groups enable row level security;
alter table public.group_members enable row level security;
alter table public.campaigns enable row level security;
alter table public.targets enable row level security;
alter table public.durood_entries enable row level security;
alter table public.articles enable row level security;
alter table public.masail enable row level security;
alter table public.books enable row level security;
alter table public.masajid enable row level security;
alter table public.events enable row level security;
alter table public.reminders enable row level security;
alter table public.whatsapp_logs enable row level security;
alter table public.admin_logs enable row level security;
alter table public.settings enable row level security;

-- Safe public-read policies (published/reviewed content only)
drop policy if exists "public read campaigns" on public.campaigns;
create policy "public read campaigns" on public.campaigns for select using(true);
drop policy if exists "public read groups" on public.groups;
create policy "public read groups" on public.groups for select using(is_public=true);
drop policy if exists "public read published articles" on public.articles;
create policy "public read published articles" on public.articles for select using(status='published');
drop policy if exists "public read published masail" on public.masail;
create policy "public read published masail" on public.masail for select using(status='published');
drop policy if exists "public read books" on public.books;
create policy "public read books" on public.books for select using(status='published');
drop policy if exists "public read masajid" on public.masajid;
create policy "public read masajid" on public.masajid for select using(true);
drop policy if exists "public read events" on public.events;
create policy "public read events" on public.events for select using(true);
drop policy if exists "public read entries totals" on public.durood_entries;
create policy "public read entries totals" on public.durood_entries for select using(deleted_at is null);
-- Insert own entries when logged in (placeholder until Auth is configured)
drop policy if exists "insert own entries" on public.durood_entries;
create policy "insert own entries" on public.durood_entries for insert
 with check(auth.uid() is not null and (profile_id is null or profile_id=auth.uid()));
drop policy if exists "own profile" on public.profiles;
create policy "own profile" on public.profiles for all
 using(auth.uid()=id) with check(auth.uid()=id);
-- No public policies for whatsapp_logs/admin_logs/settings/reminders: service-role only.

insert into public.roles(name,description) values
 ('super_admin','Owner'),('admin','Admin'),('editor','Editor'),('reviewer','Scholar reviewer'),
 ('masjid_manager','Own masjid only'),('moderator','Moderator'),('developer','Read-only settings/logs')
on conflict(name) do nothing;

insert into public.campaigns(title,slug,target_count,baseline_count,daily_minimum,note)
values('میلاد النبی ﷺ تک 3 ارب درود شریف','milad-3-billion',3000000000,7560225,313,
 'Baseline 7,560,225 is the real exported group total on 2026-12-20. New entries add on top; never reset or invent.')
on conflict(slug) do nothing;

insert into public.settings(key,value) values
 ('site', '{"default_city":"Quetta","daily_minimum":313,"group_name":"میٹھا میٹھا ہے میرے محمد کا نام، جن پہ لاکھوں کروڑوں درود و سلام، میرا عشق درود و سلام"}'::jsonb)
on conflict(key) do nothing;
