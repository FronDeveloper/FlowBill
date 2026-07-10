import { FileText, ExternalLink, MessageCircle, Linkedin } from 'lucide-react'

const WHATSAPP_URL = 'https://wa.me/573012821174?text=Hola%20Wilson,%20vi%20FlowBill%20y%20me%20interesa%20personalizarlo%20para%20mi%20agencia'

export function AdminFooter() {
  return (
    <footer className="bg-white border-t border-gray-100 mt-8">
      <div className="px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center flex-shrink-0">
            <FileText size={10} className="text-white" />
          </div>
          <span>© 2026 FlowBill · Hecho por</span>
          <a
            href="https://wvalencia-dev.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-gray-700 hover:text-blue-600 transition-colors"
          >
            Wilson Valencia
          </a>
          <span className="hidden sm:inline">· Desarrollador Full-Stack</span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://wvalencia-dev.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-600 transition-colors"
            title="Portafolio"
          >
            <ExternalLink size={12} />
            Portafolio
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-xs text-gray-500 hover:text-green-600 transition-colors"
            title="WhatsApp"
          >
            <MessageCircle size={12} />
            WhatsApp
          </a>
          <a
            href="https://www.linkedin.com/in/wilson-valencia-939069408/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-700 transition-colors"
            title="LinkedIn"
          >
            <Linkedin size={12} />
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}
