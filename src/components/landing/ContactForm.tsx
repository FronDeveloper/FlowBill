'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { CheckCircle2, AlertCircle, Send, Loader2 } from 'lucide-react'

// Mapeo de la query param ?plan=… (botones de la sección de planes)
const PLAN_FROM_PARAM: Record<string, string> = {
  basico: 'Plan Básico',
  profesional: 'Plan Profesional',
  empresarial: 'Plan Empresarial',
  setup: 'FlowBill Setup (implementación inicial)',
}

const PLAN_OPTIONS = [
  'Solo quiero información',
  'Plan Básico',
  'Plan Profesional',
  'Plan Empresarial',
  'FlowBill Setup (implementación inicial)',
  'FlowBill Support (soporte mensual)',
  'FlowBill Consulting (consultoría)',
  'FlowBill Academy (capacitación)',
  'FlowBill Dev (desarrollo a medida)',
]

type Status = 'idle' | 'sending' | 'ok' | 'error'

/**
 * Formulario de contacto comercial de FlowBill ("habla con un asesor").
 * Envía POST /api/contacto → tabla contact_requests en Supabase.
 */
export function ContactForm() {
  const searchParams = useSearchParams()

  const [nombre, setNombre] = useState('')
  const [agencia, setAgencia] = useState('')
  const [email, setEmail] = useState('')
  const [telefono, setTelefono] = useState('')
  const [plan, setPlan] = useState(PLAN_OPTIONS[0])
  const [mensaje, setMensaje] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  // Preseleccionar el plan si llega ?plan=basico|profesional|empresarial|setup
  useEffect(() => {
    const p = searchParams.get('plan')
    if (p && PLAN_FROM_PARAM[p]) {
      setPlan(PLAN_FROM_PARAM[p])
    }
  }, [searchParams])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    setErrorMsg('')

    try {
      const res = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, agencia, email, telefono, plan, mensaje }),
      })
      const data = await res.json()

      if (!res.ok) {
        setErrorMsg(data?.error || 'No pudimos enviar tu mensaje. Intenta de nuevo o escríbenos por WhatsApp.')
        setStatus('error')
        return
      }

      setStatus('ok')
    } catch {
      setErrorMsg('Error de conexión. Verifica tu internet e intenta de nuevo, o escríbenos por WhatsApp.')
      setStatus('error')
    }
  }

  if (status === 'ok') {
    return (
      <div className="bg-white border border-gray-100 rounded-2xl shadow-lg p-8 text-center">
        <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 size={28} className="text-green-600" />
        </div>
        <h3 className="text-lg font-extrabold text-gray-900 mb-2">¡Gracias, {nombre.split(' ')[0]}!</h3>
        <p className="text-sm text-gray-600 leading-relaxed mb-2">
          Recibimos tu solicitud{plan !== 'Solo quiero información' ? ` sobre el ${plan.toLowerCase()}` : ''}. Un asesor
          te contactará en horario hábil (L–V, 8:00–18:00).
        </p>
        <p className="text-xs text-gray-500 mb-6">
          ¿Quieres una respuesta inmediata? Escríbenos por WhatsApp.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus('idle')
            setNombre('')
            setAgencia('')
            setEmail('')
            setTelefono('')
            setPlan(PLAN_OPTIONS[0])
            setMensaje('')
          }}
          className="text-sm font-bold text-blue-600 hover:text-blue-700"
        >
          Enviar otra solicitud →
        </button>
      </div>
    )
  }

  const inputClass =
    'w-full text-sm text-gray-900 bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition'

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-gray-100 rounded-2xl shadow-lg p-6 md:p-8 space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contacto-nombre" className="block text-xs font-bold text-gray-700 mb-1.5">
            Tu nombre *
          </label>
          <input
            id="contacto-nombre"
            type="text"
            required
            maxLength={80}
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ana Gómez"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="contacto-agencia" className="block text-xs font-bold text-gray-700 mb-1.5">
            Agencia o empresa
          </label>
          <input
            id="contacto-agencia"
            type="text"
            maxLength={100}
            value={agencia}
            onChange={(e) => setAgencia(e.target.value)}
            placeholder="Estudio Creativo S.A.S."
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contacto-email" className="block text-xs font-bold text-gray-700 mb-1.5">
            Correo electrónico *
          </label>
          <input
            id="contacto-email"
            type="email"
            required
            maxLength={254}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ana@tuagencia.com"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="contacto-telefono" className="block text-xs font-bold text-gray-700 mb-1.5">
            WhatsApp (opcional)
          </label>
          <input
            id="contacto-telefono"
            type="tel"
            maxLength={20}
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            placeholder="+57 300 000 0000"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contacto-plan" className="block text-xs font-bold text-gray-700 mb-1.5">
          Plan o servicio de interés
        </label>
        <select
          id="contacto-plan"
          value={plan}
          onChange={(e) => setPlan(e.target.value)}
          className={inputClass}
        >
          {PLAN_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="contacto-mensaje" className="block text-xs font-bold text-gray-700 mb-1.5">
          Cuéntanos sobre tu agencia (opcional)
        </label>
        <textarea
          id="contacto-mensaje"
          rows={4}
          maxLength={1000}
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          placeholder="Número de personas del equipo, proyectos que manejas al mes, qué usas hoy para gestionarlos…"
          className={`${inputClass} resize-none`}
        />
      </div>

      {status === 'error' && (
        <div className="flex items-start gap-2 bg-red-50 border border-red-100 text-red-700 text-xs rounded-xl p-3">
          <AlertCircle size={15} className="flex-shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 text-white text-sm font-bold px-6 py-3.5 rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'sending' ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Enviando…
          </>
        ) : (
          <>
            <Send size={16} />
            Enviar solicitud
          </>
        )}
      </button>

      <p className="text-[11px] text-gray-400 text-center leading-relaxed">
        Tus datos se usan únicamente para contactarte sobre FlowBill (Ley 1581 de 2012).
      </p>
    </form>
  )
}
