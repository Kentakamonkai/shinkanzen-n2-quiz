-- Collective study statistics for the N631 revision site.
-- Individual answer records are never exposed through the Data API.
-- All writes and reads go through the SECURITY DEFINER RPCs below.

create table if not exists public.group_answer_events (
  user_id uuid not null references auth.users(id) on delete cascade,
  session_id text not null check (char_length(session_id) between 1 and 100),
  question_key text not null check (char_length(question_key) between 1 and 200),
  subject_id text not null check (subject_id in ('grammar-n2', 'vocabulary', 'boss-mix')),
  is_correct boolean not null,
  created_at timestamptz not null default now(),
  primary key (user_id, session_id, question_key)
);

create table if not exists public.group_question_stats (
  question_key text not null,
  subject_id text not null check (subject_id in ('grammar-n2', 'vocabulary', 'boss-mix')),
  attempts bigint not null default 0 check (attempts >= 0),
  wrong_answers bigint not null default 0 check (wrong_answers >= 0),
  updated_at timestamptz not null default now(),
  primary key (subject_id, question_key)
);

create table if not exists public.group_session_completions (
  user_id uuid not null references auth.users(id) on delete cascade,
  session_id text not null check (char_length(session_id) between 1 and 100),
  subject_id text not null check (subject_id in ('grammar-n2', 'vocabulary', 'boss-mix')),
  total_questions integer not null check (total_questions between 0 and 1000),
  correct_answers integer not null check (correct_answers between 0 and total_questions),
  completed_at timestamptz not null default now(),
  primary key (user_id, session_id)
);

alter table public.group_answer_events enable row level security;
alter table public.group_question_stats enable row level security;
alter table public.group_session_completions enable row level security;

-- No direct table access from browser roles. RPCs below expose aggregates only.
revoke all on table public.group_answer_events from anon, authenticated;
revoke all on table public.group_question_stats from anon, authenticated;
revoke all on table public.group_session_completions from anon, authenticated;

create or replace function public.record_group_answer(
  p_session_id text,
  p_question_key text,
  p_subject_id text,
  p_is_correct boolean
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_inserted integer;
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;
  if p_session_id is null or char_length(p_session_id) not between 1 and 100
     or p_question_key is null or char_length(p_question_key) not between 1 and 200
     or p_subject_id is null or p_subject_id not in ('grammar-n2', 'vocabulary', 'boss-mix')
     or p_is_correct is null then
    raise exception 'Invalid answer event';
  end if;

  insert into public.group_answer_events
    (user_id, session_id, question_key, subject_id, is_correct)
  values
    (v_user_id, p_session_id, p_question_key, p_subject_id, p_is_correct)
  on conflict (user_id, session_id, question_key) do nothing;

  get diagnostics v_inserted = row_count;
  if v_inserted = 0 then
    return false;
  end if;

  insert into public.group_question_stats
    (question_key, subject_id, attempts, wrong_answers, updated_at)
  values
    (p_question_key, p_subject_id, 1, case when p_is_correct then 0 else 1 end, now())
  on conflict (subject_id, question_key) do update
    set attempts = public.group_question_stats.attempts + 1,
        wrong_answers = public.group_question_stats.wrong_answers
          + case when p_is_correct then 0 else 1 end,
        updated_at = now();

  return true;
end;
$$;

create or replace function public.record_group_session(
  p_session_id text,
  p_subject_id text,
  p_total_questions integer,
  p_correct_answers integer
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_inserted integer;
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;
  if p_session_id is null or char_length(p_session_id) not between 1 and 100
     or p_subject_id is null or p_subject_id not in ('grammar-n2', 'vocabulary', 'boss-mix')
     or p_total_questions is null or p_total_questions not between 0 and 1000
     or p_correct_answers is null or p_correct_answers not between 0 and p_total_questions then
    raise exception 'Invalid completed session';
  end if;

  insert into public.group_session_completions
    (user_id, session_id, subject_id, total_questions, correct_answers)
  values
    (v_user_id, p_session_id, p_subject_id, p_total_questions, p_correct_answers)
  on conflict (user_id, session_id) do nothing;

  get diagnostics v_inserted = row_count;
  return v_inserted = 1;
end;
$$;

create or replace function public.get_group_overview()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object(
    'total_answers', (select count(*) from public.group_answer_events),
    'correct_answers', (select count(*) from public.group_answer_events where is_correct),
    'completed_sessions', (select count(*) from public.group_session_completions),
    'participants', (
      select count(*) from (
        select user_id from public.group_answer_events
        union
        select user_id from public.group_session_completions
      ) as participants
    )
  );
$$;

create or replace function public.get_group_weak_points(p_limit integer default 10)
returns table (
  question_key text,
  subject_id text,
  attempts bigint,
  wrong_answers bigint,
  error_rate numeric
)
language sql
stable
security definer
set search_path = ''
as $$
  select
    stats.question_key,
    stats.subject_id,
    stats.attempts,
    stats.wrong_answers,
    round((stats.wrong_answers::numeric / nullif(stats.attempts, 0)) * 100, 1) as error_rate
  from public.group_question_stats as stats
  where stats.wrong_answers > 0
  order by stats.wrong_answers desc,
           (stats.wrong_answers::numeric / nullif(stats.attempts, 0)) desc,
           stats.attempts desc
  limit greatest(1, least(coalesce(p_limit, 10), 50));
$$;

revoke all on function public.record_group_answer(text, text, text, boolean) from public, anon;
revoke all on function public.record_group_session(text, text, integer, integer) from public, anon;
revoke all on function public.get_group_overview() from public, anon;
revoke all on function public.get_group_weak_points(integer) from public, anon;

grant execute on function public.record_group_answer(text, text, text, boolean) to authenticated;
grant execute on function public.record_group_session(text, text, integer, integer) to authenticated;
grant execute on function public.get_group_overview() to authenticated;
grant execute on function public.get_group_weak_points(integer) to authenticated;
