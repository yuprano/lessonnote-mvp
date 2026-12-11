import { JournalCover } from "@/components/home/journal-cover"
import { RecordShortcuts } from "@/components/home/record-shortcuts"
import { SiteHeader } from "@/components/home/site-header"

export default function HomePage() {
  return (
    <div className="home-viewport mx-auto flex min-h-0 w-full max-w-home-cover flex-1 flex-col pb-[var(--home-gap-bottom)] max-h-[var(--home-viewport-max-h)] overflow-y-auto">
      <SiteHeader />
      <main className="my-auto flex w-full flex-col gap-[var(--home-gap-cover-actions)] pt-[var(--home-gap-header-cover)]">
        <section aria-label="나의 기록장 표지" className="w-full">
          <JournalCover />
        </section>
        <section aria-label="기록 바로가기" className="w-full shrink-0">
          <RecordShortcuts />
        </section>
      </main>
    </div>
  )
}