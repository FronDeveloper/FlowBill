import { describe, it, expect } from 'vitest'
import {
  buildPortalActivity,
  buildPortalInvoices,
  buildPortalProject,
  calcHealth,
  clearClientSession,
  getApprovals,
  getClientSession,
  getComments,
  saveApproval,
  saveComment,
  setClientSession,
  PORTAL_DEMO_CREDENTIALS,
} from './portal'
import { DEMO_CLIENTS, DEMO_INVOICES, DEMO_PROJECTS, DEMO_TASKS } from './seed-data'
import type { Project, Task } from '@/types'

const TODAY = '2026-06-15'

const project = (over: Partial<Project> = {}): Project => ({
  id: 'p-test',
  client_id: 'c-test',
  name: 'Proyecto de prueba',
  status: 'en_progreso',
  budget: 1_000_000,
  due_date: '2026-12-31',
  ...over,
})

const task = (over: Partial<Task> = {}): Task => ({
  id: 't-' + Math.random().toString(36).slice(2, 7),
  project_id: 'p-test',
  title: 'Tarea',
  status: 'en_progreso',
  priority: 'media',
  due_date: '2026-12-31',
  ...over,
})

describe('calcHealth — salud del proyecto (regla de negocio del portal)', () => {
  it('en_tiempo: sin tareas vencidas y proyecto vigente', () => {
    expect(calcHealth([task(), task()], project(), TODAY)).toBe('en_tiempo')
  })

  it('atrasado: la fecha del proyecto ya pasó y no está completado', () => {
    expect(calcHealth([task()], project({ due_date: '2026-06-01' }), TODAY)).toBe('atrasado')
  })

  it('no marca atrasado un proyecto completado aunque su fecha haya pasado', () => {
    const p = project({ due_date: '2026-06-01', status: 'completado' })
    expect(calcHealth([task({ status: 'listo', due_date: '2026-06-01' })], p, TODAY)).toBe('en_tiempo')
  })

  it('en_riesgo: hay al menos una tarea vencida sin terminar', () => {
    const tasks = [task({ due_date: '2026-06-10' }), task(), task(), task(), task(), task()]
    expect(calcHealth(tasks, project(), TODAY)).toBe('en_riesgo')
  })

  it('las tareas "listo" no cuentan como vencidas', () => {
    const tasks = [task({ status: 'listo', due_date: '2026-01-01' })]
    expect(calcHealth(tasks, project(), TODAY)).toBe('en_tiempo')
  })

  it('ignora tareas de otros proyectos', () => {
    const tasks = [task({ project_id: 'otro', due_date: '2020-01-01' })]
    expect(calcHealth(tasks, project(), TODAY)).toBe('en_tiempo')
  })
})

describe('buildPortalProject — progreso y contadores', () => {
  it('calcula avance, tareas hechas y vencidas', () => {
    const tasks = [
      task({ status: 'listo' }),
      task({ status: 'listo' }),
      task({ status: 'en_progreso', due_date: '2026-06-01' }),
      task({ status: 'por_hacer' }),
    ]
    const r = buildPortalProject(project(), tasks, TODAY)
    expect(r.totalTasks).toBe(4)
    expect(r.doneTasks).toBe(2)
    expect(r.overdueTasks).toBe(1)
    expect(r.progress).toBe(50)
    expect(r.health).toBe('en_riesgo')
  })

  it('progreso 0 cuando el proyecto no tiene tareas', () => {
    expect(buildPortalProject(project(), [], TODAY).progress).toBe(0)
  })
})

describe('buildPortalInvoices — aislamiento por cliente', () => {
  it('solo devuelve las facturas del cliente indicado', () => {
    const c1 = buildPortalInvoices(DEMO_INVOICES, 'c1', DEMO_PROJECTS)
    expect(c1.length).toBeGreaterThan(0)
    const ids = new Set(DEMO_INVOICES.filter(f => f.client_id === 'c1').map(f => f.id))
    expect(c1.every(f => ids.has(f.id))).toBe(true)
  })

  it('un cliente inexistente no ve ninguna factura', () => {
    expect(buildPortalInvoices(DEMO_INVOICES, 'no-existe', DEMO_PROJECTS)).toEqual([])
  })
})

describe('buildPortalActivity', () => {
  it('limita el feed a 8 eventos y lo ordena del más reciente al más antiguo', () => {
    for (const c of DEMO_CLIENTS) {
      const feed = buildPortalActivity(DEMO_TASKS, DEMO_INVOICES, c.id, DEMO_PROJECTS)
      expect(feed.length).toBeLessThanOrEqual(8)
      const dates = feed.map(a => a.date)
      expect([...dates].sort().reverse()).toEqual(dates)
    }
  })
})

describe('sesión del portal (localStorage + cookie)', () => {
  const session = {
    clientId: 'c1', clientName: 'Andrés', clientCompany: 'Horizonte',
    email: 'agomez@horizonte.com.co', loggedIn: true,
  }

  it('sin sesión devuelve null', () => {
    expect(getClientSession()).toBeNull()
  })

  it('guarda, recupera y cierra la sesión', () => {
    setClientSession(session)
    expect(getClientSession()).toEqual(session)
    clearClientSession()
    expect(getClientSession()).toBeNull()
  })

  it('tolera JSON corrupto sin lanzar excepción', () => {
    localStorage.setItem('flowbill_client_session', '{no-es-json')
    expect(getClientSession()).toBeNull()
  })
})

describe('aprobaciones y comentarios del portal (CU-04)', () => {
  const approval = (status: 'aprobado' | 'rechazado', id = 'a1') => ({
    id, taskId: 't1', projectId: 'p1', clientId: 'c1',
    status, createdAt: '2026-06-15T10:00:00Z',
  })

  it('guarda una aprobación y la recupera', () => {
    saveApproval(approval('aprobado'))
    expect(getApprovals()).toHaveLength(1)
    expect(getApprovals()[0].status).toBe('aprobado')
  })

  it('una nueva decisión sobre la misma tarea reemplaza la anterior', () => {
    saveApproval(approval('rechazado', 'a1'))
    saveApproval(approval('aprobado', 'a2'))
    const all = getApprovals()
    expect(all).toHaveLength(1)
    expect(all[0].id).toBe('a2')
    expect(all[0].status).toBe('aprobado')
  })

  it('los comentarios se filtran por tarea', () => {
    const base = { clientId: 'c1', clientName: 'Andrés', createdAt: '2026-06-15T10:00:00Z' }
    saveComment({ id: 'm1', taskId: 't1', content: 'Cambiar el color', ...base })
    saveComment({ id: 'm2', taskId: 't2', content: 'Otra tarea', ...base })
    expect(getComments('t1')).toHaveLength(1)
    expect(getComments('t1')[0].content).toBe('Cambiar el color')
    expect(getComments('sin-comentarios')).toEqual([])
  })
})

describe('credenciales demo del portal', () => {
  it('cada cuenta apunta a un cliente que existe en los datos demo', () => {
    const ids = new Set(DEMO_CLIENTS.map(c => c.id))
    for (const [email, cred] of Object.entries(PORTAL_DEMO_CREDENTIALS)) {
      expect(ids.has(cred.clientId), `${email} -> ${cred.clientId}`).toBe(true)
    }
  })
})
