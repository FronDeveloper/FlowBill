'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { FileText, ArrowRight, Sparkles, X } from 'lucide-react'

const DEMO_MODE =
  !process.env.NEXT_PUBLIC_SUPABASE_URL ||
  process.env.NEXT_PUBLIC_SUPABASE_URL?.includes('TU_PROJECT')

export default function LoginPage() {
  const [email, setEmail] = useState('admin@flowbill.co')
  const [password, setPassword] = useState('demo2026')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [leadEmail, setLeadEmail] = useState('')
  const [leadSent, setLeadSent] = useState(false)
  const [showLeadModal, setShowLeadModal] = useState(false)
  const router = useRouter()

  const handleLogin = async () => {
    setLoading(true)
    setError('')

    // ── Demo mode (solo si no hay Supabase configurado) ────────────────
    if (DEMO_MODE) {
      if (email === 'admin@flowbill.co' && password === 'demo2026') {
        const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toUTCString()
        document.cookie = `flowbill_demo_session=active; path=/; expires=${expires}; SameSite=Lax`
        setTimeout(() => router.push('/dashboard'), 400)
        return
      } else {
        setError('Credenciales incorrectas. Usa las credenciales demo.')
        setLoading(false)
        return
      }
    }

    // ── Supabase mode (cuando está configurado) ────────────────────────
    try {
      const { createClient } = await import('@/lib/supabase/client')
      const supabase = createClient()
      const { error: authError } = await supabase.auth.signInWithPassword({ email, password })
      if (authError) {
        setError('Credenciales incorrectas.')
        setLoading(false)
      } else {
        router.push('/dashboard')
        router.refresh()
      }
    } catch {
      setError('Error de conexión. Verifica tu configuración.')
      setLoading(false)
    }
  }

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!leadEmail) return

    // ─── Guardar lead en localStorage (backup local) ────────────────────
    try {
      const existingLeads = JSON.parse(localStorage.getItem('flowbill_leads') || '[]')
      existingLeads.push({
        email: leadEmail,
        timestamp: new Date().toISOString(),
        source: 'login_modal',
      })
      localStorage.setItem('flowbill_leads', JSON.stringify(existingLeads))
    } catch (err) {
      console.error('Error guardando lead en localStorage:', err)
    }

    // ─── Enviar lead al backend (Supabase vía API) ──────────────────────
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: leadEmail,
          source: 'login_modal',
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        console.error('Error del servidor:', data.error)
        // Continuamos: el lead se guardó en localStorage como fallback
      } else {
        console.log('✅ Lead guardado en Supabase:', data.message)
      }

      // Track en Google Analytics (cuando lo tengas instalado)
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'lead_captured', {
          event_category: 'engagement',
          event_label: 'login_page_modal',
        })
      }
    } catch (err) {
      console.error('Error enviando lead al backend:', err)
      // Continuamos: el lead se guardó en localStorage
    }

    // ─── Mostrar confirmación al usuario ────────────────────────────────
    setLeadSent(true)
    setTimeout(() => {
      setShowLeadModal(false)
      setLeadSent(false)
      setLeadEmail('')
    }, 2500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-gray-50 to-purple-50 relative">
      <div className="w-96 relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <a href="/" className="inline-flex items-center gap-2.5 mb-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <FileText className="text-white" size={20} />
            </div>
            <span className="text-2xl font-extrabold text-gray-900 tracking-tight">FlowBill</span>
          </a>
          <p className="text-gray-500 text-sm">Gestión de proyectos y facturación</p>
        </div>

        {/* Card */}
        <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
          <h1 className="text-xl font-bold text-gray-900 mb-6">Iniciar sesión</h1>

          {/* Demo hint */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 mb-6">
            <div className="flex items-center gap-1.5 mb-2">
              <Sparkles size={12} className="text-blue-600" />
              <p className="text-xs font-bold text-blue-700">Credenciales demo</p>
            </div>
            <p className="text-xs text-blue-600">admin@flowbill.co</p>
            <p className="text-xs text-blue-600">demo2026</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="label">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                className="input"
                placeholder="admin@flowbill.co"
              />
            </div>
            <div>
              <label className="label">Contraseña</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                className="input"
                placeholder="••••••••"
              />
            </div>
          </div>

          {error && <p className="text-red-600 text-sm mt-4">{error}</p>}

          <button
            onClick={handleLogin}
            disabled={loading}
            className="btn-primary w-full mt-6 py-2.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Verificando...' : 'Entrar al sistema'}
          </button>
        </div>

        {/* ─── CTA: ¿Quieres algo así? ──────────────────────── */}
        <div className="mt-5 bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-100 rounded-2xl p-5 text-center">
          <p className="text-sm font-bold text-gray-900 mb-1">
            ¿Quieres un sistema así para tu agencia?
          </p>
          <p className="text-xs text-gray-600 mb-3">
            Lo personalizo con tu branding, tus procesos y tu equipo.
          </p>
          <button
            onClick={() => setShowLeadModal(true)}
            className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-purple-700 hover:text-purple-800 transition-colors"
          >
            Conocer más
            <ArrowRight size={12} />
          </button>
        </div>

        {/* Footer mini */}
        <div className="mt-4 text-center">
          <a
            href="https://wvalencia-dev.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] text-gray-400 hover:text-gray-600"
          >
            Hecho por Wilson Valencia · Desarrollador Full-Stack
          </a>
        </div>
      </div>

      {/* ─── Modal: Captura de email ───────────────────────── */}
      {showLeadModal && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4"
          onClick={() => setShowLeadModal(false)}
        >
          <div
            className="bg-white rounded-2xl p-6 w-full max-w-md relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowLeadModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={18} />
            </button>

            {!leadSent ? (
              <>
                <div className="text-center mb-5">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Sparkles className="text-white" size={22} />
                  </div>
                  <h3 className="text-lg font-extrabold text-gray-900 mb-1">
                    Personaliza FlowBill para tu agencia
                  </h3>
                  <p className="text-xs text-gray-500">
                    Déjame tu email y te escribo en menos de 24 horas con una propuesta inicial sin compromiso.
                  </p>
                </div>

                <form onSubmit={handleLeadSubmit} className="space-y-3">
                  <input
                    type="email"
                    required
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    placeholder="tu@email.com"
                    className="input"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="btn-primary w-full py-2.5"
                  >
                    Quiero que me contactes
                  </button>
                </form>

                <p className="text-[10px] text-gray-400 text-center mt-3">
                  No spam. Solo 1 email con la propuesta. Puedes darte de baja cuando quieras.
                </p>
              </>
            ) : (
              <div className="text-center py-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-extrabold text-gray-900 mb-1">¡Gracias!</h3>
                <p className="text-sm text-gray-500">
                  Te escribiré en menos de 24 horas a <strong>{leadEmail}</strong>
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
