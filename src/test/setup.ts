// Configuración global de pruebas: cada prueba empieza con almacenamiento limpio
// y sin variables de Supabase, para que ninguna prueba toque servicios reales.
import { afterEach, beforeEach, vi } from 'vitest'

beforeEach(() => {
  if (typeof localStorage !== 'undefined') localStorage.clear()
  vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', '')
  vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', '')
})

afterEach(() => {
  vi.unstubAllEnvs()
  vi.restoreAllMocks()
})
