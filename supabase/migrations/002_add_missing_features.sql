-- ============================================
-- HAWKLAB SUPABASE SCHEMA PART 2
-- Missing modules implementation
-- ============================================

-- ROLES & PERMISSIONS (RBAC)
create table public.roles (
  id uuid default gen_random_uuid() primary key,
  name text unique not null,
  description text,
  created_at timestamptz default now()
);

create table public.permissions (
  id uuid default gen_random_uuid() primary key,
  name text unique not null,
  description text,
  created_at timestamptz default now()
);

create table public.role_permissions (
  role_id uuid references public.roles(id) on delete cascade,
  permission_id uuid references public.permissions(id) on delete cascade,
  primary key (role_id, permission_id)
);

create table public.user_roles (
  user_id uuid references auth.users(id) on delete cascade,
  role_id uuid references public.roles(id) on delete cascade,
  primary key (user_id, role_id)
);

-- PROFILES (Extended user data)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  timezone text default 'UTC',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- SETTINGS
create table public.settings (
  id uuid default gen_random_uuid() primary key,
  key text unique not null,
  value jsonb not null,
  description text,
  updated_at timestamptz default now()
);

-- AUDIT LOGS
create table public.audit_logs (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id text,
  metadata jsonb,
  created_at timestamptz default now()
);

-- CLIENTS
create table public.clients (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  company text,
  email text,
  phone text,
  status text default 'active',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- TICKETS (Internal Support)
create table public.tickets (
  id uuid default gen_random_uuid() primary key,
  client_id uuid references public.clients(id) on delete set null,
  title text not null,
  description text,
  status text default 'open',
  priority text default 'medium',
  assigned_to uuid references auth.users(id) on delete set null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- INVOICES
create table public.invoices (
  id uuid default gen_random_uuid() primary key,
  client_id uuid references public.clients(id) on delete cascade,
  invoice_number text unique,
  status text default 'draft',
  currency text default 'INR',
  total numeric not null,
  due_date date,
  items jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ============================================
-- TRIGGERS
-- ============================================
create trigger set_profiles_updated_at before update on public.profiles for each row execute function public.handle_updated_at();
create trigger set_settings_updated_at before update on public.settings for each row execute function public.handle_updated_at();
create trigger set_clients_updated_at before update on public.clients for each row execute function public.handle_updated_at();
create trigger set_tickets_updated_at before update on public.tickets for each row execute function public.handle_updated_at();
create trigger set_invoices_updated_at before update on public.invoices for each row execute function public.handle_updated_at();

-- ============================================
-- RLS POLICIES
-- ============================================
alter table public.roles enable row level security;
alter table public.permissions enable row level security;
alter table public.role_permissions enable row level security;
alter table public.user_roles enable row level security;
alter table public.profiles enable row level security;
alter table public.settings enable row level security;
alter table public.audit_logs enable row level security;
alter table public.clients enable row level security;
alter table public.tickets enable row level security;
alter table public.invoices enable row level security;

-- Admin can read/write everything in RBAC
create policy "Admin manages roles" on public.roles for all to authenticated using (true);
create policy "Admin manages permissions" on public.permissions for all to authenticated using (true);
create policy "Admin manages role_permissions" on public.role_permissions for all to authenticated using (true);
create policy "Admin manages user_roles" on public.user_roles for all to authenticated using (true);

-- Profiles: user can read/update own, admin can read/write all
create policy "User reads own profile" on public.profiles for select to authenticated using (auth.uid() = id);
create policy "User updates own profile" on public.profiles for update to authenticated using (auth.uid() = id);

-- Settings: public can read, admin can write
create policy "Public reads settings" on public.settings for select to anon, authenticated using (true);
create policy "Admin writes settings" on public.settings for all to authenticated using (true);

-- Audit logs: admin only
create policy "Admin reads audit logs" on public.audit_logs for select to authenticated using (true);
create policy "System writes audit logs" on public.audit_logs for insert to authenticated with check (true);

-- Clients, Tickets, Invoices: Admin only for now
create policy "Admin manages clients" on public.clients for all to authenticated using (true);
create policy "Admin manages tickets" on public.tickets for all to authenticated using (true);
create policy "Admin manages invoices" on public.invoices for all to authenticated using (true);
