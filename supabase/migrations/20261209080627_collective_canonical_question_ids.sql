-- Preserve legacy question keys for answer-event idempotency while recording
-- canonical IDs separately for cross-consumer class-level aggregates.
alter table public.group_answer_events
  add column canonical_question_id text,
  add constraint group_answer_events_canonical_question_id_check
    check (canonical_question_id is null or canonical_question_id ~ '^[A-Za-z0-9][A-Za-z0-9._:-]{0,159}$');

create table public.group_canonical_question_stats (
  canonical_question_id text not null check (canonical_question_id ~ '^[A-Za-z0-9][A-Za-z0-9._:-]{0,159}$'),
  subject_id text not null check (subject_id in ('grammar-n2','n3-grammar','vocabulary','boss-mix','kanji','smart-review','theme-betsu-vocab','theme-betsu-grammar','theme-betsu-kanji')),
  attempts bigint not null default 0 check (attempts >= 0),
  wrong_answers bigint not null default 0 check (wrong_answers >= 0),
  updated_at timestamptz not null default now(),
  primary key (subject_id, canonical_question_id)
);

alter table public.group_canonical_question_stats enable row level security;
revoke all on table public.group_canonical_question_stats from anon, authenticated;

create or replace function public.record_group_answer(
  p_session_id text,
  p_question_key text,
  p_subject_id text,
  p_is_correct boolean,
  p_canonical_question_id text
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
     or (p_canonical_question_id is not null and p_canonical_question_id !~ '^[A-Za-z0-9][A-Za-z0-9._:-]{0,159}$') then
    raise exception 'Invalid answer event';
  end if;

  insert into public.group_answer_events
    (user_id, session_id, question_key, subject_id, is_correct, canonical_question_id)
  values
    (v_user_id, p_session_id, p_question_key, p_subject_id, p_is_correct, p_canonical_question_id)
  on conflict (user_id, session_id, question_key) do nothing;

  get diagnostics v_inserted = row_count;
  if v_inserted = 0 then return false; end if;

  insert into public.group_question_stats
    (question_key, subject_id, attempts, wrong_answers, updated_at)
  values
    (p_question_key, p_subject_id, 1, case when p_is_correct then 0 else 1 end, now())
  on conflict (subject_id, question_key) do update
    set attempts = public.group_question_stats.attempts + 1,
        wrong_answers = public.group_question_stats.wrong_answers
          + case when p_is_correct then 0 else 1 end,
        updated_at = now();

  if p_canonical_question_id is not null then
    insert into public.group_canonical_question_stats
      (canonical_question_id, subject_id, attempts, wrong_answers, updated_at)
    values
      (p_canonical_question_id, p_subject_id, 1, case when p_is_correct then 0 else 1 end, now())
    on conflict (subject_id, canonical_question_id) do update
      set attempts = public.group_canonical_question_stats.attempts + 1,
          wrong_answers = public.group_canonical_question_stats.wrong_answers
            + case when p_is_correct then 0 else 1 end,
          updated_at = now();
  end if;

  return true;
end;
$$;

-- Keep the exact four-argument RPC for already-installed clients.
create or replace function public.record_group_answer(
  p_session_id text,
  p_question_key text,
  p_subject_id text,
  p_is_correct boolean
)
returns boolean
language sql
security definer
set search_path = ''
as $$
  select public.record_group_answer(
    p_session_id, p_question_key, p_subject_id, p_is_correct, null
  );
$$;

create or replace function public.get_group_canonical_weak_points(p_limit integer default 10)
returns table (
  canonical_question_id text,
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
  select stats.canonical_question_id,
         stats.subject_id,
         stats.attempts,
         stats.wrong_answers,
         round((stats.wrong_answers::numeric / nullif(stats.attempts, 0)) * 100, 1) as error_rate
  from public.group_canonical_question_stats as stats
  where stats.wrong_answers > 0
  order by stats.wrong_answers desc,
           (stats.wrong_answers::numeric / nullif(stats.attempts, 0)) desc,
           stats.attempts desc
  limit greatest(1, least(coalesce(p_limit, 10), 50));
$$;

revoke all on function public.record_group_answer(text,text,text,boolean) from public, anon;
revoke all on function public.record_group_answer(text,text,text,boolean,text) from public, anon;
revoke all on function public.get_group_canonical_weak_points(integer) from public, anon;
grant execute on function public.record_group_answer(text,text,text,boolean) to authenticated;
grant execute on function public.record_group_answer(text,text,text,boolean,text) to authenticated;
grant execute on function public.get_group_canonical_weak_points(integer) to authenticated;

notify pgrst, 'reload schema';
