import Link from 'next/link'
import { ArrowRight, CheckCircle2, Zap, Shield, Users, FileText, BarChart3 } from 'lucide-react'

export const metadata = {
  title: 'FlowBill — Sistema de gestión de proyectos y facturación para agencias',
  description: 'Convierte el caos de Excel y WhatsApp en un sistema que automatiza tu operación. 7 módulos en producción: dashboard, clientes, proyectos, kanban, facturación, reportes y portal del cliente.',
  alternates: { canonical: 'https://flow-bill-tau.vercel.app/' },
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* ─── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1.5 rounded-full mb-6">
                <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
                En producción · 7 módulos activos
              </div>
              <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
                De Excel caótico a <span className="text-blue-600">sistema que automatiza</span> tu agencia
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                FlowBill es el sistema integral que convierte la dispersión de proyectos, facturas y clientes en una sola plataforma que tu equipo puede gestionar sin depender de nadie.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white font-bold px-6 py-3.5 rounded-xl hover:bg-blue-700 transition-colors text-sm"
                >
                  Probar demo gratis
                  <ArrowRight size={16} />
                </Link>
                <a
                  href="https://wvalencia-dev.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white text-gray-700 font-bold px-6 py-3.5 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors text-sm"
                >
                  Hablar con el desarrollador
                </a>
              </div>
              <div className="flex items-center gap-6 mt-8 text-xs text-gray-500">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-green-600" />
                  Sin tarjeta de crédito
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-green-600" />
                  Demo en 30 segundos
                </div>
              </div>
            </div>

            {/* Visual mockup */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-1 rotate-1">
                <div className="bg-gray-50 rounded-t-xl px-4 py-2.5 flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 bg-red-400 rounded-full"></div>
                  <div className="w-2.5 h-2.5 bg-yellow-400 rounded-full"></div>
                  <div className="w-2.5 h-2.5 bg-green-400 rounded-full"></div>
                </div>
                <div className="p-5 space-y-3">
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-blue-50 rounded-lg p-2.5">
                      <div className="text-[10px] text-gray-500 font-medium">Proyectos</div>
                      <div className="text-base font-extrabold text-blue-600">12</div>
                    </div>
                    <div className="bg-green-50 rounded-lg p-2.5">
                      <div className="text-[10px] text-gray-500 font-medium">Ingresos</div>
                      <div className="text-base font-extrabold text-green-600">$48M</div>
                    </div>
                    <div className="bg-yellow-50 rounded-lg p-2.5">
                      <div className="text-[10px] text-gray-500 font-medium">Pendientes</div>
                      <div className="text-base font-extrabold text-yellow-600">5</div>
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-20 rounded-lg flex items-end p-2">
                    <div className="flex items-end gap-1 w-full h-full">
                      <div className="flex-1 bg-white/30 rounded-t h-12"></div>
                      <div className="flex-1 bg-white/40 rounded-t h-16"></div>
                      <div className="flex-1 bg-white/50 rounded-t h-14"></div>
                      <div className="flex-1 bg-white/60 rounded-t h-20"></div>
                      <div className="flex-1 bg-white/70 rounded-t h-18"></div>
                      <div className="flex-1 bg-white/80 rounded-t h-22"></div>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <div className="bg-white border border-gray-100 rounded-lg p-2 flex items-center gap-2">
                      <div className="w-6 h-6 bg-blue-100 rounded-md flex-shrink-0"></div>
                      <div className="flex-1">
                        <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                      </div>
                      <div className="text-[9px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded font-bold">ACTIVO</div>
                    </div>
                    <div className="bg-white border border-gray-100 rounded-lg p-2 flex items-center gap-2">
                      <div className="w-6 h-6 bg-purple-100 rounded-md flex-shrink-0"></div>
                      <div className="flex-1">
                        <div className="h-2 bg-gray-200 rounded w-2/3"></div>
                      </div>
                      <div className="text-[9px] bg-yellow-100 text-yellow-700 px-1.5 py-0.5 rounded font-bold">REVISIÓN</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Stats ─────────────────────────────────────────── */}
      <section className="border-y border-gray-100 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-extrabold text-gray-900">7</div>
              <div className="text-xs text-gray-500 mt-1">Módulos en producción</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-gray-900">100%</div>
              <div className="text-xs text-gray-500 mt-1">Facturación automatizada</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-gray-900">3x</div>
              <div className="text-xs text-gray-500 mt-1">Más rápido que Excel</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-gray-900">0</div>
              <div className="text-xs text-gray-500 mt-1">Facturas perdidas</div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Features ─────────────────────────────────────── */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-3">
              Todo lo que tu agencia necesita, en un solo lugar
            </h2>
            <p className="text-gray-500 text-base">7 módulos integrados que reemplazan Excel, Word y WhatsApp</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: BarChart3, color: 'bg-blue-50 text-blue-600', title: 'Dashboard en tiempo real', desc: 'KPIs, ingresos, facturas pendientes y tareas vencidas en una sola pantalla.' },
              { icon: Users, color: 'bg-purple-50 text-purple-600', title: 'Gestión de clientes', desc: 'CRUD completo con historial de proyectos, facturas y comunicación.' },
              { icon: FileText, color: 'bg-green-50 text-green-600', title: 'Proyectos y Kanban', desc: 'Drag & drop de tareas, asignación de equipo y progreso visual.' },
              { icon: Zap, color: 'bg-yellow-50 text-yellow-600', title: 'Facturación con IVA', desc: 'Genera facturas con cálculo automático de IVA 19%, vista PDF y envío por email.' },
              { icon: BarChart3, color: 'bg-red-50 text-red-600', title: 'Reportes financieros', desc: 'Gráficas de ingresos, gastos por categoría y rentabilidad por proyecto.' },
              { icon: Shield, color: 'bg-indigo-50 text-indigo-600', title: 'Portal del cliente', desc: 'Tus clientes ven el avance de sus proyectos y aprueban entregables sin llamarte.' },
            ].map((f) => {
              const Icon = f.icon
              return (
                <div key={f.title} className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                  <div className={`w-12 h-12 rounded-xl ${f.color} flex items-center justify-center mb-4`}>
                    <Icon size={22} />
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm mb-2">{f.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{f.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── CTA Final ────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-blue-600 to-purple-600 py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-extrabold text-white tracking-tight mb-4">
            ¿Tu agencia sigue en Excel?
          </h2>
          <p className="text-blue-100 mb-8 text-base">
            Prueba FlowBill en 30 segundos. Sin tarjeta, sin compromiso. Si te gusta, conversamos sobre cómo adaptarlo a tu agencia.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 bg-white text-blue-600 font-bold px-6 py-3.5 rounded-xl hover:bg-blue-50 transition-colors text-sm"
            >
              Probar demo gratis
              <ArrowRight size={16} />
            </Link>
            <a
              href="https://wvalencia-dev.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-blue-700 text-white font-bold px-6 py-3.5 rounded-xl hover:bg-blue-800 transition-colors text-sm border border-blue-400"
            >
              Personalizar para mi agencia
            </a>
          </div>
        </div>
      </section>

      {/* ─── Footer ───────────────────────────────────────── */}
      <footer className="bg-gray-900 py-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <FileText className="text-white" size={16} />
              </div>
              <span className="text-white font-extrabold">FlowBill</span>
            </div>
            <div className="text-xs text-gray-400">
              Hecho con ❤️ por <a href="https://wvalencia-dev.vercel.app" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">Wilson Valencia</a> · Desarrollador Full-Stack
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
