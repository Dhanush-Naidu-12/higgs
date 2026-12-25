import Link from "next/link"
import { SearchIcon, XIcon } from "lucide-react"

import { PresetCard } from "@/components/openstudio/preset-card"
import { Badge } from "@/components/ui/badge"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { ALL_PRESETS, MODEL_TABS } from "@/lib/openstudio-data"
import { cn } from "@/lib/utils"

export default function VideoPresetsPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-5 sm:px-6 sm:py-4">
      {/* Top model tabs + search + close */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-3">
        <div className="flex flex-wrap items-center gap-5">
          {MODEL_TABS.map((tab, index) => {
            const isActive = index === 0
            return (
              <button
                key={tab.id}
                type="button"
                className={cn(
                  "relative inline-flex items-center gap-1.5 pb-1 text-xs font-semibold transition-colors",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <span>{tab.label}</span>
                {tab.isNew ? (
                  <Badge className="h-4 rounded px-1.5 text-[9px] font-bold tracking-wide text-primary-foreground uppercase">
                    New
                  </Badge>
                ) : null}
                {isActive ? (
                  <span className="absolute inset-x-0 -bottom-[13px] h-0.5 bg-primary" />
                ) : null}
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-2">
          <InputGroup className="h-8 w-44 rounded-lg border-border bg-card">
            <InputGroupAddon align="inline-start">
              <SearchIcon />
            </InputGroupAddon>
            <InputGroupInput
              placeholder="Search presets"
              className="text-xs placeholder:text-muted-foreground"
              aria-label="Search presets"
            />
          </InputGroup>

          <Link
            href="/video"
            aria-label="Close presets"
            className="flex size-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <XIcon className="size-3.5" />
          </Link>
        </div>
      </div>

      {/* 5-column preset grid */}
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 xl:grid-cols-5">
        {ALL_PRESETS.map((preset) => (
          <PresetCard
            key={preset.id}
            preset={preset}
            href="/video"
            aspectClassName="aspect-[3/3.65]"
          />
        ))}
      </div>
    </div>
  )
}
