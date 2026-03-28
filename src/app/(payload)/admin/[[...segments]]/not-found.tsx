import Link from 'next/link'

export default function NotFound(): React.ReactElement {
  return (
    <div className="prose mx-auto py-20">
      <h1>Admin page not found</h1>
      <Link href="/admin">Return to admin</Link>
    </div>
  )
}
