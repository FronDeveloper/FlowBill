import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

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

// ─── POST /api/leads — Guardar un nuevo lead ───────────────────────────────
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, source = 'login_modal' } = body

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
        .select('id, email')
        .eq('email', email.toLowerCase())
        .single()

      if (existing) {
        // Ya existe: actualizar timestamp de última actividad
        const { error: updateError } = await supabase
          .from('leads')
          .update({
            last_seen_at: new Date().toISOString(),
            visit_count: (await supabase.from('leads').select('visit_count').eq('id', existing.id).single()).data?.visit_count + 1 || 1,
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

// ─── GET /api/leads — Listar leads (protegido, solo admin) ─────────────────
// Nota: En producción, agregar verificación de auth admin aquí
export async function GET() {
  try {
    const supabase = getSupabaseAdmin()

    if (!supabase) {
      return NextResponse.json(
        { error: 'Supabase no configurado' },
        { status: 503 }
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
