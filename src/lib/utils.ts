import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { ClientStatus, ProjectStatus, TaskStatus, TaskPriority, InvoiceStatus } from '@/types'

// ─── Tailwind class merger ────────────────────────────────────────────────────
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// ─── Currency formatting ──────────────────────────────────────────────────────
export const formatCOP = (n: number) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(n)

export const formatCOPShort = (n: number): string => {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `$${Math.round(n / 1_000)}K`
  return `$${n}`
}

// ─── Date helpers ─────────────────────────────────────────────────────────────
export const today = () => new Date().toISOString().slice(0, 10)

export const isOverdue = (dueDate?: string, status?: string): boolean => {
  if (!dueDate || status === 'listo' || status === 'completado' || status === 'pagada') return false
  return dueDate < today()
}

// ─── Status display maps ──────────────────────────────────────────────────────
export const STATUS_LABELS: Record<string, string> = {
  propuesta: 'Propuesta',
  en_progreso: 'En Progreso',
  revision: 'En Revisión',
  completado: 'Completado',
  cancelado: 'Cancelado',
  activo: 'Activo',
  inactivo: 'Inactivo',
  prospecto: 'Prospecto',
  borrador: 'Borrador',
  enviada: 'Enviada',
  pagada: 'Pagada',
  vencida: 'Vencida',
  por_hacer: 'Por Hacer',
  listo: 'Listo',
  baja: 'Baja',
  media: 'Media',
  alta: 'Alta',
  urgente: 'Urgente',
}

type StatusStyle = { bg: string; text: string; dot: string }

export const STATUS_STYLES: Record<string, StatusStyle> = {
  propuesta:   { bg: 'bg-gray-100',   text: 'text-gray-700',  dot: 'bg-gray-400'  },
  en_progreso: { bg: 'bg-blue-100',   text: 'text-blue-700',  dot: 'bg-blue-500'  },
  revision:    { bg: 'bg-yellow-100', text: 'text-yellow-800',dot: 'bg-yellow-500'},
  completado:  { bg: 'bg-green-100',  text: 'text-green-700', dot: 'bg-green-500' },
  cancelado:   { bg: 'bg-red-100',    text: 'text-red-700',   dot: 'bg-red-500'   },
  activo:      { bg: 'bg-green-100',  text: 'text-green-700', dot: 'bg-green-500' },
  inactivo:    { bg: 'bg-gray-100',   text: 'text-gray-600',  dot: 'bg-gray-400'  },
  prospecto:   { bg: 'bg-purple-100', text: 'text-purple-700',dot: 'bg-purple-500'},
  borrador:    { bg: 'bg-gray-100',   text: 'text-gray-600',  dot: 'bg-gray-400'  },
  enviada:     { bg: 'bg-blue-100',   text: 'text-blue-700',  dot: 'bg-blue-500'  },
  pagada:      { bg: 'bg-green-100',  text: 'text-green-700', dot: 'bg-green-500' },
  vencida:     { bg: 'bg-red-100',    text: 'text-red-700',   dot: 'bg-red-500'   },
  por_hacer:   { bg: 'bg-gray-100',   text: 'text-gray-600',  dot: 'bg-gray-400'  },
  listo:       { bg: 'bg-green-100',  text: 'text-green-700', dot: 'bg-green-500' },
}

export const PRIORITY_COLORS: Record<TaskPriority, string> = {
  baja:    'bg-gray-300',
  media:   'bg-yellow-400',
  alta:    'bg-blue-500',
  urgente: 'bg-red-500',
}

// ─── Avatar initials ──────────────────────────────────────────────────────────
export const getInitials = (name: string): string => {
  const parts = name.trim().split(' ')
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase()
  return name.slice(0, 2).toUpperCase()
}

export const AVATAR_COLORS = [
  'bg-blue-500',
  'bg-purple-500',
  'bg-green-500',
  'bg-yellow-500',
  'bg-red-500',
  'bg-pink-500',
  'bg-indigo-500',
]

export const getAvatarColor = (id: string): string => {
  const idx = id.charCodeAt(id.length - 1) % AVATAR_COLORS.length
  return AVATAR_COLORS[idx]
}

// ─── Invoice number generator ─────────────────────────────────────────────────
export const generateInvoiceNumber = (count: number): string => {
  const year = new Date().getFullYear()
  return `FAC-${year}-${String(count + 1).padStart(3, '0')}`
}

// ─── Progress calculator ──────────────────────────────────────────────────────
export const calculateProgress = (total: number, done: number): number => {
  if (total === 0) return 0
  return Math.round((done / total) * 100)
}

// ─── IVA calculator ───────────────────────────────────────────────────────────
export const calculateInvoiceTotals = (
  items: { quantity: number; unit_price: number }[],
  taxRate = 19
) => {
  const subtotal = items.reduce((sum, it) => sum + it.quantity * it.unit_price, 0)
  const tax_amount = Math.round(subtotal * taxRate / 100)
  const total = subtotal + tax_amount
  return { subtotal, tax_amount, total }
}
