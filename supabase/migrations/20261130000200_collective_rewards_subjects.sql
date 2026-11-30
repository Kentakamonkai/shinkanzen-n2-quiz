-- Correct mixed-session subject attribution and expose safe personal reward eligibility.
-- This migration keeps individual records private; only class aggregates and the
-- authenticated user's own contribution totals are returned.

-- Older Boss / Smart Review events were stored under the game mode instead of
-- the actual subject. Their question keys retain the source prefix, so repair
-- those aggregate categories without exposing or changing user identity.
update public.group_answer_events
set subject_id = case split_part(question_key, ':', 1)
  when 'grammar' then 'grammar-n2'
  when 'n3-grammar' then 'n3-grammar'
  when 'vocabulary' then 'vocabulary'
  when 'kanji' then 'kanji'
  when 'theme-betsu-vocab' then 'theme-betsu-vocab'
  when 'theme-betsu-grammar' then 'theme-betsu-grammar'
  when 'theme-betsu-kanji' then 'theme-betsu-kanji'
  else subject_id
end
where subject_id in ('boss-mix', 'smart-review')
  and split_part(question_key, ':', 1) in (
    'grammar','n3-grammar','vocabulary','kanji',
    'theme-betsu-vocab','theme-betsu-grammar','theme-betsu-kanji'
  );

-- Rebuild per-question aggregates from the canonical answer events after repair.
delete from public.group_question_stats;
insert into public.group_question_stats
  (question_key, subject_id, attempts, wrong_answers, updated_at)
select question_key, subject_id, count(*)::bigint,
       count(*) filter (where not is_correct)::bigint, now()
from public.group_answer_events
group by question_key, subject_id;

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
    ),
    'my_answers', (
      select count(*) from public.group_answer_events where user_id = auth.uid()
    ),
    'my_correct_answers', (
      select count(*) from public.group_answer_events where user_id = auth.uid() and is_correct
    )
  );
$$;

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
    select subject_id,
           sum(attempts)::bigint as attempts,
           (sum(attempts) - sum(wrong_answers))::bigint as correct_answers,
           sum(wrong_answers)::bigint as wrong_answers
    from public.group_question_stats
    group by subject_id
  ),
  people as (
    select subject_id, count(distinct user_id)::bigint as participants
    from public.group_answer_events
    group by subject_id
  ),
  sessions as (
    -- Ordinary sessions keep their selected subject.
    select subject_id, user_id, session_id
    from public.group_session_completions
    where subject_id not in ('boss-mix','smart-review')
    union
    -- For mixed sessions, count one completed session for every subject
    -- actually represented by at least one answer in that session.
    select events.subject_id, events.user_id, events.session_id
    from public.group_answer_events events
    join public.group_session_completions completed
      on completed.user_id = events.user_id
     and completed.session_id = events.session_id
    where completed.subject_id in ('boss-mix','smart-review')
    group by events.subject_id, events.user_id, events.session_id
  ),
  session_totals as (
    select subject_id, count(*)::bigint as completed_sessions
    from sessions
    group by subject_id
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

revoke all on function public.get_group_overview() from public, anon;
revoke all on function public.get_group_subject_stats() from public, anon;
grant execute on function public.get_group_overview() to authenticated;
grant execute on function public.get_group_subject_stats() to authenticated;
