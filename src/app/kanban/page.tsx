'use client'

import { useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import AppLayout from '@/components/layout/AppLayout'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { Modal } from '@/components/ui/Modal'
import { DEMO_PROJECTS, DEMO_TASKS, DEMO_TEAM } from '@/lib/seed-data'
import { STATUS_LABELS, PRIORITY_COLORS, isOverdue } from '@/lib/utils'
import type { Task, TaskStatus, TaskPriority, TaskForm } from '@/types'
import { Plus } from 'lucide-react'

const COLUMNS: { id: TaskStatus; label: string; color: string; bg: string }[] = [
  { id: 'por_hacer',   label: 'Por hacer',   color: 'text-gray-500',   bg: 'bg-gray-50'   },
  { id: 'en_progreso', label: 'En progreso', color: 'text-blue-600',   bg: 'bg-blue-50/30'},
  { id: 'revision',    label: 'Revisión',    color: 'text-yellow-600', bg: 'bg-yellow-50/30'},
  { id: 'listo',       label: 'Listo',       color: 'text-green-600',  bg: 'bg-green-50/30'},
]

const COLUMN_DOTS: Record<TaskStatus, string> = {
  por_hacer:   'bg-gray-400',
  en_progreso: 'bg-blue-500',
  revision:    'bg-yellow-500',
  listo:       'bg-green-500',
}

const EMPTY: TaskForm = {
  project_id: '', title: '', description: '',
  status: 'por_hacer', priority: 'media', assigned_to: '', due_date: ''
}

function KanbanContent() {
  const params = useSearchParams()
  const [tasks, setTasks] = useState<Task[]>(DEMO_TASKS)
  const [selectedProject, setSelectedProject] = useState(
    params.get('project') ?? DEMO_PROJECTS.find(p => !['cancelado', 'completado'].includes(p.status))?.id ?? ''
  )
  const [filterUser, setFilterUser] = useState('todos')
  const [filterPriority, setFilterPriority] = useState('todos')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<TaskForm>(EMPTY)
  const [draggedId, setDraggedId] = useState<string | null>(null)
  const [dragOverCol, setDragOverCol] = useState<TaskStatus | null>(null)

  const project = DEMO_PROJECTS.find(p => p.id === selectedProject)
  const activeProjects = DEMO_PROJECTS.filter(p => !['cancelado', 'completado'].includes(p.status))

  let filtered = tasks.filter(t => t.project_id === selectedProject)
  if (filterUser !== 'todos') filtered = filtered.filter(t => t.assigned_to === filterUser)
  if (filterPriority !== 'todos') filtered = filtered.filter(t => t.priority === filterPriority)

  const moveTask = (id: string, newStatus: TaskStatus) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: newStatus } : t))
  }

  const openNew = () => {
    setForm({ ...EMPTY, project_id: selectedProject, status: 'por_hacer' })
    setShowForm(true)
  }

  const save = () => {
    if (!form.title) return
    if ((form as any).id) {
      setTasks(prev => prev.map(t => t.id === (form as any).id ? { ...t, ...form } : t))
    } else {
      setTasks(prev => [...prev, { ...form, id: 't' + Date.now() }])
    }
    setShowForm(false)
  }

  return (
    <AppLayout>
      <div className="flex flex-col h-screen overflow-hidden p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-5 flex-shrink-0">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Kanban</h1>
            <div className="flex items-center gap-2 mt-1">
              <select
                value={selectedProject}
                onChange={e => setSelectedProject(e.target.value)}
                className="input py-1 text-sm font-semibold text-gray-700 w-auto"
              >
                {activeProjects.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
              {project && <Badge status={project.status} />}
            </div>
          </div>

          <div className="flex gap-2 items-center">
            <select
              value={filterUser}
              onChange={e => setFilterUser(e.target.value)}
              className="input py-1.5 text-xs"
            >
              <option value="todos">Todos los miembros</option>
              {DEMO_TEAM.map(u => <option key={u.id} value={u.id}>{u.full_name}</option>)}
            </select>
            <select
              value={filterPriority}
              onChange={e => setFilterPriority(e.target.value)}
              className="input py-1.5 text-xs"
            >
              <option value="todos">Todas las prioridades</option>
              {(['baja', 'media', 'alta', 'urgente'] as TaskPriority[]).map(p => (
                <option key={p} value={p}>{STATUS_LABELS[p]}</option>
              ))}
            </select>
            <button onClick={openNew} className="btn-primary flex items-center gap-1.5 text-xs py-1.5">
              <Plus size={14} /> Tarea
            </button>
          </div>
        </div>

        {/* Board */}
        <div className="grid grid-cols-1 gap-3 flex-1 overflow-y-auto md:grid-cols-4 md:overflow-hidden">
          {COLUMNS.map(col => {
            const colTasks = filtered.filter(t => t.status === col.id)
            const isOver = dragOverCol === col.id

            return (
              <div
                key={col.id}
                className={`rounded-xl border-2 flex flex-col transition-all p-2.5 overflow-hidden ${
                  isOver ? 'border-blue-300 bg-blue-50/50' : `border-gray-100 ${col.bg}`
                }`}
                onDragOver={e => { e.preventDefault(); setDragOverCol(col.id) }}
                onDragLeave={() => setDragOverCol(null)}
                onDrop={e => {
                  e.preventDefault()
                  if (draggedId) moveTask(draggedId, col.id)
                  setDraggedId(null)
                  setDragOverCol(null)
                }}
              >
                {/* Column header */}
                <div className="flex items-center gap-2 mb-3 pb-2.5 border-b border-gray-100">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${COLUMN_DOTS[col.id]}`} />
                  <span className={`text-[11px] font-extrabold uppercase tracking-wider ${col.color}`}>
                    {col.label}
                  </span>
                  <span className={`ml-auto text-[10px] font-bold rounded-full px-1.5 py-0.5 ${col.color} bg-white/80`}>
                    {colTasks.length}
                  </span>
                </div>

                {/* Tasks */}
                <div className="flex flex-col gap-2 overflow-y-auto flex-1">
                  {colTasks.map(task => {
                    const user = DEMO_TEAM.find(u => u.id === task.assigned_to)
                    const overdue = isOverdue(task.due_date, task.status)

                    return (
                      <div
                        key={task.id}
                        draggable
                        onDragStart={() => setDraggedId(task.id)}
                        onDragEnd={() => setDraggedId(null)}
                        className={`bg-white rounded-lg p-3 border border-gray-200 cursor-grab active:cursor-grabbing shadow-sm hover:shadow-md transition-shadow ${
                          draggedId === task.id ? 'opacity-50' : ''
                        }`}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <p className="text-xs font-bold text-gray-800 leading-relaxed flex-1 pr-2">{task.title}</p>
                          <div
                            className={`w-2 h-2 rounded-full flex-shrink-0 mt-0.5 ${PRIORITY_COLORS[task.priority]}`}
                            title={STATUS_LABELS[task.priority]}
                          />
                        </div>
                        {task.description && (
                          <p className="text-[10px] text-gray-400 leading-relaxed mb-2">{task.description}</p>
                        )}
                        <div className="flex justify-between items-center mt-2">
                          {user ? <Avatar user={user} size={20} /> : <span />}
                          {task.due_date && (
                            <span className={`text-[10px] font-medium ${overdue ? 'text-red-600 font-bold' : 'text-gray-400'}`}>
                              {overdue ? '⚠ ' : ''}{task.due_date}
                            </span>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <Modal open={showForm} onClose={() => setShowForm(false)} title="Nueva tarea">
        <div className="space-y-3">
          <div>
            <label className="label">Título *</label>
            <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="input" />
          </div>
          <div>
            <label className="label">Descripción</label>
            <textarea value={form.description ?? ''} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={2} className="input resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Estado</label>
              <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as TaskStatus }))} className="input">
                {(['por_hacer', 'en_progreso', 'revision', 'listo'] as TaskStatus[]).map(s => (
                  <option key={s} value={s}>{STATUS_LABELS[s] ?? s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Prioridad</label>
              <select value={form.priority} onChange={e => setForm(f => ({ ...f, priority: e.target.value as TaskPriority }))} className="input">
                {(['baja', 'media', 'alta', 'urgente'] as TaskPriority[]).map(p => (
                  <option key={p} value={p}>{STATUS_LABELS[p]}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Responsable</label>
              <select value={form.assigned_to ?? ''} onChange={e => setForm(f => ({ ...f, assigned_to: e.target.value }))} className="input">
                <option value="">Sin asignar</option>
                {DEMO_TEAM.map(u => <option key={u.id} value={u.id}>{u.full_name}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Fecha límite</label>
              <input type="date" value={form.due_date ?? ''} onChange={e => setForm(f => ({ ...f, due_date: e.target.value }))} className="input" />
            </div>
          </div>
        </div>
        <div className="flex gap-2 justify-end mt-5">
          <button onClick={() => setShowForm(false)} className="btn-secondary">Cancelar</button>
          <button onClick={save} className="btn-primary">Guardar tarea</button>
        </div>
      </Modal>
    </AppLayout>
  )
}

export default function KanbanPage() {
  return (
    <Suspense fallback={<div className="p-8">Cargando tablero...</div>}>
      <KanbanContent />
    </Suspense>
  )
}
