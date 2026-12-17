-- Restrict SECURITY DEFINER RPCs that do not need public execution.
-- RLS remains enabled on the affected tables; their existing grants already
-- limit direct table access to postgres/service_role.
--
-- rls_auto_enable is an event-trigger handler, not an application RPC.
REVOKE EXECUTE ON FUNCTION public.rls_auto_enable()
  FROM PUBLIC, anon, authenticated;

-- These endpoints require a signed-in user (submit_question_report checks auth.uid()).
-- Admin report access is intentionally kept for authenticated admin sessions,
-- but must never be callable by the anon role.
REVOKE EXECUTE ON FUNCTION public.get_admin_question_reports(text)
  FROM PUBLIC, anon;

REVOKE EXECUTE ON FUNCTION public.submit_question_report(jsonb)
  FROM PUBLIC, anon;

-- Keep SECURITY DEFINER functions on a controlled search path.
ALTER FUNCTION public.get_admin_question_reports(text)
  SET search_path = '';

ALTER FUNCTION public.submit_question_report(jsonb)
  SET search_path = '';

-- Fail the migration if any restricted role still has EXECUTE.
DO $$
BEGIN
  IF has_function_privilege('anon', 'public.rls_auto_enable()', 'EXECUTE')
     OR has_function_privilege('authenticated', 'public.rls_auto_enable()', 'EXECUTE') THEN
    RAISE EXCEPTION 'rls_auto_enable is still executable by an API role';
  END IF;

  IF has_function_privilege('anon', 'public.get_admin_question_reports(text)', 'EXECUTE') THEN
    RAISE EXCEPTION 'get_admin_question_reports is still executable by anon';
  END IF;

  IF has_function_privilege('anon', 'public.submit_question_report(jsonb)', 'EXECUTE') THEN
    RAISE EXCEPTION 'submit_question_report is still executable by anon';
  END IF;
END;
$$;
