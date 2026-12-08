-- Content pack owner gates on the Decisions route (Feature 038, owner 2026-12-08).
--
-- The crew lists every pack waiting for the owner's script, cut-point or Shorts decision in
-- owner_queue as kind 'pack_gate' (digest = sha256 of the file decided on). The Content packs page
-- records the decision with record_owner_decision, and decisions-sync applies it with
-- `crew approve-pack` / `crew reject-pack`. No new table, policy or function: only the kind list grows.

alter table public.owner_queue drop constraint if exists owner_queue_kind_check;
alter table public.owner_queue add constraint owner_queue_kind_check
  check (kind in ('teaser_script','short','studio_unit','studio_progress','social_post','crew_question','g3','pack_gate'));
