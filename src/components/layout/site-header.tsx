'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { cn } from '@/lib/utils'

import { Button } from '@/components/ui/button'

const nav = [
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
] as const

export function SiteHeader(): React.ReactElement {
  const pathname = usePathname()

  return (
    <header className="relative z-20 flex items-center justify-between py-6">
      <Link href="/" className="text-lg font-semibold tracking-tight">
        Kunanon Jarat
      </Link>
      <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'text-sm text-foreground/80 transition-colors hover:text-foreground',
              pathname === item.href && 'text-foreground',
            )}
          >
            {item.label}
          </Link>
        ))}
        <Button asChild variant="outline" size="sm">
          <Link href="/admin">Admin</Link>
        </Button>
      </nav>
    </header>
  )
}
