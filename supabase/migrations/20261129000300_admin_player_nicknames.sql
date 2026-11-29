-- Store player nicknames without exposing email addresses or auth identifiers.
create table if not exists public.player_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  nickname text not null check (char_length(nickname) between 1 and 18),
  updated_at timestamptz not null default now()
);

alter table public.player_profiles enable row level security;
revoke all on public.player_profiles from public, anon, authenticated;

-- Backfill names only when an older client already stored one in auth metadata.
insert into public.player_profiles(user_id, nickname)
select id, left(trim(coalesce(
  raw_user_meta_data ->> 'nickname',
  raw_user_meta_data ->> 'display_name',
  raw_user_meta_data ->> 'name'
)), 18)
from auth.users
where nullif(trim(coalesce(
  raw_user_meta_data ->> 'nickname',
  raw_user_meta_data ->> 'display_name',
  raw_user_meta_data ->> 'name'
)), '') is not null
on conflict (user_id) do nothing;

create or replace function public.set_player_nickname(p_nickname text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_nickname text := left(trim(coalesce(p_nickname, '')), 18);
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;
  if char_length(v_nickname) < 1 then
    raise exception 'Nickname cannot be empty';
  end if;
  insert into public.player_profiles(user_id, nickname, updated_at)
  values (auth.uid(), v_nickname, now())
  on conflict (user_id) do update
    set nickname = excluded.nickname, updated_at = now();
  return true;
end;
$$;

create or replace function public.get_admin_player_nicknames(p_admin_code text)
returns table(nickname text)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  -- Matches the existing admin-page access code. This is a convenience gate,
  -- not a substitute for server-managed admin roles.
  if p_admin_code is distinct from '0705' then
    raise exception 'Not authorized';
  end if;
  return query
    select profiles.nickname
    from public.player_profiles as profiles
    order by lower(profiles.nickname), profiles.nickname;
end;
$$;

revoke all on function public.set_player_nickname(text) from public, anon;
revoke all on function public.get_admin_player_nicknames(text) from public, anon;
grant execute on function public.set_player_nickname(text) to authenticated;
grant execute on function public.get_admin_player_nicknames(text) to authenticated;
