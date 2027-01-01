-- Processes page (Feature 042): the state of every scheduled job, for /app/admin/processes.
--
-- process_status is a snapshot the crew pushes with owner_queue (scripts/crew/decisions-sync.mjs, rows from
-- scripts/crew/processes.mjs). Admins read it; only the service role writes it. No gate, build or report
-- reads it. Same pattern as owner_queue (0059).

create table public.process_status (
  id text primary key check (id ~ '^[a-z0-9-]{2,60}$'),
  name_en text not null,
  name_ur text not null,
  grp text not null,
  starts text not null check (starts in ('auto','hand','you')),
  schedule_en text not null,
  schedule_ur text not null,
  state text not null check (state in ('ok','waiting','late','failed','setup','off','untracked')),
  detail text,
  waiting integer not null default 0 check (waiting >= 0),
  last_run timestamptz,
  next_run timestamptz,
  page text check (page is null or page ~ '^/app/'),
  position integer not null default 0,
  snapshot_at timestamptz not null
);

alter table public.process_status enable row level security;
create policy process_status_read on public.process_status for select to authenticated using (public.is_admin());
revoke all on public.process_status from anon, authenticated;
grant select on public.process_status to authenticated;

-- Crew only. Replaces the snapshot: a process no longer listed is removed.
create function public.replace_process_status(p_rows jsonb, p_snapshot_at timestamptz)
returns integer language plpgsql security definer set search_path = public, pg_temp as $$
declare n integer;
begin
  if jsonb_typeof(p_rows) is distinct from 'array' or jsonb_array_length(p_rows) not between 1 and 200 then
    raise exception 'rows must be an array of 1 to 200' using errcode = '22023';
  end if;
  delete from public.process_status where id not in (select r->>'id' from jsonb_array_elements(p_rows) r);
  insert into public.process_status(id, name_en, name_ur, grp, starts, schedule_en, schedule_ur, state, detail, waiting, last_run, next_run, page, position, snapshot_at)
  select r->>'id', r->>'name_en', r->>'name_ur', r->>'grp', r->>'starts', r->>'schedule_en', r->>'schedule_ur', r->>'state', left(r->>'detail', 500),
         coalesce((r->>'waiting')::integer, 0), nullif(r->>'last_run','')::timestamptz, nullif(r->>'next_run','')::timestamptz, r->>'page',
         coalesce((r->>'position')::integer, 0), p_snapshot_at
    from jsonb_array_elements(p_rows) r
  on conflict (id) do update set name_en = excluded.name_en, name_ur = excluded.name_ur, grp = excluded.grp, starts = excluded.starts,
    schedule_en = excluded.schedule_en, schedule_ur = excluded.schedule_ur, state = excluded.state, detail = excluded.detail, waiting = excluded.waiting,
    last_run = excluded.last_run, next_run = excluded.next_run, page = excluded.page, position = excluded.position, snapshot_at = excluded.snapshot_at;
  get diagnostics n = row_count;
  return n;
end; $$;

revoke all on function public.replace_process_status(jsonb,timestamptz) from public, anon, authenticated;
grant execute on function public.replace_process_status(jsonb,timestamptz) to service_role;
