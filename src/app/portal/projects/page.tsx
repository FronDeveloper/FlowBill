'use client'

import { useEffect, useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import PortalLayout from '@/components/portal/PortalLayout'
import { HealthBadge } from '@/components/portal/HealthBadge'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { Badge } from '@/components/ui/Badge'
import {
  getClientSession, buildPortalProject,
  getApprovals, saveApproval, getComments, saveComment
} from '@/lib/portal'
import { DEMO_PROJECTS, DEMO_TASKS, DEMO_TEAM } from '@/lib/seed-data'
import { STATUS_LABELS, PRIORITY_COLORS } from '@/lib/utils'
import type { ClientSession, ProjectWithHealth, TaskApproval } from '@/types/portal'
import type { Task } from '@/types'
import {
  CheckCircle2, XCircle, Clock, ChevronRight,
  MessageSquare, Send, User, ArrowLeft,
  ExternalLink, Eye, Monitor
} from 'lucide-react'

// ─── Preview link button ──────────────────────────────────────────────────────
function PreviewButton({
  url,
  label = 'Ver entregable',
  variant = 'default',
}: {
  url: string
  label?: string
  variant?: 'default' | 'prominent'
}) {
  const isVercel = url.includes('vercel.app')
  const isFigma  = url.includes('figma.com')
  const isDrive  = url.includes('drive.google.com')

  const icon = isFigma ? '🎨' : isVercel ? '🌐' : isDrive ? '📁' : '🔗'
  const hint = isFigma
    ? 'Prototipo Figma'
    : isVercel
    ? 'Sitio en staging'
    : isDrive
    ? 'Carpeta de archivos'
    : 'Ver enlace'

  if (variant === 'prominent') {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-5 py-3 transition-colors group w-full"
      >
        <div className="w-9 h-9 bg-white/20 rounded-lg flex items-center justify-center text-lg flex-shrink-0">
          {icon}
        </div>
        <div className="flex-1">
          <div className="text-sm font-bold">Ver proyecto en vivo</div>
          <div className="text-[10px] text-blue-200">{hint} · Se abre en nueva pestaña</div>
        </div>
        <ExternalLink size={15} className="text-blue-200 group-hover:text-white transition-colors flex-shrink-0" />
      </a>
    )
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors"
    >
      <span>{icon}</span>
      {label}
      <ExternalLink size={11} />
    </a>
  )
}

// ─── Task approval card ───────────────────────────────────────────────────────
function TaskApprovalCard({
  task,
  approval,
  onApprove,
  onReject,
}: {
  task: Task
  approval: TaskApproval | undefined
  onApprove: (taskId: string, comment: string) => void
  onReject:  (taskId: string, comment: string) => void
}) {
  const [comment, setComment]   = useState('')
  const [showForm, setShowForm] = useState(false)
  const [action, setAction]     = useState<'approve' | 'reject' | null>(null)
  const assignee = DEMO_TEAM.find(u => u.id === task.assigned_to)
  const comments = getComments(task.id)

  const handleConfirm = () => {
    if (action === 'approve') onApprove(task.id, comment)
    else if (action === 'reject') onReject(task.id, comment)
    setShowForm(false)
    setComment('')
    setAction(null)
  }

  return (
    <div className={`bg-white border rounded-xl p-5 transition-all ${
      approval?.status === 'aprobado'  ? 'border-green-200 bg-green-50/30' :
      approval?.status === 'rechazado' ? 'border-red-200 bg-red-50/30' :
      'border-gray-200 hover:border-yellow-200'
    }`}>
      {/* Task header */}
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1 min-w-0 mr-3">
          <div className="font-bold text-sm text-gray-900">{task.title}</div>
          {task.description && (
            <p className="text-xs text-gray-500 mt-1 leading-relaxed">{task.description}</p>
          )}
          <div className="flex items-center gap-3 mt-2">
            {assignee && (
              <span className="flex items-center gap-1 text-[10px] text-gray-400">
                <User size={10} /> {assignee.full_name}
              </span>
            )}
            {task.due_date && (
              <span className="flex items-center gap-1 text-[10px] text-gray-400">
                <Clock size={10} /> {task.due_date}
              </span>
            )}
            <span className="flex items-center gap-1 text-[10px]">
              <span className={`w-1.5 h-1.5 rounded-full ${PRIORITY_COLORS[task.priority]}`} />
              <span className="text-gray-400">{STATUS_LABELS[task.priority]}</span>
            </span>
          </div>
        </div>

        {/* Status indicator */}
        {approval?.status === 'aprobado' && (
          <span className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-100 px-2.5 py-1 rounded-full flex-shrink-0">
            <CheckCircle2 size={12} /> Aprobado
          </span>
        )}
        {approval?.status === 'rechazado' && (
          <span className="flex items-center gap-1 text-xs font-bold text-red-600 bg-red-100 px-2.5 py-1 rounded-full flex-shrink-0">
            <XCircle size={12} /> Con cambios
          </span>
        )}
      </div>

      {/* ── Preview URL del entregable ── */}
      {task.preview_url && (
        <div className="mb-3">
          <PreviewButton url={task.preview_url} label="Ver entregable" />
        </div>
      )}

      {/* Prior comment */}
      {approval?.comment && (
        <div className="bg-gray-50 rounded-lg px-3 py-2 mb-3 text-xs text-gray-600 italic border-l-2 border-gray-300">
          Tu comentario: &ldquo;{approval.comment}&rdquo;
        </div>
      )}

      {/* Comments thread */}
      {comments.length > 0 && (
        <div className="space-y-2 mb-3">
          {comments.map((c: any) => (
            <div key={c.id} className="flex gap-2 items-start">
              <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center text-[9px] text-white font-bold flex-shrink-0 mt-0.5">
                {c.clientName.slice(0, 2).toUpperCase()}
              </div>
              <div className="bg-blue-50 rounded-lg px-2.5 py-1.5 flex-1">
                <p className="text-[11px] text-gray-700">{c.content}</p>
                <p className="text-[9px] text-gray-400 mt-0.5">
                  {new Date(c.createdAt).toLocaleDateString('es-CO')}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Action buttons */}
      {!approval && !showForm && (
        <div className="flex gap-2 mt-3">
          <button
            onClick={() => { setAction('approve'); setShowForm(true) }}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-green-600 text-white rounded-lg text-xs font-bold hover:bg-green-700 transition-colors"
          >
            <CheckCircle2 size={13} /> Aprobar
          </button>
          <button
            onClick={() => { setAction('reject'); setShowForm(true) }}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-red-50 text-red-600 border border-red-200 rounded-lg text-xs font-bold hover:bg-red-100 transition-colors"
          >
            <XCircle size={13} /> Solicitar cambios
          </button>
          <button
            onClick={() => { setAction(null); setShowForm(true) }}
            className="px-3 py-2 bg-gray-100 text-gray-600 rounded-lg text-xs font-semibold hover:bg-gray-200 transition-colors"
            title="Comentar"
          >
            <MessageSquare size={13} />
          </button>
        </div>
      )}

      {/* Approved: allow comment */}
      {approval && !showForm && (
        <button
          onClick={() => { setAction(null); setShowForm(true) }}
          className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-blue-600 mt-2 transition-colors"
        >
          <MessageSquare size={12} /> Agregar comentario
        </button>
      )}

      {/* Comment form */}
      {showForm && (
        <div className="mt-3 border-t border-gray-100 pt-3">
          <p className="text-xs font-semibold text-gray-700 mb-2">
            {action === 'approve' ? '✅ Aprobar entregable' :
             action === 'reject'  ? '🔄 Solicitar cambios' :
             '💬 Dejar comentario'}
          </p>
          <textarea
            value={comment}
            onChange={e => setComment(e.target.value)}
            placeholder={
              action === 'approve' ? 'Ej: Aprobado, procede con el siguiente paso...' :
              action === 'reject'  ? 'Ej: Por favor ajusta el color del botón a azul...' :
              'Escribe tu comentario...'
            }
            rows={3}
            className="input resize-none text-xs mb-2"
            autoFocus
          />
          <div className="flex gap-2">
            <button
              onClick={handleConfirm}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold text-white transition-colors ${
                action === 'reject' ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'
              }`}
            >
              <Send size={11} />
              {action === 'approve' ? 'Confirmar aprobación' :
               action === 'reject'  ? 'Enviar solicitud de cambios' :
               'Enviar comentario'}
            </button>
            <button
              onClick={() => { setShowForm(false); setAction(null); setComment('') }}
              className="px-3 py-1.5 bg-gray-100 text-gray-600 rounded-lg text-xs font-semibold hover:bg-gray-200"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Project detail view ──────────────────────────────────────────────────────
function ProjectDetail({
  projectId, session, onBack,
}: {
  projectId: string
  session: ClientSession
  onBack: () => void
}) {
  const [approvals, setApprovals] = useState<TaskApproval[]>(getApprovals())

  const project  = DEMO_PROJECTS.find(p => p.id === projectId)
  if (!project) return null

  const enriched = buildPortalProject(project, DEMO_TASKS)
  const allTasks = DEMO_TASKS.filter(t => t.project_id === projectId)

  const tasksByStatus = {
    listo:       allTasks.filter(t => t.status === 'listo'),
    en_progreso: allTasks.filter(t => t.status === 'en_progreso'),
    revision:    allTasks.filter(t => t.status === 'revision'),
    por_hacer:   allTasks.filter(t => t.status === 'por_hacer'),
  }

  const handleApprove = (taskId: string, comment: string) => {
    const approval: TaskApproval = {
      id: `appr-${taskId}`, taskId, projectId,
      clientId: session.clientId, status: 'aprobado',
      comment: comment || undefined,
      createdAt: new Date().toISOString(),
    }
    saveApproval(approval)
    if (comment) saveComment({ id: `cmt-${Date.now()}`, taskId, clientId: session.clientId, clientName: session.clientName, content: comment, createdAt: new Date().toISOString() })
    setApprovals(getApprovals())
  }

  const handleReject = (taskId: string, comment: string) => {
    const approval: TaskApproval = {
      id: `appr-${taskId}`, taskId, projectId,
      clientId: session.clientId, status: 'rechazado',
      comment: comment || undefined,
      createdAt: new Date().toISOString(),
    }
    saveApproval(approval)
    if (comment) saveComment({ id: `cmt-${Date.now()}`, taskId, clientId: session.clientId, clientName: session.clientName, content: comment, createdAt: new Date().toISOString() })
    setApprovals(getApprovals())
  }

  return (
    <PortalLayout>
      <button onClick={onBack} className="flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 mb-6">
        <ArrowLeft size={15} /> Volver a proyectos
      </button>

      {/* Project header card */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1 min-w-0 mr-4">
            <h1 className="text-xl font-extrabold text-gray-900">{enriched.name}</h1>
            {enriched.description && (
              <p className="text-sm text-gray-500 mt-1 leading-relaxed">{enriched.description}</p>
            )}
          </div>
          <div className="flex flex-col items-end gap-2">
            <HealthBadge health={enriched.health} size="md" />
            <Badge status={enriched.status} />
          </div>
        </div>

        {/* ── Prominent preview button for the project ── */}
        {project.preview_url && (
          <div className="mb-5">
            <PreviewButton url={project.preview_url} variant="prominent" />
          </div>
        )}

        {/* Progress */}
        <div className="mb-4">
          <div className="flex justify-between mb-2">
            <span className="text-xs font-semibold text-gray-500">Progreso del proyecto</span>
            <span className="text-xs font-extrabold text-gray-700">{enriched.progress}%</span>
          </div>
          <ProgressBar value={enriched.progress} />
          <div className="flex justify-between mt-1.5 text-[10px] text-gray-400">
            <span>{enriched.doneTasks} tareas completadas</span>
            <span>{enriched.totalTasks} tareas en total</span>
          </div>
        </div>

        {/* Meta */}
        <div className="grid grid-cols-1 gap-3 pt-4 border-t border-gray-100 sm:grid-cols-3">
          {[
            { l: 'Inicio',      v: project.start_date ?? '—' },
            { l: 'Entrega',     v: project.due_date   ?? '—' },
            { l: 'Presupuesto', v: new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(project.budget) },
          ].map(x => (
            <div key={x.l}>
              <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">{x.l}</div>
              <div className="text-sm font-bold text-gray-700 mt-0.5">{x.v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Entregables para revisar */}
      {tasksByStatus.revision.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
            <h2 className="font-bold text-gray-900">
              Esperando tu revisión ({tasksByStatus.revision.length})
            </h2>
          </div>
          <div className="space-y-3">
            {tasksByStatus.revision.map(task => (
              <TaskApprovalCard
                key={task.id}
                task={task}
                approval={approvals.find(a => a.taskId === task.id)}
                onApprove={handleApprove}
                onReject={handleReject}
              />
            ))}
          </div>
        </div>
      )}

      {/* In progress */}
      {tasksByStatus.en_progreso.length > 0 && (
        <div className="mb-6">
          <h2 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            En desarrollo ({tasksByStatus.en_progreso.length})
          </h2>
          <div className="space-y-2">
            {tasksByStatus.en_progreso.map(task => (
              <div key={task.id} className="bg-white border border-gray-200 rounded-xl px-4 py-3">
                <div className="flex justify-between items-center">
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-gray-800">{task.title}</div>
                    {task.due_date && (
                      <div className="text-[10px] text-gray-400 mt-0.5 flex items-center gap-1">
                        <Clock size={9} /> {task.due_date}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {task.preview_url && (
                      <PreviewButton url={task.preview_url} label="Ver avance" />
                    )}
                    <Badge status={task.status} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Completed */}
      {tasksByStatus.listo.length > 0 && (
        <div>
          <h2 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
            <CheckCircle2 size={15} className="text-green-500" />
            Completadas ({tasksByStatus.listo.length})
          </h2>
          <div className="space-y-2">
            {tasksByStatus.listo.map(task => (
              <div key={task.id} className="bg-green-50/50 border border-green-100 rounded-xl px-4 py-3 flex justify-between items-center opacity-75">
                <div className="text-sm text-gray-500 line-through">{task.title}</div>
                <div className="flex items-center gap-2">
                  {task.preview_url && (
                    <a
                      href={task.preview_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-gray-400 hover:text-blue-600 flex items-center gap-0.5"
                    >
                      <ExternalLink size={10} /> Ver
                    </a>
                  )}
                  <CheckCircle2 size={15} className="text-green-500 flex-shrink-0" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </PortalLayout>
  )
}

// ─── Projects list ────────────────────────────────────────────────────────────
function ProjectsContent() {
  const router     = useRouter()
  const params     = useSearchParams()
  const selectedId = params.get('id')
  const [session, setSession] = useState<ClientSession | null>(null)

  useEffect(() => {
    const s = getClientSession()
    if (!s?.loggedIn) { router.replace('/portal'); return }
    setSession(s)
  }, [router])

  if (!session) return null

  if (selectedId) {
    return (
      <ProjectDetail
        projectId={selectedId}
        session={session}
        onBack={() => router.push('/portal/projects')}
      />
    )
  }

  const projects = DEMO_PROJECTS
    .filter(p => p.client_id === session.clientId && p.status !== 'cancelado')
    .map(p => buildPortalProject(p, DEMO_TASKS))

  return (
    <PortalLayout>
      <div className="mb-7">
        <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Mis proyectos</h1>
        <p className="text-gray-500 text-sm mt-1">
          {projects.length} proyecto{projects.length !== 1 ? 's' : ''} · {session.clientCompany}
        </p>
      </div>

      {projects.length === 0 && (
        <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center">
          <Monitor size={36} className="mx-auto mb-3 text-gray-300" />
          <p className="text-gray-500 font-medium">No hay proyectos activos.</p>
          <p className="text-xs text-gray-400 mt-1">
            Cuando iniciemos un proyecto contigo, aparecerá aquí.
          </p>
        </div>
      )}

      <div className="grid gap-4">
        {projects.map(p => {
          const proj = DEMO_PROJECTS.find(x => x.id === p.id)
          const reviewCount = DEMO_TASKS.filter(
            t => t.project_id === p.id && t.status === 'revision'
          ).length

          return (
            <div key={p.id} className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-blue-200 hover:shadow-md transition-all">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1 min-w-0 mr-4">
                  <div className="flex items-center gap-2.5 mb-1 flex-wrap">
                    <h2 className="font-extrabold text-gray-900">{p.name}</h2>
                    {reviewCount > 0 && (
                      <span className="bg-yellow-400 text-yellow-900 text-[9px] font-extrabold px-1.5 py-0.5 rounded-full animate-pulse">
                        {reviewCount} para revisar
                      </span>
                    )}
                  </div>
                  {p.description && (
                    <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">{p.description}</p>
                  )}
                </div>
                <ChevronRight size={18} className="text-gray-300 flex-shrink-0" />
              </div>

              {/* Preview URL en la lista */}
              {proj?.preview_url && (
                <div className="mb-4">
                  <PreviewButton url={proj.preview_url} label="Ver proyecto en vivo" />
                </div>
              )}

              {/* Progress */}
              <div className="mb-3">
                <div className="flex justify-between mb-1.5">
                  <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">Progreso</span>
                  <span className="text-[10px] font-extrabold text-gray-700">{p.progress}%</span>
                </div>
                <ProgressBar value={p.progress} />
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                <div className="flex items-center gap-3">
                  <HealthBadge health={p.health} />
                  <Badge status={p.status} />
                </div>
                <button
                  onClick={() => router.push(`/portal/projects?id=${p.id}`)}
                  className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                >
                  Ver detalle <ChevronRight size={13} />
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </PortalLayout>
  )
}

export default function PortalProjectsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-gray-400">Cargando proyectos...</div>}>
      <ProjectsContent />
    </Suspense>
  )
}
