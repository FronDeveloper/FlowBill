'use client'

import { useState } from 'react'
import AppLayout from '@/components/layout/AppLayout'
import { Badge } from '@/components/ui/Badge'
import { Modal } from '@/components/ui/Modal'
import { DEMO_CLIENTS, DEMO_PROJECTS, DEMO_INVOICES, DEMO_COMPANY } from '@/lib/seed-data'
import { formatCOP, formatCOPShort, STATUS_LABELS, generateInvoiceNumber, calculateInvoiceTotals } from '@/lib/utils'
import type { Invoice, InvoiceItem, InvoiceStatus, InvoiceForm, InvoiceItemForm } from '@/types'
import { Plus, FileText, X } from 'lucide-react'

const EMPTY_ITEM: InvoiceItemForm = { description: '', quantity: 1, unit_price: 0 }

const EMPTY_FORM: InvoiceForm = {
  invoice_number: '',
  client_id: '', project_id: '',
  status: 'borrador',
  issue_date: new Date().toISOString().slice(0, 10),
  due_date: '', notes: '',
  items: [{ ...EMPTY_ITEM }],
}

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>(DEMO_INVOICES)
  const [filter, setFilter] = useState<string>('todos')
  const [selected, setSelected] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<InvoiceForm>(EMPTY_FORM)

  const filtered = filter === 'todos' ? invoices : invoices.filter(f => f.status === filter)

  const totals = {
    cobrado: invoices.filter(f => f.status === 'pagada').reduce((a, f) => a + f.total, 0),
    pendiente: invoices.filter(f => f.status === 'enviada').reduce((a, f) => a + f.total, 0),
    vencido: invoices.filter(f => f.status === 'vencida').reduce((a, f) => a + f.total, 0),
  }

  const openNew = () => {
    setForm({
      ...EMPTY_FORM,
      invoice_number: generateInvoiceNumber(invoices.length),
      items: [{ ...EMPTY_ITEM }],
    })
    setShowForm(true)
  }

  const saveInvoice = () => {
    if (!form.client_id) return
    const { subtotal, tax_amount, total } = calculateInvoiceTotals(form.items, 19)
    const invId = (form as any).id ?? 'f' + Date.now()
    // Map InvoiceItemForm → InvoiceItem adding required fields
    const items: InvoiceItem[] = form.items.map((it, i) => ({
      id: `${invId}-item-${i}`,
      invoice_id: invId,
      description: it.description,
      quantity: it.quantity,
      unit_price: it.unit_price,
      subtotal: it.quantity * it.unit_price,
      position: i,
    }))
    const inv: Invoice = {
      ...form,
      id: invId,
      subtotal, tax_rate: 19, tax_amount, total,
      items,
    }
    if ((form as any).id) {
      setInvoices(prev => prev.map(f => f.id === (form as any).id ? inv : f))
    } else {
      setInvoices(prev => [...prev, inv])
    }
    setShowForm(false)
  }

  const changeStatus = (id: string, status: InvoiceStatus) => {
    setInvoices(prev => prev.map(f => f.id === id ? { ...f, status } : f))
    setSelected(null)
  }

  const updateItem = (i: number, key: keyof InvoiceItemForm, value: string | number) => {
    setForm(f => ({ ...f, items: f.items.map((it, idx) => idx === i ? { ...it, [key]: value } : it) }))
  }

  // ── Invoice detail / PDF view ──
  if (selected) {
    const inv = invoices.find(f => f.id === selected)!
    const client = DEMO_CLIENTS.find(c => c.id === inv.client_id)
    const project = DEMO_PROJECTS.find(p => p.id === inv.project_id)

    // Build display line items (use real items or split subtotal)
    const displayItems = [
      { description: 'Consultoría y planificación estratégica', quantity: 1, unit_price: Math.round(inv.subtotal * 0.4) },
      { description: 'Diseño y desarrollo de activos digitales',  quantity: 1, unit_price: Math.round(inv.subtotal * 0.6) },
    ]

    return (
      <AppLayout>
        <div className="p-8 max-w-3xl">
          <button
            onClick={() => setSelected(null)}
            className="text-sm font-semibold text-blue-600 hover:text-blue-700 mb-5"
          >
            ← Volver a facturas
          </button>

          {/* Invoice document */}
          <div className="card p-10 mb-5 print:shadow-none" id="invoice-preview">
            {/* Header */}
            <div className="flex justify-between items-start mb-10">
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center">
                    <FileText size={16} className="text-white" />
                  </div>
                  <span className="text-lg font-extrabold text-gray-900">{DEMO_COMPANY.name}</span>
                </div>
                <div className="text-xs text-gray-500 leading-relaxed">
                  NIT: {DEMO_COMPANY.nit}<br />
                  {DEMO_COMPANY.address}, {DEMO_COMPANY.city}<br />
                  {DEMO_COMPANY.email}
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-black text-gray-900 tracking-tight mb-2">{inv.invoice_number}</div>
                <Badge status={inv.status} size="md" />
                <div className="text-xs text-gray-500 mt-3 leading-relaxed">
                  Emisión: {inv.issue_date}<br />
                  Vence: {inv.due_date ?? '—'}
                </div>
                {project && (
                  <div className="text-xs text-gray-400 mt-1">Proyecto: {project.name}</div>
                )}
              </div>
            </div>

            {/* Bill to */}
            <div className="bg-gray-50 rounded-xl p-4 mb-8">
              <div className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-2">Facturar a</div>
              <div className="text-base font-extrabold text-gray-900">{client?.name}</div>
              <div className="text-sm text-gray-600">{client?.company} · NIT {client?.nit}</div>
              <div className="text-xs text-gray-500">{client?.email} · {client?.city}</div>
            </div>

            {/* Line items table */}
            <table className="w-full border-collapse mb-5">
              <thead>
                <tr className="bg-gray-900">
                  {['Descripción', 'Cantidad', 'Precio unitario', 'Subtotal'].map(h => (
                    <th
                      key={h}
                      className={`px-4 py-3 text-[10px] font-bold text-white uppercase tracking-wider ${
                        h === 'Descripción' ? 'text-left' : 'text-right'
                      }`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {displayItems.map((item, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-4 py-3.5 text-sm text-gray-700">{item.description}</td>
                    <td className="px-4 py-3.5 text-sm text-gray-600 text-right">{item.quantity}</td>
                    <td className="px-4 py-3.5 text-sm text-gray-700 text-right">{formatCOP(item.unit_price)}</td>
                    <td className="px-4 py-3.5 text-sm font-bold text-gray-800 text-right">{formatCOP(item.quantity * item.unit_price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Totals */}
            <div className="flex justify-end mb-6">
              <div className="w-56 space-y-2">
                {[
                  { label: 'Subtotal', value: formatCOP(inv.subtotal) },
                  { label: `IVA (${inv.tax_rate}%)`, value: formatCOP(inv.tax_amount) },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between py-1.5 border-b border-gray-100">
                    <span className="text-sm text-gray-500">{label}</span>
                    <span className="text-sm font-bold text-gray-700">{value}</span>
                  </div>
                ))}
                <div className="flex justify-between pt-3 border-t-2 border-gray-900">
                  <span className="font-extrabold text-gray-900">TOTAL</span>
                  <span className="text-xl font-black text-blue-600">{formatCOP(inv.total)}</span>
                </div>
              </div>
            </div>

            {/* Notes */}
            {inv.notes && (
              <div className="border-l-4 border-blue-600 bg-gray-50 rounded-r-lg px-4 py-3">
                <p className="text-xs text-gray-600">{inv.notes}</p>
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex gap-3 flex-wrap">
            {inv.status === 'borrador' && (
              <button
                onClick={() => changeStatus(inv.id, 'enviada')}
                className="btn-primary"
              >
                📨 Marcar como enviada
              </button>
            )}
            {inv.status === 'enviada' && (
              <button
                onClick={() => changeStatus(inv.id, 'pagada')}
                className="px-4 py-2 bg-green-600 text-white font-semibold rounded-lg text-sm hover:bg-green-700"
              >
                ✓ Marcar como pagada
              </button>
            )}
            {inv.status === 'vencida' && (
              <button
                onClick={() => changeStatus(inv.id, 'enviada')}
                className="px-4 py-2 bg-yellow-500 text-white font-semibold rounded-lg text-sm hover:bg-yellow-600"
              >
                🔄 Reenviar factura
              </button>
            )}
            <button
              onClick={() => {
                setForm({
                  ...inv,
                  items: [{ description: 'Servicios profesionales', quantity: 1, unit_price: inv.subtotal }],
                } as any)
                setShowForm(true)
                setSelected(null)
              }}
              className="btn-secondary"
            >
              ✏️ Editar
            </button>
            <button
              onClick={() => window.print()}
              className="btn-secondary"
            >
              🖨️ Imprimir / PDF
            </button>
          </div>
        </div>

        <Modal open={showForm} onClose={() => setShowForm(false)} title="Editar factura" maxWidth="max-w-2xl">
          <InvoiceFormFields form={form} setForm={setForm} updateItem={updateItem} onSave={saveInvoice} onCancel={() => setShowForm(false)} />
        </Modal>
      </AppLayout>
    )
  }

  // ── List view ──
  return (
    <AppLayout>
      <div className="p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Facturación</h1>
            <p className="text-gray-500 text-sm mt-1">{invoices.length} facturas registradas</p>
          </div>
          <button onClick={openNew} className="btn-primary flex items-center gap-1.5">
            <Plus size={16} /> Nueva factura
          </button>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-1 gap-3 mb-6 sm:grid-cols-3 sm:gap-4">
          {[
            { label: 'Total cobrado',    value: totals.cobrado,   color: 'text-green-600' },
            { label: 'Por cobrar',       value: totals.pendiente, color: 'text-blue-600' },
            { label: 'Vencido',          value: totals.vencido,   color: 'text-red-600' },
          ].map(x => (
            <div key={x.label} className="card p-5">
              <div className={`text-[10px] font-bold uppercase tracking-wider mb-1 ${x.color}`}>{x.label}</div>
              <div className="text-2xl font-extrabold text-gray-900">{formatCOPShort(x.value)}</div>
            </div>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-5 flex-wrap">
          {['todos', 'borrador', 'enviada', 'pagada', 'vencida'].map(s => {
            const count = s === 'todos' ? invoices.length : invoices.filter(f => f.status === s).length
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
                {s === 'todos' ? 'Todas' : STATUS_LABELS[s]}
                <span className="ml-1 opacity-60">({count})</span>
              </button>
            )
          })}
        </div>

        {/* Table */}
        <div className="card overflow-hidden">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-50">
                {['Número', 'Cliente', 'Proyecto', 'Emisión', 'Vence', 'Total', 'Estado', ''].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-[10px] font-bold text-gray-500 uppercase tracking-wider border-b border-gray-200 whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((f, i) => {
                const client = DEMO_CLIENTS.find(c => c.id === f.client_id)
                const project = DEMO_PROJECTS.find(p => p.id === f.project_id)
                const overdue = f.status === 'vencida'
                return (
                  <tr
                    key={f.id}
                    className={`hover:bg-gray-50 cursor-pointer transition-colors ${i < filtered.length - 1 ? 'border-b border-gray-100' : ''}`}
                    onClick={() => setSelected(f.id)}
                  >
                    <td className="px-4 py-3 text-xs font-extrabold text-gray-800 font-mono">{f.invoice_number}</td>
                    <td className="px-4 py-3">
                      <div className="text-sm font-bold text-gray-800">{client?.name}</div>
                      <div className="text-xs text-gray-400">{client?.company}</div>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-500">{project?.name ?? '—'}</td>
                    <td className="px-4 py-3 text-xs text-gray-600">{f.issue_date}</td>
                    <td className={`px-4 py-3 text-xs font-medium ${overdue ? 'text-red-600 font-bold' : 'text-gray-600'}`}>
                      {f.due_date ?? '—'}
                    </td>
                    <td className="px-4 py-3 text-sm font-extrabold text-gray-900">{formatCOPShort(f.total)}</td>
                    <td className="px-4 py-3"><Badge status={f.status} /></td>
                    <td className="px-4 py-3">
                      <button
                        onClick={e => { e.stopPropagation(); setSelected(f.id) }}
                        className="px-2.5 py-1 bg-blue-50 text-blue-600 rounded-md text-xs font-bold hover:bg-blue-100"
                      >
                        Ver
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={showForm} onClose={() => setShowForm(false)} title="Nueva factura" maxWidth="max-w-2xl">
        <InvoiceFormFields form={form} setForm={setForm} updateItem={updateItem} onSave={saveInvoice} onCancel={() => setShowForm(false)} />
      </Modal>
    </AppLayout>
  )
}

function InvoiceFormFields({
  form, setForm, updateItem, onSave, onCancel
}: {
  form: InvoiceForm
  setForm: React.Dispatch<React.SetStateAction<InvoiceForm>>
  updateItem: (i: number, key: keyof InvoiceItemForm, value: string | number) => void
  onSave: () => void
  onCancel: () => void
}) {
  const preview = calculateInvoiceTotals(form.items, 19)

  return (
    <div>
      <div className="grid grid-cols-1 gap-3 mb-5 sm:grid-cols-2">
        <div>
          <label className="label">Número de factura</label>
          <input value={form.invoice_number} onChange={e => setForm(f => ({ ...f, invoice_number: e.target.value }))} className="input" />
        </div>
        <div>
          <label className="label">Estado</label>
          <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as InvoiceStatus }))} className="input">
            {(['borrador', 'enviada', 'pagada', 'vencida'] as InvoiceStatus[]).map(s => (
              <option key={s} value={s}>{STATUS_LABELS[s]}</option>
            ))}
          </select>
        </div>
        <div className="col-span-1 sm:col-span-2">
          <label className="label">Cliente *</label>
          <select value={form.client_id} onChange={e => setForm(f => ({ ...f, client_id: e.target.value }))} className="input">
            <option value="">Seleccionar cliente</option>
            {DEMO_CLIENTS.map(c => <option key={c.id} value={c.id}>{c.name} — {c.company}</option>)}
          </select>
        </div>
        <div className="col-span-1 sm:col-span-2">
          <label className="label">Proyecto (opcional)</label>
          <select value={form.project_id ?? ''} onChange={e => setForm(f => ({ ...f, project_id: e.target.value }))} className="input">
            <option value="">Sin proyecto asociado</option>
            {DEMO_PROJECTS.filter(p => !form.client_id || p.client_id === form.client_id).map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Fecha emisión</label>
          <input type="date" value={form.issue_date} onChange={e => setForm(f => ({ ...f, issue_date: e.target.value }))} className="input" />
        </div>
        <div>
          <label className="label">Fecha vencimiento</label>
          <input type="date" value={form.due_date ?? ''} onChange={e => setForm(f => ({ ...f, due_date: e.target.value }))} className="input" />
        </div>
      </div>

      {/* Line items */}
      <div className="mb-5">
        <div className="flex justify-between items-center mb-2">
          <label className="label mb-0">Líneas de servicio</label>
          <button
            onClick={() => setForm(f => ({ ...f, items: [...f.items, { ...EMPTY_ITEM }] }))}
            className="text-xs text-blue-600 font-bold hover:text-blue-700"
          >
            + Agregar línea
          </button>
        </div>
        {form.items.map((item, i) => (
          <div key={i} className="grid grid-cols-[3fr_1fr_2fr_auto] gap-2 mb-2 items-center">
            <input
              value={item.description}
              onChange={e => updateItem(i, 'description', e.target.value)}
              placeholder="Descripción del servicio"
              className="input text-xs py-2"
            />
            <input
              type="number"
              value={item.quantity}
              onChange={e => updateItem(i, 'quantity', Number(e.target.value))}
              placeholder="Cant."
              className="input text-xs py-2"
              min={1}
            />
            <input
              type="number"
              value={item.unit_price || ''}
              onChange={e => updateItem(i, 'unit_price', Number(e.target.value))}
              placeholder="Precio unitario"
              className="input text-xs py-2"
            />
            <button
              onClick={() => setForm(f => ({ ...f, items: f.items.filter((_, idx) => idx !== i) }))}
              className="p-1 text-gray-400 hover:text-red-500"
            >
              <X size={14} />
            </button>
          </div>
        ))}
        {/* Totals preview */}
        <div className="bg-gray-50 rounded-lg p-3 text-right mt-3">
          <span className="text-xs text-gray-500">Subtotal: <strong className="text-gray-800">{formatCOPShort(preview.subtotal)}</strong></span>
          <span className="text-xs text-gray-500 ml-4">IVA 19%: <strong className="text-gray-800">{formatCOPShort(preview.tax_amount)}</strong></span>
          <span className="text-sm font-extrabold text-blue-600 ml-4">= {formatCOPShort(preview.total)}</span>
        </div>
      </div>

      <div className="mb-5">
        <label className="label">Notas</label>
        <textarea
          value={form.notes ?? ''}
          onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
          rows={2}
          className="input resize-none"
          placeholder="Notas o condiciones de pago..."
        />
      </div>

      <div className="flex gap-2 justify-end">
        <button onClick={onCancel} className="btn-secondary">Cancelar</button>
        <button onClick={onSave} className="btn-primary">Guardar factura</button>
      </div>
    </div>
  )
}
