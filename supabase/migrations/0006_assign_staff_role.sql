-- Only an administrator may promote a student account through User Role Management.
create or replace function public.assign_staff_role(target_id uuid, new_role public.user_role)
returns public.user_role
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1 from public.users where id = auth.uid() and role = 'admin'
  ) then
    raise exception 'Administrator access required' using errcode = '42501';
  end if;

  if new_role is null or new_role not in ('faculty', 'hod', 'admin') then
    raise exception 'Invalid staff role';
  end if;

  update public.users set role = new_role
  where id = target_id and role = 'student';
  if not found then
    raise exception 'Student account not found or role already changed. Refresh the directory.';
  end if;

  insert into public.faculty (id, department) values (target_id, 'MCA')
  on conflict (id) do nothing;
  return new_role;
end;
$$;

revoke all on function public.assign_staff_role(uuid, public.user_role) from public, anon;
grant execute on function public.assign_staff_role(uuid, public.user_role) to authenticated;
