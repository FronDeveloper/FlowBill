// ─── Portal-specific types ────────────────────────────────────────────────────

export interface ClientSession {
  clientId: string
  clientName: string
  clientCompany: string
  email: string
  loggedIn: boolean
}

export type ProjectHealth = 'en_tiempo' | 'en_riesgo' | 'atrasado'

export interface ProjectWithHealth {
  id: string
  name: string
  description?: string
  status: string
  start_date?: string
  due_date?: string
  budget: number
  progress: number
  totalTasks: number
  doneTasks: number
  overdueTasks: number
  health: ProjectHealth
  client_id: string
}

export type ApprovalStatus = 'pendiente' | 'aprobado' | 'rechazado'

export interface TaskApproval {
  id: string
  taskId: string
  projectId: string
  clientId: string
  status: ApprovalStatus
  comment?: string
  createdAt: string
}

export interface PortalComment {
  id: string
  taskId: string
  clientId: string
  clientName: string
  content: string
  createdAt: string
}

export interface PortalInvoice {
  id: string
  invoice_number: string
  project_id?: string
  projectName?: string
  status: string
  issue_date: string
  due_date?: string
  subtotal: number
  tax_amount: number
  total: number
  notes?: string
}

export interface PortalActivity {
  id: string | number
  type: 'task_moved' | 'invoice_sent' | 'approval' | 'comment'
  description: string
  date: string
  projectName?: string
}
