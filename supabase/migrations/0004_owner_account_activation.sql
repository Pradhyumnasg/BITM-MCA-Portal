-- Assign the verified portal owner account during Supabase Auth signup.
-- Email verification remains the proof of ownership; no client can choose its own role.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  assigned_role public.user_role := case
    when lower(new.email) = 'pradhyumna@bitm.edu.in' then 'admin'::public.user_role
    else 'student'::public.user_role
  end;
begin
  insert into public.users (id, name, email, role)
  values (
    new.id,
    coalesce(nullif(new.raw_user_meta_data->>'name', ''), split_part(new.email, '@', 1)),
    lower(new.email),
    assigned_role
  );

  if assigned_role = 'student' then
    insert into public.students (id, usn)
    values (new.id, coalesce(nullif(new.raw_user_meta_data->>'usn', ''), 'PENDING' || new.id));
  else
    insert into public.faculty (id, department)
    values (new.id, 'MCA')
    on conflict (id) do nothing;
  end if;

  return new;
end;
$$;

-- Repair the owner role if the Auth account was activated before this migration.
update public.users
set role = 'admin'
where lower(email) = 'pradhyumna@bitm.edu.in';

insert into public.faculty (id, department)
select id, 'MCA'
from public.users
where lower(email) = 'pradhyumna@bitm.edu.in'
on conflict (id) do nothing;
