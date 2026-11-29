import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

// ─── Cliente admin de Supabase (con service_role para insertar solicitudes) ─
// La tabla contact_requests tiene RLS activada y SIN políticas públicas:
// la única vía de escritura es esta API con service_role, y la lectura
// queda restringida al dashboard de Supabase / service_role.
function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !serviceKey || url.includes('TU_PROJECT') || url.includes('placeholder')) {
    return null
  }

  return createClient(url, serviceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  })
}

// ─── Utilidades de saneamiento ──────────────────────────────────────────────
function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return ''
  return value.trim().slice(0, maxLen)
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// ─── POST /api/contacto — Guardar solicitud del formulario comercial ────────
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const nombre = cleanText(body?.nombre, 80)
    const agencia = cleanText(body?.agencia, 100)
    const email = cleanText(body?.email, 254).toLowerCase()
    const telefono = cleanText(body?.telefono, 20)
    const planInteres = cleanText(body?.plan, 60)
    const mensaje = cleanText(body?.mensaje, 1000)

    // ─── Validaciones ─────────────────────────────────────────────────────
    if (nombre.length < 2) {
      return NextResponse.json(
        { error: 'El nombre es requerido (mínimo 2 caracteres)' },
        { status: 400 }
      )
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: 'Correo electrónico inválido' },
        { status: 400 }
      )
    }

    if (telefono && !/^[+\d\s().-]{6,20}$/.test(telefono)) {
      return NextResponse.json(
        { error: 'Número de teléfono inválido' },
        { status: 400 }
      )
    }

    const solicitud = {
      nombre,
      agencia: agencia || null,
      email,
      telefono: telefono || null,
      plan_interes: planInteres || null,
      mensaje: mensaje || null,
      status: 'new',
      created_at: new Date().toISOString(),
    }

    // ─── Intentar guardar en Supabase ─────────────────────────────────────
    const supabase = getSupabaseAdmin()

    if (supabase) {
      const { error: insertError } = await supabase
        .from('contact_requests')
        .insert(solicitud)

      if (insertError) {
        console.error('Error insertando contact_request en Supabase:', insertError)
        // No rompemos la UX del visitante: el canal de WhatsApp sigue disponible.
        return NextResponse.json({
          success: true,
          message: 'Solicitud registrada',
          persisted: false,
        })
      }

      return NextResponse.json({
        success: true,
        message: 'Solicitud guardada correctamente',
        persisted: true,
      })
    }

    // ─── Fallback: Supabase no configurado (modo demo) ────────────────────
    console.warn('Supabase no configurado para /api/contacto. Solicitud recibida pero no persistida:', email)

    return NextResponse.json({
      success: true,
      message: 'Solicitud registrada (modo demo)',
      persisted: false,
      fallback: true,
    })
  } catch (error) {
    console.error('Error en /api/contacto:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}
