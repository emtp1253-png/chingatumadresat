-- ═══════════════════════════════════════════════════════
--  CHINGA TU MADRE SAT — Supabase Schema
--  Ejecuta esto en: supabase.com → tu proyecto → SQL Editor
-- ═══════════════════════════════════════════════════════

-- 1. PERFILES (extiende auth.users de Supabase)
create table if not exists profiles (
  id          uuid references auth.users on delete cascade primary key,
  email       text,
  full_name   text,
  rfc         text,
  regimen     text default 'RESICO',
  phone       text,
  role        text default 'client',   -- 'client' | 'admin'
  created_at  timestamptz default now()
);

-- 2. MOVIMIENTOS / TRANSACCIONES
create table if not exists transactions (
  id          uuid default gen_random_uuid() primary key,
  client_id   uuid references profiles(id) on delete cascade not null,
  name        text not null,
  category    text,
  amount      numeric(12,2) not null,
  direction   text not null check (direction in ('in','out')),
  deductible  boolean default false,
  tx_date     date default current_date,
  notes       text,
  created_at  timestamptz default now()
);

-- 3. DOCUMENTOS (metadata; el archivo va a Supabase Storage)
create table if not exists documents (
  id            uuid default gen_random_uuid() primary key,
  client_id     uuid references profiles(id) on delete cascade not null,
  name          text not null,
  doc_type      text default 'otro',  -- 'cfdi' | 'estado_cuenta' | 'comprobante' | 'otro'
  storage_path  text not null,
  size_bytes    bigint,
  uploaded_at   timestamptz default now()
);

-- 4. MENSAJES / CHAT
create table if not exists messages (
  id          uuid default gen_random_uuid() primary key,
  client_id   uuid references profiles(id) on delete cascade not null,
  sender_role text not null check (sender_role in ('client','admin')),
  content     text not null,
  read        boolean default false,
  created_at  timestamptz default now()
);

-- 5. DECLARACIONES
create table if not exists declarations (
  id            uuid default gen_random_uuid() primary key,
  client_id     uuid references profiles(id) on delete cascade not null,
  period        text not null,          -- 'Nov 2025'
  isr           numeric(12,2) default 0,
  iva           numeric(12,2) default 0,
  saldo_favor   numeric(12,2) default 0,
  status        text default 'pending', -- 'pending' | 'submitted' | 'paid'
  due_date      date,
  submitted_at  timestamptz,
  notes         text,
  created_at    timestamptz default now()
);

-- ═══════════════════════════════════════════════════════
--  ROW LEVEL SECURITY — cada cliente solo ve lo suyo
-- ═══════════════════════════════════════════════════════

alter table profiles     enable row level security;
alter table transactions enable row level security;
alter table documents    enable row level security;
alter table messages     enable row level security;
alter table declarations enable row level security;

-- PROFILES
create policy "Ver propio perfil" on profiles
  for select using (auth.uid() = id);
create policy "Actualizar propio perfil" on profiles
  for update using (auth.uid() = id);
create policy "Admin ve todos los perfiles" on profiles
  for all using (
    exists (select 1 from profiles where id = auth.uid() and role = 'admin')
  );

-- TRANSACTIONS
create policy "Cliente ve sus movimientos" on transactions
  for select using (auth.uid() = client_id);
create policy "Admin full access transactions" on transactions
  for all using (
    exists (select 1 from profiles where id = auth.uid() and role = 'admin')
  );

-- DOCUMENTS
create policy "Cliente ve sus docs" on documents
  for select using (auth.uid() = client_id);
create policy "Cliente sube docs" on documents
  for insert with check (auth.uid() = client_id);
create policy "Admin full access docs" on documents
  for all using (
    exists (select 1 from profiles where id = auth.uid() and role = 'admin')
  );

-- MESSAGES
create policy "Cliente ve sus mensajes" on messages
  for select using (auth.uid() = client_id);
create policy "Cliente envía mensajes" on messages
  for insert with check (auth.uid() = client_id and sender_role = 'client');
create policy "Admin full access messages" on messages
  for all using (
    exists (select 1 from profiles where id = auth.uid() and role = 'admin')
  );

-- DECLARATIONS
create policy "Cliente ve sus declaraciones" on declarations
  for select using (auth.uid() = client_id);
create policy "Admin full access declarations" on declarations
  for all using (
    exists (select 1 from profiles where id = auth.uid() and role = 'admin')
  );

-- ═══════════════════════════════════════════════════════
--  TRIGGER: crear perfil automáticamente al registrarse
-- ═══════════════════════════════════════════════════════
create or replace function handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email,'@',1))
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- ═══════════════════════════════════════════════════════
--  STORAGE: crea el bucket para documentos
-- ═══════════════════════════════════════════════════════
-- Ejecuta esto también en SQL Editor:
insert into storage.buckets (id, name, public)
values ('documentos', 'documentos', false)
on conflict do nothing;

create policy "Clientes suben sus archivos" on storage.objects
  for insert with check (
    bucket_id = 'documentos' and
    auth.uid()::text = (storage.foldername(name))[1]
  );
create policy "Clientes descargan sus archivos" on storage.objects
  for select using (
    bucket_id = 'documentos' and
    auth.uid()::text = (storage.foldername(name))[1]
  );
create policy "Admin accede a todos los archivos" on storage.objects
  for all using (
    bucket_id = 'documentos' and
    exists (select 1 from profiles where id = auth.uid() and role = 'admin')
  );
