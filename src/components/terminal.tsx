import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** A shell prompt line: `~/path $ command`. */
export function Prompt({
  children,
  path = '~',
  className,
  cursor = false,
}: {
  children?: ReactNode
  path?: string
  className?: string
  cursor?: boolean
}) {
  return (
    <p data-reveal className={cn('text-muted-foreground', className)}>
      <span className="text-primary">{path}</span>
      <span>{' $ '}</span>
      <span className="text-foreground">{children}</span>
      {cursor && <span aria-hidden className="cursor" />}
    </p>
  )
}

/**
 * Text with an RGB-split tear. `children` must be a plain string so the
 * pseudo-element copies can mirror it.
 */
export function Glitch({ children, className }: { children: string; className?: string }) {
  return (
    <span className={cn('glitch', className)} data-text={children}>
      {children}
    </span>
  )
}

/** Section label: `── label ──────────` */
export function Rule({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      data-reveal
      className={cn(
        'flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-muted-foreground',
        className,
      )}
    >
      <span aria-hidden>{'──'}</span>
      <span>{children}</span>
      <span aria-hidden className="h-px flex-1 border-t border-dashed border-border" />
    </div>
  )
}
