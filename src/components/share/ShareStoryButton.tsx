import { useState } from 'react'
import { Check, Share2 } from 'lucide-react'

type ShareStoryButtonProps = {
  title: string
  url?: string
  label?: string
  className?: string
}

export default function ShareStoryButton({
  title,
  url,
  label = 'SHARE STORY',
  className = '',
}: ShareStoryButtonProps) {
  const [copied, setCopied] = useState(false)

  const onShare = async () => {
    const targetUrl = url ?? window.location.href
    const payload = {
      title,
      text: `Read this tribute: ${title}`,
      url: targetUrl,
    }

    try {
      if (navigator.share) {
        await navigator.share(payload)
        return
      }
    } catch {
      // Fall back to clipboard if Web Share is dismissed or unavailable
    }

    try {
      await navigator.clipboard.writeText(targetUrl)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      // Clipboard blocked in non-secure context
    }
  }

  return (
    <button
      type="button"
      onClick={() => {
        void onShare()
      }}
      className={`inline-flex items-center gap-2 rounded border border-antiqueGold/40 px-3 py-2 text-xs font-mono tracking-[0.16em] text-warmIvory transition hover:bg-surfaceElevated ${className}`}
    >
      {copied ? <Check size={14} className="text-antiqueGold" /> : <Share2 size={14} className="text-antiqueGold" />}
      {copied ? 'LINK COPIED' : label}
    </button>
  )
}
