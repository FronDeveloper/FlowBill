'use client'

import { useState, useEffect } from 'react'
import { MessageCircle, X } from 'lucide-react'

const WHATSAPP_NUMBER = '573012821174' // +57 3012821174
const WHATSAPP_MESSAGE = 'Hola, vi FlowBill y me interesa implementarlo en mi agencia. ¿Me cuentan más?'

export function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false)
  const [showTooltip, setShowTooltip] = useState(false)

  // Mostrar después de 3 segundos (no interrumpir carga inicial)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
      // Mostrar tooltip automáticamente después de 5 segundos
      setTimeout(() => setShowTooltip(true), 5000)
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  const handleClick = () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
    window.open(url, '_blank', 'noopener,noreferrer')
    setShowTooltip(false)
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {/* Tooltip / Mensaje emergente */}
      {showTooltip && (
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 max-w-xs animate-in fade-in slide-in-from-bottom-2 duration-300 relative">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-2 right-2 text-gray-300 hover:text-gray-500 transition-colors"
          >
            <X size={14} />
          </button>
          <div className="flex items-start gap-2 pr-4">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
              <MessageCircle size={16} className="text-white" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-900 mb-0.5">
                ¿Tienes preguntas sobre FlowBill?
              </p>
              <p className="text-[11px] text-gray-500 leading-relaxed">
                Escríbenos por WhatsApp y te respondemos en horario hábil (L–V, 8:00–18:00).
              </p>
              <button
                onClick={handleClick}
                className="text-[11px] font-bold text-green-600 hover:text-green-700 mt-2"
              >
                Abrir chat →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Botón flotante principal */}
      <button
        onClick={handleClick}
        onMouseEnter={() => setShowTooltip(true)}
        className="relative w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 group"
        title="Escríbenos por WhatsApp"
        aria-label="Contactar por WhatsApp"
      >
        {/* Anillo de pulso */}
        <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-25"></span>

        {/* Icono de WhatsApp */}
        <svg
          className="w-7 h-7 text-white relative z-10"
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>

        {/* Badge "1" para llamar atención (opcional) */}
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-[10px] font-bold text-white border-2 border-white">
          ?
        </span>
      </button>
    </div>
  )
}
