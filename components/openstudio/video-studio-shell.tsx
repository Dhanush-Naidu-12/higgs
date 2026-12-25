"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ChevronRightIcon,
  ClockIcon,
  GemIcon,
  ImageIcon,
  PencilIcon,
  RectangleHorizontalIcon,
  SparkleIcon,
  SparklesIcon,
  Volume2Icon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Textarea } from "@/components/ui/textarea"
import { ALL_PRESETS, DEFAULT_HISTORY_PROMPT } from "@/lib/openstudio-data"

interface VideoStudioShellProps {
  children: React.ReactNode
}

export function VideoStudioShell({ children }: VideoStudioShellProps) {
  const pathname = usePathname()
  const activePreset = ALL_PRESETS[0]
  const showFilledPrompt =
    pathname === "/video/history" || pathname === "/video/detail"

  return (
    <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
      <aside className="flex w-full shrink-0 flex-col border-b border-border bg-sidebar lg:w-[292px] lg:border-r lg:border-b-0">
        <div className="flex items-center gap-5 border-b border-border px-4">
          <button
            type="button"
            className="relative py-3 text-xs font-semibold text-foreground"
          >
            Create Video
            <span className="absolute inset-x-0 bottom-0 h-0.5 bg-primary" />
          </button>
          <button
            type="button"
            className="relative py-3 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Edit Video
          </button>
        </div>

        <ScrollArea className="flex-1">
          <div className="flex flex-col gap-3 p-3">
            {/* Selected preset card */}
            <div
              className="relative flex h-28 flex-col justify-between overflow-hidden rounded-xl border border-border/80 p-3"
              style={{ backgroundImage: activePreset.gradient }}
            >
              <div className="bg-studio-mesh pointer-events-none absolute inset-0" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/15" />

              <div className="relative z-10 flex justify-end">
                <Link
                  href="/video/presets"
                  className="inline-flex h-6 items-center gap-1 rounded-md border border-white/15 bg-black/60 px-2.5 text-[11px] font-medium text-foreground backdrop-blur-sm transition-colors hover:bg-black/80"
                >
                  <PencilIcon className="size-3" />
                  Change
                </Link>
              </div>

              <div className="relative z-10 flex flex-col">
                <span className="text-sm font-extrabold tracking-tight text-primary uppercase">
                  {activePreset.name}
                </span>
                <span className="text-[11px] text-foreground/80">
                  {activePreset.model}
                </span>
              </div>
            </div>

            {/* Start / End frame slots */}
            <div className="grid grid-cols-2 overflow-hidden rounded-xl border border-border bg-card">
              <button
                type="button"
                className="relative flex h-24 flex-col items-center justify-center gap-1.5 border-r border-border p-3 text-muted-foreground transition-colors hover:bg-accent/40 hover:text-foreground"
              >
                <span className="absolute top-2 right-2.5 text-[10px] text-muted-foreground/80">
                  Optional
                </span>
                <ImageIcon className="size-4" />
                <span className="text-[11px] font-medium text-foreground/85">
                  Start frame
                </span>
              </button>
              <button
                type="button"
                className="relative flex h-24 flex-col items-center justify-center gap-1.5 p-3 text-muted-foreground transition-colors hover:bg-accent/40 hover:text-foreground"
              >
                <span className="absolute top-2 right-2.5 text-[10px] text-muted-foreground/80">
                  Optional
                </span>
                <ImageIcon className="size-4" />
                <span className="text-[11px] font-medium text-foreground/85">
                  End frame
                </span>
              </button>
            </div>

            {/* Prompt input card */}
            <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3">
              <label
                htmlFor="video-prompt"
                className="text-[11px] font-medium text-muted-foreground"
              >
                Prompt
              </label>
              <Textarea
                id="video-prompt"
                readOnly
                value={showFilledPrompt ? DEFAULT_HISTORY_PROMPT : ""}
                placeholder={'Describe your video, like "A woman walking through a neon-lit city". Add elements using @'}
                className="min-h-24 resize-none border-0 bg-transparent p-0 text-xs leading-relaxed text-foreground shadow-none placeholder:text-muted-foreground/75 focus-visible:ring-0 dark:bg-transparent"
              />
              <div className="flex flex-wrap items-center gap-1.5">
                <Button
                  type="button"
                  variant="secondary"
                  size="xs"
                  className="border border-border bg-surface-elevated text-[11px] text-foreground hover:bg-accent"
                >
                  <SparklesIcon
                    data-icon="inline-start"
                    className="text-primary"
                  />
                  Enhance on
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="xs"
                  className="border border-border bg-surface-elevated text-[11px] text-foreground hover:bg-accent"
                >
                  <Volume2Icon data-icon="inline-start" />
                  On
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="xs"
                  className="border border-border bg-surface-elevated text-[11px] text-foreground hover:bg-accent"
                >
                  @ Elements
                </Button>
              </div>
            </div>

            {/* Model selector card */}
            <button
              type="button"
              className="flex items-center justify-between rounded-xl border border-border bg-card px-3.5 py-2.5 text-left transition-colors hover:bg-accent/40"
            >
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] font-medium text-muted-foreground">
                  Model
                </span>
                <span className="text-xs font-semibold text-foreground">
                  Aurora 2.0
                </span>
              </div>
              <ChevronRightIcon className="size-4 text-muted-foreground" />
            </button>

            {/* Quick setting chips */}
            <div className="grid grid-cols-3 gap-1.5">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="h-9 justify-start border border-border bg-card px-2.5 text-xs font-medium text-foreground hover:bg-accent"
              >
                <ClockIcon
                  data-icon="inline-start"
                  className="text-muted-foreground"
                />
                8s
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="h-9 justify-start border border-border bg-card px-2.5 text-xs font-medium text-foreground hover:bg-accent"
              >
                <RectangleHorizontalIcon
                  data-icon="inline-start"
                  className="text-muted-foreground"
                />
                16:9
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="h-9 justify-start border border-border bg-card px-2.5 text-xs font-medium text-foreground hover:bg-accent"
              >
                <GemIcon
                  data-icon="inline-start"
                  className="text-muted-foreground"
                />
                1080p
              </Button>
            </div>

            {/* Generate CTA */}
            <Button
              type="button"
              className="h-11 w-full rounded-xl bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              <span>Generate</span>
              <SparkleIcon
                data-icon="inline-end"
                className="fill-primary-foreground"
              />
              <span>30</span>
            </Button>
          </div>
        </ScrollArea>
      </aside>

      <main className="flex min-w-0 flex-1 flex-col bg-background">
        {children}
      </main>
    </div>
  )
}
