import type { Client, Project, Task, Invoice } from '@/types'
import type {
  ProjectWithHealth, ProjectHealth, ClientSession,
  PortalInvoice, PortalActivity, TaskApproval
} from '@/types/portal'

// ─── Session helpers ──────────────────────────────────────────────────────────

const SESSION_KEY = 'flowbill_client_session'

export function getClientSession(): ClientSession | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    if (!raw) return null
    return JSON.parse(raw) as ClientSession
  } catch {
    return null
  }
}

export function setClientSession(session: ClientSession): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  // Also set a cookie for middleware
  const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toUTCString()
  document.cookie = `flowbill_portal_session=${session.clientId}; path=/portal; expires=${expires}; SameSite=Lax`
}

export function clearClientSession(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(SESSION_KEY)
  document.cookie = 'flowbill_portal_session=; path=/portal; expires=Thu, 01 Jan 1970 00:00:00 GMT'
}

// ─── Approval helpers ─────────────────────────────────────────────────────────

const APPROVALS_KEY = 'flowbill_approvals'
const COMMENTS_KEY  = 'flowbill_comments'

export function getApprovals(): TaskApproval[] {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(localStorage.getItem(APPROVALS_KEY) ?? '[]')
  } catch { return [] }
}

export function saveApproval(approval: TaskApproval): void {
  const existing = getApprovals().filter(a => a.taskId !== approval.taskId)
  localStorage.setItem(APPROVALS_KEY, JSON.stringify([...existing, approval]))
}

export function getComments(taskId: string) {
  if (typeof window === 'undefined') return []
  try {
    const all = JSON.parse(localStorage.getItem(COMMENTS_KEY) ?? '[]')
    return all.filter((c: any) => c.taskId === taskId)
  } catch { return [] }
}

export function saveComment(comment: {
  id: string; taskId: string; clientId: string
  clientName: string; content: string; createdAt: string
}): void {
  const all = typeof window !== 'undefined'
    ? JSON.parse(localStorage.getItem(COMMENTS_KEY) ?? '[]')
    : []
  localStorage.setItem(COMMENTS_KEY, JSON.stringify([...all, comment]))
}

// ─── Project health calculator ────────────────────────────────────────────────

export function calcHealth(
  tasks: Task[],
  project: Project,
  today = new Date().toISOString().slice(0, 10)
): ProjectHealth {
  const projectTasks = tasks.filter(t => t.project_id === project.id)
  const overdue = projectTasks.filter(
    t => t.status !== 'listo' && (t.due_date ?? '') < today
  ).length

  // Project due date passed and not completed
  if (project.due_date && project.due_date < today && project.status !== 'completado') {
    return 'atrasado'
  }
  // More than 20% of tasks are overdue
  if (projectTasks.length > 0 && overdue / projectTasks.length > 0.2) {
    return 'en_riesgo'
  }
  // Any overdue tasks at all
  if (overdue > 0) return 'en_riesgo'

  return 'en_tiempo'
}

export const HEALTH_CONFIG: Record<ProjectHealth, {
  label: string; emoji: string
  bg: string; text: string; border: string; dot: string
}> = {
  en_tiempo: {
    label: 'En tiempo',   emoji: '🟢',
    bg: 'bg-green-50',    text: 'text-green-700',
    border: 'border-green-200', dot: 'bg-green-500',
  },
  en_riesgo: {
    label: 'En riesgo',   emoji: '🟡',
    bg: 'bg-yellow-50',   text: 'text-yellow-700',
    border: 'border-yellow-200', dot: 'bg-yellow-500',
  },
  atrasado: {
    label: 'Atrasado',    emoji: '🔴',
    bg: 'bg-red-50',      text: 'text-red-700',
    border: 'border-red-200', dot: 'bg-red-500',
  },
}

// ─── Build enriched project data for portal ───────────────────────────────────

export function buildPortalProject(
  project: Project,
  tasks: Task[],
  today = new Date().toISOString().slice(0, 10)
): ProjectWithHealth {
  const pt = tasks.filter(t => t.project_id === project.id)
  const done = pt.filter(t => t.status === 'listo').length
  const overdue = pt.filter(t => t.status !== 'listo' && (t.due_date ?? '') < today).length
  const progress = pt.length === 0 ? 0 : Math.round(done / pt.length * 100)
  const health = calcHealth(tasks, project, today)

  return {
    id: project.id,
    name: project.name,
    description: project.description,
    status: project.status,
    start_date: project.start_date,
    due_date: project.due_date,
    budget: project.budget,
    progress,
    totalTasks: pt.length,
    doneTasks: done,
    overdueTasks: overdue,
    health,
    client_id: project.client_id,
  }
}

// ─── Build portal invoices ────────────────────────────────────────────────────

export function buildPortalInvoices(
  invoices: Invoice[],
  clientId: string,
  projects: Project[]
): PortalInvoice[] {
  return invoices
    .filter(f => f.client_id === clientId)
    .map(f => ({
      id: f.id,
      invoice_number: f.invoice_number,
      project_id: f.project_id,
      projectName: projects.find(p => p.id === f.project_id)?.name,
      status: f.status,
      issue_date: f.issue_date,
      due_date: f.due_date,
      subtotal: f.subtotal,
      tax_amount: f.tax_amount,
      total: f.total,
      notes: f.notes,
    }))
}

// ─── Build portal activity feed ───────────────────────────────────────────────

export function buildPortalActivity(
  tasks: Task[],
  invoices: Invoice[],
  clientId: string,
  projects: Project[]
): PortalActivity[] {
  const activities: PortalActivity[] = []

  // Tasks moved to revision (visible to client)
  const revisionTasks = tasks.filter(
    t => t.status === 'revision' &&
    projects.find(p => p.id === t.project_id && p.client_id === clientId)
  )
  revisionTasks.forEach(t => {
    const proj = projects.find(p => p.id === t.project_id)
    activities.push({
      id: `task-${t.id}`,
      type: 'task_moved',
      description: `"${t.title}" está listo para tu revisión`,
      date: t.updated_at ?? t.created_at ?? '',
      projectName: proj?.name,
    })
  })

  // Sent/overdue invoices for this client
  invoices
    .filter(f => f.client_id === clientId && ['enviada', 'vencida'].includes(f.status))
    .forEach(f => {
      activities.push({
        id: `inv-${f.id}`,
        type: 'invoice_sent',
        description: `Factura ${f.invoice_number} disponible por ${new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(f.total)}`,
        date: f.issue_date,
      })
    })

  return activities.sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8)
}

// ─── Demo client credentials ──────────────────────────────────────────────────
// Maps client email → client id for demo login
export const PORTAL_DEMO_CREDENTIALS: Record<string, { clientId: string; password: string }> = {
  'agomez@horizonte.com.co':   { clientId: 'c1', password: 'cliente123' },
  'mherrera@novamar.co':       { clientId: 'c2', password: 'cliente123' },
  'jrios@tecnovalle.co':       { clientId: 'c3', password: 'cliente123' },
  'scastro@invandinas.com':    { clientId: 'c4', password: 'cliente123' },
  'lvargas@santarosa.med.co':  { clientId: 'c5', password: 'cliente123' },
  'pjimenez@modaurbana.co':    { clientId: 'c6', password: 'cliente123' },
  'rpena@agroexport.co':       { clientId: 'c7', password: 'cliente123' },
  'creyes@reyesasoc.com':      { clientId: 'c8', password: 'cliente123' },
}
