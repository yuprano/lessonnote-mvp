import { BottomNav } from "@/components/home/bottom-nav";
import { JournalCover } from "@/components/home/journal-cover";
import { RecordShortcuts } from "@/components/home/record-shortcuts";
import { SiteHeader } from "@/components/home/site-header";

/*
  바깥 줄은 나중에 사이드바를 옆에 두기 위한 자리입니다.
  좌우 24px 여백은 헤더와 본문에만 적용하고, 콘텐츠 너비는 화면에 맞춥니다.
  하단 내비게이션은 화면 너비 전체를 쓰도록 여백 밖에 둡니다.
*/
export default function Home() {
  return (
    <div className="flex w-full flex-1">
      <div className="flex min-h-dvh min-w-0 flex-1 flex-col pb-[90px]">
        <div className="flex w-full min-w-0 flex-1 flex-col px-6 pt-[35px]">
          <SiteHeader />
          <main className="flex w-full flex-1 flex-col">
            <section aria-label="나의 기록장 표지" className="mt-5">
              <JournalCover />
            </section>
            <section aria-label="기록 바로가기" className="mt-[22px]">
              <RecordShortcuts />
            </section>
          </main>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
