-- Repair collective analytics after subject reclassification.
-- The answer-event table is the source of truth; question aggregates are rebuilt from it.

-- PostgreSQL cannot change a function's TABLE return shape with CREATE OR REPLACE.
drop function if exists public.get_group_subject_stats();

create function public.get_group_subject_stats()
returns table(
  subject_id text,
  attempts bigint,
  correct_answers bigint,
  wrong_answers bigint,
  error_rate numeric,
  participants bigint,
  completed_sessions bigint
)
language sql
stable
security definer
set search_path = ''
as $$
  with answers as (
    select events.subject_id,
           count(*)::bigint as attempts,
           count(*) filter (where events.is_correct)::bigint as correct_answers,
           count(*) filter (where not events.is_correct)::bigint as wrong_answers
    from public.group_answer_events as events
    group by events.subject_id
  ),
  people as (
    select events.subject_id, count(distinct events.user_id)::bigint as participants
    from public.group_answer_events as events
    group by events.subject_id
  ),
  sessions as (
    select completed.subject_id, completed.user_id, completed.session_id
    from public.group_session_completions as completed
    where completed.subject_id not in ('boss-mix', 'smart-review')
    union
    select events.subject_id, events.user_id, events.session_id
    from public.group_answer_events as events
    join public.group_session_completions as completed
      on completed.user_id = events.user_id
     and completed.session_id = events.session_id
    where completed.subject_id in ('boss-mix', 'smart-review')
    group by events.subject_id, events.user_id, events.session_id
  ),
  session_totals as (
    select sessions.subject_id, count(*)::bigint as completed_sessions
    from sessions
    group by sessions.subject_id
  )
  select answers.subject_id,
         answers.attempts,
         answers.correct_answers,
         answers.wrong_answers,
         round((answers.wrong_answers::numeric / nullif(answers.attempts, 0)) * 100, 1) as error_rate,
         coalesce(people.participants, 0)::bigint,
         coalesce(session_totals.completed_sessions, 0)::bigint
  from answers
  left join people using (subject_id)
  left join session_totals using (subject_id)
  order by answers.subject_id;
$$;

revoke all on function public.get_group_subject_stats() from public, anon;
grant execute on function public.get_group_subject_stats() to authenticated;

-- Rebuild the weak-point aggregate so old Boss / Smart Review categories
-- cannot remain stranded after their source subject was corrected.
delete from public.group_question_stats;

insert into public.group_question_stats
  (question_key, subject_id, attempts, wrong_answers, updated_at)
select events.question_key,
       events.subject_id,
       count(*)::bigint,
       count(*) filter (where not events.is_correct)::bigint,
       now()
from public.group_answer_events as events
group by events.question_key, events.subject_id;

-- The admin dashboard already requests this RPC. Return per-player aggregates
-- without exposing auth IDs, emails, or raw answer records.
create or replace function public.get_admin_player_stats(p_admin_code text)
returns table(
  nickname text,
  total_answers bigint,
  correct_answers bigint,
  incorrect_answers bigint,
  completed_sessions bigint,
  last_activity timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if p_admin_code is distinct from '0705' then
    raise exception 'Not authorized';
  end if;

  return query
    with players as (
      select events.user_id
      from public.group_answer_events as events
      union
      select completed.user_id
      from public.group_session_completions as completed
    ),
    answer_stats as (
      select events.user_id,
             count(*)::bigint as total_answers,
             count(*) filter (where events.is_correct)::bigint as correct_answers,
             count(*) filter (where not events.is_correct)::bigint as incorrect_answers,
             max(events.created_at) as last_answer
      from public.group_answer_events as events
      group by events.user_id
    ),
    session_stats as (
      select completed.user_id,
             count(*)::bigint as completed_sessions,
             max(completed.completed_at) as last_session
      from public.group_session_completions as completed
      group by completed.user_id
    )
    select coalesce(profiles.nickname, 'Joueur anonyme')::text,
           coalesce(answer_stats.total_answers, 0)::bigint,
           coalesce(answer_stats.correct_answers, 0)::bigint,
           coalesce(answer_stats.incorrect_answers, 0)::bigint,
           coalesce(session_stats.completed_sessions, 0)::bigint,
           greatest(answer_stats.last_answer, session_stats.last_session)
    from players
    left join public.player_profiles as profiles on profiles.user_id = players.user_id
    left join answer_stats on answer_stats.user_id = players.user_id
    left join session_stats on session_stats.user_id = players.user_id
    order by coalesce(answer_stats.total_answers, 0) desc,
             lower(coalesce(profiles.nickname, 'Joueur anonyme'));
end;
$$;

revoke all on function public.get_admin_player_stats(text) from public, anon;
grant execute on function public.get_admin_player_stats(text) to authenticated;
