-- Supabase SQL: contacts table for project inquiries
create table if not exists public.contacts (
  id uuid default gen_random_uuid() primary key,
  name text,
  email text,
  project_type text,
  message text,
  created_at timestamptz default now()
);
