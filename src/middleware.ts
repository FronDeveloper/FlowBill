import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

const SUPABASE_CONFIGURED =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !process.env.NEXT_PUBLIC_SUPABASE_URL.includes('TU_PROJECT') &&
  !process.env.NEXT_PUBLIC_SUPABASE_URL.includes('placeholder') &&
  process.env.NEXT_PUBLIC_SUPABASE_URL.trim() !== ''

// ── Rutas PÚBLICAS (accesibles sin sesión) ──────────────────────────────
const PUBLIC_ROUTES = ['/', '/login', '/portal']

function isPublicRoute(pathname: string): boolean {
  // Rutas públicas exactas
  if (PUBLIC_ROUTES.includes(pathname)) return true
  // Sitemap y robots (SEO)
  if (pathname === '/sitemap.xml' || pathname === '/robots.txt') return true
  return false
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // ── Static / API routes — always allow ──────────────────────────────────
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.')
  ) {
    return NextResponse.next()
  }

  // ── PORTAL routes — cookie-based demo auth ───────────────────────────────
  if (pathname.startsWith('/portal')) {
    if (pathname === '/portal') return NextResponse.next()
    const portalSession = request.cookies.get('flowbill_portal_session')?.value
    if (!portalSession) {
      const url = request.nextUrl.clone()
      url.pathname = '/portal'
      return NextResponse.redirect(url)
    }
    return NextResponse.next()
  }

  // ── Rutas públicas (landing, login, sitemap, robots) ─────────────────────
  if (isPublicRoute(pathname)) {
    return NextResponse.next()
  }

  // ── ADMIN routes — demo mode (no Supabase) ───────────────────────────────
  if (!SUPABASE_CONFIGURED) {
    const demoSession = request.cookies.get('flowbill_demo_session')?.value
    if (!demoSession) {
      const url = request.nextUrl.clone()
      url.pathname = '/login'
      return NextResponse.redirect(url)
    }
    return NextResponse.next()
  }

  // ── ADMIN routes — Supabase mode ─────────────────────────────────────────
  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet: { name: string; value: string; options?: any }[]) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    return NextResponse.redirect(url)
  }

  // Si usuario logueado intenta ir a /login, redirigir a /dashboard
  if (user && pathname === '/login') {
    const url = request.nextUrl.clone()
    url.pathname = '/dashboard'
    return NextResponse.redirect(url)
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
