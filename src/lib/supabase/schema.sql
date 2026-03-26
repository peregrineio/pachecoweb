-- Pacheco Couceiro Houston - Leads Table
-- Run this in Supabase SQL Editor to create the leads table

create table if not exists leads (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  phone text not null,
  email text,
  case_type text,
  message text,
  source text default 'website-form',
  created_at timestamp with time zone default now()
);

-- Enable Row Level Security
alter table leads enable row level security;

-- Create policy for inserts (allow anonymous inserts from website)
create policy "Allow anonymous inserts" on leads
  for insert
  with check (true);

-- Create policy for select (only authenticated users can read)
create policy "Authenticated users can read leads" on leads
  for select
  using (auth.role() = 'authenticated');

-- Create index for faster queries
create index if not exists leads_created_at_idx on leads (created_at desc);
create index if not exists leads_case_type_idx on leads (case_type);
