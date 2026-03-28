import Link from 'next/link'

export default function NotFound(): React.ReactElement {
  return (
    <main className="mx-auto flex min-h-[50vh] max-w-lg flex-col justify-center px-4 py-20">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 text-foreground/75">The page you requested does not exist.</p>
      <Link className="mt-6 text-primary underline" href="/">
        Return home
      </Link>
    </main>
  )
}
