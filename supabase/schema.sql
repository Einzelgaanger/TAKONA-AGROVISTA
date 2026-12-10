-- Takona Agrovista Limited - Supabase Database Schema
-- Run this in your Supabase Dashboard -> SQL Editor

-- 1. Shipments table
create table if not exists public.shipments (
  id uuid primary key default gen_random_uuid(),
  order_number integer unique not null,
  customer_name text not null default '',
  invoice_number text not null default '',
  shipment_date date not null default current_date,
  export_country text not null default '',
  airway_bill_no text not null default '',
  currency text not null default 'USD',
  exchange_rate numeric(12, 4) not null default 125.0,
  invoice_amount_usd numeric(14, 2) not null default 0,
  credit_notes_kes numeric(14, 2) not null default 0,
  status text not null default 'in_progress' check (status in ('draft', 'in_progress', 'completed')),
  notes text not null default '',
  produce_items jsonb not null default '[]'::jsonb,
  packaging_items jsonb not null default '[]'::jsonb,
  service_items jsonb not null default '[]'::jsonb,
  other_items jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid references auth.users(id),
  updated_by uuid references auth.users(id)
);

-- Auto-update updated_at
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_shipments_updated_at on public.shipments;
create trigger set_shipments_updated_at
  before update on public.shipments
  for each row execute function public.handle_updated_at();

-- Enable Row Level Security (only authenticated admin users can access)
alter table public.shipments enable row level security;

drop policy if exists "Authenticated users can view shipments" on public.shipments;
create policy "Authenticated users can view shipments"
  on public.shipments for select
  to authenticated
  using (true);

drop policy if exists "Authenticated users can insert shipments" on public.shipments;
create policy "Authenticated users can insert shipments"
  on public.shipments for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated users can update shipments" on public.shipments;
create policy "Authenticated users can update shipments"
  on public.shipments for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated users can delete shipments" on public.shipments;
create policy "Authenticated users can delete shipments"
  on public.shipments for delete
  to authenticated
  using (true);

-- 2. Public Contact Inquiries table
create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text not null default '',
  message text not null,
  status text not null default 'new' check (status in ('new', 'read', 'replied')),
  created_at timestamptz not null default now()
);

alter table public.contact_inquiries enable row level security;

-- Anyone on the public website can submit an inquiry
drop policy if exists "Anyone can submit contact inquiry" on public.contact_inquiries;
create policy "Anyone can submit contact inquiry"
  on public.contact_inquiries for insert
  to anon, authenticated
  with check (true);

-- Only authenticated admins can view or update inquiries
drop policy if exists "Authenticated users can view inquiries" on public.contact_inquiries;
create policy "Authenticated users can view inquiries"
  on public.contact_inquiries for select
  to authenticated
  using (true);

drop policy if exists "Authenticated users can update inquiries" on public.contact_inquiries;
create policy "Authenticated users can update inquiries"
  on public.contact_inquiries for update
  to authenticated
  using (true)
  with check (true);
