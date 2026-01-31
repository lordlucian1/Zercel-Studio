import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="container py-20 text-center">
      <h1 className="text-3xl font-semibold mb-4">404 - Page Not Found</h1>
      <p className="text-muted mb-8">The page you are looking for does not exist.</p>
      <Link href="/" className="text-accent hover:underline">
        Go back to Home
      </Link>
    </div>
  )
}
