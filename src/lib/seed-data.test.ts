import { describe, it, expect } from 'vitest'
import { DEMO_CLIENTS, DEMO_INVOICES, DEMO_PROJECTS, DEMO_TASKS, DEMO_TEAM } from './seed-data'

// Pruebas de integridad referencial de los datos de demostración.
// Reproducen en pequeño las llaves foráneas del esquema SQL (supabase/schema.sql).

const unique = (xs: string[]) => new Set(xs).size === xs.length

describe('integridad de los datos demo', () => {
  it('los identificadores son únicos en cada colección', () => {
    expect(unique(DEMO_CLIENTS.map(c => c.id))).toBe(true)
    expect(unique(DEMO_PROJECTS.map(p => p.id))).toBe(true)
    expect(unique(DEMO_TASKS.map(t => t.id))).toBe(true)
    expect(unique(DEMO_INVOICES.map(i => i.id))).toBe(true)
    expect(unique(DEMO_INVOICES.map(i => i.invoice_number))).toBe(true)
  })

  it('todo proyecto pertenece a un cliente existente', () => {
    const clients = new Set(DEMO_CLIENTS.map(c => c.id))
    for (const p of DEMO_PROJECTS) expect(clients.has(p.client_id), p.id).toBe(true)
  })

  it('toda tarea pertenece a un proyecto existente y su responsable existe', () => {
    const projects = new Set(DEMO_PROJECTS.map(p => p.id))
    const team = new Set(DEMO_TEAM.map(u => u.id))
    for (const t of DEMO_TASKS) {
      expect(projects.has(t.project_id), t.id).toBe(true)
      if (t.assigned_to) expect(team.has(t.assigned_to), `${t.id} -> ${t.assigned_to}`).toBe(true)
    }
  })

  it('toda factura referencia un cliente existente (y un proyecto del mismo cliente)', () => {
    const clients = new Set(DEMO_CLIENTS.map(c => c.id))
    for (const f of DEMO_INVOICES) {
      expect(clients.has(f.client_id), f.id).toBe(true)
      if (f.project_id) {
        const p = DEMO_PROJECTS.find(x => x.id === f.project_id)
        expect(p, `${f.id} -> ${f.project_id}`).toBeDefined()
        expect(p!.client_id, `${f.id}: proyecto de otro cliente`).toBe(f.client_id)
      }
    }
  })

  it('los totales de cada factura son consistentes: subtotal + IVA = total', () => {
    for (const f of DEMO_INVOICES) {
      expect(f.subtotal + f.tax_amount, f.invoice_number).toBe(f.total)
    }
  })
})
