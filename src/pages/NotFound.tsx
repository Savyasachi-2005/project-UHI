import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="text-sm font-mono tracking-widest text-textSecondary">NOT FOUND</div>
      <h1 className="mt-4 text-4xl font-serif">This page doesn’t exist.</h1>
      <p className="mt-3 text-textSecondary">Use the archive to continue your discovery.</p>
      <div className="mt-6">
        <Link
          to="/"
          className="inline-flex items-center rounded border borderGoldAlpha/70 px-4 py-2 text-sm text-warmIvory hover:bg-surfaceElevated transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  )
}

