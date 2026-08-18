'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import PortalLayout from '@/components/portal/PortalLayout'
import { HealthBadge } from '@/components/portal/HealthBadge'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { Badge } from '@/components/ui/Badge'
import {
  getClientSession, buildPortalProject,
  buildPortalInvoices, buildPortalActivity
} from '@/lib/portal'
import {
  DEMO_CLIENTS, DEMO_PROJECTS, DEMO_TASKS,
  DEMO_INVOICES
} from '@/lib/seed-data'
import { formatCOPShort, formatCOP } from '@/lib/utils'
import type { ClientSession } from '@/types/portal'
import {
  FolderKanban, Receipt, CheckCircle2,
  Clock, ArrowRight, AlertCircle
} from 'lucide-react'

export default function PortalDashboardPage() {
  const router = useRouter()
  const [session, setSession] = useState<ClientSession | null>(null)

  useEffect(() => {
    const s = getClientSession()
    if (!s?.loggedIn) { router.replace('/portal'); return }
    setSession(s)
  }, [router])

  if (!session) return null

  const client   = DEMO_CLIENTS.find(c => c.id === session.clientId)!
  const projects = DEMO_PROJECTS
    .filter(p => p.client_id === session.clientId && p.status !== 'cancelado')
    .map(p => buildPortalProject(p, DEMO_TASKS))

  const invoices  = buildPortalInvoices(DEMO_INVOICES, session.clientId, DEMO_PROJECTS)
  const activity  = buildPortalActivity(DEMO_TASKS, DEMO_INVOICES, session.clientId, DEMO_PROJECTS)

  const activeProjects   = projects.filter(p => p.status === 'en_progreso').length
  const pendingInvoices  = invoices.filter(f => ['enviada', 'vencida'].includes(f.status))
  const totalPending     = pendingInvoices.reduce((a, f) => a + f.total, 0)
  const reviewTasks      = DEMO_TASKS.filter(t =>
    t.status === 'revision' &&
    DEMO_PROJECTS.find(p => p.id === t.project_id && p.client_id === session.clientId)
  )

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Buenos días' : hour < 18 ? 'Buenas tardes' : 'Buenas noches'
  const firstName = session.clientName.split(' ')[0]

  return (
    <PortalLayout>
      {/* Greeting */}
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
          {greeting}, {firstName} 👋
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          {session.clientCompany} · Aquí está el resumen de tus proyectos
        </p>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 gap-3 mb-8 sm:grid-cols-3 sm:gap-4">
        {[
          {
            label: 'Proyectos activos',
            value: activeProjects,
            sub: 'en desarrollo',
            icon: FolderKanban,
            color: 'text-blue-600',
            bg: 'bg-blue-50',
          },
          {
            label: 'Por revisar',
            value: reviewTasks.length,
            sub: 'entregables pendientes',
            icon: CheckCircle2,
            color: reviewTasks.length > 0 ? 'text-yellow-600' : 'text-gray-400',
            bg: reviewTasks.length > 0 ? 'bg-yellow-50' : 'bg-gray-50',
          },
          {
            label: 'Facturas pendientes',
            value: pendingInvoices.length > 0 ? formatCOPShort(totalPending) : '$0',
            sub: `${pendingInvoices.length} factura${pendingInvoices.length !== 1 ? 's' : ''} por pagar`,
            icon: Receipt,
            color: pendingInvoices.length > 0 ? 'text-red-600' : 'text-gray-400',
            bg: pendingInvoices.length > 0 ? 'bg-red-50' : 'bg-gray-50',
          },
        ].map(k => {
          const Icon = k.icon
          return (
            <div key={k.label} className="bg-white border border-gray-200 rounded-xl p-5">
              <div className={`w-9 h-9 ${k.bg} rounded-xl flex items-center justify-center mb-4`}>
                <Icon size={17} className={k.color} />
              </div>
              <div className="text-2xl font-extrabold text-gray-900">{k.value}</div>
              <div className="text-xs text-gray-500 mt-1">{k.label}</div>
              <div className={`text-[11px] font-semibold mt-0.5 ${k.color}`}>{k.sub}</div>
            </div>
          )
        })}
      </div>

      {/* Alert: tasks pending review */}
      {reviewTasks.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6 flex items-start gap-3">
          <AlertCircle size={18} className="text-yellow-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-bold text-yellow-800">
              Tienes {reviewTasks.length} entregable{reviewTasks.length > 1 ? 's' : ''} esperando tu aprobación
            </p>
            <p className="text-xs text-yellow-600 mt-0.5">
              Tu revisión es necesaria para continuar con el proyecto.
            </p>
          </div>
          <Link
            href="/portal/projects"
            className="text-xs font-bold text-yellow-700 hover:text-yellow-900 whitespace-nowrap flex items-center gap-1"
          >
            Revisar <ArrowRight size={12} />
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[3fr_2fr]">
        {/* Projects */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-900">Tus proyectos</h2>
            <Link href="/portal/projects" className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1">
              Ver todos <ArrowRight size={12} />
            </Link>
          </div>
          <div className="space-y-3">
            {projects.length === 0 && (
              <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
                <p className="text-sm text-gray-400">No hay proyectos activos actualmente.</p>
              </div>
            )}
            {projects.map(p => (
              <Link
                key={p.id}
                href={`/portal/projects?id=${p.id}`}
                className="bg-white border border-gray-200 rounded-xl p-5 block hover:border-blue-200 hover:shadow-sm transition-all group"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1 min-w-0 mr-3">
                    <div className="font-bold text-gray-900 text-sm group-hover:text-blue-600 transition-colors">
                      {p.name}
                    </div>
                    {p.due_date && (
                      <div className="text-xs text-gray-400 mt-0.5 flex items-center gap-1">
                        <Clock size={10} />
                        Entrega: {p.due_date}
                      </div>
                    )}
                  </div>
                  <HealthBadge health={p.health} />
                </div>

                <div className="mb-2">
                  <div className="flex justify-between mb-1.5">
                    <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">
                      Progreso general
                    </span>
                    <span className="text-[10px] font-extrabold text-gray-700">{p.progress}%</span>
                  </div>
                  <ProgressBar value={p.progress} />
                </div>

                <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-50">
                  <span className="text-[10px] text-gray-400">
                    {p.doneTasks} de {p.totalTasks} tareas completadas
                  </span>
                  <Badge status={p.status} />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Activity + Invoices */}
        <div className="space-y-4">
          {/* Pending invoices alert */}
          {pendingInvoices.length > 0 && (
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-sm text-gray-900">Facturas pendientes</h3>
                <Link href="/portal/invoices" className="text-xs text-blue-600 font-semibold">
                  Ver todas
                </Link>
              </div>
              {pendingInvoices.slice(0, 3).map(f => (
                <div
                  key={f.id}
                  className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0"
                >
                  <div>
                    <div className="text-xs font-bold text-gray-700 font-mono">{f.invoice_number}</div>
                    <div className="text-[10px] text-gray-400">{f.due_date ? `Vence: ${f.due_date}` : ''}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-extrabold text-gray-900">{formatCOPShort(f.total)}</div>
                    <Badge status={f.status} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Activity feed */}
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="font-bold text-sm text-gray-900 mb-4">Actividad reciente</h3>
            {activity.length === 0 && (
              <p className="text-xs text-gray-400">Sin actividad reciente.</p>
            )}
            <div className="space-y-3">
              {activity.map(a => (
                <div key={a.id} className="flex gap-2.5 items-start">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    a.type === 'invoice_sent' ? 'bg-blue-100' :
                    a.type === 'task_moved'   ? 'bg-yellow-100' :
                    a.type === 'approval'     ? 'bg-green-100' : 'bg-gray-100'
                  }`}>
                    {a.type === 'invoice_sent' && <Receipt size={10} className="text-blue-600" />}
                    {a.type === 'task_moved'   && <Clock size={10} className="text-yellow-600" />}
                    {a.type === 'approval'     && <CheckCircle2 size={10} className="text-green-600" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-700 leading-relaxed">{a.description}</p>
                    {a.projectName && (
                      <p className="text-[10px] text-gray-400 mt-0.5">{a.projectName}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PortalLayout>
  )
}
