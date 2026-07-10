'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Avatar } from '@/components/ui/Avatar'
import { DEMO_TEAM } from '@/lib/seed-data'
import {
  LayoutDashboard, Users, FolderKanban, SquareKanban,
  FileText, BarChart3, Settings, LogOut, ExternalLink
} from 'lucide-react'

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Dashboard',     icon: LayoutDashboard },
  { href: '/clients',   label: 'Clientes',      icon: Users },
  { href: '/projects',  label: 'Proyectos',     icon: FolderKanban },
  { href: '/kanban',    label: 'Tareas',        icon: SquareKanban },
  { href: '/invoices',  label: 'Facturación',   icon: FileText },
  { href: '/reports',   label: 'Reportes',      icon: BarChart3 },
  { href: '/settings',  label: 'Configuración', icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()
  const admin = DEMO_TEAM[0]

  return (
    <aside className="w-56 min-h-screen bg-white border-r border-gray-200 flex flex-col flex-shrink-0">
      {/* Logo */}
      <div className="px-4 py-4 border-b border-gray-100">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <FileText size={15} className="text-white" />
          </div>
          <div>
            <div className="text-sm font-extrabold text-gray-900 tracking-tight">FlowBill</div>
            <div className="text-[9px] text-gray-400 font-medium -mt-0.5">Agency Suite</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-3 space-y-0.5">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all',
                active
                  ? 'bg-blue-50 text-blue-600 font-bold'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
              )}
            >
              <Icon size={15} className="flex-shrink-0" />
              {label}
            </Link>
          )
        })}

        {/* Portal link — separated */}
        <div className="pt-3 mt-3 border-t border-gray-100">
          <Link
            href="/portal"
            target="_blank"
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-gray-400 hover:bg-purple-50 hover:text-purple-600 transition-all"
          >
            <ExternalLink size={13} className="flex-shrink-0" />
            Portal del cliente
          </Link>
        </div>
      </nav>

      {/* User */}
      <div className="p-2 border-t border-gray-100">
        <div className="flex items-center gap-2.5 px-2 py-2">
          <Avatar user={admin} size={28} />
          <div className="flex-1 min-w-0">
            <div className="text-[11px] font-bold text-gray-800 truncate">Carlos A. Mora</div>
            <div className="text-[10px] text-gray-400">Administrador</div>
          </div>
          <Link
            href="/login"
            className="p-1 rounded text-gray-400 hover:text-gray-600 transition-colors"
            title="Cerrar sesión"
          >
            <LogOut size={13} />
          </Link>
        </div>
      </div>
    </aside>
  )
}
