'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, ArrowRight } from 'lucide-react'
import { LogoIcon } from '@/components/ui/Logo'

const NAV_LINKS = [
  { label: 'Características', href: '#caracteristicas' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Planes', href: '#planes' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Preguntas', href: '#faq' },
  { label: 'Contacto', href: '#contacto' },
]

/**
 * Navbar fijo de la landing pública de FlowBill.
 * Anclas a las secciones + acceso directo a la demo (/login) para
 * que la instructora y cualquier visitante lleguen al sistema en 1 clic.
 */
export function LandingNavbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-gray-100">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between" aria-label="Navegación principal">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
          <LogoIcon size={32} />
          <span className="text-lg font-extrabold text-gray-900 tracking-tight">FlowBill</span>
        </Link>

        {/* Links — escritorio */}
        <div className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Acciones — escritorio */}
        <div className="hidden lg:flex items-center gap-2.5">
          <Link
            href="/login"
            className="text-sm font-bold text-gray-700 border border-gray-200 rounded-xl px-4 py-2.5 hover:bg-gray-50 transition-colors"
          >
            Iniciar sesión
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 bg-blue-600 text-white text-sm font-bold rounded-xl px-4 py-2.5 hover:bg-blue-700 transition-colors"
          >
            Probar demo gratis
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Botón hamburguesa — móvil */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Panel móvil */}
      {isOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-6 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block py-2.5 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
            <Link
              href="/login"
              onClick={() => setIsOpen(false)}
              className="text-center text-sm font-bold text-gray-700 border border-gray-200 rounded-xl px-4 py-2.5 hover:bg-gray-50 transition-colors"
            >
              Iniciar sesión
            </Link>
            <Link
              href="/login"
              onClick={() => setIsOpen(false)}
              className="text-center inline-flex items-center justify-center gap-1.5 bg-blue-600 text-white text-sm font-bold rounded-xl px-4 py-2.5 hover:bg-blue-700 transition-colors"
            >
              Probar demo gratis
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
