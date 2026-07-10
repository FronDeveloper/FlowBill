'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { getClientSession, clearClientSession } from '@/lib/portal'
import { DEMO_COMPANY } from '@/lib/seed-data'
import { FileText, LayoutDashboard, FolderKanban, Receipt, LogOut } from 'lucide-react'

const NAV = [
  { href: '/portal/dashboard', label: 'Inicio',     icon: LayoutDashboard },
  { href: '/portal/projects',  label: 'Proyectos',  icon: FolderKanban },
  { href: '/portal/invoices',  label: 'Facturas',   icon: Receipt },
]

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  const router   = useRouter()
  const pathname = usePathname()
  const [clientName, setClientName]   = useState('')
  const [clientCompany, setClientCompany] = useState('')

  useEffect(() => {
    const session = getClientSession()
    if (!session?.loggedIn) {
      router.replace('/portal')
      return
    }
    setClientName(session.clientName)
    setClientCompany(session.clientCompany)
  }, [router])

  const handleLogout = () => {
    clearClientSession()
    router.push('/portal')
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Top navigation bar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          {/* Agency brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <FileText size={13} className="text-white" />
            </div>
            <div>
              <span className="text-sm font-extrabold text-gray-900 tracking-tight">
                {DEMO_COMPANY.name}
              </span>
              <span className="ml-2 text-xs text-gray-400 hidden sm:inline">
                Portal de clientes
              </span>
            </div>
          </div>

          {/* Nav links */}
          <nav className="hidden sm:flex items-center gap-1">
            {NAV.map(({ href, label, icon: Icon }) => {
              const active = pathname.startsWith(href)
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    active
                      ? 'bg-blue-50 text-blue-600 font-bold'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon size={13} />
                  {label}
                </Link>
              )
            })}
          </nav>

          {/* Client info + logout */}
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <div className="text-xs font-bold text-gray-800 leading-tight">{clientName}</div>
              <div className="text-[10px] text-gray-400 leading-tight">{clientCompany}</div>
            </div>
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {clientName.slice(0, 2).toUpperCase() || 'CL'}
            </div>
            <button
              onClick={handleLogout}
              className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
              title="Cerrar sesión"
            >
              <LogOut size={14} />
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        <div className="sm:hidden flex border-t border-gray-100">
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = pathname.startsWith(href)
            return (
              <Link
                key={href}
                href={href}
                className={`flex-1 flex flex-col items-center gap-0.5 py-2 text-[10px] font-medium transition-colors ${
                  active ? 'text-blue-600' : 'text-gray-400'
                }`}
              >
                <Icon size={16} />
                {label}
              </Link>
            )
          })}
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-5xl mx-auto px-6 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 mt-16 py-6">
        <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} {DEMO_COMPANY.name} · Portal de clientes
          </p>
          <p className="text-xs text-gray-400">
            ¿Preguntas? {DEMO_COMPANY.email}
          </p>
        </div>
      </footer>
    </div>
  )
}
