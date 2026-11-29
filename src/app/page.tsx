import Link from 'next/link'
import { Suspense } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Check,
  Zap,
  Shield,
  Users,
  FileText,
  BarChart3,
  LifeBuoy,
  Compass,
  GraduationCap,
  Code2,
  Wrench,
  BadgePercent,
  Gift,
  Sparkles,
  MessageCircle,
  Clock,
  ChevronDown,
  MapPin,
} from 'lucide-react'
import { LogoIcon } from '@/components/ui/Logo'
import { LandingNavbar } from '@/components/landing/LandingNavbar'
import { ContactForm } from '@/components/landing/ContactForm'

export const metadata = {
  title: 'FlowBill — Sistema de gestión de proyectos y facturación para agencias',
  description:
    'Convierte el caos de Excel y WhatsApp en un sistema que automatiza tu agencia: proyectos Kanban, facturación con IVA 19%, reportes y portal del cliente. Planes desde CO$80.000/mes. Demo funcional con 7 módulos.',
  alternates: { canonical: 'https://flowbill-web.vercel.app/' },
}

// ─── Datos de contacto comercial (coherentes con FloatingWhatsApp) ─────────
const WHATSAPP_NUMBER = '573012821174'
const WHATSAPP_MESSAGE = 'Hola, vi FlowBill y me interesa implementarlo en mi agencia. ¿Me cuentan más?'

function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

function WhatsAppIcon({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}

// ─── Datos de planes y servicios (fuente: Estudio de Mercados y Estudio Técnico) ──
const PLANES = [
  {
    id: 'basico',
    name: 'Básico',
    tagline: 'Para microagencias que empiezan a ordenarse',
    price: 'CO$80.000',
    period: '/mes',
    destacado: false,
    features: [
      'Hasta 3 usuarios administradores',
      'Proyectos ilimitados con tablero Kanban',
      'Facturación con IVA 19% e impresión a PDF',
      'Panel administrativo con métricas',
      'Soporte por correo en horario hábil',
    ],
  },
  {
    id: 'profesional',
    name: 'Profesional',
    tagline: 'Para agencias que quieren portal propio para sus clientes',
    price: 'CO$150.000',
    period: '/mes',
    destacado: true,
    features: [
      'Todo lo del Plan Básico',
      'Usuarios administradores ilimitados',
      'Portal de clientes con aprobaciones y comentarios',
      'Reportes avanzados de proyectos y facturas',
      'Soporte prioritario (respuesta ≤ 4 h hábiles)',
    ],
  },
  {
    id: 'empresarial',
    name: 'Empresarial',
    tagline: 'Para grupos con varias sucursales o líneas de negocio',
    price: 'CO$300.000',
    period: '/mes',
    destacado: false,
    features: [
      'Todo lo del Plan Profesional',
      'Gestión multi-sucursal (en desarrollo)',
      'Pasarelas de pago y API (hoja de ruta)',
      'Soporte prioritario (respuesta < 1 h hábil)',
      'Acompañamiento dedicado',
    ],
  },
]

const SERVICIOS = [
  {
    icon: LifeBuoy,
    color: 'bg-green-50 text-green-600',
    name: 'FlowBill Support',
    title: 'Soporte técnico mensual',
    desc: 'Atención de incidencias por correo y WhatsApp, resolución de bugs, consultas de uso, actualizaciones menores y monitoreo de salud del sistema.',
    meta: 'L–V 8:00–18:00 · respuesta ≤ 4 h · críticos ≤ 24 h',
  },
  {
    icon: Compass,
    color: 'bg-blue-50 text-blue-600',
    name: 'FlowBill Consulting',
    title: 'Consultoría técnica',
    desc: 'Análisis de los procesos de tu agencia, propuesta de configuración óptima de FlowBill, personalizaciones, documentación y sesión de capacitación.',
    meta: 'Sesiones de 1–4 h · alcance personalizado',
  },
  {
    icon: GraduationCap,
    color: 'bg-purple-50 text-purple-600',
    name: 'FlowBill Academy',
    title: 'Capacitación personalizada',
    desc: 'Sesión en vivo de 2 horas con pantalla compartida, casos de uso específicos de tu negocio, grabación de la sesión y bloque de preguntas.',
    meta: 'Videollamada · grabación incluida · Q&A',
  },
  {
    icon: Code2,
    color: 'bg-yellow-50 text-yellow-600',
    name: 'FlowBill Dev',
    title: 'Desarrollo a medida',
    desc: 'Funcionalidades personalizadas para adaptar FlowBill a tus flujos: análisis de requisitos, propuesta técnica con costo y plazo, desarrollo, pruebas y despliegue.',
    meta: '1–4 semanas · garantía de 30 días',
  },
]

const FAQS = [
  {
    q: '¿Los datos que veré en la demo son reales?',
    a: 'No. La demo viene precargada con datos de demostración (clientes, proyectos y facturas ficticios) para que puedas recorrer el flujo completo: la agencia organiza y factura, y el cliente revisa y aprueba desde su portal. Tus datos reales se cargan al contratar el servicio, opcionalmente con FlowBill Setup.',
  },
  {
    q: '¿Cómo calcula FlowBill las facturas?',
    a: 'Cada factura calcula automáticamente el subtotal de sus ítems, aplica el IVA colombiano del 19% con el redondeo correcto y muestra el total, con vista imprimible a PDF directamente desde el navegador. Puedes revisar el detalle matemático de cada factura antes de enviarla.',
  },
  {
    q: '¿Puedo migrar mis datos de Excel a FlowBill?',
    a: 'Sí. El servicio FlowBill Setup (pago único) incluye la migración de hasta 500 registros (clientes, proyectos y facturas históricas), la personalización visual con tu marca y una capacitación en vivo de 2 horas para tu equipo, con garantía de 30 días post-implementación.',
  },
  {
    q: '¿Cómo activan mis clientes su portal?',
    a: 'Con el Plan Profesional: habilitamos el portal de tu agencia y cada cliente accede con sus credenciales para ver el avance de sus proyectos, descargar las facturas pendientes de pago y aprobar o comentar los entregables, sin que tengas que llamarlo.',
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white scroll-smooth">
      <LandingNavbar />

      {/* ─── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1.5 rounded-full mb-6">
                <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
                SaaS para agencias · Demo funcional con 7 módulos
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
                De Excel caótico a un sistema que{' '}
                <span className="text-blue-600">factura, planifica y muestra el avance a tus clientes</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                FlowBill centraliza clientes, proyectos y facturación con IVA colombiano en una sola plataforma, y le
                da a tus clientes un portal para seguir el avance y aprobar entregables sin llamarte.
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
                  href="#planes"
                  className="inline-flex items-center justify-center gap-2 bg-white text-gray-700 font-bold px-6 py-3.5 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors text-sm"
                >
                  Ver planes y precios
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-8 text-xs text-gray-500">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-green-600" />
                  Sin tarjeta de crédito
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-green-600" />
                  Demo en 30 segundos
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-green-600" />
                  Datos de demostración incluidos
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
              <div className="text-xs text-gray-500 mt-1">Módulos integrados</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-gray-900">13</div>
              <div className="text-xs text-gray-500 mt-1">Pantallas funcionales</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-gray-900">2</div>
              <div className="text-xs text-gray-500 mt-1">Roles: agencia y cliente</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-gray-900">CO$80K</div>
              <div className="text-xs text-gray-500 mt-1">Plan de entrada por mes</div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Características ───────────────────────────────── */}
      <section id="caracteristicas" className="py-20 scroll-mt-20">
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
              { icon: Zap, color: 'bg-yellow-50 text-yellow-600', title: 'Facturación con IVA', desc: 'Genera facturas con cálculo automático de IVA 19% y vista imprimible a PDF desde el navegador.' },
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

      {/* ─── Cómo funciona ─────────────────────────────────── */}
      <section id="como-funciona" className="py-20 bg-gray-50 scroll-mt-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-3">
              Así funciona FlowBill en el día a día
            </h2>
            <p className="text-gray-500 text-base">
              Dos roles conectados: tu equipo gestiona y tus clientes aprueban, cada uno desde su propio espacio.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                num: '1',
                title: 'La agencia organiza',
                desc: 'Carga tus clientes y crea proyectos con tablero Kanban: tareas por hacer, en progreso y terminadas, con el equipo asignado y el progreso visible.',
              },
              {
                num: '2',
                title: 'La agencia factura',
                desc: 'Genera facturas con datos pre-cargados del proyecto, IVA del 19% calculado automáticamente y vista imprimible a PDF, listas para enviar.',
              },
              {
                num: '3',
                title: 'El cliente aprueba',
                desc: 'Tu cliente entra al portal, ve el avance de su proyecto en tiempo real, descarga las facturas pendientes de pago y aprueba los entregables.',
              },
            ].map((paso) => (
              <div key={paso.num} className="bg-white border border-gray-100 rounded-2xl p-6 relative hover:shadow-lg transition-shadow">
                <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-extrabold flex items-center justify-center mb-4 text-sm">
                  {paso.num}
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2">{paso.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{paso.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Planes y precios ──────────────────────────────── */}
      <section id="planes" className="py-20 scroll-mt-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-4">
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-3">
              Planes y precios claros, sin sorpresas
            </h2>
            <p className="text-gray-500 text-base">
              Suscripción mensual por agencia, en pesos colombianos. Cancela cuando quieras.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12 items-stretch">
            {PLANES.map((p) => (
              <div
                key={p.id}
                className={`relative flex flex-col rounded-2xl p-7 transition-shadow ${
                  p.destacado
                    ? 'bg-white border-2 border-blue-600 shadow-xl'
                    : 'bg-white border border-gray-200 hover:shadow-lg'
                }`}
              >
                {p.destacado && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[11px] font-bold px-3 py-1.5 rounded-full whitespace-nowrap">
                    El más elegido
                  </div>
                )}
                <h3 className="font-extrabold text-gray-900 text-lg">{p.name}</h3>
                <p className="text-xs text-gray-500 mt-1 mb-4 leading-relaxed">{p.tagline}</p>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-3xl font-extrabold text-gray-900">{p.price}</span>
                  <span className="text-sm text-gray-400 font-medium">{p.period}</span>
                </div>
                <ul className="space-y-2.5 mb-8 flex-1">
                  {p.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm text-gray-600">
                      <Check size={15} className={`flex-shrink-0 mt-0.5 ${p.destacado ? 'text-blue-600' : 'text-green-600'}`} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/?plan=${p.id}#contacto`}
                  className={`inline-flex items-center justify-center gap-2 w-full font-bold px-5 py-3 rounded-xl transition-colors text-sm ${
                    p.destacado
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-900 text-white hover:bg-gray-800'
                  }`}
                >
                  Empezar con este plan
                  <ArrowRight size={15} />
                </Link>
              </div>
            ))}
          </div>

          {/* FlowBill Setup */}
          <div className="mt-8 bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100 rounded-2xl p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="w-12 h-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center flex-shrink-0">
                <Wrench size={22} />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="font-extrabold text-gray-900 text-lg">FlowBill Setup</h3>
                  <span className="text-[11px] font-bold text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded-full">
                    Pago único
                  </span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Implementación inicial de tu agencia: migración de hasta 500 registros (clientes, proyectos y
                  facturas), personalización visual con tu marca, capacitación en vivo de 2 horas y garantía de 30
                  días post-implementación.
                </p>
              </div>
              <div className="flex flex-col items-start md:items-end gap-2 flex-shrink-0">
                <div className="text-2xl font-extrabold text-gray-900">
                  Desde CO$500.000
                  <span className="text-xs font-medium text-gray-400 ml-1">pago único</span>
                </div>
                <a
                  href="/?plan=setup#contacto"
                  className="inline-flex items-center gap-1.5 bg-indigo-600 text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:bg-indigo-700 transition-colors"
                >
                  Solicitar implementación
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </div>

          {/* Promociones */}
          <div className="grid sm:grid-cols-3 gap-4 mt-8">
            {[
              { icon: BadgePercent, text: '10% de descuento pagando los 12 meses por adelantado' },
              { icon: Gift, text: 'Primer mes gratis al contratar el Plan Profesional' },
              { icon: Sparkles, text: '50% de descuento en Setup para los primeros 10 clientes' },
            ].map((promo) => {
              const Icon = promo.icon
              return (
                <div key={promo.text} className="flex items-center gap-3 bg-gray-50 border border-gray-100 rounded-xl p-4">
                  <div className="w-9 h-9 rounded-lg bg-white border border-gray-100 text-blue-600 flex items-center justify-center flex-shrink-0">
                    <Icon size={17} />
                  </div>
                  <p className="text-xs text-gray-600 font-medium leading-relaxed">{promo.text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── Servicios complementarios ─────────────────────── */}
      <section id="servicios" className="py-20 bg-gray-50 scroll-mt-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-3">
              Servicios complementarios para tu operación
            </h2>
            <p className="text-gray-500 text-base">
              Acompañamiento profesional para que FlowBill se adapte a tu agencia, y no al contrario.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {SERVICIOS.map((s) => {
              const Icon = s.icon
              return (
                <div key={s.name} className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-11 h-11 rounded-xl ${s.color} flex items-center justify-center flex-shrink-0`}>
                      <Icon size={20} />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wide">{s.name}</div>
                      <h3 className="font-bold text-gray-900 text-sm">{s.title}</h3>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed mb-3">{s.desc}</p>
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-gray-400">
                    <Clock size={13} />
                    {s.meta}
                  </div>
                </div>
              )
            })}
          </div>

          <p className="text-center text-xs text-gray-400 mt-8">
            Servicios cotizados caso a caso según el alcance.{' '}
            <a href="#contacto" className="text-blue-600 font-bold hover:underline">
              Pide tu propuesta sin costo
            </a>
            .
          </p>
        </div>
      </section>

      {/* ─── FAQ ───────────────────────────────────────────── */}
      <section id="faq" className="py-20 scroll-mt-20">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-3">Preguntas frecuentes</h2>
            <p className="text-gray-500 text-base">Lo que más preguntan las agencias antes de empezar.</p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq) => (
              <details key={faq.q} className="group bg-white border border-gray-200 rounded-2xl overflow-hidden">
                <summary className="flex items-center justify-between gap-4 cursor-pointer px-6 py-4 text-sm font-bold text-gray-900 hover:bg-gray-50 list-none [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <ChevronDown size={18} className="flex-shrink-0 text-gray-400 transition-transform group-open:rotate-180" />
                </summary>
                <div className="px-6 pb-5 pt-1">
                  <p className="text-sm text-gray-500 leading-relaxed">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Contacto ──────────────────────────────────────── */}
      <section id="contacto" className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50 scroll-mt-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Información */}
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-3">
                Habla con un asesor de FlowBill
              </h2>
              <p className="text-gray-600 text-base leading-relaxed mb-6">
                Cuéntanos cómo opera tu agencia hoy y te proponemos el plan ideal: configuración, migración de datos
                y capacitación incluidas según el servicio que necesites.
              </p>

              <ul className="space-y-3 mb-8">
                {[
                  'Respuesta en horario hábil (L–V, 8:00–18:00, hora Colombia)',
                  'Demo guiada en videollamada de 15–20 minutos',
                  'Propuesta de configuración para tu agencia sin costo',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-gray-600">
                    <CheckCircle2 size={16} className="text-green-600 flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>

              {/* WhatsApp */}
              <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-xl bg-green-500 text-white flex items-center justify-center flex-shrink-0">
                    <WhatsAppIcon size={22} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm">Atención por WhatsApp</h3>
                    <p className="text-xs text-gray-500">La vía más rápida para resolver tus dudas</p>
                  </div>
                </div>
                <a
                  href={whatsappUrl(WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-500 text-white text-sm font-bold px-5 py-3 rounded-xl hover:bg-green-600 transition-colors"
                >
                  <MessageCircle size={16} />
                  Escribir por WhatsApp
                </a>
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-400 mt-6">
                <MapPin size={14} />
                Operación 100% digital · Atendemos toda Colombia
              </div>
            </div>

            {/* Formulario */}
            <Suspense
              fallback={
                <div className="bg-white border border-gray-100 rounded-2xl shadow-lg p-8 h-96 animate-pulse" />
              }
            >
              <ContactForm />
            </Suspense>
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
            Prueba FlowBill en 30 segundos. Sin tarjeta, sin compromiso. Si te gusta, un asesor te ayuda a
            implementarlo en tu agencia.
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
              href="#contacto"
              className="inline-flex items-center justify-center gap-2 bg-blue-700 text-white font-bold px-6 py-3.5 rounded-xl hover:bg-blue-800 transition-colors text-sm border border-blue-400"
            >
              Hablar con un asesor
            </a>
          </div>
        </div>
      </section>

      {/* ─── Footer ───────────────────────────────────────── */}
      <footer className="bg-gray-900 py-14">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-10 pb-10 border-b border-gray-800">
            {/* Marca */}
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <LogoIcon size={32} />
                <span className="text-white font-extrabold text-lg">FlowBill</span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed max-w-xs">
                Sistema de gestión de proyectos y facturación para agencias creativas. Hecho en Colombia, con IVA
                colombiano incluido desde el día uno.
              </p>
            </div>

            {/* Producto */}
            <div>
              <h3 className="text-white font-bold text-sm mb-4">Producto</h3>
              <ul className="space-y-2.5 text-xs">
                {[
                  { label: 'Características', href: '#caracteristicas' },
                  { label: 'Cómo funciona', href: '#como-funciona' },
                  { label: 'Planes y precios', href: '#planes' },
                  { label: 'Servicios', href: '#servicios' },
                  { label: 'Preguntas frecuentes', href: '#faq' },
                  { label: 'Demo / Iniciar sesión', href: '/login' },
                ].map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-gray-400 hover:text-white transition-colors">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contacto */}
            <div>
              <h3 className="text-white font-bold text-sm mb-4">Contacto</h3>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <a href="#contacto" className="text-gray-400 hover:text-white transition-colors">
                    Formulario de contacto
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappUrl(WHATSAPP_MESSAGE)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    WhatsApp comercial
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-3">
            <div className="text-xs text-gray-500">© 2026 FlowBill · Gestión para agencias · Hecho en Colombia</div>
            <div className="text-xs text-gray-500">
              Desarrollado por{' '}
              <a
                href="https://indexxel.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white font-medium transition-colors"
              >
                Wilson Valencia
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
