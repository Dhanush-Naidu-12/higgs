import Link from "next/link"
import { BookOpenIcon, FolderIcon } from "lucide-react"

import { cn } from "@/lib/utils"

interface VideoToolbarProps {
  active: "history" | "how-it-works"
  extra?: React.ReactNode
}

export function VideoToolbar({ active, extra }: VideoToolbarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-1.5">
        <Link
          href="/video/history"
          className={cn(
            "inline-flex h-8 items-center gap-2 rounded-lg px-3 text-xs font-medium transition-colors",
            active === "history"
              ? "border border-border bg-secondary text-foreground"
              : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
          )}
        >
          <FolderIcon className="size-3.5" />
          History
        </Link>
        <Link
          href="/video"
          className={cn(
            "inline-flex h-8 items-center gap-2 rounded-lg px-3 text-xs font-medium transition-colors",
            active === "how-it-works"
              ? "border border-border bg-secondary text-foreground"
              : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
          )}
        >
          <BookOpenIcon className="size-3.5" />
          How it works
        </Link>
      </div>

      {extra ? <div className="flex items-center gap-3">{extra}</div> : null}
    </div>
  )
}
