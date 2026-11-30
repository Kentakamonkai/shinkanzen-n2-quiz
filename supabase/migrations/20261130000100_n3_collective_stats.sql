-- Add N3 grammar sessions to the shared, aggregate-only class statistics.
alter table public.group_answer_events drop constraint if exists group_answer_events_subject_id_check;
alter table public.group_question_stats drop constraint if exists group_question_stats_subject_id_check;
alter table public.group_session_completions drop constraint if exists group_session_completions_subject_id_check;

alter table public.group_answer_events add constraint group_answer_events_subject_id_check
  check (subject_id in ('grammar-n2','n3-grammar','vocabulary','boss-mix','kanji','smart-review','theme-betsu-vocab','theme-betsu-grammar','theme-betsu-kanji'));
alter table public.group_question_stats add constraint group_question_stats_subject_id_check
  check (subject_id in ('grammar-n2','n3-grammar','vocabulary','boss-mix','kanji','smart-review','theme-betsu-vocab','theme-betsu-grammar','theme-betsu-kanji'));
alter table public.group_session_completions add constraint group_session_completions_subject_id_check
  check (subject_id in ('grammar-n2','n3-grammar','vocabulary','boss-mix','kanji','smart-review','theme-betsu-vocab','theme-betsu-grammar','theme-betsu-kanji'));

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
  if v_user_id is null then raise exception 'Authentication required'; end if;
  if p_session_id is null or char_length(p_session_id) not between 1 and 100
     or p_question_key is null or char_length(p_question_key) not between 1 and 200
     or p_subject_id is null or p_subject_id not in ('grammar-n2','n3-grammar','vocabulary','boss-mix','kanji','smart-review','theme-betsu-vocab','theme-betsu-grammar','theme-betsu-kanji')
     or p_is_correct is null then
    raise exception 'Invalid answer event';
  end if;

  insert into public.group_answer_events(user_id,session_id,question_key,subject_id,is_correct)
  values(v_user_id,p_session_id,p_question_key,p_subject_id,p_is_correct)
  on conflict(user_id,session_id,question_key) do nothing;
  get diagnostics v_inserted = row_count;
  if v_inserted = 0 then return false; end if;

  insert into public.group_question_stats(question_key,subject_id,attempts,wrong_answers,updated_at)
  values(p_question_key,p_subject_id,1,case when p_is_correct then 0 else 1 end,now())
  on conflict(subject_id,question_key) do update
    set attempts=public.group_question_stats.attempts+1,
        wrong_answers=public.group_question_stats.wrong_answers+case when p_is_correct then 0 else 1 end,
        updated_at=now();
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
  if v_user_id is null then raise exception 'Authentication required'; end if;
  if p_session_id is null or char_length(p_session_id) not between 1 and 100
     or p_subject_id is null or p_subject_id not in ('grammar-n2','n3-grammar','vocabulary','boss-mix','kanji','smart-review','theme-betsu-vocab','theme-betsu-grammar','theme-betsu-kanji')
     or p_total_questions is null or p_total_questions not between 0 and 1000
     or p_correct_answers is null or p_correct_answers not between 0 and p_total_questions then
    raise exception 'Invalid completed session';
  end if;
  insert into public.group_session_completions(user_id,session_id,subject_id,total_questions,correct_answers)
  values(v_user_id,p_session_id,p_subject_id,p_total_questions,p_correct_answers)
  on conflict(user_id,session_id) do nothing;
  get diagnostics v_inserted = row_count;
  return v_inserted = 1;
end;
$$;

revoke all on function public.record_group_answer(text,text,text,boolean) from public,anon;
revoke all on function public.record_group_session(text,text,integer,integer) from public,anon;
grant execute on function public.record_group_answer(text,text,text,boolean) to authenticated;
grant execute on function public.record_group_session(text,text,integer,integer) to authenticated;
