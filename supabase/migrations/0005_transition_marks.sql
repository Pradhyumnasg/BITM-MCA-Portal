create table public.transition_marks (
  batch_start integer not null check (batch_start >= 2026),
  usn text not null check (length(trim(usn)) > 0),
  subject_code text not null,
  assessment smallint not null check (assessment between 1 and 5),
  individual numeric not null check (individual between 0 and 7),
  group_marks numeric not null check (group_marks between 0 and 7),
  viva numeric not null check (viva between 0 and 6),
  primary key (batch_start, usn, subject_code, assessment)
);

alter table public.transition_marks enable row level security;
revoke all on public.transition_marks from anon, authenticated;
grant select, insert, update on public.transition_marks to authenticated;

create policy "Academic staff manage Transition marks"
on public.transition_marks for all to authenticated
using (exists (
  select 1 from public.users where id = (select auth.uid()) and role in ('faculty', 'hod', 'admin')
));
