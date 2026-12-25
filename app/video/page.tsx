import { ImageIcon, PlayIcon } from "lucide-react"

import { VideoToolbar } from "@/components/openstudio/video-toolbar"

export default function VideoHowItWorksPage() {
  return (
    <div className="flex flex-1 flex-col gap-10 p-5 sm:p-7">
      <VideoToolbar active="how-it-works" />

      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-8 pb-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground uppercase sm:text-4xl">
            Make Videos in One Click
          </h1>
          <p className="text-sm text-muted-foreground">
            250+ presets for camera control, framing, and high-quality VFX – or
            use the general preset for manual control.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Step 1: Add Image */}
          <div className="flex flex-col gap-3">
            <div className="relative flex aspect-[16/11] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-border bg-card p-6 text-center">
              <ImageIcon className="mb-2 size-5 text-muted-foreground" />
              <span className="text-xs font-extrabold tracking-wide text-foreground uppercase">
                Upload Image
              </span>
              <span className="mt-0.5 text-[11px] text-muted-foreground">
                or paste from clipboard
              </span>
              {/* Tilted preview card peeking from bottom-left */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 left-3 h-20 w-32 -rotate-12 rounded-xl border border-primary/80 shadow-lg"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #2563eb 0%, #9333ea 50%, #fb923c 100%)",
                }}
              />
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="text-xs font-extrabold tracking-wide text-foreground uppercase">
                Add Image
              </h2>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Upload or generate an image to start your animation
              </p>
            </div>
          </div>

          {/* Step 2: Choose Preset */}
          <div className="flex flex-col gap-3">
            <div className="flex aspect-[16/11] w-full items-center justify-center gap-3 overflow-hidden rounded-2xl border border-border bg-card px-5">
              <div
                aria-hidden="true"
                className="h-28 w-16 rounded-lg border border-border/60 bg-gradient-to-b from-[#2f2f2b] to-[#171716]"
              />
              <div
                aria-hidden="true"
                className="h-36 w-24 rounded-xl border border-primary/80 shadow-lg"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, #b8c9a1 0%, #5b7857 52%, #1d291f 100%)",
                }}
              />
              <div
                aria-hidden="true"
                className="h-28 w-16 rounded-lg border border-border/60 bg-gradient-to-b from-[#2e333c] to-[#14171c]"
              />
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="text-xs font-extrabold tracking-wide text-foreground uppercase">
                Choose Preset
              </h2>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Pick a preset to control your image movement
              </p>
            </div>
          </div>

          {/* Step 3: Get Video */}
          <div className="flex flex-col gap-3">
            <div className="flex aspect-[16/11] w-full items-center justify-center overflow-hidden rounded-2xl border border-border bg-black p-4">
              <div
                className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-white/40"
                style={{
                  backgroundImage:
                    "linear-gradient(125deg, #2d1b3f 0%, #ec4899 30%, #f59e0b 58%, #38bdf8 86%, #1e293b 100%)",
                }}
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm">
                  <PlayIcon className="size-4 translate-x-0.5 fill-white" />
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="text-xs font-extrabold tracking-wide text-foreground uppercase">
                Get Video
              </h2>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Click generate to create your final animated video!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
