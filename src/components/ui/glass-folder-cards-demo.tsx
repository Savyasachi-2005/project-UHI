"use client"

import GlassFolder from "./glass-folder-cards"

export default function GlassFolderCardsDemo() {
  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden px-6 py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 text-warmIvory opacity-[0.13]"
        style={{
          backgroundImage: "radial-gradient(currentColor 1.1px, transparent 1.4px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div className="relative grid max-w-[1180px] grid-cols-1 items-end justify-items-center gap-x-14 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
        <GlassFolder label="Indian Army" art="aurora" seed={3} appearDelay={0} />
        <GlassFolder
          label="Indian Navy"
          art="none"
          image="https://images.unsplash.com/photo-1541417904950-b855846fe074?auto=format&fit=crop&w=1200&q=80"
          action="more"
          labelPlacement="top-left"
          appearDelay={140}
          files={[
            { name: "Fleet Operations", meta: "38 logs", art: "dusk" },
            { name: "Maritime Reports", meta: "12 PDFs" },
            { name: "Sea Patrol", meta: "RAW · 2.1 GB", art: "ember" },
            { name: "Command Notes", meta: "TXT · 320 KB" },
          ]}
          menu={[{ label: "View Service" }, { label: "Share…" }, { label: "Remove", danger: true }]}
        />
        <GlassFolder
          label="Indian Air Force"
          meta="Live archive"
          tone="dark"
          image="https://images.unsplash.com/photo-1557787163-1635e2efb160?auto=format&fit=crop&w=1200&q=80"
          seed={11}
          action="none"
          labelPlacement="top-right"
          appearDelay={280}
          files={[
            { name: "Sorties", meta: "64 logs", art: "verdant" },
            { name: "Pilot Notes", meta: "TXT · 4 KB" },
            { name: "Sector Map", meta: "JPG · 18 MB", art: "aurora" },
          ]}
        />
      </div>
      <p className="relative mt-14 font-mono text-[11px] tracking-[0.18em] text-textMuted uppercase">
        Hover to lean · Click to open · + to add
      </p>
    </div>
  )
}

