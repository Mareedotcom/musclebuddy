-- MuscleBuddy: tabela za shranjevanje podatkov vsakega uporabnika.
-- Vsak uporabnik lahko bere in spreminja SAMO svojo vrstico (Row Level Security).
create table if not exists public.user_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.user_data enable row level security;
create policy "read own data"   on public.user_data for select using (auth.uid() = user_id);
create policy "insert own data" on public.user_data for insert with check (auth.uid() = user_id);
create policy "update own data" on public.user_data for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "delete own data" on public.user_data for delete using (auth.uid() = user_id);
grant select, insert, update, delete on public.user_data to authenticated;

-- Izbris računa in prijatelji
create or replace function public.delete_my_account() returns void language sql security definer set search_path = '' as $$ delete from auth.users where id = auth.uid(); $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
create table if not exists public.profiles (user_id uuid primary key references auth.users(id) on delete cascade, name text not null default 'Athlete', code text unique not null, stats jsonb not null default '{}', updated_at timestamptz not null default now());
alter table public.profiles enable row level security;
create table if not exists public.friends (user_id uuid references auth.users(id) on delete cascade, friend_id uuid references auth.users(id) on delete cascade, created_at timestamptz default now(), primary key (user_id, friend_id));
alter table public.friends enable row level security;
create policy "friends read" on public.friends for select using (auth.uid() in (user_id, friend_id));
create policy "friends delete" on public.friends for delete using (auth.uid() in (user_id, friend_id));
create policy "profile read" on public.profiles for select using (auth.uid() = user_id or exists (select 1 from public.friends f where f.user_id = auth.uid() and f.friend_id = profiles.user_id));
create policy "profile insert" on public.profiles for insert with check (auth.uid() = user_id);
create policy "profile update" on public.profiles for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update on public.profiles to authenticated;
grant select, delete on public.friends to authenticated;
create or replace function public.add_friend(friend_code text) returns text language plpgsql security definer set search_path = '' as $$ declare fid uuid; fname text; begin select p.user_id, p.name into fid, fname from public.profiles p where p.code = upper(trim(friend_code)); if fid is null then raise exception 'Code not found'; end if; if fid = auth.uid() then raise exception 'That is your own code'; end if; insert into public.friends (user_id, friend_id) values (auth.uid(), fid), (fid, auth.uid()) on conflict do nothing; return fname; end; $$;
revoke all on function public.add_friend(text) from public, anon;
grant execute on function public.add_friend(text) to authenticated;
