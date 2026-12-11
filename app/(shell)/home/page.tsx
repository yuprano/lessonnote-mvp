import { JournalCover } from "@/components/home/journal-cover"
import { RecordShortcuts } from "@/components/home/record-shortcuts"
import { SiteHeader } from "@/components/home/site-header"

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="flex w-full flex-1 flex-col">
        <section aria-label="나의 기록장 표지" className="mt-5">
          <JournalCover />
        </section>
        <section aria-label="기록 바로가기" className="mt-[22px]">
          <RecordShortcuts />
        </section>
      </main>
    </>
  )
}