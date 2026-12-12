-- Cross-posting queue on the Decisions route (owner, 2026-12-12, D-2026-0111).
--
-- The crew lists every public YouTube Short and lesson not yet on Instagram, Facebook, TikTok or
-- LinkedIn in owner_queue as kind 'crosspost'. The owner posts or rejects each one with
-- record_owner_decision, and decisions-sync applies it with `crew crosspost` / `crew reject-crosspost`.
-- No new table, policy or function: only the kind list grows (as in 0061).

alter table public.owner_queue drop constraint if exists owner_queue_kind_check;
alter table public.owner_queue add constraint owner_queue_kind_check
  check (kind in ('teaser_script','short','studio_unit','studio_progress','social_post','crew_question','g3','pack_gate','crosspost'));
