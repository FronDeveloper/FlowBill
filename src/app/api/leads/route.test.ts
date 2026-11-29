// @vitest-environment node
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { NextRequest } from 'next/server'

// Se simula Supabase: ninguna prueba toca la base de datos real.
const state = {
  existing: null as null | { id: string; email: string },
  inserted: [] as any[],
  updated: [] as any[],
  insertError: null as null | { message: string },
}

vi.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    from: () => ({
      select: () => ({
        eq: () => ({ single: async () => ({ data: state.existing }) }),
        order: () => ({ limit: async () => ({ data: [{ id: '1', email: 'a@b.co' }], error: null }) }),
      }),
      insert: async (row: any) => {
        state.inserted.push(row)
        return { error: state.insertError }
      },
      update: (row: any) => {
        state.updated.push(row)
        return { eq: async () => ({ error: null }) }
      },
    }),
  }),
}))

// Sesión simulada para GET (solo admin): controla usuario y rol devueltos por Supabase Auth.
const auth = { user: null as null | { id: string }, role: null as null | string }
vi.mock('@supabase/ssr', () => ({
  createServerClient: () => ({
    auth: { getUser: async () => ({ data: { user: auth.user } }) },
    from: () => ({
      select: () => ({ eq: () => ({ single: async () => ({ data: auth.role ? { role: auth.role } : null }) }) }),
    }),
  }),
}))

import { GET, POST } from './route'

const post = (body: unknown) =>
  POST(
    new NextRequest('http://localhost/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
  )

const withSupabase = () => {
  vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://test.supabase.co')
  vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', 'service-key-de-prueba')
}

beforeEach(() => {
  state.existing = null
  state.inserted = []
  state.updated = []
  state.insertError = null
})

describe('POST /api/leads — validación (CU-05)', () => {
  it('400 si falta el correo', async () => {
    const res = await post({})
    expect(res.status).toBe(400)
    expect((await res.json()).error).toMatch(/requerido/i)
  })

  it.each(['sin-arroba', 'a@b', 'a @b.co', '@b.co'])('400 con correo inválido: %s', async email => {
    const res = await post({ email })
    expect(res.status).toBe(400)
    expect((await res.json()).error).toMatch(/inválido/i)
  })

  it('500 controlado ante un cuerpo que no es JSON', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const res = await POST(
      new NextRequest('http://localhost/api/leads', { method: 'POST', body: 'no-json' })
    )
    expect(res.status).toBe(500)
  })
})

describe('POST /api/leads — sin Supabase configurado (modo demo)', () => {
  it('responde éxito con fallback para no romper la experiencia del visitante', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    const res = await post({ email: 'visitante@agencia.co' })
    const json = await res.json()
    expect(res.status).toBe(200)
    expect(json.success).toBe(true)
    expect(json.fallback).toBe(true)
  })
})

describe('POST /api/leads — con Supabase', () => {
  it('inserta un lead nuevo con correo en minúsculas, estado "new" y su origen', async () => {
    withSupabase()
    const res = await post({ email: 'Nuevo@Agencia.CO', source: 'landing' })
    expect(res.status).toBe(200)
    expect(state.inserted).toHaveLength(1)
    expect(state.inserted[0]).toMatchObject({
      email: 'nuevo@agencia.co',
      source: 'landing',
      status: 'new',
      visit_count: 1,
    })
  })

  it('usa "login_modal" como origen por defecto', async () => {
    withSupabase()
    await post({ email: 'x@y.co' })
    expect(state.inserted[0].source).toBe('login_modal')
  })

  it('si el correo ya existe actualiza la visita y no inserta duplicado', async () => {
    withSupabase()
    state.existing = { id: 'lead-1', email: 'x@y.co' }
    const res = await post({ email: 'x@y.co' })
    const json = await res.json()
    expect(json.duplicate).toBe(true)
    expect(state.inserted).toHaveLength(0)
    expect(state.updated).toHaveLength(1)
    expect(state.updated[0]).toHaveProperty('last_seen_at')
  })

  it('un error al insertar no rompe la respuesta al visitante', async () => {
    withSupabase()
    state.insertError = { message: 'fallo simulado' }
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const res = await post({ email: 'x@y.co' })
    expect(res.status).toBe(200)
  })
})

describe('GET /api/leads (solo administrador)', () => {
  const get = () => GET(new NextRequest('http://localhost/api/leads'))
  const withAuthEnv = () => {
    withSupabase()
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', 'anon-key-de-prueba')
  }

  beforeEach(() => {
    auth.user = null
    auth.role = null
  })

  it('503 si Supabase no está configurado', async () => {
    const res = await get()
    expect(res.status).toBe(503)
  })

  it('403 para un visitante anónimo (sin sesión)', async () => {
    withAuthEnv()
    const res = await get()
    expect(res.status).toBe(403)
  })

  it('403 si el usuario autenticado no es administrador', async () => {
    withAuthEnv()
    auth.user = { id: 'u1' }
    auth.role = 'client'
    const res = await get()
    expect(res.status).toBe(403)
  })

  it('lista los leads cuando el usuario es administrador', async () => {
    withAuthEnv()
    auth.user = { id: 'u1' }
    auth.role = 'admin'
    const json = await (await get()).json()
    expect(json.success).toBe(true)
    expect(json.count).toBe(1)
  })
})
