type ShareStoryButtonProps = {
  title: string
}

export default function ShareStoryButton({ title }: ShareStoryButtonProps) {
  const onShare = async () => {
    const payload = {
      title,
      text: `Read this story: ${title}`,
      url: window.location.href,
    }

    if (navigator.share) {
      await navigator.share(payload)
      return
    }

    await navigator.clipboard.writeText(window.location.href)
  }

  return (
    <button
      type="button"
      onClick={() => {
        void onShare()
      }}
      className="rounded border border-antiqueGold/40 px-3 py-2 text-xs font-mono tracking-[0.16em] text-warmIvory hover:bg-surfaceElevated"
    >
      SHARE STORY
    </button>
  )
}

