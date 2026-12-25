import Link from "next/link"
import {
  DownloadIcon,
  HeartIcon,
  LayoutGridIcon,
  ListIcon,
  MoveDiagonal2Icon,
  PlayIcon,
} from "lucide-react"

import { VideoToolbar } from "@/components/openstudio/video-toolbar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { HISTORY_ITEMS } from "@/lib/openstudio-data"

export function HistoryFeed() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 sm:p-5">
      <VideoToolbar
        active="history"
        extra={
          <>
            <div className="hidden items-center gap-2.5 sm:flex">
              <MoveDiagonal2Icon className="size-3.5 text-muted-foreground" />
              <Slider
                defaultValue={[100]}
                max={100}
                className="w-24"
                aria-label="Preview size"
              />
            </div>

            <div className="flex items-center gap-1 rounded-lg bg-card p-0.5">
              <Button
                type="button"
                variant="secondary"
                size="xs"
                className="h-7 gap-1.5 rounded-md border border-border bg-secondary px-2.5 text-xs font-medium text-foreground"
              >
                <ListIcon data-icon="inline-start" />
                List
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="xs"
                className="h-7 gap-1.5 rounded-md px-2.5 text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                <LayoutGridIcon data-icon="inline-start" />
                Grid
              </Button>
            </div>
          </>
        }
      />

      <div className="flex flex-col gap-4">
        {HISTORY_ITEMS.map((item) => (
          <article
            key={item.id}
            className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_220px]"
          >
            {item.status === "in_progress" ? (
              <div className="bg-studio-grid flex aspect-[16/8.6] min-h-[300px] flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card p-6 text-center">
                <div
                  aria-hidden="true"
                  className="size-10 rounded-full border-2 border-white/15 border-t-primary"
                />
                <div className="flex flex-col gap-1">
                  <h2 className="text-sm font-extrabold tracking-tight text-foreground uppercase">
                    Generating Your Video
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Usually takes 1–2 minutes. You can keep creating.
                  </p>
                </div>

                <div className="mt-1 flex w-full max-w-xs items-center gap-3">
                  <Progress value={item.progress ?? 0} className="flex-1" />
                  <span className="text-xs font-semibold text-foreground tabular-nums">
                    {item.progress}%
                  </span>
                </div>

                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  className="mt-1 h-8 border border-border bg-secondary px-4 text-xs font-medium text-foreground hover:bg-accent"
                >
                  Cancel
                </Button>
              </div>
            ) : (
              <Link
                href="/video/detail"
                className="group relative flex aspect-[16/8.6] min-h-[280px] items-center justify-center overflow-hidden rounded-2xl border border-border transition-colors hover:border-foreground/25"
                style={{ backgroundImage: item.gradient }}
              >
                <div className="absolute top-3 right-3 flex items-center gap-1.5">
                  <span className="flex size-8 items-center justify-center rounded-lg border border-white/15 bg-black/55 text-white backdrop-blur-sm">
                    <HeartIcon className="size-3.5" />
                  </span>
                  <span className="flex size-8 items-center justify-center rounded-lg border border-white/15 bg-black/55 text-white backdrop-blur-sm">
                    <DownloadIcon className="size-3.5" />
                  </span>
                </div>

                <span className="flex size-12 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-transform group-hover:scale-105">
                  <PlayIcon className="size-4 translate-x-0.5 fill-white" />
                </span>
              </Link>
            )}

            {/* Right metadata column */}
            <div className="flex flex-col justify-between gap-4 border-b border-border/70 py-1 pb-4 xl:border-b-0">
              <div className="flex flex-col gap-2.5">
                {item.status === "in_progress" ? (
                  <div className="flex items-center gap-1.5 text-xs font-medium text-primary">
                    <span className="size-1.5 rounded-full bg-primary" />
                    In progress
                  </div>
                ) : null}

                <span className="text-sm font-semibold text-foreground">
                  {item.model}
                </span>

                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge
                    variant="secondary"
                    className="h-5 rounded-md border border-border bg-card px-2 text-[11px] font-medium text-foreground/85"
                  >
                    {item.resolution}
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="h-5 rounded-md border border-border bg-card px-2 text-[11px] font-medium text-foreground/85"
                  >
                    {item.duration}
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="h-5 rounded-md border border-border bg-card px-2 text-[11px] font-medium text-foreground/85"
                  >
                    {item.aspectRatio}
                  </Badge>
                </div>

                {item.status === "completed" ? (
                  <span className="text-xs text-muted-foreground">
                    {item.timestamp}
                  </span>
                ) : null}
              </div>

              {item.status === "in_progress" ? (
                <span className="text-xs text-muted-foreground">
                  {item.timestamp}
                </span>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
