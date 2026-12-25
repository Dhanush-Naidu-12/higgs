"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { FolderIcon, SearchIcon } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { cn } from "@/lib/utils"

const NAV_ITEMS = [
  { label: "Explore", href: "/", match: (p: string) => p === "/" },
  { label: "Video", href: "/video", match: (p: string) => p.startsWith("/video") },
  { label: "Image", href: "#", match: () => false },
  { label: "Audio", href: "#", match: () => false },
]

export function TopNav() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-40 flex h-14 shrink-0 items-center justify-between gap-4 border-b border-border bg-background/95 px-4 backdrop-blur-sm">
      <div className="flex items-center gap-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground"
        >
          <span className="flex size-6 items-center justify-center rounded-md bg-foreground text-background">
            <span className="flex size-3.5 items-center justify-center rounded-full border-2 border-background">
              <span className="size-1 rounded-full bg-background" />
            </span>
          </span>
          <span>OpenStudio</span>
        </Link>

        <nav className="hidden items-center gap-1 sm:flex">
          {NAV_ITEMS.map((item) => {
            const active = item.match(pathname)
            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="flex items-center gap-2.5">
        <InputGroup className="hidden h-8 w-52 rounded-lg border-border bg-card md:flex">
          <InputGroupAddon align="inline-start">
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupInput
            placeholder="Search"
            className="text-xs placeholder:text-muted-foreground"
            aria-label="Search OpenStudio"
          />
          <InputGroupAddon align="inline-end">
            <KbdGroup>
              <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
            </KbdGroup>
          </InputGroupAddon>
        </InputGroup>

        <Button
          variant="secondary"
          size="sm"
          className="h-8 gap-2 border border-border bg-card px-3 text-xs font-medium text-foreground hover:bg-accent"
        >
          <FolderIcon
            data-icon="inline-start"
            className="fill-primary text-primary"
          />
          Assets
        </Button>

        <Avatar className="size-8 ring-1 ring-primary/80 ring-offset-2 ring-offset-background">
          <AvatarFallback className="bg-primary text-xs font-semibold text-primary-foreground">
            <span className="sr-only">Account</span>
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
