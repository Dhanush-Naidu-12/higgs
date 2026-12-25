import { HistoryFeed } from "@/components/openstudio/history-feed"
import { VideoDetailOverlay } from "@/components/openstudio/video-detail-overlay"
import { DETAIL_ITEM } from "@/lib/openstudio-data"

export default function VideoDetailPage() {
  return (
    <>
      <HistoryFeed />
      <VideoDetailOverlay item={DETAIL_ITEM} closeHref="/video/history" />
    </>
  )
}
