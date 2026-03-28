import type { TextareaHTMLAttributes } from 'react'

import { cn } from '@/lib/utils'

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>

export function Textarea(props: TextareaProps): React.ReactElement {
  const { className, ...rest } = props
  return (
    <textarea
      className={cn(
        'flex min-h-24 w-full rounded-md border border-foreground/15 bg-transparent px-3 py-2 text-sm ring-offset-background placeholder:text-foreground/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/15',
        className,
      )}
      {...rest}
    />
  )
}
