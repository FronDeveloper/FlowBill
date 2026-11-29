import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { createServerClient } from '@supabase/ssr'

// ─── Cliente admin de Supabase (con service_role para insertar leads) ──────
// Nota: usamos SERVICE_ROLE_KEY para bypass RLS en inserción de leads públicos
function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !serviceKey) {
    return null
  }

  return createClient(url, serviceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  })
}

// ─── Verifica que la petición GET provenga de un admin autenticado ─────────
// Sin esta verificación, cualquiera podría listar los emails capturados.
async function isAdminRequest(request: NextRequest): Promise<boolean> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!url || !anonKey || url.includes('TU_PROJECT') || url.includes('placeholder')) {
    return false
  }

  try {
    const supabase = createServerClient(url, anonKey, {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll() {
          // Una ruta API de solo lectura no necesita persistir cookies de sesión
        },
      },
    })

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) return false

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    return profile?.role === 'admin'
  } catch {
    return false
  }
}

// ─── POST /api/leads — Guardar un nuevo lead ───────────────────────────────
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const rawEmail = typeof body.email === 'string' ? body.email : ''
    const email = rawEmail.trim().slice(0, 254)
    const source =
      typeof body.source === 'string' && body.source.length > 0
        ? body.source.slice(0, 50)
        : 'login_modal'

    // ─── Validaciones ─────────────────────────────────────────────────────
    if (!email) {
      return NextResponse.json(
        { error: 'Email es requerido' },
        { status: 400 }
      )
    }

    // Validación básica de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Email inválido' },
        { status: 400 }
      )
    }

    // ─── Intentar guardar en Supabase ────────────────────────────────────
    const supabase = getSupabaseAdmin()

    if (supabase) {
      // Verificar si el email ya existe (evitar duplicados)
      const { data: existing } = await supabase
        .from('leads')
        .select('id, email, visit_count')
        .eq('email', email.toLowerCase())
        .single()

      if (existing) {
        // Ya existe: actualizar timestamp de última actividad
        await supabase
          .from('leads')
          .update({
            last_seen_at: new Date().toISOString(),
            visit_count: (existing.visit_count ?? 0) + 1,
          })
          .eq('id', existing.id)

        return NextResponse.json({
          success: true,
          message: 'Bienvenido de nuevo',
          duplicate: true,
        })
      }

      // Insertar nuevo lead
      const { error: insertError } = await supabase
        .from('leads')
        .insert({
          email: email.toLowerCase(),
          source,
          status: 'new',
          created_at: new Date().toISOString(),
          last_seen_at: new Date().toISOString(),
          visit_count: 1,
        })

      if (insertError) {
        console.error('Error insertando lead en Supabase:', insertError)
        // Fallback: continuar sin error para no romper UX del usuario
      }

      return NextResponse.json({
        success: true,
        message: 'Lead guardado correctamente',
      })
    }

    // ─── Fallback: Supabase no configurado ────────────────────────────────
    // El frontend ya guarda en localStorage, así que no perdemos el lead
    console.warn('Supabase no configurado para guardar leads. Lead guardado solo en localStorage del navegador.')

    return NextResponse.json({
      success: true,
      message: 'Lead registrado (modo demo)',
      fallback: true,
    })

  } catch (error) {
    console.error('Error en /api/leads:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

// ─── GET /api/leads — Listar leads (SOLO admin autenticado) ────────────────
export async function GET(request: NextRequest) {
  try {
    const supabase = getSupabaseAdmin()

    if (!supabase) {
      return NextResponse.json(
        { error: 'Supabase no configurado' },
        { status: 503 }
      )
    }

    if (!(await isAdminRequest(request))) {
      return NextResponse.json(
        { error: 'No autorizado' },
        { status: 403 }
      )
    }

    const { data: leads, error } = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100)

    if (error) {
      console.error('Error listando leads:', error)
      return NextResponse.json(
        { error: 'Error al obtener leads' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      count: leads?.length || 0,
      leads: leads || [],
    })

  } catch (error) {
    console.error('Error en GET /api/leads:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}
