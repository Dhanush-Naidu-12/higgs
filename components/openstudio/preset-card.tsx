import Link from "next/link"

import type { PresetItem } from "@/lib/openstudio-data"
import { cn } from "@/lib/utils"

interface PresetCardProps {
  preset: PresetItem
  href?: string
  aspectClassName?: string
  className?: string
}

export function PresetCard({
  preset,
  href,
  aspectClassName = "aspect-[3/4.1]",
  className,
}: PresetCardProps) {
  const card = (
    <div
      className={cn(
        "group relative flex w-full flex-col justify-end overflow-hidden rounded-xl border p-4 transition-colors",
        aspectClassName,
        preset.isSelected
          ? "border-primary ring-1 ring-primary"
          : "border-border/60 hover:border-foreground/30",
        className
      )}
      style={{ backgroundImage: preset.gradient }}
    >
      <div className="bg-studio-mesh pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
      <span
        className={cn(
          "relative z-10 text-sm font-extrabold tracking-tight uppercase",
          preset.isSelected ? "text-primary" : "text-foreground"
        )}
      >
        {preset.name}
      </span>
    </div>
  )

  if (href) {
    return (
      <Link href={href} className="block focus-visible:outline-none">
        {card}
      </Link>
    )
  }

  return card
}
