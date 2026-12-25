import Link from "next/link"
import {
  AudioLinesIcon,
  ChevronRightIcon,
  ImageIcon,
  ScissorsIcon,
  VideoIcon,
} from "lucide-react"

import { PresetCard } from "@/components/openstudio/preset-card"
import { Badge } from "@/components/ui/badge"
import {
  HERO_CARDS,
  QUICK_ACTIONS,
  TRENDING_PRESETS,
  type QuickActionItem,
} from "@/lib/openstudio-data"

function QuickActionIcon({ icon }: { icon: QuickActionItem["icon"] }) {
  switch (icon) {
    case "video":
      return <VideoIcon className="size-4 text-primary" />
    case "scissors":
      return <ScissorsIcon className="size-4 text-foreground/85" />
    case "image":
      return <ImageIcon className="size-4 text-foreground/85" />
    case "audio":
      return <AudioLinesIcon className="size-4 text-foreground/85" />
  }
}

export default function ExplorePage() {
  return (
    <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-8 px-4 py-5 sm:px-6">
      {/* Hero showcase row */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {HERO_CARDS.map((card) => (
          <Link
            key={card.id}
            href={card.href}
            className="group flex flex-col gap-3 focus-visible:outline-none"
          >
            <div
              className="relative flex aspect-[16/10] w-full items-end overflow-hidden rounded-2xl border border-border/70 p-4 transition-colors group-hover:border-foreground/25"
              style={{ backgroundImage: card.gradient }}
            >
              {card.ctaLabel ? (
                <span className="inline-flex h-8 items-center rounded-lg bg-primary px-4 text-xs font-semibold text-primary-foreground transition-colors group-hover:bg-primary/90">
                  {card.ctaLabel}
                </span>
              ) : null}
            </div>
            <div className="flex flex-col gap-0.5">
              <h2 className="text-sm font-extrabold tracking-tight text-foreground uppercase">
                {card.title}
              </h2>
              <p className="text-xs text-muted-foreground">
                {card.description}
              </p>
            </div>
          </Link>
        ))}
      </section>

      {/* Quick actions row */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {QUICK_ACTIONS.map((action) => (
          <Link
            key={action.id}
            href={action.href}
            className="group flex min-h-28 flex-col justify-between gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-foreground/20 hover:bg-surface"
          >
            <div className="flex items-start justify-between">
              <QuickActionIcon icon={action.icon} />
              {action.isNew ? (
                <Badge className="h-5 rounded-md bg-primary px-2 text-[10px] font-bold tracking-wide text-primary-foreground uppercase">
                  New
                </Badge>
              ) : null}
            </div>
            <div className="flex flex-col gap-0.5">
              <h3 className="text-sm font-semibold text-foreground">
                {action.title}
              </h3>
              <p className="text-xs text-muted-foreground">
                {action.description}
              </p>
            </div>
          </Link>
        ))}
      </section>

      {/* Trending presets row */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold tracking-tight text-foreground uppercase">
            Trending Presets
          </h2>
          <Link
            href="/video/presets"
            className="inline-flex items-center gap-0.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            View all
            <ChevronRightIcon className="size-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {TRENDING_PRESETS.map((preset) => (
            <PresetCard
              key={preset.id}
              preset={preset}
              href="/video/presets"
              aspectClassName="aspect-[3/3.9]"
            />
          ))}
        </div>
      </section>
    </main>
  )
}
