-- Enquiries submitted through the Leading Digitals website.
-- Run once in the Supabase SQL editor of the project used for the website.
-- The website writes with the service-role key from server code only; no public access is granted.

create table if not exists public.enquiries (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  kind        text not null check (kind in ('quote', 'orgaviahr', 'contact')),
  name        text not null,
  email       text not null,
  company     text,
  phone       text,
  service     text,
  message     text,
  details     jsonb not null default '{}'::jsonb,
  user_agent  text,
  status      text not null default 'new' check (status in ('new', 'contacted', 'qualified', 'closed', 'spam'))
);

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists enquiries_kind_idx on public.enquiries (kind);

-- Row Level Security on, with no policies: the anon and authenticated roles cannot read or write.
alter table public.enquiries enable row level security;

-- The website's server key needs explicit access when "Grant API access to new tables automatically" is off.
grant select, insert, update, delete on public.enquiries to service_role;
