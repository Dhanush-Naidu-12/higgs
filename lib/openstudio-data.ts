export interface HeroCardItem {
  id: string
  title: string
  description: string
  gradient: string
  ctaLabel?: string
  href: string
}

export interface QuickActionItem {
  id: string
  title: string
  description: string
  icon: "video" | "scissors" | "image" | "audio"
  isNew?: boolean
  href: string
}

export interface PresetItem {
  id: string
  name: string
  model?: string
  gradient: string
  isSelected?: boolean
}

export interface ModelTabItem {
  id: string
  label: string
  isNew?: boolean
}

export interface HistoryItem {
  id: string
  status: "in_progress" | "completed"
  progress?: number
  model: string
  resolution: string
  duration: string
  aspectRatio: string
  timestamp: string
  gradient?: string
}

export interface DetailItem {
  author: string
  role: string
  prompt: string
  model: string
  preset: string
  duration: string
  resolution: string
  created: string
  elapsed: string
  total: string
  progress: number
  gradient: string
}

export const HERO_CARDS: HeroCardItem[] = [
  {
    id: "aurora-2",
    title: "AURORA 2.0 IS HERE",
    description: "Cinematic 1080p video with native audio, from a single prompt",
    gradient:
      "linear-gradient(125deg, #102a71 0%, #1d328b 24%, #673c8e 58%, #f05a94 82%, #f5a96b 100%)",
    ctaLabel: "Try now",
    href: "/video",
  },
  {
    id: "start-end-frames",
    title: "START AND END FRAMES",
    description:
      "Pin the first and last shot, and let the model direct what happens between",
    gradient:
      "linear-gradient(150deg, #ef9a49 0%, #c86949 38%, #6d3a46 72%, #24191e 100%)",
    href: "/video",
  },
  {
    id: "camera-presets",
    title: "250+ CAMERA PRESETS",
    description:
      "Dolly zooms, FPV drones and bullet time, applied in one click",
    gradient:
      "linear-gradient(140deg, #c2e3e1 0%, #5b9ea4 34%, #265963 68%, #0a1f24 100%)",
    href: "/video/presets",
  },
]

export const QUICK_ACTIONS: QuickActionItem[] = [
  {
    id: "create-video",
    title: "Create Video",
    description: "Turn a prompt or image into video",
    icon: "video",
    isNew: true,
    href: "/video",
  },
  {
    id: "edit-video",
    title: "Edit Video",
    description: "Restyle, extend or swap elements",
    icon: "scissors",
    href: "/video",
  },
  {
    id: "image",
    title: "Image",
    description: "Generate stills to use as frames",
    icon: "image",
    href: "/video",
  },
  {
    id: "audio",
    title: "Audio",
    description: "Add voice, music and sound effects",
    icon: "audio",
    href: "/video",
  },
]

export const TRENDING_PRESETS: PresetItem[] = [
  {
    id: "dolly-zoom",
    name: "DOLLY ZOOM",
    gradient:
      "linear-gradient(175deg, #ecc5b5 0%, #c98c78 36%, #563e38 72%, #1d1816 100%)",
  },
  {
    id: "neon-city",
    name: "NEON CITY",
    gradient:
      "linear-gradient(145deg, #4b1d5a 0%, #bf2278 44%, #52476b 76%, #13212d 100%)",
  },
  {
    id: "fpv-drone",
    name: "FPV DRONE",
    gradient:
      "linear-gradient(180deg, #a9d5f2 0%, #e7d4a6 34%, #79755a 68%, #242622 100%)",
  },
  {
    id: "bullet-time",
    name: "BULLET TIME",
    gradient:
      "linear-gradient(155deg, #1b4f39 0%, #27a46d 42%, #1b3129 78%, #0e1613 100%)",
  },
  {
    id: "360-orbit",
    name: "360 ORBIT",
    gradient:
      "linear-gradient(160deg, #f39a4b 0%, #e34a1f 38%, #6d2e1b 74%, #1e1311 100%)",
  },
  {
    id: "handheld",
    name: "HANDHELD",
    gradient:
      "linear-gradient(155deg, #624189 0%, #9b77c9 40%, #442f61 78%, #1e1628 100%)",
  },
]

export const MODEL_TABS: ModelTabItem[] = [
  { id: "aurora-2", label: "Aurora 2.0", isNew: true },
  { id: "aurora-2-turbo", label: "Aurora 2.0 Turbo", isNew: true },
  { id: "drift-1-5-fast", label: "Drift 1.5 Fast" },
  { id: "drift-1-5", label: "Drift 1.5" },
  { id: "lumen-pro", label: "Lumen Pro" },
]

export const ALL_PRESETS: PresetItem[] = [
  {
    id: "general",
    name: "GENERAL",
    model: "Aurora 2.0",
    isSelected: true,
    gradient:
      "linear-gradient(140deg, #27303b 0%, #4b4744 46%, #a6744e 76%, #241b17 100%)",
  },
  {
    id: "dolly-zoom",
    name: "DOLLY ZOOM",
    gradient:
      "linear-gradient(175deg, #ecc5b5 0%, #c98c78 36%, #563e38 72%, #1d1816 100%)",
  },
  {
    id: "neon-city",
    name: "NEON CITY",
    gradient:
      "linear-gradient(145deg, #4b1d5a 0%, #bf2278 44%, #52476b 76%, #13212d 100%)",
  },
  {
    id: "crash-zoom",
    name: "CRASH ZOOM",
    gradient:
      "linear-gradient(180deg, #b6cbd8 0%, #5b7891 42%, #29384a 76%, #131920 100%)",
  },
  {
    id: "fpv-drone",
    name: "FPV DRONE",
    gradient:
      "linear-gradient(180deg, #a9d5f2 0%, #e7d4a6 34%, #79755a 68%, #242622 100%)",
  },
  {
    id: "in-the-dark",
    name: "IN THE DARK",
    gradient:
      "linear-gradient(160deg, #1b1d23 0%, #3d434d 48%, #23262d 78%, #101215 100%)",
  },
  {
    id: "bullet-time",
    name: "BULLET TIME",
    gradient:
      "linear-gradient(155deg, #1b4f39 0%, #27a46d 42%, #1b3129 78%, #0e1613 100%)",
  },
  {
    id: "360-orbit",
    name: "360 ORBIT",
    gradient:
      "linear-gradient(160deg, #f39a4b 0%, #e34a1f 38%, #6d2e1b 74%, #1e1311 100%)",
  },
  {
    id: "cgi-breakdown",
    name: "CGI BREAKDOWN",
    gradient:
      "linear-gradient(180deg, #e5e8ec 0%, #9fa7b2 38%, #4b525c 72%, #16181c 100%)",
  },
  {
    id: "handheld",
    name: "HANDHELD",
    gradient:
      "linear-gradient(155deg, #624189 0%, #9b77c9 40%, #442f61 78%, #1e1628 100%)",
  },
  {
    id: "golden-hour",
    name: "GOLDEN HOUR",
    gradient:
      "linear-gradient(155deg, #e5c99f 0%, #b39268 48%, #4f3d28 84%, #1c1610 100%)",
  },
  {
    id: "deep-dive",
    name: "DEEP DIVE",
    gradient:
      "linear-gradient(155deg, #1d577c 0%, #296b96 42%, #18364a 80%, #0d1c26 100%)",
  },
  {
    id: "velvet-red",
    name: "VELVET RED",
    gradient:
      "linear-gradient(155deg, #982b3e 0%, #c6384f 40%, #5c2231 78%, #211018 100%)",
  },
  {
    id: "overcast",
    name: "OVERCAST",
    gradient:
      "linear-gradient(155deg, #323945 0%, #576273 45%, #2b323d 80%, #14171d 100%)",
  },
  {
    id: "meadow-pan",
    name: "MEADOW PAN",
    gradient:
      "linear-gradient(155deg, #d7e39d 0%, #8fae6f 48%, #3c4f31 82%, #182115 100%)",
  },
]

export const DEFAULT_HISTORY_PROMPT =
  "A lighthouse keeper climbs a spiral staircase at dusk, storm clouds rolling in over the sea. Slow push-in, warm lantern light."

export const HISTORY_ITEMS: HistoryItem[] = [
  {
    id: "gen-1",
    status: "in_progress",
    progress: 42,
    model: "Aurora 2.0",
    resolution: "1080p",
    duration: "8.0s",
    aspectRatio: "16:9",
    timestamp: "Just now",
  },
  {
    id: "gen-2",
    status: "completed",
    model: "Drift 1.5",
    resolution: "720p",
    duration: "7.0s",
    aspectRatio: "16:9",
    timestamp: "Nov 26, 2026",
    gradient:
      "linear-gradient(180deg, #f7bf84 0%, #df7a63 32%, #7d4a79 64%, #152544 88%, #070d1d 100%)",
  },
]

export const DETAIL_ITEM: DetailItem = {
  author: "mayaokafor",
  role: "Author",
  prompt:
    "A lone sailboat drifts across a still bay at sunset, the sky fading from apricot to deep indigo. Slow aerial pull-back, soft haze on the horizon.",
  model: "Drift 1.5",
  preset: "General",
  duration: "7.0s",
  resolution: "720p · 16:9",
  created: "Nov 26, 2026",
  elapsed: "0:03",
  total: "0:07",
  progress: 38,
  gradient:
    "linear-gradient(180deg, #f7bf84 0%, #df7a63 32%, #7d4a79 64%, #152544 88%, #070d1d 100%)",
}
