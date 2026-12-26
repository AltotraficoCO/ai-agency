-- Hotfix aplicado a AiAgency el 26-12-2026 (migracion 20261226122408).
-- Se itera sobre las particiones existentes para que la migracion sea
-- reproducible tambien en instalaciones nuevas, con otros meses.
DO $secure_existing$
declare
  r record;
begin
  for r in
    select c.relname from pg_catalog.pg_inherits i
    join pg_catalog.pg_class c on c.oid = i.inhrelid
    where i.inhparent in ('public.credit_ledger'::regclass, 'public.webhook_events'::regclass)
  loop
    execute format('alter table public.%I enable row level security', r.relname);
    execute format('revoke all privileges on table public.%I from PUBLIC, anon, authenticated', r.relname);
    execute format('grant all privileges on table public.%I to service_role', r.relname);
  end loop;
end;
$secure_existing$;

CREATE OR REPLACE FUNCTION public.create_month_partition(p_parent text, p_month date, p_unique_cols text[] DEFAULT NULL::text[])
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
declare
  v_start date := date_trunc('month', p_month)::date;
  v_end date := (date_trunc('month', p_month) + interval '1 month')::date;
  v_name text := p_parent || '_' || to_char(v_start, 'YYYYMM');
begin
  if to_regclass('public.' || quote_ident(v_name)) is null then
    execute format(
      'create table public.%I partition of public.%I for values from (%L) to (%L)',
      v_name, p_parent, v_start, v_end);
    if p_unique_cols is not null then
      execute format(
        'create unique index %I on public.%I (%s)',
        v_name || '_uniq', v_name,
        (select string_agg(quote_ident(c), ', ') from unnest(p_unique_cols) c));
    end if;
  end if;
  -- The parent is the intended API; direct access to these children is service-only.
  if p_parent in ('credit_ledger', 'webhook_events') then
    if not exists (
      select 1 from pg_catalog.pg_inherits
      where inhrelid = to_regclass(format('public.%I', v_name))
        and inhparent = to_regclass(format('public.%I', p_parent))
    ) then
      raise exception 'Expected partition % of %', v_name, p_parent;
    end if;
    execute format('alter table public.%I enable row level security', v_name);
    execute format('revoke all privileges on table public.%I from PUBLIC, anon, authenticated', v_name);
    execute format('grant all privileges on table public.%I to service_role', v_name);
  end if;
  return v_name;
end;
$function$;

-- Keep the helpers internal, consistent with the live project's grants.
REVOKE ALL PRIVILEGES ON FUNCTION public.create_month_partition(text,date,text[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.create_month_partition(text,date,text[]) TO service_role;
REVOKE ALL PRIVILEGES ON FUNCTION public.ensure_month_partitions(integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.ensure_month_partitions(integer) TO service_role;

-- Validate all matching existing child partitions and function grants using catalog only.
DO $verify$
declare
  r record;
begin
  for r in
    select c.oid, c.relname, c.relrowsecurity
    from pg_catalog.pg_inherits i
    join pg_catalog.pg_class c on c.oid = i.inhrelid
    where i.inhparent in ('public.credit_ledger'::regclass, 'public.webhook_events'::regclass)
  loop
    if not r.relrowsecurity
      or has_table_privilege('anon', r.oid, 'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER')
      or has_table_privilege('authenticated', r.oid, 'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER')
      or not (has_table_privilege('service_role', r.oid, 'SELECT')
           and has_table_privilege('service_role', r.oid, 'INSERT')
           and has_table_privilege('service_role', r.oid, 'UPDATE')
           and has_table_privilege('service_role', r.oid, 'DELETE')) then
      raise exception 'Partition privilege verification failed: %', r.relname;
    end if;
  end loop;
  if has_function_privilege('anon','public.create_month_partition(text,date,text[])','EXECUTE')
      or has_function_privilege('authenticated','public.create_month_partition(text,date,text[])','EXECUTE')
      or not has_function_privilege('service_role','public.create_month_partition(text,date,text[])','EXECUTE')
  then raise exception 'Unexpected partition helper permissions'; end if;
end;
$verify$;
