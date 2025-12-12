-- Run this SQL in the Supabase SQL editor to create the contact_submissions table
-- Paste into the SQL editor at https://app.supabase.com → SQL

create table if not exists public.contact_submissions (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz default now()
);

-- Optional: grant insert/select to anon if you need client-side direct access (not recommended).