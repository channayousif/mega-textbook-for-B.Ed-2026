-- Owner Decisions page: items another crew keeps (decisions-sources.json) appear in owner_queue as kind
-- 'external': a title, a summary and links only. The owner decides them on the page and the sync hands the
-- decision to that crew's own command. No new table, policy or function: only the kind list grows (as in
-- 0061 and 0062). owner_decisions already stores kind and title per decision, so the Decision log needs
-- nothing more.
alter table public.owner_queue drop constraint if exists owner_queue_kind_check;
alter table public.owner_queue add constraint owner_queue_kind_check
  check (kind in ('teaser_script','short','studio_unit','studio_progress','social_post','crew_question','g3','pack_gate','crosspost','external'));
