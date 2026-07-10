import type { MetadataRoute } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://flowbill-web.vercel.app'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/dashboard', '/clients', '/projects', '/kanban', '/invoices', '/reports', '/settings', '/portal'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
