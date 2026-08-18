'use client'

import AppLayout from '@/components/layout/AppLayout'
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { DEMO_CLIENTS, DEMO_INVOICES, MONTHLY_REVENUE } from '@/lib/seed-data'
import { formatCOP, formatCOPShort } from '@/lib/utils'

const COLORS = {
  pagada: '#16a34a',
  enviada: '#2563eb',
  vencida: '#dc2626',
  borrador: '#d1d5db',
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-lg text-xs">
      {label && <p className="font-bold text-gray-700 mb-1">{label}</p>}
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color || p.fill }}>
          {p.name}: {typeof p.value === 'number' ? formatCOPShort(p.value) : p.value}
        </p>
      ))}
    </div>
  )
}

export default function ReportsPage() {
  const totalFact = DEMO_INVOICES.reduce((a, f) => a + f.total, 0)
  const totalPaid = DEMO_INVOICES.filter(f => f.status === 'pagada').reduce((a, f) => a + f.total, 0)
  const totalPend = DEMO_INVOICES.filter(f => ['enviada', 'vencida'].includes(f.status)).reduce((a, f) => a + f.total, 0)
  const cobro = totalPaid + totalPend > 0 ? Math.round(totalPaid / (totalPaid + totalPend) * 100) : 0

  const byClient = DEMO_CLIENTS
    .map(c => ({
      name: c.company.replace(' SAS', '').replace(' Ltda', '').replace(' SA', '').replace(' & Asociados', ''),
      value: DEMO_INVOICES.filter(f => f.client_id === c.id && f.status === 'pagada').reduce((a, f) => a + f.total, 0),
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5)

  const statusDist = [
    { name: 'Pagadas',    value: DEMO_INVOICES.filter(f => f.status === 'pagada').length,   fill: COLORS.pagada },
    { name: 'Enviadas',   value: DEMO_INVOICES.filter(f => f.status === 'enviada').length,  fill: COLORS.enviada },
    { name: 'Vencidas',   value: DEMO_INVOICES.filter(f => f.status === 'vencida').length,  fill: COLORS.vencida },
    { name: 'Borradores', value: DEMO_INVOICES.filter(f => f.status === 'borrador').length, fill: COLORS.borrador },
  ]

  const cobradoPorMes = MONTHLY_REVENUE.map(m => ({
    month: m.month,
    cobrado: m.pagado,
    pendiente: m.pendiente,
  }))

  return (
    <AppLayout>
      <div className="p-4 sm:p-8 max-w-[1100px]">
        {/* Header */}
        <div className="mb-7">
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Reportes financieros</h1>
          <p className="text-gray-500 text-sm mt-1">Análisis de facturación e ingresos</p>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 gap-3 mb-7 sm:grid-cols-3 sm:gap-4">
          {[
            { label: 'Total facturado',  value: formatCOP(totalFact), sub: 'histórico acumulado' },
            { label: 'Total cobrado',    value: formatCOP(totalPaid), sub: 'facturas pagadas' },
            { label: 'Tasa de cobro',    value: `${cobro}%`,          sub: 'efectividad de cobro' },
          ].map(x => (
            <div key={x.label} className="card p-6">
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">{x.label}</div>
              <div className="text-2xl font-extrabold text-gray-900 mt-1">{x.value}</div>
              <div className="text-xs text-gray-400 mt-1">{x.sub}</div>
            </div>
          ))}
        </div>

        {/* Charts row 1 */}
        <div className="grid grid-cols-1 gap-5 mb-5 lg:grid-cols-[3fr_2fr]">
          {/* Area chart: ingresos por mes */}
          <div className="card p-6">
            <h3 className="font-bold text-gray-900 text-sm mb-1">Ingresos por mes</h3>
            <p className="text-xs text-gray-400 mb-5">Cobrado vs pendiente en COP</p>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={cobradoPorMes}>
                <defs>
                  <linearGradient id="rPag" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="rPend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#dc2626" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#dc2626" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={formatCOPShort} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
                <Area type="monotone" dataKey="cobrado"   name="Cobrado"   stroke="#2563eb" fill="url(#rPag)"  strokeWidth={2.5} />
                <Area type="monotone" dataKey="pendiente" name="Pendiente" stroke="#dc2626" fill="url(#rPend)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Pie chart: distribución */}
          <div className="card p-6">
            <h3 className="font-bold text-gray-900 text-sm mb-1">Estado de facturas</h3>
            <p className="text-xs text-gray-400 mb-5">Distribución por estado</p>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={statusDist}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  dataKey="value"
                  paddingAngle={2}
                >
                  {statusDist.map((s, i) => (
                    <Cell key={i} fill={s.fill} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: any, n: any, p: any) => [`${v} facturas`, p.payload.name]} />
                <Legend
                  wrapperStyle={{ fontSize: 11 }}
                  formatter={(_v, e: any) => e.payload.name}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar chart: top clients */}
        <div className="card p-6 mb-5">
          <h3 className="font-bold text-gray-900 text-sm mb-1">Top 5 clientes — ingresos cobrados</h3>
          <p className="text-xs text-gray-400 mb-5">Ordenado por total pagado</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={byClient} layout="vertical" margin={{ left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={formatCOPShort} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#4b5563' }} width={130} axisLine={false} tickLine={false} />
              <Tooltip formatter={(v: any) => [formatCOP(v), 'Cobrado']} />
              <Bar dataKey="value" fill="#2563eb" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Invoice table summary */}
        <div className="card overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 font-bold text-sm text-gray-900">
            Resumen de cobros — últimos 6 meses
          </div>
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-50">
                {['Mes', 'Cobrado', 'Pendiente', 'Total emitido', 'Tasa'].map(h => (
                  <th key={h} className="px-5 py-3 text-left text-[10px] font-bold text-gray-500 uppercase tracking-wider border-b border-gray-100">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MONTHLY_REVENUE.map((row, i) => {
                const emitido = row.pagado + row.pendiente
                const tasa = emitido > 0 ? Math.round(row.pagado / emitido * 100) : 100
                return (
                  <tr key={row.month} className={`${i < MONTHLY_REVENUE.length - 1 ? 'border-b border-gray-50' : ''} hover:bg-gray-50`}>
                    <td className="px-5 py-3 text-sm font-bold text-gray-700">{row.month}</td>
                    <td className="px-5 py-3 text-sm text-green-700 font-bold">{formatCOPShort(row.pagado)}</td>
                    <td className="px-5 py-3 text-sm text-yellow-600">{formatCOPShort(row.pendiente)}</td>
                    <td className="px-5 py-3 text-sm text-gray-700">{formatCOPShort(emitido)}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-gray-100 rounded-full h-1.5">
                          <div className="bg-green-500 h-1.5 rounded-full" style={{ width: `${tasa}%` }} />
                        </div>
                        <span className="text-xs font-bold text-gray-700">{tasa}%</span>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  )
}
