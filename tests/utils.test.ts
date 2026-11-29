import { describe, it, expect } from 'vitest'
import {
  cn,
  formatCOP,
  formatCOPShort,
  isOverdue,
  getInitials,
  calculateProgress,
  generateInvoiceNumber,
  calculateInvoiceTotals,
  STATUS_LABELS,
} from '../src/lib/utils'

// ─── Facturación: cálculo de totales con IVA 19% ────────────────────────────
describe('calculateInvoiceTotals', () => {
  it('calcula subtotal, IVA 19% y total correctamente', () => {
    const r = calculateInvoiceTotals([
      { quantity: 2, unit_price: 50_000 },
      { quantity: 1, unit_price: 250_000 },
    ])
    expect(r.subtotal).toBe(350_000)
    expect(r.tax_amount).toBe(66_500) // 19% de 350.000
    expect(r.total).toBe(416_500)
  })

  it('redondea el IVA al peso más cercano', () => {
    const r = calculateInvoiceTotals([{ quantity: 1, unit_price: 333_333 }])
    expect(r.tax_amount).toBe(63_333) // 333.333 * 0.19 = 63.333,27 → 63.333
    expect(r.total).toBe(396_666)
  })

  it('devuelve ceros con la lista de items vacía', () => {
    const r = calculateInvoiceTotals([])
    expect(r.subtotal).toBe(0)
    expect(r.tax_amount).toBe(0)
    expect(r.total).toBe(0)
  })

  it('respeta una tasa de IVA personalizada', () => {
    const r = calculateInvoiceTotals([{ quantity: 1, unit_price: 100_000 }], 0)
    expect(r.tax_amount).toBe(0)
    expect(r.total).toBe(100_000)
  })
})

// ─── Formato de moneda colombiana ───────────────────────────────────────────
describe('formatCOP y formatCOPShort', () => {
  it('formatea COP con separador de miles es-CO', () => {
    const s = formatCOP(1_200_000)
    expect(s).toContain('$')
    expect(s).toContain('1.200.000')
  })

  it('usa notación abreviada para millones y miles', () => {
    expect(formatCOPShort(1_500_000)).toBe('$1.5M')
    expect(formatCOPShort(150_000)).toBe('$150K')
    expect(formatCOPShort(750)).toBe('$750')
  })
})

// ─── Tareas vencidas ────────────────────────────────────────────────────────
describe('isOverdue', () => {
  const ayer = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10)
  const manana = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10)

  it('marca como vencida una tarea pasada sin completar', () => {
    expect(isOverdue(ayer, 'por_hacer')).toBe(true)
  })

  it('no marca como vencida una tarea pagada, lista o completada', () => {
    expect(isOverdue(ayer, 'pagada')).toBe(false)
    expect(isOverdue(ayer, 'listo')).toBe(false)
    expect(isOverdue(ayer, 'completado')).toBe(false)
  })

  it('no marca vencidas fechas futuras o ausentes', () => {
    expect(isOverdue(manana, 'por_hacer')).toBe(false)
    expect(isOverdue(undefined, 'por_hacer')).toBe(false)
  })
})

// ─── Utilidades de UI ───────────────────────────────────────────────────────
describe('helpers de UI', () => {
  it('getInitials toma las iniciales de los dos primeros nombres', () => {
    expect(getInitials('Andrés Felipe Gómez')).toBe('AF')
    expect(getInitials('Ana Gómez')).toBe('AG')
    expect(getInitials('Wilson')).toBe('WI')
  })

  it('calculateProgress calcula el porcentaje redondeado', () => {
    expect(calculateProgress(8, 2)).toBe(25)
    expect(calculateProgress(3, 2)).toBe(67)
    expect(calculateProgress(0, 0)).toBe(0)
  })

  it('generateInvoiceNumber genera el consecutivo del año actual', () => {
    const year = new Date().getFullYear()
    expect(generateInvoiceNumber(0)).toBe(`FAC-${year}-001`)
    expect(generateInvoiceNumber(42)).toBe(`FAC-${year}-043`)
  })

  it('cn resuelve conflictos de clases de Tailwind', () => {
    const merged = cn('bg-red-500', 'bg-blue-500')
    expect(merged).toContain('bg-blue-500')
    expect(merged).not.toContain('bg-red-500')
  })
})

// ─── Etiquetas de estado ────────────────────────────────────────────────────
describe('STATUS_LABELS', () => {
  it('define etiqueta legible para cada estado usado en el sistema', () => {
    const estados = [
      'propuesta', 'en_progreso', 'revision', 'completado', 'cancelado',
      'activo', 'inactivo', 'prospecto', 'borrador', 'enviada', 'pagada',
      'vencida', 'por_hacer', 'listo',
    ]
    for (const e of estados) {
      expect(STATUS_LABELS[e], `falta etiqueta para: ${e}`).toBeTruthy()
    }
  })
})
