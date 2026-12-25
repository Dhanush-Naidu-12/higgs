import { VideoStudioShell } from "@/components/openstudio/video-studio-shell"

export default function VideoLayout({ children }: LayoutProps<"/video">) {
  return <VideoStudioShell>{children}</VideoStudioShell>
}
