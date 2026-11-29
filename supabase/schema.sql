-- ============================================================
-- FLOWBILL - Schema completo Supabase / PostgreSQL
-- Agencias creativas y consultoras pequeñas
-- ============================================================

-- Extensiones necesarias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- TABLA: company_settings (configuración de la empresa)
-- ============================================================
CREATE TABLE IF NOT EXISTS company_settings (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name          TEXT NOT NULL,
  nit           TEXT NOT NULL,
  email         TEXT,
  phone         TEXT,
  address       TEXT,
  city          TEXT,
  country       TEXT DEFAULT 'Colombia',
  logo_url      TEXT,
  website       TEXT,
  invoice_notes TEXT,  -- nota al pie de facturas
  tax_rate      NUMERIC(5,2) DEFAULT 19.00, -- IVA por defecto
  currency      TEXT DEFAULT 'COP',
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- TABLA: users (manejada por Supabase Auth, extendida aquí)
-- ============================================================
CREATE TABLE IF NOT EXISTS profiles (
  id         UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name  TEXT,
  email      TEXT,
  role       TEXT NOT NULL DEFAULT 'colaborador' CHECK (role IN ('admin', 'colaborador')),
  avatar_url TEXT,
  phone      TEXT,
  active     BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- TABLA: clients
-- ============================================================
CREATE TABLE IF NOT EXISTS clients (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name       TEXT NOT NULL,
  company    TEXT,
  email      TEXT,
  phone      TEXT,
  city       TEXT,
  address    TEXT,
  nit        TEXT,                    -- NIT o cédula del cliente
  status     TEXT NOT NULL DEFAULT 'activo' CHECK (status IN ('activo','inactivo','prospecto')),
  notes      TEXT,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- TABLA: projects
-- ============================================================
CREATE TABLE IF NOT EXISTS projects (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  client_id       UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  name            TEXT NOT NULL,
  description     TEXT,
  status          TEXT NOT NULL DEFAULT 'propuesta'
                    CHECK (status IN ('propuesta','en_progreso','revision','completado','cancelado')),
  start_date      DATE,
  due_date        DATE,
  budget          NUMERIC(14,2),       -- presupuesto acordado en COP
  currency        TEXT DEFAULT 'COP',
  created_by      UUID REFERENCES profiles(id),
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Tabla pivot: colaboradores asignados a proyectos
CREATE TABLE IF NOT EXISTS project_members (
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  role       TEXT DEFAULT 'colaborador',
  added_at   TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (project_id, profile_id)
);

-- ============================================================
-- TABLA: tasks
-- ============================================================
CREATE TABLE IF NOT EXISTS tasks (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id   UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title        TEXT NOT NULL,
  description  TEXT,
  status       TEXT NOT NULL DEFAULT 'por_hacer'
                 CHECK (status IN ('por_hacer','en_progreso','revision','listo')),
  priority     TEXT NOT NULL DEFAULT 'media'
                 CHECK (priority IN ('baja','media','alta','urgente')),
  assigned_to  UUID REFERENCES profiles(id),
  due_date     DATE,
  position     INTEGER DEFAULT 0,   -- orden dentro de la columna kanban
  created_by   UUID REFERENCES profiles(id),
  created_at   TIMESTAMPTZ DEFAULT NOW(),
  updated_at   TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- TABLA: invoices
-- ============================================================
CREATE TABLE IF NOT EXISTS invoices (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  invoice_number TEXT NOT NULL UNIQUE,  -- ej: FAC-2025-001
  project_id     UUID REFERENCES projects(id),
  client_id      UUID NOT NULL REFERENCES clients(id),
  status         TEXT NOT NULL DEFAULT 'borrador'
                   CHECK (status IN ('borrador','enviada','pagada','vencida')),
  issue_date     DATE NOT NULL DEFAULT CURRENT_DATE,
  due_date       DATE,
  subtotal       NUMERIC(14,2) NOT NULL DEFAULT 0,
  tax_rate       NUMERIC(5,2) NOT NULL DEFAULT 19.00,
  tax_amount     NUMERIC(14,2) NOT NULL DEFAULT 0,
  total          NUMERIC(14,2) NOT NULL DEFAULT 0,
  notes          TEXT,
  sent_at        TIMESTAMPTZ,    -- cuándo se envió por email
  paid_at        TIMESTAMPTZ,    -- cuándo se marcó como pagada
  created_by     UUID REFERENCES profiles(id),
  created_at     TIMESTAMPTZ DEFAULT NOW(),
  updated_at     TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- TABLA: invoice_items (líneas de la factura)
-- ============================================================
CREATE TABLE IF NOT EXISTS invoice_items (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  invoice_id   UUID NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
  description  TEXT NOT NULL,
  quantity     NUMERIC(10,2) NOT NULL DEFAULT 1,
  unit_price   NUMERIC(14,2) NOT NULL,
  subtotal     NUMERIC(14,2) GENERATED ALWAYS AS (quantity * unit_price) STORED,
  position     INTEGER DEFAULT 0,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- TABLA: activity_log (log de actividad del equipo)
-- ============================================================
CREATE TABLE IF NOT EXISTS activity_log (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id  UUID REFERENCES profiles(id),
  entity_type TEXT,   -- 'project', 'task', 'invoice', 'client'
  entity_id   UUID,
  action      TEXT,   -- 'created', 'updated', 'deleted', 'status_changed', etc.
  description TEXT,
  metadata    JSONB,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ÍNDICES para performance
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_projects_client      ON projects(client_id);
CREATE INDEX IF NOT EXISTS idx_projects_status      ON projects(status);
CREATE INDEX IF NOT EXISTS idx_tasks_project        ON tasks(project_id);
CREATE INDEX IF NOT EXISTS idx_tasks_assigned       ON tasks(assigned_to);
CREATE INDEX IF NOT EXISTS idx_tasks_status         ON tasks(status);
CREATE INDEX IF NOT EXISTS idx_invoices_client      ON invoices(client_id);
CREATE INDEX IF NOT EXISTS idx_invoices_project     ON invoices(project_id);
CREATE INDEX IF NOT EXISTS idx_invoices_status      ON invoices(status);
CREATE INDEX IF NOT EXISTS idx_invoice_items_inv    ON invoice_items(invoice_id);
CREATE INDEX IF NOT EXISTS idx_activity_entity      ON activity_log(entity_type, entity_id);
CREATE INDEX IF NOT EXISTS idx_activity_profile     ON activity_log(profile_id);

-- ============================================================
-- VIEWS útiles
-- ============================================================

-- Vista: progreso de proyectos calculado desde tareas
CREATE OR REPLACE VIEW project_progress AS
SELECT
  p.id AS project_id,
  p.name,
  COUNT(t.id)                                              AS total_tasks,
  COUNT(t.id) FILTER (WHERE t.status = 'listo')            AS done_tasks,
  CASE
    WHEN COUNT(t.id) = 0 THEN 0
    ELSE ROUND((COUNT(t.id) FILTER (WHERE t.status = 'listo') * 100.0 / COUNT(t.id))::numeric, 1)
  END AS progress_pct
FROM projects p
LEFT JOIN tasks t ON t.project_id = p.id
GROUP BY p.id, p.name;

-- Vista: KPIs de facturación por mes
CREATE OR REPLACE VIEW monthly_revenue AS
SELECT
  DATE_TRUNC('month', issue_date) AS month,
  SUM(total) FILTER (WHERE status = 'pagada') AS revenue_paid,
  SUM(total) FILTER (WHERE status IN ('enviada','vencida')) AS revenue_pending,
  COUNT(*) AS total_invoices
FROM invoices
GROUP BY DATE_TRUNC('month', issue_date)
ORDER BY month;

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================
ALTER TABLE profiles         ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients          ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects         ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_members  ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks            ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices         ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoice_items    ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_log     ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_settings ENABLE ROW LEVEL SECURITY;

-- Política: usuarios autenticados pueden ver todo (simplificado para demo)
-- En producción se segmentaría por org_id o tenant
CREATE POLICY "Auth users can read" ON clients         FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Auth users can read" ON projects        FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Auth users can read" ON tasks           FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Auth users can read" ON invoices        FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Auth users can read" ON invoice_items   FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Auth users can read" ON activity_log    FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Auth users can read" ON company_settings FOR SELECT USING (auth.role() = 'authenticated');

-- Solo admins pueden modificar todo
CREATE POLICY "Admins full access clients"   ON clients   FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Admins full access projects"  ON projects  FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Admins full access invoices"  ON invoices  FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Admins full access settings"  ON company_settings FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Colaboradores pueden modificar tareas asignadas
CREATE POLICY "Collaborators update own tasks" ON tasks FOR UPDATE USING (
  assigned_to = auth.uid() OR
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- ============================================================
-- TRIGGERS: updated_at automático
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_clients_updated    BEFORE UPDATE ON clients    FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_projects_updated   BEFORE UPDATE ON projects   FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_tasks_updated      BEFORE UPDATE ON tasks      FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_invoices_updated   BEFORE UPDATE ON invoices   FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_profiles_updated   BEFORE UPDATE ON profiles   FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_settings_updated   BEFORE UPDATE ON company_settings FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================================
-- FUNCIÓN: recalcular totales de factura automáticamente
-- ============================================================
CREATE OR REPLACE FUNCTION recalc_invoice_totals()
RETURNS TRIGGER AS $$
DECLARE
  v_subtotal NUMERIC;
  v_tax_rate NUMERIC;
  v_tax      NUMERIC;
BEGIN
  SELECT COALESCE(SUM(quantity * unit_price), 0)
  INTO v_subtotal
  FROM invoice_items
  WHERE invoice_id = COALESCE(NEW.invoice_id, OLD.invoice_id);

  SELECT tax_rate INTO v_tax_rate
  FROM invoices WHERE id = COALESCE(NEW.invoice_id, OLD.invoice_id);

  v_tax := ROUND(v_subtotal * v_tax_rate / 100, 2);

  UPDATE invoices SET
    subtotal   = v_subtotal,
    tax_amount = v_tax,
    total      = v_subtotal + v_tax
  WHERE id = COALESCE(NEW.invoice_id, OLD.invoice_id);

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_recalc_invoice
AFTER INSERT OR UPDATE OR DELETE ON invoice_items
FOR EACH ROW EXECUTE FUNCTION recalc_invoice_totals();

-- ============================================================
-- TABLA: contact_requests (formulario de contacto de la landing)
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
