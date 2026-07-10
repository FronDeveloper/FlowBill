'use client'

import Link from 'next/link'
import { Shield, ExternalLink, ArrowRight } from 'lucide-react'

export function DemoBanner() {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 flex items-center justify-between flex-shrink-0">
      <div className="flex items-center gap-2 text-xs">
        <Shield size={14} className="flex-shrink-0" />
        <span className="font-semibold">Estás en modo demostración</span>
        <span className="text-blue-100 hidden sm:inline">· Los datos son ficticios</span>
      </div>
      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="hidden sm:flex items-center gap-1 text-xs text-blue-100 hover:text-white transition-colors"
        >
          Ver landing
          <ExternalLink size={11} />
        </Link>
        <a
          href="https://wvalencia-dev.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-xs font-bold bg-white/20 hover:bg-white/30 px-2.5 py-1 rounded-md transition-colors"
        >
          Personalizar para mi agencia
          <ArrowRight size={11} />
        </a>
      </div>
    </div>
  )
}
