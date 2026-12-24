-- Contact form messages (#1008; owner, 2026-12-24: "Email and admin page").
--
-- Only the contact-submit Edge Function writes here (service role), after it has checked every field; it
-- also emails the message. Holds personal data (name, email), so: no anonymous or non-admin access of any
-- kind, admins may read, mark as answered and delete, and messages older than 12 months are removed.
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(name) between 1 and 100),
  email text not null check (length(email) <= 320 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  message text not null check (length(message) between 10 and 4000),
  locale text not null check (locale in ('en', 'ur')),
  emailed boolean not null default false,
  answered_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists contact_messages_created on public.contact_messages (created_at desc);

-- Flood brake over the whole table, as in 0051: no per-visitor key is stored. It also clears old messages.
create or replace function public.contact_messages_before_insert()
returns trigger language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if (select count(*) from public.contact_messages where created_at > now() - interval '1 minute') >= 10
     or (select count(*) from public.contact_messages where created_at > now() - interval '1 day') >= 200 then
    raise exception 'too many messages right now, try again later' using errcode = '54000';
  end if;
  delete from public.contact_messages where created_at < now() - interval '12 months';
  return new;
end; $$;
revoke all on function public.contact_messages_before_insert() from public, anon, authenticated;
drop trigger if exists contact_messages_before_insert on public.contact_messages;
create trigger contact_messages_before_insert before insert on public.contact_messages
  for each row execute function public.contact_messages_before_insert();

alter table public.contact_messages enable row level security;
drop policy if exists contact_messages_admin_read on public.contact_messages;
create policy contact_messages_admin_read on public.contact_messages
  for select to authenticated using (public.is_admin());
drop policy if exists contact_messages_admin_answer on public.contact_messages;
create policy contact_messages_admin_answer on public.contact_messages
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists contact_messages_admin_delete on public.contact_messages;
create policy contact_messages_admin_delete on public.contact_messages
  for delete to authenticated using (public.is_admin());

-- Supabase grants ALL to anon and authenticated by default; keep only what the admin page needs.
revoke all on public.contact_messages from anon, authenticated;
grant select, delete on public.contact_messages to authenticated;
grant update (answered_at) on public.contact_messages to authenticated;
