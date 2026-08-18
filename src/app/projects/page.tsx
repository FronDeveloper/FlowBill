'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/layout/AppLayout'
import { Badge } from '@/components/ui/Badge'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { Modal } from '@/components/ui/Modal'
import { DEMO_CLIENTS, DEMO_PROJECTS, DEMO_TASKS } from '@/lib/seed-data'
import { formatCOPShort, calculateProgress, STATUS_LABELS } from '@/lib/utils'
import type { Project, ProjectStatus, ProjectForm } from '@/types'
import { Plus, SquareKanban, ExternalLink } from 'lucide-react'

const STATUSES: ProjectStatus[] = ['propuesta', 'en_progreso', 'revision', 'completado', 'cancelado']

function getProgress(projectId: string) {
  const tasks = DEMO_TASKS.filter(t => t.project_id === projectId)
  const done  = tasks.filter(t => t.status === 'listo').length
  return { progress: calculateProgress(tasks.length, done), total: tasks.length, done }
}

const EMPTY: ProjectForm = {
  client_id: '', name: '', description: '',
  status: 'propuesta', start_date: '', due_date: '', budget: '', preview_url: '',
}

export default function ProjectsPage() {
  const router = useRouter()
  const [projects, setProjects] = useState<Project[]>(DEMO_PROJECTS)
  const [filter, setFilter]     = useState<string>('todos')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm]         = useState<ProjectForm>(EMPTY)

  const filtered = filter === 'todos' ? projects : projects.filter(p => p.status === filter)

  const openNew  = () => { setForm(EMPTY); setShowForm(true) }
  const openEdit = (p: Project) => {
    setForm({ ...p, budget: String(p.budget), client_id: p.client_id, preview_url: p.preview_url ?? '' })
    setShowForm(true)
  }

  const save = () => {
    if (!form.name || !form.client_id) return
    const data = { ...form, budget: Number(form.budget) }
    if ((form as any).id) {
      setProjects(prev => prev.map(p => p.id === (form as any).id ? { ...p, ...data } : p))
    } else {
      setProjects(prev => [...prev, { ...data, id: 'p' + Date.now() }])
    }
    setShowForm(false)
  }

  return (
    <AppLayout>
      <div className="p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Proyectos</h1>
            <p className="text-gray-500 text-sm mt-1">{projects.length} proyectos totales</p>
          </div>
          <button onClick={openNew} className="btn-primary flex items-center gap-1.5">
            <Plus size={16} /> Nuevo proyecto
          </button>
        </div>

        {/* Status filters */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {['todos', ...STATUSES].map(s => {
            const count = s === 'todos' ? projects.length : projects.filter(p => p.status === s).length
            return (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  filter === s
                    ? 'border-blue-600 bg-blue-50 text-blue-600'
                    : 'border-gray-200 bg-white text-gray-500 hover:bg-gray-50'
                }`}
              >
                {s === 'todos' ? 'Todos' : STATUS_LABELS[s]}
                <span className="ml-1 opacity-60">({count})</span>
              </button>
            )
          })}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-4">
          {filtered.map(p => {
            const client = DEMO_CLIENTS.find(c => c.id === p.client_id)
            const { progress, total, done } = getProgress(p.id)
            return (
              <div key={p.id} className="card p-5 flex flex-col">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1 mr-3 min-w-0">
                    <div className="text-sm font-extrabold text-gray-900 leading-tight mb-1 truncate">
                      {p.name}
                    </div>
                    <div className="text-xs text-gray-400">{client?.company}</div>
                  </div>
                  <Badge status={p.status} />
                </div>

                <p className="text-xs text-gray-500 leading-relaxed mb-4 line-clamp-2">{p.description}</p>

                {/* Preview URL badge */}
                {p.preview_url && (
                  <a
                    href={p.preview_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={e => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 text-[10px] font-bold text-blue-600 bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-full mb-4 hover:bg-blue-100 transition-colors w-fit"
                  >
                    <ExternalLink size={10} /> Ver proyecto en vivo
                  </a>
                )}

                {/* Progress */}
                <div className="mb-4">
                  <div className="flex justify-between mb-1">
                    <span className="text-[10px] font-semibold text-gray-500">Progreso</span>
                    <span className="text-[10px] font-extrabold text-gray-700">{progress}%</span>
                  </div>
                  <ProgressBar value={progress} />
                  <div className="text-[10px] text-gray-400 mt-1">{done} de {total} tareas</div>
                </div>

                {/* Budget / Due */}
                <div className="flex justify-between items-end mb-4">
                  <div>
                    <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wide">Presupuesto</div>
                    <div className="text-sm font-extrabold text-gray-800">{formatCOPShort(p.budget)}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wide">Entrega</div>
                    <div className="text-xs font-bold text-gray-700">{p.due_date ?? '—'}</div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-auto">
                  <button
                    onClick={() => router.push(`/kanban?project=${p.id}`)}
                    className="flex-1 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold hover:bg-blue-100 flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <SquareKanban size={13} /> Ver Kanban
                  </button>
                  <button
                    onClick={() => openEdit(p)}
                    className="px-3 py-1.5 bg-gray-100 text-gray-600 rounded-lg text-xs font-semibold hover:bg-gray-200 transition-colors"
                  >
                    Editar
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Form modal */}
      <Modal
        open={showForm}
        onClose={() => setShowForm(false)}
        title={(form as any).id ? 'Editar proyecto' : 'Nuevo proyecto'}
        maxWidth="max-w-xl"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="col-span-1 sm:col-span-2">
            <label className="label">Nombre del proyecto *</label>
            <input
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              className="input"
              placeholder="Ej: Sitio Web Corporativo"
            />
          </div>
          <div className="col-span-1 sm:col-span-2">
            <label className="label">Cliente *</label>
            <select
              value={form.client_id}
              onChange={e => setForm(f => ({ ...f, client_id: e.target.value }))}
              className="input"
            >
              <option value="">Seleccionar cliente</option>
              {DEMO_CLIENTS.map(c => (
                <option key={c.id} value={c.id}>{c.name} — {c.company}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Estado</label>
            <select
              value={form.status}
              onChange={e => setForm(f => ({ ...f, status: e.target.value as ProjectStatus }))}
              className="input"
            >
              {STATUSES.map(s => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Presupuesto (COP)</label>
            <input
              type="number"
              value={form.budget}
              onChange={e => setForm(f => ({ ...f, budget: e.target.value }))}
              className="input"
              placeholder="0"
            />
          </div>
          <div>
            <label className="label">Fecha inicio</label>
            <input
              type="date"
              value={form.start_date ?? ''}
              onChange={e => setForm(f => ({ ...f, start_date: e.target.value }))}
              className="input"
            />
          </div>
          <div>
            <label className="label">Fecha entrega</label>
            <input
              type="date"
              value={form.due_date ?? ''}
              onChange={e => setForm(f => ({ ...f, due_date: e.target.value }))}
              className="input"
            />
          </div>
          <div className="col-span-1 sm:col-span-2">
            <label className="label">Descripción</label>
            <textarea
              value={form.description ?? ''}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              rows={3}
              className="input resize-none"
              placeholder="Describe el alcance del proyecto..."
            />
          </div>

          {/* Preview URL field */}
          <div className="col-span-1 sm:col-span-2">
            <label className="label flex items-center gap-1.5">
              <ExternalLink size={11} className="text-blue-500" />
              URL de vista previa
              <span className="text-[10px] font-normal text-gray-400 ml-1">
                (visible para el cliente en el portal)
              </span>
            </label>
            <input
              type="url"
              value={form.preview_url ?? ''}
              onChange={e => setForm(f => ({ ...f, preview_url: e.target.value }))}
              className="input"
              placeholder="https://mi-proyecto.vercel.app  o  https://figma.com/proto/..."
            />
            <p className="text-[10px] text-gray-400 mt-1">
              Puede ser un deploy de Vercel, prototipo de Figma, staging server o carpeta de Drive.
            </p>
          </div>
        </div>

        <div className="flex gap-2 justify-end mt-5">
          <button onClick={() => setShowForm(false)} className="btn-secondary">Cancelar</button>
          <button onClick={save} className="btn-primary">Guardar proyecto</button>
        </div>
      </Modal>
    </AppLayout>
  )
}
