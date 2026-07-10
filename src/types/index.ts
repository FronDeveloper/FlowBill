// ─── Core entity types ────────────────────────────────────────────────────────

export type ClientStatus = 'activo' | 'inactivo' | 'prospecto'
export type ProjectStatus = 'propuesta' | 'en_progreso' | 'revision' | 'completado' | 'cancelado'
export type TaskStatus = 'por_hacer' | 'en_progreso' | 'revision' | 'listo'
export type TaskPriority = 'baja' | 'media' | 'alta' | 'urgente'
export type InvoiceStatus = 'borrador' | 'enviada' | 'pagada' | 'vencida'
export type UserRole = 'admin' | 'colaborador'

export interface Client {
  id: string
  name: string
  company: string
  email: string
  phone: string
  city: string
  address?: string
  nit: string
  status: ClientStatus
  notes?: string
  created_by?: string
  created_at?: string
  updated_at?: string
}

export interface Project {
  id: string
  client_id: string
  name: string
  description?: string
  status: ProjectStatus
  start_date?: string
  due_date?: string
  budget: number
  currency?: string
  preview_url?: string        // URL del proyecto en vivo / staging
  created_by?: string
  created_at?: string
  updated_at?: string
  // Joins
  client?: Client
}

export interface Task {
  id: string
  project_id: string
  title: string
  description?: string
  status: TaskStatus
  priority: TaskPriority
  assigned_to?: string
  due_date?: string
  preview_url?: string        // URL del entregable: Figma, Vercel preview, Drive, etc.
  position?: number
  created_by?: string
  created_at?: string
  updated_at?: string
  // Joins
  assignee?: Profile
}

export interface Invoice {
  id: string
  invoice_number: string
  project_id?: string
  client_id: string
  status: InvoiceStatus
  issue_date: string
  due_date?: string
  subtotal: number
  tax_rate: number
  tax_amount: number
  total: number
  notes?: string
  sent_at?: string
  paid_at?: string
  created_by?: string
  created_at?: string
  updated_at?: string
  // Joins
  client?: Client
  project?: Project
  items?: InvoiceItem[]
}

export interface InvoiceItem {
  id: string
  invoice_id: string
  description: string
  quantity: number
  unit_price: number
  subtotal: number
  position?: number
  created_at?: string
}

export interface Profile {
  id: string
  full_name: string
  email: string
  role: UserRole
  avatar_url?: string
  phone?: string
  active?: boolean
  initials?: string
  created_at?: string
}

export interface CompanySettings {
  id: string
  name: string
  nit: string
  email?: string
  phone?: string
  address?: string
  city?: string
  country?: string
  logo_url?: string
  website?: string
  invoice_notes?: string
  tax_rate: number
  currency?: string
}

export interface ActivityLog {
  id: string
  profile_id?: string
  entity_type?: string
  entity_id?: string
  action?: string
  description?: string
  metadata?: Record<string, unknown>
  created_at?: string
  profile?: Profile
}

// ─── Form types ───────────────────────────────────────────────────────────────

export interface ClientForm {
  id?: string
  name: string
  company: string
  email: string
  phone: string
  city: string
  address?: string
  nit: string
  status: ClientStatus
  notes?: string
}

export interface ProjectForm {
  id?: string
  client_id: string
  name: string
  description?: string
  status: ProjectStatus
  start_date?: string
  due_date?: string
  budget: string
  preview_url?: string
}

export interface TaskForm {
  id?: string
  project_id: string
  title: string
  description?: string
  status: TaskStatus
  priority: TaskPriority
  assigned_to?: string
  due_date?: string
  preview_url?: string
}

export interface InvoiceItemForm {
  id?: string
  description: string
  quantity: number
  unit_price: number
}

export interface InvoiceForm {
  id?: string
  invoice_number: string
  client_id: string
  project_id?: string
  status: InvoiceStatus
  issue_date: string
  due_date?: string
  notes?: string
  items: InvoiceItemForm[]
}

// ─── Dashboard KPI types ──────────────────────────────────────────────────────

export interface DashboardKPIs {
  activeProjects: number
  monthRevenue: number
  pendingInvoices: number
  overdueTasks: number
}

export interface MonthlyRevenue {
  month: string
  pagado: number
  pendiente: number
}