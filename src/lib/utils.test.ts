import { describe, it, expect, vi } from 'vitest'
import {
  calculateInvoiceTotals,
  calculateProgress,
  formatCOP,
  formatCOPShort,
  generateInvoiceNumber,
  getInitials,
  isOverdue,
} from './utils'

describe('calculateInvoiceTotals (IVA)', () => {
  it('calcula subtotal, IVA 19% y total para una factura simple', () => {
    const r = calculateInvoiceTotals([{ quantity: 1, unit_price: 1_000_000 }])
    expect(r).toEqual({ subtotal: 1_000_000, tax_amount: 190_000, total: 1_190_000 })
  })

  it('suma varios ítems con cantidades', () => {
    const r = calculateInvoiceTotals([
      { quantity: 2, unit_price: 500_000 },
      { quantity: 3, unit_price: 100_000 },
    ])
    expect(r.subtotal).toBe(1_300_000)
    expect(r.tax_amount).toBe(247_000)
    expect(r.total).toBe(1_547_000)
  })

  it('redondea el IVA al peso entero', () => {
    // 333.333 * 19% = 63.333,27 -> 63.333
    const r = calculateInvoiceTotals([{ quantity: 1, unit_price: 333_333 }])
    expect(r.tax_amount).toBe(63_333)
    expect(r.total).toBe(333_333 + 63_333)
  })

  it('respeta una tarifa de IVA distinta', () => {
    const r = calculateInvoiceTotals([{ quantity: 1, unit_price: 100_000 }], 5)
    expect(r.tax_amount).toBe(5_000)
    expect(r.total).toBe(105_000)
  })

  it('devuelve ceros con una factura sin ítems', () => {
    expect(calculateInvoiceTotals([])).toEqual({ subtotal: 0, tax_amount: 0, total: 0 })
  })

  it('invariante: total = subtotal + IVA', () => {
    const r = calculateInvoiceTotals([{ quantity: 7, unit_price: 123_457 }])
    expect(r.total).toBe(r.subtotal + r.tax_amount)
  })
})

describe('formatCOP / formatCOPShort', () => {
  it('formatea pesos colombianos sin decimales', () => {
    const out = formatCOP(1_190_000)
    expect(out).toContain('1.190.000')
    expect(out).not.toContain(',')
  })

  it('abrevia millones y miles', () => {
    expect(formatCOPShort(8_500_000)).toBe('$8.5M')
    expect(formatCOPShort(450_000)).toBe('$450K')
    expect(formatCOPShort(950)).toBe('$950')
  })
})

describe('isOverdue', () => {
  it('es true con fecha pasada y estado abierto', () => {
    expect(isOverdue('2000-01-01', 'en_progreso')).toBe(true)
  })

  it('es false si ya está listo, completado o pagada', () => {
    expect(isOverdue('2000-01-01', 'listo')).toBe(false)
    expect(isOverdue('2000-01-01', 'completado')).toBe(false)
    expect(isOverdue('2000-01-01', 'pagada')).toBe(false)
  })

  it('es false sin fecha límite o con fecha futura', () => {
    expect(isOverdue(undefined, 'por_hacer')).toBe(false)
    expect(isOverdue('2999-12-31', 'por_hacer')).toBe(false)
  })
})

describe('helpers de presentación', () => {
  it('getInitials usa las dos primeras palabras o las dos primeras letras', () => {
    expect(getInitials('Carlos Andrés Mora')).toBe('CA')
    expect(getInitials('valentina')).toBe('VA')
  })

  it('calculateProgress redondea y evita división por cero', () => {
    expect(calculateProgress(0, 0)).toBe(0)
    expect(calculateProgress(3, 1)).toBe(33)
    expect(calculateProgress(4, 4)).toBe(100)
  })

  it('generateInvoiceNumber produce FAC-AAAA-NNN consecutivo', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-03-10T12:00:00Z'))
    expect(generateInvoiceNumber(0)).toBe('FAC-2026-001')
    expect(generateInvoiceNumber(41)).toBe('FAC-2026-042')
    vi.useRealTimers()
  })
})
