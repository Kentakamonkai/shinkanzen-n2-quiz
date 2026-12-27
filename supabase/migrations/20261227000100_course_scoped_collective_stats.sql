-- Scope collective class statistics by the active course.
-- Existing rows are explicitly assigned to 中級1 (course_id = '1') for compatibility.
-- Legacy RPC names remain available and intentionally write/read course 1.

alter table public.group_answer_events
  add column course_id text not null default '1'
  check (course_id in ('1', '2'));
alter table public.group_question_stats
  add column course_id text not null default '1'
  check (course_id in ('1', '2'));
alter table public.group_session_completions
  add column course_id text not null default '1'
  check (course_id in ('1', '2'));
alter table public.group_canonical_question_stats
  add column course_id text not null default '1'
  check (course_id in ('1', '2'));

alter table public.group_answer_events drop constraint group_answer_events_pkey;
alter table public.group_answer_events
  add constraint group_answer_events_pkey
  primary key (user_id, session_id, question_key, course_id);

alter table public.group_question_stats drop constraint group_question_stats_pkey;
alter table public.group_question_stats
  add constraint group_question_stats_pkey
  primary key (course_id, subject_id, question_key);

alter table public.group_session_completions drop constraint group_session_completions_pkey;
alter table public.group_session_completions
  add constraint group_session_completions_pkey
  primary key (user_id, session_id, course_id);

alter table public.group_canonical_question_stats drop constraint group_canonical_question_stats_pkey;
alter table public.group_canonical_question_stats
  add constraint group_canonical_question_stats_pkey
  primary key (course_id, subject_id, canonical_question_id);

create index group_answer_events_course_created_idx
  on public.group_answer_events (course_id, created_at desc);
create index group_session_completions_course_completed_idx
  on public.group_session_completions (course_id, completed_at desc);

create or replace function public.record_group_answer_scoped(
  p_session_id text,
  p_question_key text,
  p_subject_id text,
  p_is_correct boolean,
  p_canonical_question_id text,
  p_course_id text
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
  if v_user_id is null then raise exception 'Authentication required'; end if;
  if p_session_id is null or char_length(p_session_id) not between 1 and 100
     or p_question_key is null or char_length(p_question_key) not between 1 and 200
     or p_subject_id is null or p_subject_id not in ('grammar-n2','n3-grammar','vocabulary','boss-mix','kanji','smart-review','theme-betsu-vocab','theme-betsu-grammar','theme-betsu-kanji')
     or p_is_correct is null
     or p_course_id is null or p_course_id not in ('1','2')
     or (p_canonical_question_id is not null and p_canonical_question_id !~ '^[A-Za-z0-9][A-Za-z0-9._:-]{0,159}$') then
    raise exception 'Invalid answer event';
  end if;

  insert into public.group_answer_events
    (user_id, session_id, question_key, subject_id, is_correct, canonical_question_id, course_id)
  values
    (v_user_id, p_session_id, p_question_key, p_subject_id, p_is_correct, p_canonical_question_id, p_course_id)
  on conflict (user_id, session_id, question_key, course_id) do nothing;

  get diagnostics v_inserted = row_count;
  if v_inserted = 0 then return false; end if;

  insert into public.group_question_stats
    (question_key, subject_id, attempts, wrong_answers, updated_at, course_id)
  values
    (p_question_key, p_subject_id, 1, case when p_is_correct then 0 else 1 end, now(), p_course_id)
  on conflict (course_id, subject_id, question_key) do update
    set attempts = public.group_question_stats.attempts + 1,
        wrong_answers = public.group_question_stats.wrong_answers
          + case when p_is_correct then 0 else 1 end,
        updated_at = now();

  if p_canonical_question_id is not null then
    insert into public.group_canonical_question_stats
      (canonical_question_id, subject_id, attempts, wrong_answers, updated_at, course_id)
    values
      (p_canonical_question_id, p_subject_id, 1, case when p_is_correct then 0 else 1 end, now(), p_course_id)
    on conflict (course_id, subject_id, canonical_question_id) do update
      set attempts = public.group_canonical_question_stats.attempts + 1,
          wrong_answers = public.group_canonical_question_stats.wrong_answers
            + case when p_is_correct then 0 else 1 end,
          updated_at = now();
  end if;
  return true;
end;
$$;

create or replace function public.record_group_session_scoped(
  p_session_id text,
  p_subject_id text,
  p_total_questions integer,
  p_correct_answers integer,
  p_course_id text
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
  if v_user_id is null then raise exception 'Authentication required'; end if;
  if p_session_id is null or char_length(p_session_id) not between 1 and 100
     or p_subject_id is null or p_subject_id not in ('grammar-n2','n3-grammar','vocabulary','boss-mix','kanji','smart-review','theme-betsu-vocab','theme-betsu-grammar','theme-betsu-kanji')
     or p_total_questions is null or p_total_questions not between 0 and 1000
     or p_correct_answers is null or p_correct_answers not between 0 and p_total_questions
     or p_course_id is null or p_course_id not in ('1','2') then
    raise exception 'Invalid completed session';
  end if;

  insert into public.group_session_completions
    (user_id, session_id, subject_id, total_questions, correct_answers, course_id)
  values
    (v_user_id, p_session_id, p_subject_id, p_total_questions, p_correct_answers, p_course_id)
  on conflict (user_id, session_id, course_id) do nothing;

  get diagnostics v_inserted = row_count;
  return v_inserted = 1;
end;
$$;

-- Old clients keep working, but their records are assigned to the documented
-- legacy course (中級1) rather than leaking into 中級2.
create or replace function public.record_group_answer(
  p_session_id text, p_question_key text, p_subject_id text, p_is_correct boolean, p_canonical_question_id text
)
returns boolean language sql security definer set search_path = ''
as $$
  select public.record_group_answer_scoped(
    p_session_id, p_question_key, p_subject_id, p_is_correct, p_canonical_question_id, '1'
  );
$$;

create or replace function public.record_group_answer(
  p_session_id text, p_question_key text, p_subject_id text, p_is_correct boolean
)
returns boolean language sql security definer set search_path = ''
as $$
  select public.record_group_answer_scoped(
    p_session_id, p_question_key, p_subject_id, p_is_correct, null, '1'
  );
$$;

create or replace function public.record_group_session(
  p_session_id text, p_subject_id text, p_total_questions integer, p_correct_answers integer
)
returns boolean language sql security definer set search_path = ''
as $$
  select public.record_group_session_scoped(
    p_session_id, p_subject_id, p_total_questions, p_correct_answers, '1'
  );
$$;

create or replace function public.get_group_overview_scoped(p_course_id text)
returns jsonb language plpgsql stable security definer set search_path = ''
as $$
begin
  if p_course_id is null or p_course_id not in ('1','2') then raise exception 'Invalid course'; end if;
  return (
    select jsonb_build_object(
      'total_answers', (select count(*) from public.group_answer_events where course_id = p_course_id),
      'correct_answers', (select count(*) from public.group_answer_events where course_id = p_course_id and is_correct),
      'completed_sessions', (select count(*) from public.group_session_completions where course_id = p_course_id),
      'participants', (
        select count(*) from (
          select user_id from public.group_answer_events where course_id = p_course_id
          union
          select user_id from public.group_session_completions where course_id = p_course_id
        ) as participants
      ),
      'my_answers', (select count(*) from public.group_answer_events where course_id = p_course_id and user_id = auth.uid()),
      'my_correct_answers', (select count(*) from public.group_answer_events where course_id = p_course_id and user_id = auth.uid() and is_correct)
    )
  );
end;
$$;

create or replace function public.get_group_weak_points_scoped(p_course_id text, p_limit integer default 10)
returns table(question_key text, subject_id text, attempts bigint, wrong_answers bigint, error_rate numeric)
language sql stable security definer set search_path = ''
as $$
  select stats.question_key, stats.subject_id, stats.attempts, stats.wrong_answers,
         round((stats.wrong_answers::numeric / nullif(stats.attempts, 0)) * 100, 1)
  from public.group_question_stats stats
  where stats.course_id = p_course_id and stats.wrong_answers > 0
    and p_course_id in ('1','2')
  order by stats.wrong_answers desc,
           (stats.wrong_answers::numeric / nullif(stats.attempts, 0)) desc,
           stats.attempts desc
  limit greatest(1, least(coalesce(p_limit, 10), 50));
$$;

create or replace function public.get_group_subject_stats_scoped(p_course_id text)
returns table(subject_id text, attempts bigint, correct_answers bigint, wrong_answers bigint, error_rate numeric, participants bigint, completed_sessions bigint)
language plpgsql stable security definer set search_path = ''
as $$
begin
  if p_course_id is null or p_course_id not in ('1','2') then raise exception 'Invalid course'; end if;
  return query
  with answers as (
    select e.subject_id, count(*)::bigint attempts,
           count(*) filter (where e.is_correct)::bigint correct_answers,
           count(*) filter (where not e.is_correct)::bigint wrong_answers
    from public.group_answer_events e where e.course_id = p_course_id group by e.subject_id
  ),
  people as (
    select e.subject_id, count(distinct e.user_id)::bigint participants
    from public.group_answer_events e where e.course_id = p_course_id group by e.subject_id
  ),
  sessions as (
    select c.subject_id, c.user_id, c.session_id
    from public.group_session_completions c
    where c.course_id = p_course_id and c.subject_id not in ('boss-mix','smart-review')
    union
    select e.subject_id, e.user_id, e.session_id
    from public.group_answer_events e
    join public.group_session_completions c
      on c.user_id=e.user_id and c.session_id=e.session_id and c.course_id=e.course_id
    where e.course_id = p_course_id and c.subject_id in ('boss-mix','smart-review')
    group by e.subject_id,e.user_id,e.session_id
  ),
  session_totals as (
    select s.subject_id,count(*)::bigint completed_sessions from sessions s group by s.subject_id
  )
  select a.subject_id,a.attempts,a.correct_answers,a.wrong_answers,
         round((a.wrong_answers::numeric/nullif(a.attempts,0))*100,1),
         coalesce(p.participants,0)::bigint,coalesce(st.completed_sessions,0)::bigint
  from answers a left join people p using(subject_id) left join session_totals st using(subject_id)
  order by a.subject_id;
end;
$$;

drop function if exists public.get_group_subject_stats();
create function public.get_group_subject_stats()
returns table(subject_id text, attempts bigint, correct_answers bigint, wrong_answers bigint, error_rate numeric, participants bigint, completed_sessions bigint)
language sql stable security definer set search_path = ''
as $$
  select * from public.get_group_subject_stats_scoped('1');
$$;

create or replace function public.get_group_daily_stats_scoped(p_course_id text, p_days integer default 30)
returns table(day date, answers bigint, correct_answers bigint, wrong_answers bigint, completed_sessions bigint, participants bigint)
language plpgsql stable security definer set search_path = ''
as $$
begin
  if p_course_id is null or p_course_id not in ('1','2') then raise exception 'Invalid course'; end if;
  return query
  with days as (
    select generate_series(current_date-greatest(1,least(coalesce(p_days,30),90))+1,current_date,interval '1 day')::date day
  ),
  a as (
    select created_at::date day,count(*)::bigint answers,
           count(*) filter(where is_correct)::bigint correct_answers,
           count(*) filter(where not is_correct)::bigint wrong_answers,
           count(distinct user_id)::bigint participants
    from public.group_answer_events
    where course_id=p_course_id and created_at>=current_date-greatest(1,least(coalesce(p_days,30),90))+1
    group by created_at::date
  ),
  s as (
    select completed_at::date day,count(*)::bigint completed_sessions
    from public.group_session_completions
    where course_id=p_course_id and completed_at>=current_date-greatest(1,least(coalesce(p_days,30),90))+1
    group by completed_at::date
  )
  select d.day,coalesce(a.answers,0),coalesce(a.correct_answers,0),coalesce(a.wrong_answers,0),
         coalesce(s.completed_sessions,0),coalesce(a.participants,0)
  from days d left join a using(day) left join s using(day) order by d.day;
end;
$$;

create or replace function public.get_group_recent_activity_scoped(p_course_id text, p_limit integer default 25)
returns table(created_at timestamptz, subject_id text, is_correct boolean, question_key text)
language sql stable security definer set search_path = ''
as $$
  select e.created_at,e.subject_id,e.is_correct,e.question_key
  from public.group_answer_events e
  where e.course_id=p_course_id and p_course_id in ('1','2')
  order by e.created_at desc limit greatest(1,least(coalesce(p_limit,25),100));
$$;

revoke all on function public.get_group_subject_stats() from public, anon;
grant execute on function public.get_group_subject_stats() to authenticated;

-- Preserve the legacy no-argument dashboard API as a 中級1-only view.
create or replace function public.get_group_overview()
returns jsonb language sql stable security definer set search_path = ''
as $$ select public.get_group_overview_scoped('1'); $$;

create or replace function public.get_group_weak_points(p_limit integer default 10)
returns table(question_key text, subject_id text, attempts bigint, wrong_answers bigint, error_rate numeric)
language sql stable security definer set search_path = ''
as $$ select * from public.get_group_weak_points_scoped('1', p_limit); $$;

create or replace function public.get_group_daily_stats(p_days integer default 30)
returns table(day date, answers bigint, correct_answers bigint, wrong_answers bigint, completed_sessions bigint, participants bigint)
language sql stable security definer set search_path = ''
as $$ select * from public.get_group_daily_stats_scoped('1', p_days); $$;

create or replace function public.get_group_recent_activity(p_limit integer default 25)
returns table(created_at timestamptz, subject_id text, is_correct boolean, question_key text)
language sql stable security definer set search_path = ''
as $$ select * from public.get_group_recent_activity_scoped('1', p_limit); $$;

-- Canonical weak points are course-scoped too; retain the old API as course 1.
create or replace function public.get_group_canonical_weak_points_scoped(p_course_id text, p_limit integer default 10)
returns table(canonical_question_id text, subject_id text, attempts bigint, wrong_answers bigint, error_rate numeric)
language sql stable security definer set search_path = ''
as $$
  select s.canonical_question_id,s.subject_id,s.attempts,s.wrong_answers,
         round((s.wrong_answers::numeric/nullif(s.attempts,0))*100,1)
  from public.group_canonical_question_stats s
  where s.course_id=p_course_id and s.wrong_answers>0 and p_course_id in ('1','2')
  order by s.wrong_answers desc,(s.wrong_answers::numeric/nullif(s.attempts,0)) desc,s.attempts desc
  limit greatest(1,least(coalesce(p_limit,10),50));
$$;

create or replace function public.get_group_canonical_weak_points(p_limit integer default 10)
returns table(canonical_question_id text, subject_id text, attempts bigint, wrong_answers bigint, error_rate numeric)
language sql stable security definer set search_path = ''
as $$ select * from public.get_group_canonical_weak_points_scoped('1',p_limit); $$;


-- Keep per-player admin aggregates course-scoped as well.
create or replace function public.get_admin_player_stats_scoped(p_admin_code text, p_course_id text)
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
  if p_admin_code is distinct from '0705' then raise exception 'Not authorized'; end if;
  if p_course_id is null or p_course_id not in ('1','2') then raise exception 'Invalid course'; end if;

  return query
    with players as (
      select e.user_id from public.group_answer_events e where e.course_id = p_course_id
      union
      select c.user_id from public.group_session_completions c where c.course_id = p_course_id
    ),
    answer_stats as (
      select e.user_id,
             count(*)::bigint total_answers,
             count(*) filter (where e.is_correct)::bigint correct_answers,
             count(*) filter (where not e.is_correct)::bigint incorrect_answers,
             max(e.created_at) last_answer
      from public.group_answer_events e
      where e.course_id = p_course_id
      group by e.user_id
    ),
    session_stats as (
      select c.user_id,count(*)::bigint completed_sessions,max(c.completed_at) last_session
      from public.group_session_completions c
      where c.course_id = p_course_id
      group by c.user_id
    )
    select coalesce(profiles.nickname, 'Joueur anonyme')::text,
           coalesce(answer_stats.total_answers, 0)::bigint,
           coalesce(answer_stats.correct_answers, 0)::bigint,
           coalesce(answer_stats.incorrect_answers, 0)::bigint,
           coalesce(session_stats.completed_sessions, 0)::bigint,
           greatest(answer_stats.last_answer, session_stats.last_session)
    from players
    left join public.player_profiles profiles on profiles.user_id = players.user_id
    left join answer_stats on answer_stats.user_id = players.user_id
    left join session_stats on session_stats.user_id = players.user_id
    order by coalesce(answer_stats.total_answers, 0) desc,
             lower(coalesce(profiles.nickname, 'Joueur anonyme'));
end;
$$;

create or replace function public.get_admin_player_stats(p_admin_code text)
returns table(
  nickname text,
  total_answers bigint,
  correct_answers bigint,
  incorrect_answers bigint,
  completed_sessions bigint,
  last_activity timestamptz
)
language sql
stable
security definer
set search_path = ''
as $$
  select * from public.get_admin_player_stats_scoped(p_admin_code, '1');
$$;

revoke all on function public.get_admin_player_stats_scoped(text,text) from public, anon;
grant execute on function public.get_admin_player_stats_scoped(text,text) to authenticated;
revoke all on function public.get_admin_player_stats(text) from public, anon;
grant execute on function public.get_admin_player_stats(text) to authenticated;

revoke all on function public.record_group_answer_scoped(text,text,text,boolean,text,text) from public, anon;
revoke all on function public.record_group_session_scoped(text,text,integer,integer,text) from public, anon;
revoke all on function public.get_group_overview_scoped(text) from public, anon;
revoke all on function public.get_group_weak_points_scoped(text,integer) from public, anon;
revoke all on function public.get_group_subject_stats_scoped(text) from public, anon;
revoke all on function public.get_group_daily_stats_scoped(text,integer) from public, anon;
revoke all on function public.get_group_recent_activity_scoped(text,integer) from public, anon;
revoke all on function public.get_group_canonical_weak_points_scoped(text,integer) from public, anon;

grant execute on function public.record_group_answer_scoped(text,text,text,boolean,text,text) to authenticated;
grant execute on function public.record_group_session_scoped(text,text,integer,integer,text) to authenticated;
grant execute on function public.get_group_overview_scoped(text) to authenticated;
grant execute on function public.get_group_weak_points_scoped(text,integer) to authenticated;
grant execute on function public.get_group_subject_stats_scoped(text) to authenticated;
grant execute on function public.get_group_daily_stats_scoped(text,integer) to authenticated;
grant execute on function public.get_group_recent_activity_scoped(text,integer) to authenticated;
grant execute on function public.get_group_canonical_weak_points_scoped(text,integer) to authenticated;

notify pgrst, 'reload schema';
