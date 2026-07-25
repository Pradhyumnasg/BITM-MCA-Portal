-- Create storage bucket if it does not exist
insert into storage.buckets (id, name, public) 
values ('lms-materials', 'lms-materials', true)
on conflict (id) do nothing;

-- Set up storage policies

-- 1. Read access for all users
create policy "Allow public access to read notes"
  on storage.objects for select
  using ( bucket_id = 'lms-materials' );

-- 2. Insert access for authenticated users with faculty, hod, or admin role
create policy "Allow faculty/admin/hod to upload notes"
  on storage.objects for insert
  with check (
    bucket_id = 'lms-materials' 
    and auth.role() = 'authenticated'
    and (select role from public.users where id = auth.uid()) in ('faculty', 'hod', 'admin')
  );

-- 3. Delete access for the file uploader (owner) or admins
create policy "Allow delete access to owner or admin"
  on storage.objects for delete
  using (
    bucket_id = 'lms-materials'
    and (
      (select role from public.users where id = auth.uid()) = 'admin'
      or owner = auth.uid()
    )
  );

-- Enable write/delete access to public.lms_content table

create policy "Allow faculty/hod/admin to insert into lms_content"
  on public.lms_content for insert
  with check (
    auth.role() = 'authenticated'
    and (select role from public.users where id = auth.uid()) in ('faculty', 'hod', 'admin')
  );

create policy "Allow owners or admins to delete from lms_content"
  on public.lms_content for delete
  using (
    auth.role() = 'authenticated'
    and (
      (select role from public.users where id = auth.uid()) = 'admin'
      or uploaded_by = auth.uid()
    )
  );

-- Allow admins to update user roles in public.users table
create policy "Allow admins to update user roles"
  on public.users for update
  using (
    auth.role() = 'authenticated' 
    and (select role from public.users where id = auth.uid()) = 'admin'
  )
  with check (
    auth.role() = 'authenticated' 
    and (select role from public.users where id = auth.uid()) = 'admin'
  );
