-- Membership-scoped read policy for assignment (the weekly plan: person x
-- program phase x expected hours), matching 0017's pattern. Writes go through
-- service-role server actions (manager+).

grant select on public.assignment to authenticated;
--> statement-breakpoint

create policy "assignment_select_authenticated" on public.assignment
  for select to authenticated
  using (entity_id in (select public.app_current_entity_ids()));
