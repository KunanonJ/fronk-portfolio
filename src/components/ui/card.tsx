import type { HTMLAttributes } from 'react'

import { cn } from '@/lib/utils'

export function Card(props: HTMLAttributes<HTMLDivElement>): React.ReactElement {
  const { className, ...rest } = props
  return (
    <div
      className={cn(
        'rounded-xl border border-foreground/10 bg-background/80 p-6 shadow-sm backdrop-blur-sm dark:border-white/10',
        className,
      )}
      {...rest}
    />
  )
}

export function CardTitle(props: HTMLAttributes<HTMLHeadingElement>): React.ReactElement {
  const { className, ...rest } = props
  return <h3 className={cn('text-lg font-semibold leading-none tracking-tight', className)} {...rest} />
}

export function CardDescription(props: HTMLAttributes<HTMLParagraphElement>): React.ReactElement {
  const { className, ...rest } = props
  return <p className={cn('text-sm text-foreground/70', className)} {...rest} />
}
