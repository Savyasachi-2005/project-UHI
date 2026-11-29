import { useEffect, useState } from 'react'

export default function ReadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight
      const next = height <= 0 ? 0 : Math.min(100, Math.max(0, (window.scrollY / height) * 100))
      setProgress(next)
    }

    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed left-0 top-0 z-50 h-0.5 w-full bg-transparent">
      <div className="h-full bg-antiqueGold transition-[width] duration-150" style={{ width: `${progress}%` }} />
    </div>
  )
}

