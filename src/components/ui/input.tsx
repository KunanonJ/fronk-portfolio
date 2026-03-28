import type { InputHTMLAttributes } from 'react'

import { cn } from '@/lib/utils'

export type InputProps = InputHTMLAttributes<HTMLInputElement>

export function Input(props: InputProps): React.ReactElement {
  const { className, type = 'text', ...rest } = props
  return (
    <input
      type={type}
      className={cn(
        'flex h-10 w-full rounded-md border border-foreground/15 bg-transparent px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-foreground/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/15',
        className,
      )}
      {...rest}
    />
  )
}
