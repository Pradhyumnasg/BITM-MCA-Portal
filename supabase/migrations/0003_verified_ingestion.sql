-- Verified uploads and reviewed AI extraction publishing.
alter table public.lms_content add column if not exists batch text;
alter table public.lms_content add column if not exists ingestion_job_id uuid;
update storage.buckets set file_size_limit = 20971520 where id = 'lms-materials';

alter table public.lms_content drop constraint if exists lms_content_uploaded_by_fkey;
alter table public.lms_content
  add constraint lms_content_uploaded_by_fkey
  foreign key (uploaded_by) references public.users(id) on delete set null;

create table if not exists public.ingestion_jobs (
  id uuid primary key default gen_random_uuid(),
  created_by uuid not null references public.users(id) on delete cascade,
  target_id text not null,
  target_path text not null,
  file_name text not null,
  context jsonb not null default '{}'::jsonb,
  temp_storage_path text,
  status text not null check (status in ('extracted', 'published', 'failed')),
  extracted_title text,
  extracted_summary text,
  extracted_records jsonb not null default '[]'::jsonb,
  error_message text,
  created_at timestamptz not null default now(),
  published_at timestamptz
);

create table if not exists public.imported_content (
  id uuid primary key default gen_random_uuid(),
  ingestion_job_id uuid unique not null references public.ingestion_jobs(id) on delete cascade,
  target_id text not null,
  target_path text not null,
  title text not null,
  summary text,
  records jsonb not null default '[]'::jsonb,
  source_file_name text not null,
  published_by uuid not null references public.users(id) on delete restrict,
  created_at timestamptz not null default now()
);

alter table public.lms_content drop constraint if exists lms_content_ingestion_job_id_fkey;
alter table public.lms_content
  add constraint lms_content_ingestion_job_id_fkey
  foreign key (ingestion_job_id) references public.ingestion_jobs(id) on delete set null;
create unique index if not exists lms_content_ingestion_job_id_key
  on public.lms_content(ingestion_job_id) where ingestion_job_id is not null;

alter table public.ingestion_jobs enable row level security;
alter table public.imported_content enable row level security;

create policy "Staff can read own ingestion jobs" on public.ingestion_jobs
  for select using (created_by = auth.uid());
create policy "Staff can create own ingestion jobs" on public.ingestion_jobs
  for insert with check (
    created_by = auth.uid()
    and (select role from public.users where id = auth.uid()) in ('faculty', 'hod', 'admin')
  );
create policy "Staff can update own ingestion jobs" on public.ingestion_jobs
  for update using (created_by = auth.uid()) with check (created_by = auth.uid());

create policy "Public can read published imports" on public.imported_content
  for select using (true);
create policy "Admin and HOD can publish imports" on public.imported_content
  for insert with check (
    published_by = auth.uid()
    and (select role from public.users where id = auth.uid()) in ('hod', 'admin')
  );
create policy "Faculty can publish LMS notes imports" on public.imported_content
  for insert with check (
    published_by = auth.uid()
    and target_id = 'lms'
    and target_path like '/lms/notes%'
    and (select role from public.users where id = auth.uid()) = 'faculty'
  );

create index if not exists imported_content_target_path_idx on public.imported_content(target_path, created_at desc);
create index if not exists ingestion_jobs_created_by_idx on public.ingestion_jobs(created_by, created_at desc);
