'use client'

import Link from 'next/link'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts'
import { Badge } from '@/components/ui/Badge'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { Avatar } from '@/components/ui/Avatar'
import AppLayout from '@/components/layout/AppLayout'
import {
  DEMO_CLIENTS, DEMO_PROJECTS, DEMO_TASKS,
  DEMO_INVOICES, MONTHLY_REVENUE, DEMO_ACTIVITY, DEMO_TEAM
} from '@/lib/seed-data'
import { formatCOP, formatCOPShort, calculateProgress } from '@/lib/utils'
import { FolderKanban, DollarSign, FileText, Clock } from 'lucide-react'

function getProjectProgress(projectId: string) {
  const tasks = DEMO_TASKS.filter(t => t.project_id === projectId)
  const done = tasks.filter(t => t.status === 'listo').length
  return calculateProgress(tasks.length, done)
}

// ─── Helpers de fecha dinámica ────────────────────────────────────────────
const MESES_ES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
]

function getMesActualLabel(): string {
  const now = new Date()
  return `${MESES_ES[now.getMonth()]} ${now.getFullYear()}`
}

function getFechaInicioMesActual(): string {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), 1).toISOString().slice(0, 10)
}

function getFechaHoy(): string {
  return new Date().toISOString().slice(0, 10)
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-md text-xs">
      <p className="font-bold text-gray-700 mb-1">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color }}>{p.name}: {formatCOPShort(p.value)}</p>
      ))}
    </div>
  )
}

export default function DashboardPage() {
  // ─── Fechas dinámicas (no más "abril 2025" hardcodeado) ────────────────
  const fechaInicioMes = getFechaInicioMesActual()
  const fechaHoy = getFechaHoy()
  const mesActualLabel = getMesActualLabel()

  const activeProjects = DEMO_PROJECTS.filter(p => p.status === 'en_progreso').length
  const monthRevenue = DEMO_INVOICES
    .filter(f => f.status === 'pagada' && f.issue_date >= fechaInicioMes)
    .reduce((a, f) => a + f.total, 0)
  const pendingInvoices = DEMO_INVOICES.filter(f => ['enviada', 'vencida'].includes(f.status)).length
  const overdueTasks = DEMO_TASKS.filter(t => t.status !== 'listo' && (t.due_date ?? '') < fechaHoy).length

  const kpis = [
    { label: 'Proyectos activos',    value: activeProjects,          sub: 'en progreso',      icon: FolderKanban, color: 'text-blue-600',   bg: 'bg-blue-50' },
    { label: 'Ingresos del mes',     value: formatCOPShort(monthRevenue), sub: mesActualLabel, icon: DollarSign,   color: 'text-green-600',  bg: 'bg-green-50' },
    { label: 'Facturas pendientes',  value: pendingInvoices,         sub: 'por cobrar',        icon: FileText,     color: 'text-yellow-600', bg: 'bg-yellow-50' },
    { label: 'Tareas vencidas',      value: overdueTasks,            sub: 'requieren atención',icon: Clock,        color: 'text-red-600',    bg: 'bg-red-50' },
  ]

  const recentProjects = DEMO_PROJECTS.filter(p => p.status !== 'cancelado').slice(0, 6)

  return (
    <AppLayout>
      <div className="p-4 sm:p-8 max-w-[1200px]">
        {/* Header */}
        <div className="mb-7">
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">FlowBill Agency SAS · Resumen general</p>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-7 sm:grid-cols-4">
          {kpis.map((k) => {
            const Icon = k.icon
            return (
              <div key={k.label} className="card p-5">
                <div className={`w-10 h-10 rounded-xl ${k.bg} flex items-center justify-center mb-4`}>
                  <Icon size={20} className={k.color} />
                </div>
                <div className="text-3xl font-extrabold text-gray-900 tracking-tight">{k.value}</div>
                <div className="text-xs text-gray-500 mt-1">{k.label}</div>
                <div className={`text-xs font-semibold mt-1 ${k.color}`}>{k.sub}</div>
              </div>
            )
          })}
        </div>

        {/* Chart + Activity */}
        <div className="grid grid-cols-1 gap-5 mb-5 lg:grid-cols-[2fr_1fr]">
          {/* Revenue chart */}
          <div className="card p-6">
            <div className="mb-5">
              <h3 className="font-bold text-gray-900 text-sm">Ingresos últimos 6 meses</h3>
              <p className="text-xs text-gray-400 mt-0.5">Pagado vs pendiente (COP)</p>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={MONTHLY_REVENUE}>
                <defs>
                  <linearGradient id="gPagado" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity={0.15} />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gPendiente" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#d97706" stopOpacity={0.15} />
                    <stop offset="100%" stopColor="#d97706" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={formatCOPShort} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="pagado"    name="Pagado"    stroke="#2563eb" fill="url(#gPagado)"    strokeWidth={2.5} />
                <Area type="monotone" dataKey="pendiente" name="Pendiente" stroke="#d97706" fill="url(#gPendiente)" strokeWidth={2} strokeDasharray="4 2" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Activity */}
          <div className="card p-6">
            <h3 className="font-bold text-gray-900 text-sm mb-4">Actividad reciente</h3>
            <div className="space-y-3">
              {DEMO_ACTIVITY.map(a => {
                const user = DEMO_TEAM.find(u => u.id === a.user)
                return (
                  <div key={a.id} className="flex gap-2.5 items-start">
                    <Avatar user={user} size={26} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-700 leading-relaxed">{a.action}</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">{a.time}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Recent projects */}
        <div className="card">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h3 className="font-bold text-gray-900 text-sm">Proyectos recientes</h3>
            <Link href="/projects" className="text-xs font-semibold text-blue-600 hover:text-blue-700">
              Ver todos →
            </Link>
          </div>
          <div>
            {recentProjects.map((p, i) => {
              const client = DEMO_CLIENTS.find(c => c.id === p.client_id)
              const progress = getProjectProgress(p.id)
              return (
                <div
                  key={p.id}
                  className={`flex items-center gap-4 px-6 py-3.5 ${i < recentProjects.length - 1 ? 'border-b border-gray-50' : ''}`}
                >
                  <div className="flex-[0_0_200px] min-w-0">
                    <div className="text-sm font-bold text-gray-800 truncate">{p.name}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{client?.company}</div>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="text-xs text-gray-500">Progreso</span>
                      <span className="text-xs font-bold text-gray-700">{progress}%</span>
                    </div>
                    <ProgressBar value={progress} />
                  </div>
                  <div className="flex-[0_0_110px] text-right">
                    <span className="text-xs font-bold text-gray-700">{formatCOPShort(p.budget)}</span>
                  </div>
                  <div className="flex-[0_0_100px] text-right">
                    <Badge status={p.status} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
