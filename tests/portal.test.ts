import { describe, it, expect } from 'vitest'
import {
  PORTAL_DEMO_CREDENTIALS,
  calcHealth,
  HEALTH_CONFIG,
  buildPortalProject,
  buildPortalInvoices,
} from '../src/lib/portal'
import { DEMO_CLIENTS, DEMO_PROJECTS, DEMO_TASKS, DEMO_INVOICES } from '../src/lib/seed-data'
import type { Project, Task } from '../src/types'

// ─── Credenciales demo del portal de clientes ───────────────────────────────
describe('PORTAL_DEMO_CREDENTIALS', () => {
  it('expone 8 cuentas de acceso para la demo', () => {
    expect(Object.keys(PORTAL_DEMO_CREDENTIALS)).toHaveLength(8)
  })

  it('todas usan la contraseña demo cliente123', () => {
    for (const [email, cred] of Object.entries(PORTAL_DEMO_CREDENTIALS)) {
      expect(cred.password, `contraseña distinta en ${email}`).toBe('cliente123')
    }
  })

  it('cada credencial apunta a un cliente real del sistema', () => {
    const clientesPorId = new Map(DEMO_CLIENTS.map(c => [c.id, c]))
    const clientesPorEmail = new Map(DEMO_CLIENTS.map(c => [c.email.toLowerCase(), c]))
    for (const [email, cred] of Object.entries(PORTAL_DEMO_CREDENTIALS)) {
      expect(clientesPorId.has(cred.clientId), `clientId ${cred.clientId} inexistente`).toBe(true)
      expect(clientesPorEmail.has(email.toLowerCase()), `email ${email} no corresponde a un cliente`).toBe(true)
    }
  })

  it('los emails de acceso son únicos', () => {
    const emails = Object.keys(PORTAL_DEMO_CREDENTIALS).map(e => e.toLowerCase())
    expect(new Set(emails).size).toBe(8)
  })
})

// ─── Salud de proyectos (indicador del portal) ──────────────────────────────
const proyectoBase = {
  id: 'px',
  client_id: 'c1',
  name: 'Proyecto de prueba',
  status: 'en_progreso',
  budget: 1_000_000,
  progress: 50,
  start_date: '2026-01-01',
} as unknown as Project

function tarea(due: string, status: Task['status'] = 'por_hacer'): Task {
  return {
    id: `t-${Math.random().toString(36).slice(2, 8)}`,
    project_id: 'px',
    title: 'Tarea de prueba',
    status,
    priority: 'media',
    due_date: due,
  }
}

const hoy = new Date().toISOString().slice(0, 10)
const ayer = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10)
const manana = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10)

describe('calcHealth', () => {
  it('proyecto con fecha futura y tareas al día → en_tiempo', () => {
    const p = { ...proyectoBase, due_date: manana }
    expect(calcHealth([tarea(manana)], p, hoy)).toBe('en_tiempo')
  })

  it('una tarea vencida pone el proyecto en_riesgo', () => {
    const p = { ...proyectoBase, due_date: manana }
    expect(calcHealth([tarea(ayer)], p, hoy)).toBe('en_riesgo')
  })

  it('más del 20% de tareas vencidas también da en_riesgo', () => {
    const p = { ...proyectoBase, due_date: manana }
    const tareas = [tarea(ayer), tarea(ayer), tarea(manana), tarea(manana), tarea(manana)]
    expect(calcHealth(tareas, p, hoy)).toBe('en_riesgo')
  })

  it('fecha de entrega vencida sin completar → atrasado (aunque las tareas estén al día)', () => {
    const p = { ...proyectoBase, due_date: ayer }
    expect(calcHealth([tarea(manana)], p, hoy)).toBe('atrasado')
  })

  it('un proyecto completado no se marca como atrasado', () => {
    const p = { ...proyectoBase, due_date: ayer, status: 'completado' } as Project
    expect(calcHealth([tarea(manana)], p, hoy)).toBe('en_tiempo')
  })

  it('las tareas listas no cuentan como vencidas', () => {
    const p = { ...proyectoBase, due_date: manana }
    expect(calcHealth([tarea(ayer, 'listo')], p, hoy)).toBe('en_tiempo')
  })
})

describe('HEALTH_CONFIG', () => {
  it('define apariencia para los tres estados de salud', () => {
    expect(Object.keys(HEALTH_CONFIG).sort()).toEqual(['atrasado', 'en_riesgo', 'en_tiempo'])
    for (const cfg of Object.values(HEALTH_CONFIG)) {
      expect(cfg.label).toBeTruthy()
      expect(cfg.bg).toBeTruthy()
    }
  })
})

// ─── Proyección de datos al portal del cliente ──────────────────────────────
describe('buildPortalProject y buildPortalInvoices', () => {
  it('proyecta un proyecto real del seed con su salud calculada', () => {
    const p = DEMO_PROJECTS[0]
    const v = buildPortalProject(p, DEMO_TASKS, hoy)
    expect(v.id).toBe(p.id)
    expect(['en_tiempo', 'en_riesgo', 'atrasado']).toContain(v.health)
  })

  it('filtra las facturas del cliente indicado', () => {
    const facturasC1 = buildPortalInvoices(DEMO_INVOICES, 'c1', DEMO_PROJECTS)
    expect(facturasC1.length).toBeGreaterThan(0)
    const idsC1 = new Set(DEMO_INVOICES.filter(f => f.client_id === 'c1').map(f => f.id))
    expect(facturasC1.every(f => idsC1.has(f.id))).toBe(true)
  })
})
