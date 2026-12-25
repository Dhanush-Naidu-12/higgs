import Link from "next/link"
import {
  CopyIcon,
  DownloadIcon,
  ForwardIcon,
  HeartIcon,
  ImageIcon,
  Maximize2Icon,
  MoreHorizontalIcon,
  PauseIcon,
  Repeat2Icon,
  Volume2Icon,
  XIcon,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import type { DetailItem } from "@/lib/openstudio-data"

interface VideoDetailOverlayProps {
  item: DetailItem
  closeHref?: string
}

export function VideoDetailOverlay({
  item,
  closeHref = "/video/history",
}: VideoDetailOverlayProps) {
  const metadataRows = [
    { label: "Model", value: item.model },
    { label: "Preset", value: item.preset },
    { label: "Duration", value: item.duration },
    { label: "Resolution", value: item.resolution },
    { label: "Created", value: item.created },
  ]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Video detail"
      className="fixed inset-0 z-50 flex flex-col bg-background/85 backdrop-blur-sm lg:flex-row"
    >
      {/* Left player canvas */}
      <div className="flex min-h-0 flex-1 items-center justify-center p-4 sm:p-8 lg:p-12">
        <div
          className="relative flex aspect-video w-full max-w-4xl flex-col justify-end overflow-hidden rounded-2xl border border-white/10 shadow-2xl"
          style={{ backgroundImage: item.gradient }}
        >
          {/* Video playback bar */}
          <div className="flex items-center gap-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 pt-8 pb-3.5 text-white">
            <button
              type="button"
              aria-label="Pause"
              className="flex size-7 items-center justify-center rounded-md text-white transition-colors hover:bg-white/15"
            >
              <PauseIcon className="size-4 fill-white" />
            </button>
            <span className="shrink-0 text-xs font-medium tabular-nums">
              {item.elapsed} / {item.total}
            </span>
            <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/25">
              <div
                className="h-full rounded-full bg-white"
                style={{ width: `${item.progress}%` }}
              />
            </div>
            <button
              type="button"
              aria-label="Volume"
              className="flex size-7 items-center justify-center rounded-md text-white transition-colors hover:bg-white/15"
            >
              <Volume2Icon className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Fullscreen"
              className="flex size-7 items-center justify-center rounded-md text-white transition-colors hover:bg-white/15"
            >
              <Maximize2Icon className="size-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Right inspector panel */}
      <aside className="flex w-full shrink-0 flex-col justify-between gap-6 border-t border-border bg-sidebar p-5 lg:w-[320px] lg:border-t-0 lg:border-l">
        <div className="flex flex-col gap-4">
          {/* Author header */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Avatar className="size-9">
                <AvatarFallback className="bg-primary text-xs font-semibold text-primary-foreground">
                  <span className="sr-only">{item.author}</span>
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-foreground">
                  {item.author}
                </span>
                <span className="text-xs text-muted-foreground">
                  {item.role}
                </span>
              </div>
            </div>
            <Link
              href={closeHref}
              aria-label="Close detail"
              className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <XIcon className="size-4" />
            </Link>
          </div>

          {/* Prompt card */}
          <div className="flex flex-col gap-2.5 rounded-xl border border-border bg-card p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                Prompt
              </span>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <CopyIcon className="size-3.5" />
                Copy
              </button>
            </div>
            <p className="text-xs leading-relaxed text-foreground/90">
              {item.prompt}
            </p>
          </div>

          {/* Metadata card */}
          <div className="flex flex-col rounded-xl border border-border bg-card px-3.5 py-2">
            {metadataRows.map((row, index) => (
              <div key={row.label} className="flex flex-col">
                <div className="flex items-center justify-between py-2.5 text-xs">
                  <span className="text-muted-foreground">{row.label}</span>
                  <span className="font-semibold text-foreground">
                    {row.value}
                  </span>
                </div>
                {index < metadataRows.length - 1 ? <Separator /> : null}
              </div>
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col gap-2.5">
          <div className="grid grid-cols-2 gap-2">
            <Button className="h-10 rounded-lg bg-primary text-xs font-semibold text-primary-foreground hover:bg-primary/90">
              <Repeat2Icon data-icon="inline-start" />
              Recreate
            </Button>
            <Button
              variant="secondary"
              className="h-10 rounded-lg border border-border bg-card text-xs font-semibold text-foreground hover:bg-accent"
            >
              <ImageIcon data-icon="inline-start" />
              Reference
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              className="h-10 flex-1 rounded-lg border border-border bg-card text-xs font-semibold text-foreground hover:bg-accent"
            >
              <DownloadIcon data-icon="inline-start" />
              Download
            </Button>
            <Button
              variant="secondary"
              size="icon-lg"
              aria-label="Favorite"
              className="size-10 rounded-lg border border-border bg-card text-foreground hover:bg-accent"
            >
              <HeartIcon />
            </Button>
            <Button
              variant="secondary"
              size="icon-lg"
              aria-label="Share"
              className="size-10 rounded-lg border border-border bg-card text-foreground hover:bg-accent"
            >
              <ForwardIcon />
            </Button>
            <Button
              variant="secondary"
              size="icon-lg"
              aria-label="More options"
              className="size-10 rounded-lg border border-border bg-card text-foreground hover:bg-accent"
            >
              <MoreHorizontalIcon />
            </Button>
          </div>
        </div>
      </aside>
    </div>
  )
}
