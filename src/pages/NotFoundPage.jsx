import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-ink-950 text-white px-6">
      <div className="max-w-xl text-center py-20">
        <p className="text-sm text-fuchsia-300 uppercase tracking-[0.3em] mb-4">Page not found</p>
        <h1 className="text-5xl font-bold mb-6">404</h1>
        <p className="text-white/70 mb-8">
          The page you are looking for does not exist. Use the link below to go back to the homepage.
        </p>
        <Link to="/" className="inline-flex items-center justify-center rounded-full btn-gradient px-6 py-3 text-sm font-medium text-white">
          Back to home
        </Link>
      </div>
    </main>
  )
}
