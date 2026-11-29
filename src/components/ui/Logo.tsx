import Image from 'next/image'
import { cn } from '@/lib/utils'

interface LogoProps {
  /** Tamaño del logo en píxeles (afecta solo el icono, no el texto) */
  size?: number
  /** Si mostrar el texto "FlowBill" al lado del icono */
  showText?: boolean
  /** Clase CSS adicional */
  className?: string
  /** Si el logo es clickeable (envuelve en Link) */
  href?: string
}

/**
 * Logo oficial de FlowBill.
 *
 * Usa el archivo /logo.png generado con IA.
 * Reemplaza el ícono genérico de lucide-react (FileText) usado anteriormente.
 */
export function Logo({ size = 40, showText = true, className, href }: LogoProps) {
  const logoContent = (
    <div className={cn('inline-flex items-center gap-2.5', className)}>
      <Image
        src="/logo.png"
        alt="FlowBill"
        width={size}
        height={size}
        priority
        className="rounded-xl flex-shrink-0"
      />
      {showText && (
        <span className="text-2xl font-extrabold text-gray-900 tracking-tight">
          FlowBill
        </span>
      )}
    </div>
  )

  if (href) {
    return (
      <a href={href} className="inline-block">
        {logoContent}
      </a>
    )
  }

  return logoContent
}

/**
 * Logo compacto para espacios pequeños (sidebar, footer, etc.)
 * Solo muestra el icono sin texto.
 */
export function LogoIcon({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <Image
      src="/logo.png"
      alt="FlowBill"
      width={size}
      height={size}
      priority
      className={cn('rounded-lg flex-shrink-0', className)}
    />
  )
}

/**
 * Logo horizontal completo (icono + nombre "FlowBill") en un solo archivo.
 * Reemplaza el conjunto "LogoIcon + texto". Se controla por altura (px).
 * variant="light" es la versión con letras blancas para fondos oscuros.
 */
export function LogoWordmark({
  height = 36,
  variant = 'default',
  className,
}: {
  height?: number
  variant?: 'default' | 'light'
  className?: string
}) {
  return (
    <Image
      src={variant === 'light' ? '/logo-flowbill-blanco.png' : '/logo-flowbill.png'}
      alt="FlowBill"
      width={695}
      height={182}
      priority
      style={{ height, width: 'auto' }}
      className={cn('flex-shrink-0', className)}
    />
  )
}
