/*
 * Author: kwan
 * Date: December 4, 2026
 * Description:
 * This script sets up the IMR movie database in Supabase.
 * It takes no inputs; run it once in the Supabase SQL Editor.
 * It creates the movies table, a profiles table that stores each user's role,
 * and row level security rules so anyone can view movies but only admins can change them.
 * It also grants the website access to the tables and adds five starting movies.
 * The output is a database the website can read from and admins can update.
 */

-- ---------- Movies table ----------
-- actors is a list of names, for example {"Keanu Reeves","Carrie-Anne Moss"}.
-- The check rules stop empty titles and impossible years even if the form misses them.
create table if not exists public.movies (
  id bigint generated always as identity primary key,
  title text not null check (char_length(trim(title)) between 1 and 200),
  actors text[] not null default '{}',
  release_year integer not null check (release_year between 1888 and 2100),
  created_at timestamptz not null default now()
);

-- ---------- Profiles table (one row per user, holds their role) ----------
-- Every new user starts as a viewer. Admins are set by hand (see the bottom of this file).
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  role text not null default 'viewer' check (role in ('admin', 'viewer'))
);

-- ---------- Create a profile automatically when a user is added ----------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email) values (new.id, new.email);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Give a profile to any users that already existed before this script ran
insert into public.profiles (id, email)
select id, email from auth.users
on conflict (id) do nothing;

-- ---------- Helper: is the signed-in user an admin? ----------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

-- ---------- User permissions (row level security) ----------
alter table public.movies enable row level security;
alter table public.profiles enable row level security;

drop policy if exists "Anyone can view movies" on public.movies;
drop policy if exists "Admins can add movies" on public.movies;
drop policy if exists "Admins can edit movies" on public.movies;
drop policy if exists "Admins can delete movies" on public.movies;
drop policy if exists "Users can read their own profile" on public.profiles;

create policy "Anyone can view movies"
  on public.movies for select
  to anon, authenticated
  using (true);

create policy "Admins can add movies"
  on public.movies for insert
  to authenticated
  with check (public.is_admin());

create policy "Admins can edit movies"
  on public.movies for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete movies"
  on public.movies for delete
  to authenticated
  using (public.is_admin());

-- There is no update policy on profiles, so nobody can make themselves an admin from the website.
create policy "Users can read their own profile"
  on public.profiles for select
  to authenticated
  using (id = (select auth.uid()));

-- ---------- Let the website reach the tables ----------
-- New Supabase projects no longer expose tables automatically, so access is granted here.
-- The policies above still decide which rows each user can see or change.
grant select on public.movies to anon, authenticated;
grant insert, update, delete on public.movies to authenticated;
grant select on public.profiles to authenticated;
grant execute on function public.is_admin() to anon, authenticated;
revoke execute on function public.handle_new_user() from public, anon, authenticated;

-- ---------- Starting movies (only added if the table is empty) ----------
insert into public.movies (title, actors, release_year)
select v.title, v.actors, v.release_year
from (
  values
    ('Interstellar', array['Matthew McConaughey', 'Anne Hathaway'], 2014),
    ('Inception', array['Leonardo DiCaprio', 'Tom Hardy'], 2010),
    ('The Dark Knight', array['Christian Bale', 'Heath Ledger'], 2008),
    ('Black Panther', array['Chadwick Boseman', 'Michael B. Jordan'], 2018),
    ('The Matrix', array['Keanu Reeves', 'Laurence Fishburne'], 1999)
) as v (title, actors, release_year)
where not exists (select 1 from public.movies);

-- ---------- Make a user an admin ----------
-- 1. Create the user in Authentication > Users > Add user (tick "Auto Confirm User").
-- 2. Change the email below to theirs, then run just this line:
-- update public.profiles set role = 'admin' where email = 'admin@example.com';
