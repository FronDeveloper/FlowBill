'use client'

import { useState } from 'react'
import AppLayout from '@/components/layout/AppLayout'
import { Avatar } from '@/components/ui/Avatar'
import { DEMO_TEAM, DEMO_COMPANY } from '@/lib/seed-data'
import type { CompanySettings } from '@/types'
import { Check, FileText } from 'lucide-react'

type Tab = 'empresa' | 'equipo' | 'factura'

export default function SettingsPage() {
  const [tab, setTab] = useState<Tab>('empresa')
  const [company, setCompany] = useState<CompanySettings>(DEMO_COMPANY)
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const TABS: { id: Tab; label: string }[] = [
    { id: 'empresa', label: 'Empresa' },
    { id: 'equipo',  label: 'Equipo' },
    { id: 'factura', label: 'Plantilla' },
  ]

  return (
    <AppLayout>
      <div className="p-8 max-w-3xl">
        <div className="mb-7">
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Configuración</h1>
          <p className="text-gray-500 text-sm mt-1">Administra tu cuenta, empresa y preferencias</p>
        </div>

        {/* Tab switcher */}
        <div className="flex gap-1 mb-7 bg-gray-100 rounded-xl p-1 w-fit">
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                tab === t.id
                  ? 'bg-white text-gray-900 font-bold shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* ── Empresa tab ── */}
        {tab === 'empresa' && (
          <div className="card p-6">
            <h3 className="font-bold text-gray-900 mb-5">Datos de la empresa</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { key: 'name' as const,    label: 'Nombre de la empresa', full: true },
                { key: 'nit' as const,     label: 'NIT' },
                { key: 'email' as const,   label: 'Email de contacto' },
                { key: 'phone' as const,   label: 'Teléfono' },
                { key: 'address' as const, label: 'Dirección', full: true },
                { key: 'city' as const,    label: 'Ciudad' },
                { key: 'website' as const, label: 'Sitio web' },
                { key: 'tax_rate' as const,label: 'IVA por defecto (%)' },
              ].map(({ key, label, full }) => (
                <div key={key} className={full ? 'col-span-2' : ''}>
                  <label className="label">{label}</label>
                  <input
                    value={String(company[key] ?? '')}
                    onChange={e => setCompany(c => ({ ...c, [key]: key === 'tax_rate' ? Number(e.target.value) : e.target.value }))}
                    type={key === 'tax_rate' ? 'number' : 'text'}
                    className="input"
                  />
                </div>
              ))}
              <div className="col-span-2">
                <label className="label">Nota al pie de facturas</label>
                <textarea
                  value={company.invoice_notes ?? ''}
                  onChange={e => setCompany(c => ({ ...c, invoice_notes: e.target.value }))}
                  rows={3}
                  className="input resize-none"
                />
              </div>
            </div>
            <div className="flex items-center gap-3 mt-6">
              <button onClick={handleSave} className="btn-primary">
                Guardar cambios
              </button>
              {saved && (
                <span className="flex items-center gap-1.5 text-sm font-semibold text-green-600">
                  <Check size={14} /> Guardado correctamente
                </span>
              )}
            </div>
          </div>
        )}

        {/* ── Equipo tab ── */}
        {tab === 'equipo' && (
          <div className="card">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <div className="font-bold text-gray-900">Colaboradores ({DEMO_TEAM.length})</div>
              <button className="btn-primary text-xs py-1.5 px-3">+ Invitar</button>
            </div>
            {DEMO_TEAM.map(u => (
              <div key={u.id} className="flex items-center gap-3 px-6 py-4 border-b border-gray-50 last:border-0">
                <Avatar user={u} size={40} />
                <div className="flex-1">
                  <div className="text-sm font-bold text-gray-900">{u.full_name}</div>
                  <div className="text-xs text-gray-400">{u.email}</div>
                </div>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                  u.role === 'admin'
                    ? 'bg-blue-50 text-blue-700'
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {u.role === 'admin' ? 'Administrador' : 'Colaborador'}
                </span>
                {u.active && (
                  <span className="w-2 h-2 rounded-full bg-green-500" title="Activo" />
                )}
              </div>
            ))}
          </div>
        )}

        {/* ── Factura template tab ── */}
        {tab === 'factura' && (
          <div className="card p-6">
            <h3 className="font-bold text-gray-900 mb-2">Vista previa de plantilla</h3>
            <p className="text-xs text-gray-400 mb-5">
              Así se verán tus facturas generadas. Actualiza los datos en la pestaña Empresa.
            </p>

            {/* Mini invoice preview */}
            <div className="border border-gray-200 rounded-xl p-6 bg-gray-50">
              {/* Header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                      <FileText size={14} className="text-white" />
                    </div>
                    <span className="font-extrabold text-gray-900">{company.name}</span>
                  </div>
                  <div className="text-xs text-gray-500 leading-relaxed">
                    NIT: {company.nit}<br />
                    {company.city} · {company.email}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-black text-gray-900">FAC-2025-XXX</div>
                  <div className="text-xs text-gray-400 mt-1">IVA: {company.tax_rate}%</div>
                </div>
              </div>

              {/* Placeholder table */}
              <div className="h-16 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                <span className="text-xs text-gray-400">Líneas de servicio · Subtotal · IVA · Total</span>
              </div>

              {/* Footer note */}
              <div className="border-l-4 border-blue-600 bg-white rounded-r-lg px-3 py-2">
                <p className="text-xs text-gray-500 italic">{company.invoice_notes}</p>
              </div>
            </div>

            <p className="text-xs text-gray-400 mt-4">
              💡 La vista PDF se genera con la impresión del navegador (Ctrl+P → “Guardar como PDF”) sobre esta plantilla. La generación nativa de PDF con <code className="bg-gray-100 px-1 rounded">jsPDF</code> está planeada como mejora.
            </p>
          </div>
        )}
      </div>
    </AppLayout>
  )
}
