-- Run against an isolated database or authorized instance. Catalog checks only; test DDL rolls back.
DO $test$
declare
  v_parent text;
  v_name text;
  v_oid oid;
  v_rls boolean;
  v_unique text[];
  v_test_date date := (date_trunc('month', current_date) + interval '12 months')::date;
  v_suffix text;
  v_attempts integer := 0;
begin
  perform set_config('lock_timeout','5s',true);
  loop
    v_suffix := to_char(v_test_date, 'YYYYMM');
    exit when to_regclass(format('public.%I','credit_ledger_'||v_suffix)) is null
          and to_regclass(format('public.%I','webhook_events_'||v_suffix)) is null;
    v_attempts := v_attempts + 1;
    if v_attempts >= 24 then raise exception 'No unused test month'; end if;
    v_test_date := (v_test_date + interval '1 month')::date;
  end loop;
  begin
    foreach v_parent in array array['credit_ledger','webhook_events'] loop
      v_unique := case v_parent when 'credit_ledger' then array['workspace_id','idempotency_key'] else array['event_hash'] end;
      v_name := public.create_month_partition(v_parent, v_test_date, v_unique);
      -- A second invocation verifies idempotency without creating another partition.
      if public.create_month_partition(v_parent, v_test_date, v_unique) <> v_name then raise exception 'Idempotency failed'; end if;
      v_oid := to_regclass(format('public.%I', v_name))::oid;
      select relrowsecurity into v_rls from pg_catalog.pg_class where oid=v_oid;
      if v_oid is null or v_rls is distinct from true
        or has_table_privilege('anon',v_oid,'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER')
        or has_table_privilege('authenticated',v_oid,'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER')
        or not (has_table_privilege('service_role',v_oid,'SELECT') and has_table_privilege('service_role',v_oid,'INSERT') and has_table_privilege('service_role',v_oid,'UPDATE') and has_table_privilege('service_role',v_oid,'DELETE'))
      then raise exception 'Future child failed metadata verification: %', v_name; end if;
      if not exists(select 1 from pg_catalog.pg_index where indrelid=v_oid and indisunique and indisvalid) then raise exception 'Expected unique index missing'; end if;
    end loop;
    -- Roll back creation of both test partitions through a caught subtransaction.
    raise exception using errcode='ZX001',message='successful test, rollback only test changes';
  exception when sqlstate 'ZX001' then
    null;
  end;
  if to_regclass(format('public.%I','credit_ledger_'||v_suffix)) is not null or to_regclass(format('public.%I','webhook_events_'||v_suffix)) is not null then
    raise exception 'Test rollback failed';
  end if;
end;
$test$;
select 'PASS: two new partitions secured, repeated creation idempotent, unique indexes valid, rollback clean' as result;
