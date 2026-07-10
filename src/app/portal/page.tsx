'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { DEMO_CLIENTS } from '@/lib/seed-data'
import { PORTAL_DEMO_CREDENTIALS, setClientSession } from '@/lib/portal'
import { FileText, Eye, EyeOff, ChevronDown, ChevronUp } from 'lucide-react'
import { DEMO_COMPANY } from '@/lib/seed-data'

export default function PortalLoginPage() {
  const router = useRouter()
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)
  const [showHint, setShowHint] = useState(false)

  const handleLogin = () => {
    setLoading(true)
    setError('')

    setTimeout(() => {
      const cred = PORTAL_DEMO_CREDENTIALS[email.toLowerCase().trim()]

      if (!cred || cred.password !== password) {
        setError('Email o contraseña incorrectos.')
        setLoading(false)
        return
      }

      const client = DEMO_CLIENTS.find(c => c.id === cred.clientId)
      if (!client) {
        setError('Cliente no encontrado.')
        setLoading(false)
        return
      }

      setClientSession({
        clientId:      client.id,
        clientName:    client.name,
        clientCompany: client.company,
        email:         client.email,
        loggedIn:      true,
      })

      router.push('/portal/dashboard')
    }, 600)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">

        {/* Agency brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-600 rounded-2xl mb-4 shadow-lg shadow-blue-200">
            <FileText size={22} className="text-white" />
          </div>
          <h1 className="text-xl font-extrabold text-gray-900 tracking-tight">
            {DEMO_COMPANY.name}
          </h1>
          <p className="text-sm text-gray-500 mt-1">Portal de clientes</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
          <h2 className="text-lg font-bold text-gray-900 mb-1">Bienvenido</h2>
          <p className="text-xs text-gray-400 mb-6">
            Ingresa con las credenciales que te enviamos por email
          </p>

          <div className="space-y-4 mb-6">
            <div>
              <label className="label">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleLogin()}
                className="input"
                placeholder="tu@email.com"
                autoComplete="email"
              />
            </div>
            <div>
              <label className="label">Contraseña</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleLogin()}
                  className="input pr-10"
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-100 rounded-lg px-3 py-2 mb-4">
              <p className="text-xs text-red-600 font-medium">{error}</p>
            </div>
          )}

          <button
            onClick={handleLogin}
            disabled={loading || !email || !password}
            className="btn-primary w-full py-2.5 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {loading ? 'Verificando...' : 'Ingresar al portal'}
          </button>

          {/* Demo hint - collapsible */}
          <div className="mt-6 border-t border-gray-100 pt-4">
            <button
              onClick={() => setShowHint(v => !v)}
              className="w-full flex items-center justify-between text-xs text-gray-400 hover:text-gray-600 transition-colors"
            >
              <span>Acceso demo para pruebas</span>
              {showHint ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            </button>

            {showHint && (
              <div className="mt-3 bg-blue-50 border border-blue-100 rounded-xl p-3 space-y-1.5">
                <p className="text-[10px] font-bold text-blue-700 mb-2">
                  Contraseña para todos: <code className="bg-blue-100 px-1 rounded">cliente123</code>
                </p>
                {Object.entries(PORTAL_DEMO_CREDENTIALS).slice(0, 4).map(([em]) => {
                  const client = DEMO_CLIENTS.find(
                    c => c.email.toLowerCase() === em.toLowerCase()
                  )
                  return (
                    <button
                      key={em}
                      onClick={() => { setEmail(em); setPassword('cliente123') }}
                      className="w-full text-left px-2 py-1.5 rounded-lg hover:bg-blue-100 transition-colors"
                    >
                      <span className="text-[10px] font-semibold text-blue-800 block">
                        {client?.company}
                      </span>
                      <span className="text-[10px] text-blue-500">{em}</span>
                    </button>
                  )
                })}
                <p className="text-[10px] text-blue-400 mt-1 pt-1 border-t border-blue-100">
                  + {Object.keys(PORTAL_DEMO_CREDENTIALS).length - 4} clientes más disponibles
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Back to admin */}
        <p className="text-center text-xs text-gray-400 mt-4">
          ¿Eres del equipo?{' '}
          <a href="/login" className="text-blue-600 font-semibold hover:underline">
            Ir al panel de administración →
          </a>
        </p>
      </div>
    </div>
  )
}
