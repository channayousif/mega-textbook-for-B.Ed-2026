-- Lecture Studio (Feature 041): the owner's workspace for recorded licence lectures.
--
-- lectures holds one row per video: its place in the series, the script being judged, what was recorded,
-- the checks and the small preview. lecture_notes are the owner's notes on a script line, a take or a
-- second of the preview; lecture_decisions the approvals, each tied to the sha256 of the version judged;
-- lecture_events the append-only log. The page /app/admin/lecture-studio reads them and writes only
-- through the RPCs below. Scripts and edit lists in git stay the source of truth:
-- scripts/media/lecture/sync.mjs copies them here with the service role and brings notes and decisions back.
--
-- Raw recordings never come here (too large for the host's storage; they go to the owner's Drive). The
-- lecture-previews bucket takes only the small preview, written by the service role and deleted once the
-- final cut is approved. Nothing here can make a video public.

create table public.lectures (
  id uuid primary key default gen_random_uuid(),
  key text not null unique check (key ~ '^[a-e][0-9]{2}-[0-9]$'),
  title_ur text not null check (length(title_ur) between 3 and 200),
  title_en text not null check (length(title_en) between 3 and 200),
  position integer not null default 0,
  state text not null default 'planned' check (state in ('planned','active','on-hold','published')),
  script jsonb check (script is null or jsonb_typeof(script) = 'object'),
  script_sha text check (script_sha is null or script_sha ~ '^[0-9a-f]{64}$'),
  -- { "<line id>": "done" | "retake" }, ticked on the teleprompter
  takes jsonb not null default '{}'::jsonb check (jsonb_typeof(takes) = 'object'),
  -- { "received": [..], "problems": [..], "retake_lines": [..], "at": ts } written by the sync
  checks jsonb not null default '{}'::jsonb check (jsonb_typeof(checks) = 'object'),
  -- { "path": "<id>/<sha>.mp4", "sha": hex, "round": n, "duration_s": n, "at": ts }
  preview jsonb check (preview is null or jsonb_typeof(preview) = 'object'),
  -- { "youtube": url, "shorts": [url], "chapters": [..], "page": path }
  links jsonb not null default '{}'::jsonb check (jsonb_typeof(links) = 'object'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.lecture_notes (
  id uuid primary key default gen_random_uuid(),
  lecture_id uuid not null references public.lectures(id) on delete cascade,
  kind text not null check (kind in ('script','take','preview')),
  -- a line id for script and take notes, whole seconds for preview notes, or null for the whole lecture
  ref text check (ref is null or ref ~ '^[0-9]{1,4}$'),
  body text not null check (length(body) between 2 and 2000),
  version_sha text,
  resolved_at timestamptz,
  reply text,
  author uuid references public.profiles(id) on delete set null,
  at timestamptz not null default now()
);
create table public.lecture_decisions (
  id uuid primary key default gen_random_uuid(),
  lecture_id uuid not null references public.lectures(id) on delete cascade,
  gate text not null check (gate in ('script','preview')),
  action text not null check (action in ('approve','changes')),
  digest text not null check (digest ~ '^[0-9a-f]{64}$'),
  note text,
  actor uuid references public.profiles(id) on delete set null,
  at timestamptz not null default now()
);
create table public.lecture_events (
  id bigint generated always as identity primary key,
  lecture_id uuid not null references public.lectures(id) on delete cascade,
  action text not null,
  detail jsonb not null default '{}'::jsonb,
  actor uuid references public.profiles(id) on delete set null,
  at timestamptz not null default now()
);
create index lecture_notes_lecture on public.lecture_notes(lecture_id, at);
create index lecture_decisions_lecture on public.lecture_decisions(lecture_id, at desc);
create index lecture_events_lecture on public.lecture_events(lecture_id, at desc);
create trigger lectures_touch_updated_at before update on public.lectures
  for each row execute function public.touch_updated_at();

-- Admins read; nobody writes directly. Default privileges grant ALL to client roles, so revoke first.
do $$
declare t text;
begin
  foreach t in array array['lectures','lecture_notes','lecture_decisions','lecture_events'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy %I on public.%I for select to authenticated using (public.is_admin())', t || '_read', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select on public.%I to authenticated', t);
  end loop;
end $$;

create function public.plan_lecture(p_key text, p_title_ur text, p_title_en text)
returns uuid language plpgsql security definer set search_path = public, pg_temp as $$
declare new_id uuid; actor uuid := public.current_profile_id();
begin
  if not public.is_admin() then raise exception 'admin required' using errcode = '42501'; end if;
  insert into public.lectures(key, title_ur, title_en, position)
    values (lower(trim(p_key)), trim(p_title_ur), trim(p_title_en), (select coalesce(max(position), 0) + 10 from public.lectures))
    returning id into new_id;
  insert into public.lecture_events(lecture_id, action, detail, actor) values (new_id, 'planned', jsonb_build_object('key', lower(trim(p_key))), actor);
  return new_id;
exception when unique_violation then
  raise exception 'this lecture is already in the series' using errcode = '23505';
end; $$;

-- Order and hold. "published" is set by the sync, from the YouTube record, never from the page.
create function public.arrange_lecture(p_lecture uuid, p_state text default null, p_position integer default null)
returns void language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if not public.is_admin() then raise exception 'admin required' using errcode = '42501'; end if;
  if p_state is not null and p_state not in ('planned','active','on-hold') then
    raise exception 'a lecture can be planned, active or on hold here' using errcode = '22023';
  end if;
  update public.lectures set state = coalesce(p_state, state), position = coalesce(p_position, position)
    where id = p_lecture and (p_state is null or state <> 'published');
  if not found then raise exception 'no such lecture, or it is already published' using errcode = '22023'; end if;
  insert into public.lecture_events(lecture_id, action, detail, actor)
    values (p_lecture, 'arranged', jsonb_strip_nulls(jsonb_build_object('state', p_state, 'position', p_position)), public.current_profile_id());
end; $$;

create function public.mark_lecture_take(p_lecture uuid, p_line text, p_mark text)
returns void language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if not public.is_admin() then raise exception 'admin required' using errcode = '42501'; end if;
  if p_line !~ '^[0-9]{1,3}$' then raise exception 'unknown line' using errcode = '22023'; end if;
  if p_mark is not null and p_mark not in ('done','retake') then raise exception 'a line is done or needs a retake' using errcode = '22023'; end if;
  update public.lectures
    set takes = case when p_mark is null then takes - p_line else takes || jsonb_build_object(p_line, p_mark) end
    where id = p_lecture;
  if not found then raise exception 'no such lecture' using errcode = '22023'; end if;
end; $$;

create function public.add_lecture_note(p_lecture uuid, p_kind text, p_ref text, p_body text)
returns uuid language plpgsql security definer set search_path = public, pg_temp as $$
declare new_id uuid; l public.lectures;
begin
  if not public.is_admin() then raise exception 'admin required' using errcode = '42501'; end if;
  select * into l from public.lectures where id = p_lecture;
  if not found then raise exception 'no such lecture' using errcode = '22023'; end if;
  insert into public.lecture_notes(lecture_id, kind, ref, body, version_sha, author)
    values (p_lecture, p_kind, nullif(trim(coalesce(p_ref, '')), ''), trim(p_body),
            case when p_kind = 'preview' then l.preview ->> 'sha' else l.script_sha end, public.current_profile_id())
    returning id into new_id;
  return new_id;
end; $$;

-- The owner may take back a note that has not been dealt with yet.
create function public.delete_lecture_note(p_note uuid)
returns void language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if not public.is_admin() then raise exception 'admin required' using errcode = '42501'; end if;
  delete from public.lecture_notes where id = p_note and resolved_at is null;
  if not found then raise exception 'no such open note' using errcode = '22023'; end if;
end; $$;

-- A decision counts only for the version on the page: a changed file has another digest and is refused.
create function public.decide_lecture(p_lecture uuid, p_gate text, p_action text, p_digest text, p_note text default null)
returns uuid language plpgsql security definer set search_path = public, pg_temp as $$
declare new_id uuid; l public.lectures; current_sha text; n text := nullif(trim(coalesce(p_note, '')), '');
  actor uuid := public.current_profile_id();
begin
  if not public.is_admin() then raise exception 'admin required' using errcode = '42501'; end if;
  select * into l from public.lectures where id = p_lecture for update;
  if not found then raise exception 'no such lecture' using errcode = '22023'; end if;
  current_sha := case p_gate when 'script' then l.script_sha when 'preview' then l.preview ->> 'sha' end;
  if current_sha is null then raise exception 'there is nothing to decide yet' using errcode = '22023'; end if;
  if current_sha is distinct from p_digest then
    raise exception 'this version has changed since you opened it; reload and look again' using errcode = '22023';
  end if;
  if p_action = 'changes' and n is null and not exists (
    select 1 from public.lecture_notes where lecture_id = p_lecture and kind = p_gate and resolved_at is null) then
    raise exception 'say what must change, here or in a note' using errcode = '22023';
  end if;
  insert into public.lecture_decisions(lecture_id, gate, action, digest, note, actor)
    values (p_lecture, p_gate, p_action, p_digest, n, actor) returning id into new_id;
  update public.lectures set state = 'active' where id = p_lecture and state = 'planned';
  insert into public.lecture_events(lecture_id, action, detail, actor)
    values (p_lecture, p_gate || '-' || p_action, jsonb_build_object('digest', p_digest), actor);
  insert into public.admin_action_history(actor_id, action, target_type, target_id)
    values (actor, 'lecture_' || p_gate || '_' || p_action, 'lecture', p_lecture);
  return new_id;
end; $$;

do $$
declare f text;
begin
  foreach f in array array['plan_lecture(text,text,text)','arrange_lecture(uuid,text,integer)','mark_lecture_take(uuid,text,text)',
    'add_lecture_note(uuid,text,text,text)','delete_lecture_note(uuid)','decide_lecture(uuid,text,text,text,text)'] loop
    execute format('revoke all on function public.%s from public, anon', f);
    execute format('grant execute on function public.%s to authenticated', f);
  end loop;
end $$;

-- The small preview only: 80 MB, MP4, read by admins through signed links, written by the service role.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('lecture-previews', 'lecture-previews', false, 83886080, array['video/mp4'])
on conflict (id) do nothing;
create policy lecture_previews_select on storage.objects for select to authenticated
  using (bucket_id = 'lecture-previews' and public.is_admin());
