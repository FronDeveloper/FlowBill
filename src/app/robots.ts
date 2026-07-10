import type { MetadataRoute } from 'next'

const SITE_URL = 'https://flow-bill-tau.vercel.app'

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
