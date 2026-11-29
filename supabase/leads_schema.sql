-- ─────────────────────────────────────────────────────────────────────────────
-- FlowBill — tabla de leads (captación desde la landing / modal de contacto)
-- Ejecutar en el SQL Editor de Supabase DESPUÉS de schema.sql.
-- La consume únicamente /api/leads (src/app/api/leads/route.ts) con la
-- service_role key; por eso NO se crean políticas públicas: con RLS activo y sin
-- políticas, anon/authenticated no pueden leer ni escribir esta tabla.
-- ─────────────────────────────────────────────────────────────────────────────

create table if not exists public.leads (
  id            uuid primary key default gen_random_uuid(),
  email         text not null unique,            -- el endpoint lo guarda en minúsculas
  source        text not null default 'login_modal',
  status        text not null default 'new'
                check (status in ('new', 'contacted', 'qualified', 'converted', 'discarded')),
  visit_count   integer not null default 1,
  created_at    timestamptz not null default now(),
  last_seen_at  timestamptz not null default now()
);

create index if not exists leads_status_created_idx
  on public.leads (status, created_at desc);

alter table public.leads enable row level security;
-- (sin políticas a propósito: acceso solo vía service_role desde el servidor)
