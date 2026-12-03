import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Check, Download, Printer, Shield, X } from 'lucide-react'
import type { Hero } from '../../data/models'
import ShareStoryButton from '../share/ShareStoryButton'

type MemorialCardModalProps = {
  hero: Hero
  serviceName: string
  onClose: () => void
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const words = text.split(/\s+/)
  const lines: string[] = []
  let current = ''

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate
    } else {
      if (current) lines.push(current)
      current = word
      if (lines.length === maxLines) break
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current)
  } else if (current && lines.length === maxLines) {
    const last = lines[maxLines - 1]
    lines[maxLines - 1] = `${last.replace(/[.,;:\s]+$/, '')}…`
  }

  return lines
}

function loadCorsImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = () => resolve(null)
    img.src = src
  })
}

export default function MemorialCardModal({ hero, serviceName, onClose }: MemorialCardModalProps) {
  const [downloaded, setDownloaded] = useState(false)
  const [downloading, setDownloading] = useState(false)

  const tributeSection =
    hero.storySections.find(
      (section) => section.id === 'sacrifice-and-tribute' || section.id === 'legacy-and-tribute',
    ) ?? hero.storySections[hero.storySections.length - 1]

  const tributeText = tributeSection?.content || hero.intro
  const shareUrl = `${window.location.origin}/hero/${hero.slug}`

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const handlePrint = () => {
    document.body.classList.add('printing-memorial-card')
    const cleanup = () => {
      document.body.classList.remove('printing-memorial-card')
      window.removeEventListener('afterprint', cleanup)
    }
    window.addEventListener('afterprint', cleanup)
    window.print()
  }

  const handleDownloadPng = async () => {
    setDownloading(true)
    try {
      const width = 1200
      const height = 700
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      // Background
      const grad = ctx.createLinearGradient(0, 0, width, height)
      grad.addColorStop(0, '#0b0d0e')
      grad.addColorStop(1, '#171a1b')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, width, height)

      // Archival borders
      ctx.strokeStyle = 'rgba(198, 164, 106, 0.55)'
      ctx.lineWidth = 2
      ctx.strokeRect(28, 28, width - 56, height - 56)
      ctx.strokeStyle = 'rgba(198, 164, 106, 0.22)'
      ctx.lineWidth = 1
      ctx.strokeRect(40, 40, width - 80, height - 80)

      // Eyebrow
      ctx.fillStyle = '#c6a46a'
      ctx.font = '500 16px "IBM Plex Mono", monospace'
      ctx.fillText('UNSUNG HEROES OF INDIA  •  MEMORIAL TRIBUTE', 72, 86)

      // Portrait frame
      const px = 72
      const py = 120
      const pw = 250
      const ph = 320
      ctx.fillStyle = '#121516'
      ctx.fillRect(px, py, pw, ph)
      ctx.strokeStyle = 'rgba(198, 164, 106, 0.45)'
      ctx.lineWidth = 1.5
      ctx.strokeRect(px, py, pw, ph)

      const loadedImg = hero.featuredMedia.src ? await loadCorsImage(hero.featuredMedia.src) : null
      if (loadedImg) {
        const scale = Math.min(pw / loadedImg.width, ph / loadedImg.height)
        const dw = loadedImg.width * scale
        const dh = loadedImg.height * scale
        const dx = px + (pw - dw) / 2
        const dy = py + (ph - dh) / 2
        ctx.drawImage(loadedImg, dx, dy, dw, dh)
      } else {
        // Engraved crest fallback
        ctx.strokeStyle = 'rgba(198, 164, 106, 0.4)'
        ctx.beginPath()
        ctx.arc(px + pw / 2, py + ph / 2 - 20, 52, 0, Math.PI * 2)
        ctx.stroke()

        const initials = hero.fullName
          .split(' ')
          .filter(Boolean)
          .slice(0, 2)
          .map((part) => part[0]?.toUpperCase() ?? '')
          .join('')
        ctx.fillStyle = '#c6a46a'
        ctx.font = '600 38px "Cormorant Garamond", Georgia, serif'
        ctx.textAlign = 'center'
        ctx.fillText(initials, px + pw / 2, py + ph / 2 - 8)
        ctx.font = '400 12px "IBM Plex Mono", monospace'
        ctx.fillStyle = '#a6a39a'
        ctx.fillText(serviceName.toUpperCase(), px + pw / 2, py + ph / 2 + 58)
        ctx.textAlign = 'left'
      }

      // Details column
      const rx = 360
      const maxTextWidth = width - rx - 72

      ctx.fillStyle = '#a6a39a'
      ctx.font = '500 15px "IBM Plex Mono", monospace'
      ctx.fillText(hero.rank.toUpperCase(), rx, 146)

      ctx.fillStyle = '#e9e3d6'
      ctx.font = '600 46px "Cormorant Garamond", Georgia, serif'
      ctx.fillText(hero.fullName, rx, 198, maxTextWidth)

      ctx.fillStyle = '#c6a46a'
      ctx.font = '500 16px "IBM Plex Mono", monospace'
      const metaLine = [serviceName, hero.historicalPeriod, hero.state].filter(Boolean).join('  •  ')
      ctx.fillText(metaLine, rx, 236, maxTextWidth)

      if (hero.unit) {
        ctx.fillStyle = '#a6a39a'
        ctx.font = '400 18px Inter, system-ui, sans-serif'
        ctx.fillText(hero.unit, rx, 268, maxTextWidth)
      }

      if (hero.award) {
        ctx.fillStyle = 'rgba(198, 164, 106, 0.14)'
        ctx.fillRect(rx, 288, maxTextWidth, 40)
        ctx.strokeStyle = 'rgba(198, 164, 106, 0.4)'
        ctx.strokeRect(rx, 288, maxTextWidth, 40)
        ctx.fillStyle = '#c6a46a'
        ctx.font = '500 15px "IBM Plex Mono", monospace'
        ctx.fillText(hero.award.name.toUpperCase(), rx + 14, 314, maxTextWidth - 28)
      }

      // Tribute block
      ctx.fillStyle = '#c6a46a'
      ctx.font = '500 13px "IBM Plex Mono", monospace'
      ctx.fillText((tributeSection?.heading ?? 'TRIBUTE').toUpperCase(), rx, 368)

      ctx.fillStyle = '#d6d2c7'
      ctx.font = '400 19px Inter, system-ui, sans-serif'
      const lines = wrapCanvasText(ctx, tributeText, maxTextWidth, 7)
      lines.forEach((line, idx) => {
        ctx.fillText(line, rx, 402 + idx * 29)
      })

      // Footer divider + motto
      ctx.strokeStyle = 'rgba(198, 164, 106, 0.3)'
      ctx.beginPath()
      ctx.moveTo(72, 622)
      ctx.lineTo(width - 72, 622)
      ctx.stroke()

      ctx.fillStyle = '#a6a39a'
      ctx.font = '400 14px "IBM Plex Mono", monospace'
      ctx.fillText('Built to preserve stories. Dedicated to those who served.', 72, 650)

      ctx.textAlign = 'right'
      ctx.fillStyle = '#c6a46a'
      ctx.fillText(`/hero/${hero.slug}`, width - 72, 650)
      ctx.textAlign = 'left'

      const dataUrl = canvas.toDataURL('image/png')
      const link = document.createElement('a')
      link.download = `${hero.slug}-memorial-card.png`
      link.href = dataUrl
      link.click()

      setDownloaded(true)
      window.setTimeout(() => setDownloaded(false), 2500)
    } finally {
      setDownloading(false)
    }
  }

  return createPortal(
    <div
      className="memorial-print-backdrop memorial-print-portal fixed inset-0 z-[70] flex items-end justify-center bg-black/80 p-4 md:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={`Memorial card for ${hero.rank} ${hero.fullName}`}
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-3xl overflow-auto rounded border border-antiqueGold/35 bg-bgSecondary p-5 md:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <div className="font-mono text-xs tracking-[0.18em] text-antiqueGold">
            PRINTABLE &amp; SHAREABLE MEMORIAL CARD
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-antiqueGold/30 p-2 text-textSecondary hover:text-warmIvory"
            aria-label="Close memorial card"
          >
            <X size={16} />
          </button>
        </div>

        <div className="memorial-print-sheet rounded border-2 border-antiqueGold/45 bg-bgPrimary p-6 shadow-goldSoft md:p-8">
          <div className="border border-antiqueGold/20 p-5 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-antiqueGold/25 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-antiqueGold/60 text-antiqueGold">
                  <Shield size={13} />
                </span>
                <span className="font-mono text-[11px] tracking-[0.2em] text-antiqueGold">
                  UNSUNG HEROES OF INDIA · DIGITAL MEMORIAL
                </span>
              </div>
              <span className="font-mono text-[11px] tracking-[0.16em] text-textMuted">{hero.historicalPeriod}</span>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-[190px_1fr] md:items-start">
              <div className="mx-auto h-56 w-44 overflow-hidden rounded border border-antiqueGold/35 bg-bgSecondary/80 md:mx-0">
                {hero.featuredMedia.src ? (
                  <img
                    src={hero.featuredMedia.src}
                    alt={hero.featuredMedia.alt}
                    className="h-full w-full object-contain p-2"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center px-3 text-center">
                    <Shield size={26} className="text-antiqueGold/60" />
                    <span className="mt-2 font-mono text-[10px] tracking-[0.14em] text-textMuted">PORTRAIT PENDING</span>
                  </div>
                )}
              </div>

              <div>
                <div className="font-mono text-xs tracking-[0.18em] text-textSecondary">{hero.rank.toUpperCase()}</div>
                <h3 className="mt-1 font-serif text-3xl text-warmIvory md:text-4xl">{hero.fullName}</h3>

                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-textSecondary">
                  <span>{serviceName}</span>
                  {hero.unit ? (
                    <>
                      <span>•</span>
                      <span>{hero.unit}</span>
                    </>
                  ) : null}
                  {hero.state ? (
                    <>
                      <span>•</span>
                      <span>{hero.state}</span>
                    </>
                  ) : null}
                </div>

                {hero.award ? (
                  <div className="mt-4 inline-block rounded border border-antiqueGold/40 bg-antiqueGold/10 px-3 py-1.5 font-mono text-xs tracking-[0.12em] text-antiqueGold">
                    {hero.award.name}
                  </div>
                ) : null}

                <div className="mt-5 border-l-2 border-antiqueGold/60 bg-surfaceElevated/35 p-4">
                  <div className="font-mono text-[10px] tracking-[0.18em] text-antiqueGold">
                    {(tributeSection?.heading ?? 'TRIBUTE').toUpperCase()}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-warmIvory/90">{tributeText}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-antiqueGold/20 pt-4 text-[11px] font-mono tracking-[0.1em] text-textMuted">
              <span>Built to preserve stories. Dedicated to those who served.</span>
              <span className="text-antiqueGold">{shareUrl}</span>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded border border-antiqueGold/70 bg-antiqueGold/15 px-4 py-2 font-mono text-xs tracking-[0.16em] text-warmIvory transition hover:bg-antiqueGold/25"
            >
              <Printer size={14} className="text-antiqueGold" />
              PRINT / SAVE PDF
            </button>

            <button
              type="button"
              disabled={downloading}
              onClick={() => {
                void handleDownloadPng()
              }}
              className="inline-flex items-center gap-2 rounded border border-antiqueGold/40 px-4 py-2 font-mono text-xs tracking-[0.16em] text-warmIvory transition hover:bg-surfaceElevated disabled:opacity-60"
            >
              {downloaded ? (
                <Check size={14} className="text-antiqueGold" />
              ) : (
                <Download size={14} className="text-antiqueGold" />
              )}
              {downloaded ? 'PNG DOWNLOADED' : downloading ? 'GENERATING...' : 'DOWNLOAD PNG CARD'}
            </button>
          </div>

          <ShareStoryButton title={`${hero.rank} ${hero.fullName}`} url={shareUrl} label="SHARE LINK" />
        </div>
      </div>
    </div>,
    document.body,
  )
}
