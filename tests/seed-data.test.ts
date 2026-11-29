import { describe, it, expect } from 'vitest'
import {
  DEMO_COMPANY,
  DEMO_TEAM,
  DEMO_CLIENTS,
  DEMO_PROJECTS,
  DEMO_TASKS,
  DEMO_INVOICES,
  MONTHLY_REVENUE,
} from '../src/lib/seed-data'
import { STATUS_LABELS } from '../src/lib/utils'

// ─── Integridad de los datos demo ───────────────────────────────────────────
describe('Datos demo: clientes', () => {
  it('hay 8 clientes con ids, emails y NITs únicos', () => {
    expect(DEMO_CLIENTS).toHaveLength(8)
    const ids = DEMO_CLIENTS.map(c => c.id)
    const emails = DEMO_CLIENTS.map(c => c.email.toLowerCase())
    const nits = DEMO_CLIENTS.map(c => c.nit)
    expect(new Set(ids).size).toBe(8)
    expect(new Set(emails).size).toBe(8)
    expect(new Set(nits).size).toBe(8)
  })

  it('todos los clientes tienen nombre, empresa y correo válidos', () => {
    for (const c of DEMO_CLIENTS) {
      expect(c.name.trim().length).toBeGreaterThan(2)
      expect(c.company.trim().length).toBeGreaterThan(2)
      expect(c.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)
    }
  })

  it('todo estado de cliente tiene etiqueta definida en la UI', () => {
    for (const c of DEMO_CLIENTS) {
      expect(STATUS_LABELS[c.status], `estado sin etiqueta: ${c.status}`).toBeTruthy()
    }
  })
})

describe('Datos demo: proyectos y tareas', () => {
  it('cada proyecto pertenece a un cliente existente', () => {
    const clientIds = new Set(DEMO_CLIENTS.map(c => c.id))
    for (const p of DEMO_PROJECTS) {
      expect(clientIds.has(p.client_id), `proyecto ${p.id} con cliente inexistente ${p.client_id}`).toBe(true)
      expect(STATUS_LABELS[p.status], `estado sin etiqueta: ${p.status}`).toBeTruthy()
    }
  })

  it('cada tarea pertenece a un proyecto existente y tiene estados válidos', () => {
    const projectIds = new Set(DEMO_PROJECTS.map(p => p.id))
    for (const t of DEMO_TASKS) {
      expect(projectIds.has(t.project_id), `tarea ${t.id} con proyecto inexistente ${t.project_id}`).toBe(true)
      expect(STATUS_LABELS[t.status], `estado sin etiqueta: ${t.status}`).toBeTruthy()
      expect(STATUS_LABELS[t.priority], `prioridad sin estilo: ${t.priority}`).toBeTruthy()
    }
  })

  it('las tareas con responsable apuntan a un miembro del equipo existente', () => {
    const teamIds = new Set(DEMO_TEAM.map(m => m.id))
    const asignadas = DEMO_TASKS.filter(t => t.assigned_to)
    expect(asignadas.length).toBeGreaterThan(0)
    for (const t of asignadas) {
      expect(teamIds.has(t.assigned_to!), `tarea ${t.id} asignada a ${t.assigned_to} que no existe`).toBe(true)
    }
  })
})

describe('Datos demo: facturas', () => {
  it('cada factura pertenece a un cliente y proyecto existentes', () => {
    const clientIds = new Set(DEMO_CLIENTS.map(c => c.id))
    const projectIds = new Set(DEMO_PROJECTS.map(p => p.id))
    for (const f of DEMO_INVOICES) {
      expect(clientIds.has(f.client_id), `factura ${f.id} con cliente inexistente`).toBe(true)
      expect(STATUS_LABELS[f.status], `estado sin etiqueta: ${f.status}`).toBeTruthy()
      if (f.project_id) {
        expect(projectIds.has(f.project_id), `factura ${f.id} con proyecto inexistente`).toBe(true)
      }
    }
  })

  it('los totales de cada factura son coherentes: IVA 19% redondeado y total = subtotal + IVA', () => {
    for (const f of DEMO_INVOICES) {
      const ivaEsperado = Math.round((f.subtotal * f.tax_rate) / 100)
      expect(f.tax_amount, `IVA de ${f.invoice_number}`).toBe(ivaEsperado)
      expect(f.total, `total de ${f.invoice_number}`).toBe(f.subtotal + f.tax_amount)
      expect(f.subtotal).toBeGreaterThan(0)
    }
  })

  it('la fecha de emisión es anterior o igual al vencimiento', () => {
    for (const f of DEMO_INVOICES) {
      expect(f.issue_date <= f.due_date!, `fechas incoherentes en ${f.invoice_number}`).toBe(true)
    }
  })
})

describe('Datos demo: empresa y equipo', () => {
  it('la empresa demo tiene configuración base completa', () => {
    expect(DEMO_COMPANY.name).toBeTruthy()
    expect(DEMO_COMPANY.nit).toBeTruthy()
    expect(DEMO_COMPANY.tax_rate).toBe(19)
  })

  it('el equipo tiene al menos un admin y ids únicos', () => {
    expect(DEMO_TEAM.length).toBeGreaterThan(0)
    expect(new Set(DEMO_TEAM.map(m => m.id)).size).toBe(DEMO_TEAM.length)
    expect(DEMO_TEAM.some(m => m.role === 'admin')).toBe(true)
  })

  it('el histórico de ingresos mensuales del dashboard es coherente', () => {
    // Nov 24 → Abr 25: 6 meses de operación demo
    expect(MONTHLY_REVENUE).toHaveLength(6)
    const meses = MONTHLY_REVENUE.map(m => m.month)
    expect(new Set(meses).size).toBe(MONTHLY_REVENUE.length)
    for (const m of MONTHLY_REVENUE) {
      expect(m.pagado).toBeGreaterThanOrEqual(0)
      expect(m.pendiente).toBeGreaterThanOrEqual(0)
    }
  })
})
