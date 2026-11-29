import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Analytics } from '@/components/Analytics'
import { FloatingWhatsApp } from '@/components/ui/FloatingWhatsApp'

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://flowbill-web.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'FlowBill — Sistema de gestión de proyectos y facturación para agencias',
    template: '%s · FlowBill',
  },
  description: 'Convierte el caos de Excel y WhatsApp en un sistema que automatiza tu operación. Dashboard, clientes, proyectos, kanban, facturación, reportes y portal del cliente.',
  keywords: [
    'FlowBill',
    'gestión de proyectos',
    'facturación electrónica Colombia',
    'software para agencias creativas',
    'sistema de facturación',
    'CRM agencias',
    'kanban proyectos',
    'portal del cliente',
    'sistema SaaS Colombia',
  ],
  authors: [{ name: 'Wilson Valencia', url: 'https://wvalencia-dev.vercel.app' }],
  creator: 'Wilson Valencia',
  publisher: 'Wilson Valencia',
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: SITE_URL,
    siteName: 'FlowBill',
    title: 'FlowBill — De Excel caótico a sistema que automatiza tu agencia',
    description: 'Sistema integral de gestión de proyectos y facturación para agencias creativas. Demo funcional con 7 módulos: dashboard, clientes, proyectos, kanban, facturación, reportes y portal del cliente.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'FlowBill — Sistema de gestión de proyectos y facturación',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FlowBill — Sistema de gestión para agencias',
    description: 'De Excel caótico a sistema que organiza tu agencia. Demo funcional con 7 módulos.',
    images: ['/og-image.png'],
    creator: '@wilsonvalenciadev',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  // ─── Favicons actualizados con nombres de realfavicongenerator ────────
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
}

export const viewport: Viewport = {
  themeColor: '#2563eb',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>
        {children}
        <Analytics />
        <FloatingWhatsApp />
      </body>
    </html>
  )
}
