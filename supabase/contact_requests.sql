-- ============================================================
-- FlowBill — Migración: tabla contact_requests
-- Ejecutar en: Supabase Dashboard → SQL Editor → New query
-- Fecha: entrega 4 (landing comercial con formulario de contacto)
-- ============================================================
-- Recibe las solicitudes comerciales enviadas desde /#contacto
-- vía POST /api/contacto (service_role). RLS activada sin políticas:
-- nadie puede leer ni escribir con la clave anon; escritura solo
-- mediante service_role, lectura solo desde el dashboard de Supabase.

CREATE TABLE IF NOT EXISTS contact_requests (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre        TEXT NOT NULL,
  agencia       TEXT,
  email         TEXT NOT NULL,
  telefono      TEXT,
  plan_interes  TEXT,
  mensaje       TEXT,
  status        TEXT NOT NULL DEFAULT 'new',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_contact_requests_created_at
  ON contact_requests (created_at DESC);

ALTER TABLE contact_requests ENABLE ROW LEVEL SECURITY;
