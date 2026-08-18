'use client'

import { useState } from 'react'
import AppLayout from '@/components/layout/AppLayout'
import { Badge } from '@/components/ui/Badge'
import { Modal } from '@/components/ui/Modal'
import { DEMO_CLIENTS, DEMO_PROJECTS, DEMO_INVOICES } from '@/lib/seed-data'
import { formatCOP, formatCOPShort, STATUS_LABELS } from '@/lib/utils'
import type { Client, ClientStatus, ClientForm } from '@/types'
import { Search, Plus, ChevronRight } from 'lucide-react'

const EMPTY_FORM: ClientForm = {
  name: '', company: '', email: '', phone: '',
  city: '', address: '', nit: '', status: 'activo', notes: ''
}

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>(DEMO_CLIENTS)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<string>('todos')
  const [selected, setSelected] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<ClientForm>(EMPTY_FORM)

  const filtered = clients.filter(c => {
    const q = search.toLowerCase()
    const matches = c.name.toLowerCase().includes(q) ||
      c.company.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q)
    const statusMatch = filter === 'todos' || c.status === filter
    return matches && statusMatch
  })

  const openNew = () => { setForm(EMPTY_FORM); setShowForm(true) }
  const openEdit = (c: Client) => { setForm({ ...c }); setShowForm(true) }

  const save = () => {
    if (!form.name) return
    if ((form as any).id) {
      setClients(prev => prev.map(c => c.id === (form as any).id ? { ...c, ...form } : c))
    } else {
      setClients(prev => [...prev, { ...form, id: 'c' + Date.now() }])
    }
    setShowForm(false)
  }

  // Detail view
  if (selected) {
    const client = clients.find(c => c.id === selected)!
    const clientProjects = DEMO_PROJECTS.filter(p => p.client_id === selected)
    const clientInvoices = DEMO_INVOICES.filter(f => f.client_id === selected)
    const totalBilled = clientInvoices.reduce((a, f) => a + f.total, 0)

    return (
      <AppLayout>
        <div className="p-8 max-w-4xl">
          <button onClick={() => setSelected(null)} className="text-sm font-semibold text-blue-600 hover:text-blue-700 mb-5 flex items-center gap-1">
            ← Volver a clientes
          </button>

          {/* Client header */}
          <div className="flex items-start gap-4 mb-7">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-xl font-extrabold text-blue-600 flex-shrink-0">
              {client.name[0]}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl font-extrabold text-gray-900">{client.name}</h1>
                <Badge status={client.status} size="md" />
              </div>
              <p className="text-gray-500 text-sm">{client.company} · {client.city}</p>
              {client.notes && <p className="text-xs text-gray-400 mt-1 italic">{client.notes}</p>}
            </div>
            <button onClick={() => openEdit(client)} className="btn-primary">Editar</button>
          </div>

          {/* Info cards */}
          <div className="grid grid-cols-1 gap-3 mb-6 sm:grid-cols-3 sm:gap-4">
            {[
              { label: 'NIT', value: client.nit },
              { label: 'Email', value: client.email },
              { label: 'Teléfono', value: client.phone },
            ].map(x => (
              <div key={x.label} className="card p-4">
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">{x.label}</div>
                <div className="text-sm font-bold text-gray-800">{x.value || '—'}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[2fr_1fr]">
            {/* Projects */}
            <div className="card">
              <div className="px-5 py-4 border-b border-gray-100 font-bold text-sm text-gray-900">
                Proyectos ({clientProjects.length})
              </div>
              {clientProjects.length === 0
                ? <p className="px-5 py-4 text-sm text-gray-400">Sin proyectos registrados.</p>
                : clientProjects.map(p => (
                  <div key={p.id} className="flex justify-between items-center px-5 py-3 border-b border-gray-50 last:border-0">
                    <div>
                      <div className="text-sm font-bold text-gray-800">{p.name}</div>
                      <div className="text-xs text-gray-400">{p.due_date ?? '—'}</div>
                    </div>
                    <Badge status={p.status} />
                  </div>
                ))
              }
            </div>

            {/* Billing summary */}
            <div className="space-y-4">
              <div className="card p-5">
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Total facturado</div>
                <div className="text-2xl font-extrabold text-gray-900">{formatCOPShort(totalBilled)}</div>
              </div>
              <div className="card p-5">
                <div className="text-sm font-bold text-gray-700 mb-3">Facturas</div>
                {clientInvoices.length === 0
                  ? <p className="text-xs text-gray-400">Sin facturas.</p>
                  : clientInvoices.map(f => (
                    <div key={f.id} className="flex justify-between items-center mb-2 last:mb-0">
                      <span className="text-xs text-gray-600 font-mono">{f.invoice_number}</span>
                      <Badge status={f.status} />
                    </div>
                  ))
                }
              </div>
            </div>
          </div>
        </div>

        {/* Edit modal */}
        <Modal open={showForm} onClose={() => setShowForm(false)} title="Editar cliente">
          <ClientFormFields form={form} setForm={setForm} onSave={save} onCancel={() => setShowForm(false)} />
        </Modal>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Clientes</h1>
            <p className="text-gray-500 text-sm mt-1">{clients.length} clientes registrados</p>
          </div>
          <button onClick={openNew} className="btn-primary flex items-center gap-1.5">
            <Plus size={16} /> Nuevo cliente
          </button>
        </div>

        {/* Filters */}
        <div className="flex gap-3 mb-5 items-center flex-wrap">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Buscar cliente, empresa..."
              className="input pl-8 w-64"
            />
          </div>
          {['todos', 'activo', 'prospecto', 'inactivo'].map(s => (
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
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="card overflow-hidden">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-50">
                {['Cliente', 'Empresa', 'Ciudad', 'NIT', 'Estado', 'Proyectos', ''].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-[10px] font-bold text-gray-500 uppercase tracking-wider border-b border-gray-200">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, i) => {
                const cProj = DEMO_PROJECTS.filter(p => p.client_id === c.id).length
                return (
                  <tr
                    key={c.id}
                    className={`hover:bg-gray-50 cursor-pointer transition-colors ${i < filtered.length - 1 ? 'border-b border-gray-100' : ''}`}
                    onClick={() => setSelected(c.id)}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-xs font-extrabold text-blue-600 flex-shrink-0">
                          {c.name[0]}
                        </div>
                        <div>
                          <div className="text-sm font-bold text-gray-800">{c.name}</div>
                          <div className="text-xs text-gray-400">{c.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">{c.company}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{c.city}</td>
                    <td className="px-4 py-3 text-xs text-gray-500 font-mono">{c.nit}</td>
                    <td className="px-4 py-3"><Badge status={c.status} /></td>
                    <td className="px-4 py-3 text-sm font-bold text-gray-700">{cProj}</td>
                    <td className="px-4 py-3">
                      <button
                        onClick={e => { e.stopPropagation(); openEdit(c) }}
                        className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-md text-xs font-semibold hover:bg-gray-200"
                      >
                        Editar
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={showForm} onClose={() => setShowForm(false)} title={(form as any).id ? 'Editar cliente' : 'Nuevo cliente'}>
        <ClientFormFields form={form} setForm={setForm} onSave={save} onCancel={() => setShowForm(false)} />
      </Modal>
    </AppLayout>
  )
}

function ClientFormFields({
  form, setForm, onSave, onCancel
}: {
  form: ClientForm
  setForm: React.Dispatch<React.SetStateAction<ClientForm>>
  onSave: () => void
  onCancel: () => void
}) {
  const fields: { key: keyof ClientForm; label: string; full?: boolean }[] = [
    { key: 'name',    label: 'Nombre completo', full: true },
    { key: 'company', label: 'Empresa' },
    { key: 'email',   label: 'Email' },
    { key: 'phone',   label: 'Teléfono' },
    { key: 'city',    label: 'Ciudad' },
    { key: 'nit',     label: 'NIT / Cédula' },
  ]

  return (
    <div>
      <div className="grid grid-cols-1 gap-3 mb-3 sm:grid-cols-2">
        {fields.map(({ key, label, full }) => (
          <div key={key} className={full ? 'col-span-1 sm:col-span-2' : ''}>
            <label className="label">{label}</label>
            <input
              value={(form[key] as string) ?? ''}
              onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
              className="input"
            />
          </div>
        ))}
        <div>
          <label className="label">Estado</label>
          <select
            value={form.status}
            onChange={e => setForm(f => ({ ...f, status: e.target.value as ClientStatus }))}
            className="input"
          >
            {['activo', 'prospecto', 'inactivo'].map(s => (
              <option key={s} value={s}>{STATUS_LABELS[s]}</option>
            ))}
          </select>
        </div>
        <div className="col-span-1 sm:col-span-2">
          <label className="label">Notas internas</label>
          <textarea
            value={form.notes ?? ''}
            onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
            rows={3}
            className="input resize-none"
          />
        </div>
      </div>
      <div className="flex gap-2 justify-end mt-5">
        <button onClick={onCancel} className="btn-secondary">Cancelar</button>
        <button onClick={onSave} className="btn-primary">Guardar cliente</button>
      </div>
    </div>
  )
}
