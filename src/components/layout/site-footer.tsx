import Link from 'next/link'

export function SiteFooter(): React.ReactElement {
  const year = new Date().getFullYear()
  return (
    <footer className="relative z-20 mt-24 border-t border-foreground/10 py-10 text-sm text-foreground/70 dark:border-white/10">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} Kunanon Jarat · GoGoCash</p>
        <div className="flex gap-4">
          <Link className="hover:text-foreground" href="/contact">
            Contact
          </Link>
          <Link className="hover:text-foreground" href="/llms.txt">
            llms.txt
          </Link>
        </div>
      </div>
    </footer>
  )
}
