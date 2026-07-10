'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import PortalLayout from '@/components/portal/PortalLayout'
import { Badge } from '@/components/ui/Badge'
import {
  getClientSession, buildPortalInvoices
} from '@/lib/portal'
import {
  DEMO_CLIENTS, DEMO_PROJECTS, DEMO_INVOICES, DEMO_COMPANY
} from '@/lib/seed-data'
import { formatCOP, formatCOPShort } from '@/lib/utils'
import type { ClientSession, PortalInvoice } from '@/types/portal'
import { FileText, Download, ArrowLeft, Receipt, CheckCircle2, AlertCircle, Clock } from 'lucide-react'

// ─── Invoice PDF view ─────────────────────────────────────────────────────────
function InvoiceView({
  invoice,
  clientName,
  clientCompany,
  clientNit,
  clientEmail,
  clientCity,
  onBack,
}: {
  invoice: PortalInvoice
  clientName: string
  clientCompany: string
  clientNit: string
  clientEmail: string
  clientCity: string
  onBack: () => void
}) {
  const displayItems = [
    {
      description: 'Consultoría y planificación estratégica',
      quantity: 1,
      unit_price: Math.round(invoice.subtotal * 0.4),
    },
    {
      description: 'Diseño y desarrollo de activos digitales',
      quantity: 1,
      unit_price: Math.round(invoice.subtotal * 0.6),
    },
  ]

  return (
    <PortalLayout>
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 mb-6"
      >
        <ArrowLeft size={15} /> Volver a facturas
      </button>

      {/* Invoice document */}
      <div className="bg-white border border-gray-200 rounded-2xl p-10 mb-5 max-w-2xl" id="portal-invoice">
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
            <div className="text-3xl font-black text-gray-900 tracking-tight mb-2">
              {invoice.invoice_number}
            </div>
            <Badge status={invoice.status} size="md" />
            <div className="text-xs text-gray-500 mt-3 leading-relaxed">
              Emisión: {invoice.issue_date}<br />
              Vence: {invoice.due_date ?? '—'}
            </div>
            {invoice.projectName && (
              <div className="text-[10px] text-gray-400 mt-1">
                Proyecto: {invoice.projectName}
              </div>
            )}
          </div>
        </div>

        {/* Bill to */}
        <div className="bg-gray-50 rounded-xl p-4 mb-8">
          <div className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-2">
            Facturar a
          </div>
          <div className="text-base font-extrabold text-gray-900">{clientName}</div>
          <div className="text-sm text-gray-600">{clientCompany} · NIT {clientNit}</div>
          <div className="text-xs text-gray-500">{clientEmail} · {clientCity}</div>
        </div>

        {/* Line items */}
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
                <td className="px-4 py-3.5 text-sm text-gray-700 text-right">
                  {formatCOP(item.unit_price)}
                </td>
                <td className="px-4 py-3.5 text-sm font-bold text-gray-800 text-right">
                  {formatCOP(item.quantity * item.unit_price)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div className="flex justify-end mb-6">
          <div className="w-56 space-y-2">
            {[
              { label: 'Subtotal',                  value: formatCOP(invoice.subtotal) },
              { label: `IVA (19%)`,                 value: formatCOP(invoice.tax_amount) },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between py-1.5 border-b border-gray-100">
                <span className="text-sm text-gray-500">{label}</span>
                <span className="text-sm font-bold text-gray-700">{value}</span>
              </div>
            ))}
            <div className="flex justify-between pt-3 border-t-2 border-gray-900">
              <span className="font-extrabold text-gray-900">TOTAL</span>
              <span className="text-xl font-black text-blue-600">{formatCOP(invoice.total)}</span>
            </div>
          </div>
        </div>

        {/* Notes */}
        {invoice.notes && (
          <div className="border-l-4 border-blue-600 bg-gray-50 rounded-r-lg px-4 py-3">
            <p className="text-xs text-gray-600">{invoice.notes}</p>
          </div>
        )}

        {/* Payment info for pending */}
        {['enviada', 'vencida'].includes(invoice.status) && (
          <div className={`mt-5 p-4 rounded-xl border ${
            invoice.status === 'vencida'
              ? 'bg-red-50 border-red-200'
              : 'bg-blue-50 border-blue-200'
          }`}>
            <div className="flex items-start gap-2">
              {invoice.status === 'vencida'
                ? <AlertCircle size={15} className="text-red-600 flex-shrink-0 mt-0.5" />
                : <Clock size={15} className="text-blue-600 flex-shrink-0 mt-0.5" />
              }
              <div>
                <p className={`text-xs font-bold ${
                  invoice.status === 'vencida' ? 'text-red-700' : 'text-blue-700'
                }`}>
                  {invoice.status === 'vencida'
                    ? 'Esta factura está vencida'
                    : 'Factura pendiente de pago'
                  }
                </p>
                <p className={`text-xs mt-0.5 ${
                  invoice.status === 'vencida' ? 'text-red-600' : 'text-blue-600'
                }`}>
                  Para consultas sobre el pago contáctanos a {DEMO_COMPANY.email}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-3 max-w-2xl">
        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 btn-primary"
        >
          <Download size={15} />
          Descargar PDF
        </button>
        <button onClick={onBack} className="btn-secondary">
          ← Volver
        </button>
      </div>
    </PortalLayout>
  )
}

// ─── Invoice list ─────────────────────────────────────────────────────────────
export default function PortalInvoicesPage() {
  const router = useRouter()
  const [session, setSession]         = useState<ClientSession | null>(null)
  const [selected, setSelected]       = useState<string | null>(null)

  useEffect(() => {
    const s = getClientSession()
    if (!s?.loggedIn) { router.replace('/portal'); return }
    setSession(s)
  }, [router])

  if (!session) return null

  const client   = DEMO_CLIENTS.find(c => c.id === session.clientId)!
  const invoices = buildPortalInvoices(DEMO_INVOICES, session.clientId, DEMO_PROJECTS)

  // Detail view
  if (selected) {
    const inv = invoices.find(f => f.id === selected)!
    return (
      <InvoiceView
        invoice={inv}
        clientName={client.name}
        clientCompany={client.company}
        clientNit={client.nit}
        clientEmail={client.email}
        clientCity={client.city}
        onBack={() => setSelected(null)}
      />
    )
  }

  // Summary totals
  const totalPaid    = invoices.filter(f => f.status === 'pagada').reduce((a, f) => a + f.total, 0)
  const totalPending = invoices.filter(f => ['enviada', 'vencida'].includes(f.status)).reduce((a, f) => a + f.total, 0)
  const overdue      = invoices.filter(f => f.status === 'vencida')

  return (
    <PortalLayout>
      <div className="mb-7">
        <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Mis facturas</h1>
        <p className="text-gray-500 text-sm mt-1">
          {invoices.length} factura{invoices.length !== 1 ? 's' : ''} · {session.clientCompany}
        </p>
      </div>

      {/* Overdue alert */}
      {overdue.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 flex items-start gap-3">
          <AlertCircle size={17} className="text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-red-800">
              Tienes {overdue.length} factura{overdue.length > 1 ? 's' : ''} vencida{overdue.length > 1 ? 's' : ''}
            </p>
            <p className="text-xs text-red-600 mt-0.5">
              Por favor contáctanos a {DEMO_COMPANY.email} para coordinar el pago.
            </p>
          </div>
        </div>
      )}

      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-4 mb-7">
        {[
          {
            label: 'Total pagado',
            value: formatCOPShort(totalPaid),
            sub:   `${invoices.filter(f => f.status === 'pagada').length} facturas`,
            icon:  CheckCircle2,
            color: 'text-green-600',
            bg:    'bg-green-50',
          },
          {
            label: 'Pendiente de pago',
            value: formatCOPShort(totalPending),
            sub:   `${invoices.filter(f => ['enviada','vencida'].includes(f.status)).length} facturas`,
            icon:  Receipt,
            color: totalPending > 0 ? 'text-red-600' : 'text-gray-400',
            bg:    totalPending > 0 ? 'bg-red-50' : 'bg-gray-50',
          },
        ].map(k => {
          const Icon = k.icon
          return (
            <div key={k.label} className="bg-white border border-gray-200 rounded-xl p-5">
              <div className={`w-9 h-9 ${k.bg} rounded-xl flex items-center justify-center mb-3`}>
                <Icon size={17} className={k.color} />
              </div>
              <div className="text-2xl font-extrabold text-gray-900">{k.value}</div>
              <div className="text-xs text-gray-500 mt-1">{k.label}</div>
              <div className={`text-[11px] font-semibold mt-0.5 ${k.color}`}>{k.sub}</div>
            </div>
          )
        })}
      </div>

      {/* Invoice list */}
      {invoices.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center">
          <Receipt size={36} className="mx-auto mb-3 text-gray-300" />
          <p className="text-gray-500 font-medium">No hay facturas todavía.</p>
          <p className="text-xs text-gray-400 mt-1">
            Cuando generemos una factura para ti, aparecerá aquí.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {invoices.map(inv => (
            <button
              key={inv.id}
              onClick={() => setSelected(inv.id)}
              className="w-full bg-white border border-gray-200 rounded-xl p-5 text-left hover:border-blue-200 hover:shadow-sm transition-all group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {/* Icon */}
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    inv.status === 'pagada'  ? 'bg-green-100' :
                    inv.status === 'vencida' ? 'bg-red-100'   : 'bg-blue-50'
                  }`}>
                    {inv.status === 'pagada'
                      ? <CheckCircle2 size={18} className="text-green-600" />
                      : inv.status === 'vencida'
                      ? <AlertCircle  size={18} className="text-red-600" />
                      : <FileText     size={18} className="text-blue-600" />
                    }
                  </div>

                  {/* Invoice info */}
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-extrabold text-gray-900 font-mono text-sm">
                        {inv.invoice_number}
                      </span>
                      <Badge status={inv.status} />
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      {inv.projectName && (
                        <span className="text-xs text-gray-500">{inv.projectName}</span>
                      )}
                      <span className="text-xs text-gray-400">
                        Emitida: {inv.issue_date}
                      </span>
                      {inv.due_date && (
                        <span className={`text-xs font-medium ${
                          inv.status === 'vencida' ? 'text-red-600' : 'text-gray-400'
                        }`}>
                          {inv.status === 'vencida' ? '⚠ Venció: ' : 'Vence: '}
                          {inv.due_date}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Amount + action */}
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="font-extrabold text-gray-900">{formatCOPShort(inv.total)}</div>
                    <div className="text-[10px] text-gray-400">IVA incluido</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-blue-600 font-semibold group-hover:underline hidden sm:inline">
                      Ver factura
                    </span>
                    <Download size={15} className="text-gray-300 group-hover:text-blue-400 transition-colors" />
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </PortalLayout>
  )
}
